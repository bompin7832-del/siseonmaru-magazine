#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
시선마루 — 기사별 공유·검색 페이지 생성기
=================================================

`app.js` 의 ARTICLES 배열을 읽어, 기사마다 정적 HTML 한 장을 만듭니다.

    article/<id>/index.html   →   https://siseonmaru.com/article/<id>/

이 한 장에 두 가지 일을 같이 담습니다.

1. **공유 미리보기** — 카톡·SNS 크롤러는 자바스크립트를 실행하지 않고 <head> 의
   OG 태그만 읽습니다. 그래서 그 기사 자체의 제목·부제·대표 사진을 넣어 두면
   링크를 붙였을 때 기사마다 다른 미리보기 카드가 뜹니다.
2. **검색엔진 노출** — <article> 안에 제목·부제·작성자·발행일·본문 전체·출처 링크를
   정적 HTML 로 그대로 넣고, NewsArticle JSON-LD 구조화 데이터와 canonical 주소를
   함께 넣습니다. 자바스크립트를 실행하지 않는 크롤러(네이버·빙 등)도 본문을 읽습니다.
   sitemap.xml 에도 13편 개별 기사 주소를 모두 넣습니다(기본 동작).

사람이 브라우저로 열면 예전처럼 곧바로 앱 화면(/#/article/<id>)으로 넘어갑니다.
스크립트를 끈 브라우저에서는 이 정적 기사가 그대로 읽힙니다.

사용법 (저장소 루트 기준)
------------------------
    python3 scripts/generate-article-share-pages.py

새 기사를 app.js 의 ARTICLES 에 추가한 뒤 위 한 줄만 실행하면
모든 기사의 공유·검색 페이지와 sitemap.xml 이 한꺼번에 다시 만들어집니다.
(기존 기사 페이지도 함께 갱신되므로, 제목·사진을 고쳤을 때도 같은 명령을 씁니다.)

자주 쓰는 옵션
--------------
    --check      파일을 쓰지 않고, 지금 저장된 페이지가 최신인지만 확인 (다르면 종료코드 1)
    --prune      ARTICLES 에서 빠진 기사의 옛 폴더(article/<id>/)를 지움
    --no-sitemap sitemap.xml 은 건드리지 않음
    --root DIR   저장소 루트 지정 (기본: 이 스크립트의 한 단계 위)
    --site URL   사이트 주소 (기본: https://siseonmaru.com)
    --quiet      결과 표를 줄여서 출력

주의
----
* 대표 사진은 ogImage → photo → card 순서로 고릅니다.
  ogImage 는 SNS 미리보기용으로 따로 만든 사진이 있을 때만 쓰는 선택 항목입니다.
  (카톡·페북·X 크롤러는 SVG 를 그리지 못합니다. photo/card 가 .svg 면 아래처럼
   같은 그림을 1200x900 PNG 로 만들어 assets/ 에 두고 ogImage 로 지정하세요.)
* 대표 사진은 반드시 저장소 안에 실제로 있는 파일이어야 합니다.
  파일이 없으면 스크립트는 경고와 함께 종료코드 1로 끝납니다.
* 사진 경로는 https://siseonmaru.com/assets/... 처럼 절대 URL 로 바뀌어 들어갑니다.
"""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
from pathlib import Path

SITE_DEFAULT = "https://siseonmaru.com"
SITE_NAME = "시선마루 · 문화예술정보지"
DESC_LIMIT = 250          # og:description 최대 길이(글자). 넘으면 낱말 경계에서 자름.

# 구글 애널리틱스 4(GA4) — 시선마루 웹 데이터 스트림 측정 ID (2026-12-24 발급)
GA4_MEASUREMENT_ID = "G-W5K0RVF71H"


def ga4_snippet(measurement_id: str = GA4_MEASUREMENT_ID) -> str:
    """GA4 gtag.js 스니펫 — 모든 정적 기사 페이지의 <head> 바로 다음에 넣습니다."""
    mid = html.escape(measurement_id, quote=True)
    return (
        "<!-- Google Analytics (GA4) — 시선마루 방문 통계 -->\n"
        f'<script async src="https://www.googletagmanager.com/gtag/js?id={mid}"></script>\n'
        "<script>\n"
        "  window.dataLayer = window.dataLayer || [];\n"
        "  function gtag(){dataLayer.push(arguments);}\n"
        "  gtag('js', new Date());\n"
        f"  gtag('config', '{mid}');\n"
        "</script>\n"
    )

# ---------------------------------------------------------------------------
# 1. app.js 에서 ARTICLES 배열 꺼내기
#    (자바스크립트 객체 리터럴을 읽는 작은 파서. 본문 생성 함수 호출은 건너뜀)
# ---------------------------------------------------------------------------


class JsObjectParser:
    """자바스크립트 배열/객체 리터럴을 파이썬 값으로 바꾸는 최소 파서.

    - 문자열 '...' "..." `...`, 숫자, true/false/null, 배열, 객체를 읽습니다.
    - 함수 호출(예: rainyCafeHeroHTML())이나 알 수 없는 식별자는 None 으로 둡니다.
      (우리에게 필요한 id·title·dek·photo·card 는 모두 단순 문자열입니다.)
    """

    def __init__(self, src: str, pos: int = 0) -> None:
        self.src = src
        self.pos = pos

    # -- low level ----------------------------------------------------------
    def _skip(self) -> None:
        src, n = self.src, len(self.src)
        while self.pos < n:
            ch = src[self.pos]
            if ch in " \t\r\n\ufeff":
                self.pos += 1
            elif src.startswith("//", self.pos):
                nl = src.find("\n", self.pos)
                self.pos = n if nl < 0 else nl + 1
            elif src.startswith("/*", self.pos):
                end = src.find("*/", self.pos + 2)
                self.pos = n if end < 0 else end + 2
            else:
                break

    def _peek(self) -> str:
        self._skip()
        return self.src[self.pos] if self.pos < len(self.src) else ""

    def _expect(self, ch: str) -> None:
        self._skip()
        if self.pos >= len(self.src) or self.src[self.pos] != ch:
            got = self.src[self.pos] if self.pos < len(self.src) else "<EOF>"
            raise ValueError(f"{ch!r} 를 기대했지만 {got!r} 를 만났습니다 (위치 {self.pos})")
        self.pos += 1

    def _string(self) -> str:
        quote = self.src[self.pos]
        self.pos += 1
        out: list[str] = []
        src, n = self.src, len(self.src)
        while self.pos < n:
            ch = src[self.pos]
            if ch == "\\":
                self.pos += 1
                if self.pos >= n:
                    break
                esc = src[self.pos]
                mapping = {"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f",
                           "0": "\0", "\\": "\\", "'": "'", '"': '"', "`": "`"}
                if esc == "u":
                    hex4 = src[self.pos + 1:self.pos + 5]
                    try:
                        out.append(chr(int(hex4, 16)))
                        self.pos += 5
                        continue
                    except ValueError:
                        out.append("u")
                        self.pos += 1
                        continue
                out.append(mapping.get(esc, esc))
                self.pos += 1
            elif ch == quote:
                self.pos += 1
                return "".join(out)
            else:
                out.append(ch)
                self.pos += 1
        raise ValueError("문자열이 닫히지 않았습니다")

    def _identifier(self) -> str:
        start = self.pos
        src, n = self.src, len(self.src)
        while self.pos < n and (src[self.pos].isalnum() or src[self.pos] in "_$"):
            self.pos += 1
        return src[start:self.pos]

    def _skip_call_or_expression(self) -> None:
        """식별자 뒤에 붙은 호출/표현식은 중첩 괄호를 세어 통째로 건너뜁니다."""
        depth = 0
        src, n = self.src, len(self.src)
        while self.pos < n:
            ch = src[self.pos]
            if ch in "'\"`":
                self._string()
                continue
            if ch in "([{":
                depth += 1
            elif ch in ")]}":
                if depth == 0:
                    return
                depth -= 1
            elif ch == "," and depth == 0:
                return
            self.pos += 1

    # -- values -------------------------------------------------------------
    def value(self):
        ch = self._peek()
        if ch == "{":
            return self.object()
        if ch == "[":
            return self.array()
        if ch in "'\"`":
            return self._string()
        if ch.isdigit() or (ch in "+-" and self.src[self.pos + 1:self.pos + 2].isdigit()):
            m = re.match(r"[-+]?\d+(\.\d+)?([eE][-+]?\d+)?", self.src[self.pos:])
            if m:
                self.pos += m.end()
                text = m.group(0)
                return float(text) if ("." in text or "e" in text.lower()) else int(text)
        if ch.isalpha() or ch in "_$":
            name = self._identifier()
            if name == "true":
                return True
            if name == "false":
                return False
            if name == "null" or name == "undefined":
                return None
            self._skip_call_or_expression()   # 함수 호출 등 → None
            return None
        # 그 밖의 알 수 없는 값
        self._skip_call_or_expression()
        return None

    def object(self) -> dict:
        self._expect("{")
        out: dict = {}
        while True:
            ch = self._peek()
            if ch == "}":
                self.pos += 1
                return out
            if ch in "'\"`":
                key = self._string()
            else:
                key = self._identifier()
            self._expect(":")
            out[key] = self.value()
            if self._peek() not in (",", "}"):
                # 문자열 이어붙이기('a' + 'b' + ...) 같은 나머지 식은 건너뜀
                self._skip_call_or_expression()
            if self._peek() == ",":
                self.pos += 1
            elif self._peek() == "}":
                continue
            else:
                raise ValueError(f"객체를 읽다가 멈췄습니다 (위치 {self.pos})")

    def array(self) -> list:
        self._expect("[")
        out: list = []
        while True:
            ch = self._peek()
            if ch == "]":
                self.pos += 1
                return out
            out.append(self.value())
            if self._peek() not in (",", "]", ")", "}"):
                self._skip_call_or_expression()
            if self._peek() == ",":
                self.pos += 1
            elif self._peek() == "]":
                continue
            else:
                raise ValueError(f"배열을 읽다가 멈췄습니다 (위치 {self.pos})")


def load_articles(app_js: Path) -> list[dict]:
    src = app_js.read_text(encoding="utf-8")
    m = re.search(r"\bvar\s+ARTICLES\s*=\s*\[", src)
    if not m:
        raise SystemExit(f"{app_js} 에서 ARTICLES 배열을 찾지 못했습니다.")
    start = m.end() - 1
    articles = JsObjectParser(src, start).array()
    return [a for a in articles if isinstance(a, dict) and a.get("id")]


def load_articles_rendered(app_js: Path) -> list[dict] | None:
    """app.js 를 실제로 실행해 ARTICLES 를 꺼냅니다(quickjs 필요).

    본문(body)은 `stageArticleBody()` 같은 함수가 만드는 기사가 대부분입니다.
    위의 리터럴 파서는 그런 값은 건너뛰므로, 정적 본문을 만들려면 한 번 진짜로
    실행해 봐야 합니다. DOM 을 건드리기 전까지(첫 `document.getElementById` 앞)
    만 잘라 쓰고, 그 구간이 참조하는 도우미 한 개(mapHref)는 같은 동작으로 대신합니다.
    """
    try:
        import quickjs  # pip install quickjs
    except Exception:
        return None

    src = app_js.read_text(encoding="utf-8")
    lines = src.splitlines(keepends=True)
    cut = next((i for i, line in enumerate(lines) if "var homeView = document.getElementById" in line), None)
    if cut is None:
        return None
    body = "".join(lines[:cut]).replace("(function () {", "", 1)
    script = (
        "var __out = (function () {\n"
        "function mapHref(p){return p;}\n"
        f"{body}\n"
        ";return { arts: ARTICLES };\n"
        "})();\n"
        "JSON.stringify(__out.arts);"
    )
    try:
        arts = json.loads(quickjs.Context().eval(script))
    except Exception as exc:  # 실행이 안 되면 리터럴 파서로 물러섭니다
        print(f"! app.js 실행 평가 실패({exc}) — 본문 없는 리터럴 파싱으로 진행합니다.", file=sys.stderr)
        return None
    return [a for a in arts if isinstance(a, dict) and a.get("id")]


def load_all(app_js: Path) -> tuple[list[dict], bool]:
    """(기사 목록, 본문까지 채워졌는지) — 실행 평가를 먼저 시도합니다."""
    arts = load_articles_rendered(app_js)
    if arts:
        return arts, True
    return load_articles(app_js), False


# ---------------------------------------------------------------------------
# 2. 문구 다듬기
# ---------------------------------------------------------------------------

TAG_RE = re.compile(r"<[^>]+>")


def plain(text) -> str:
    """마크업(<mark class=\"hl\"> 등)과 HTML 엔티티를 걷어낸 평문."""
    if not isinstance(text, str):
        return ""
    text = TAG_RE.sub("", text)
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def clip(text: str, limit: int = DESC_LIMIT) -> str:
    if len(text) <= limit:
        return text
    cut = text[:limit]
    for sep in ("다. ", ". ", "? ", "! ", " "):
        idx = cut.rfind(sep)
        if idx > limit * 0.6:
            return cut[:idx + len(sep)].strip() + " …"
    return cut.rstrip() + " …"


def description_of(article: dict) -> str:
    dek = plain(article.get("dek"))
    if dek:
        return clip(dek)
    summary = article.get("summary") or []
    if isinstance(summary, list):
        for line in summary:
            line = plain(line)
            if line:
                return clip(line)
    return ""


def image_of(article: dict) -> str:
    """미리보기 사진 — ogImage(직접 지정) > photo > card 순서."""
    for key in ("ogImage", "photo", "card", "hero", "image"):
        value = article.get(key)
        if isinstance(value, str) and value.strip():
            return value.strip()
    return ""


def to_url(path: str, site: str) -> str:
    if re.match(r"^https?://", path):
        return path
    return f"{site}/{path.lstrip('./').lstrip('/')}"


# ---------------------------------------------------------------------------
# 3. 본문·요약·출처 — 정적 HTML 에 그대로 넣을 조각
# ---------------------------------------------------------------------------

ASSET_RE = re.compile(r'(src|href|poster)="(assets/[^"]*)"')
MAP_RE = re.compile(r'href="(museum-map/|subway-map/)"')
# 앱 안 기사 이동(해시 경로)은 정적 공유 페이지에서도 눌리는 주소(/article/<id>/)로 바꿉니다.
HASH_ARTICLE_RE = re.compile(r'href="#/article/([A-Za-z0-9._-]+)"')


def as_str(value) -> str:
    """JS 리터럴 파서가 배열로 남긴 값([...].join('') 같은 꼴)을 문자열로 되돌립니다."""
    if isinstance(value, str):
        return value
    if isinstance(value, list):
        return "".join(x for x in value if isinstance(x, str))
    return ""


def fix_links(fragment: str) -> str:
    """article/<id>/ 안에서도 사진·지도 링크가 열리도록 루트 기준 경로로 바꿉니다."""
    if not fragment:
        return ""
    out = ASSET_RE.sub(lambda m: f'{m.group(1)}="/{m.group(2)}"', fragment)
    out = MAP_RE.sub(r'href="/\1"', out)
    out = HASH_ARTICLE_RE.sub(lambda m: f'href="/article/{m.group(1)}/"', out)
    return out


def body_html(article: dict) -> str:
    return fix_links(as_str(article.get("body")))


def summary_html(article: dict) -> str:
    lines = article.get("summary") or []
    if not isinstance(lines, list):
        return ""
    items = "".join(f"<li>{line}</li>" for line in lines if isinstance(line, str) and line.strip())
    if not items:
        return ""
    kicker = "핵심 요약" if (article.get("cat") == "column" or article.get("isColumn")) else "한눈에 보기"
    return f'<section class="summary"><h2>{kicker}</h2><ul>{items}</ul></section>'


def sources_of(article: dict) -> list[str]:
    """본문·사진 설명에 실제로 걸린 외부 출처 주소(중복 제거, 나온 순서)."""
    html_text = as_str(article.get("figureHTML")) + as_str(article.get("body"))
    seen, out = set(), []
    for href in re.findall(r'href="([^"]+)"', html_text):
        href = html.unescape(href)
        if not href.startswith("http"):
            continue
        if href in seen:
            continue
        seen.add(href)
        out.append(href)
    return out


def images_of(article: dict) -> list[str]:
    """대표 사진 + 본문 사진의 저장소 경로(중복 제거)."""
    html_text = as_str(article.get("figureHTML")) + as_str(article.get("body"))
    seen, out = set(), []
    for src in re.findall(r'<img[^>]*src="([^"]+)"', html_text):
        if src not in seen:
            seen.add(src)
            out.append(src)
    hero = image_of(article)
    if hero and hero not in seen:
        out.insert(0, hero)
    return out


def plain_words(text: str) -> int:
    return len([w for w in re.split(r"\s+", text) if w.strip()])


# ---------------------------------------------------------------------------
# 4. 페이지 한 장 만들기 — 봇이 읽는 정적 기사 + 사람에게는 앱으로 넘김
# ---------------------------------------------------------------------------

PAGE = """<!doctype html>
<html lang="ko">
<head>
{ga4}<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>시선마루 · {title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="{share_url}"/>
<meta property="og:type" content="article"/>
<meta property="og:site_name" content="{site_name}"/>
<meta property="og:locale" content="ko_KR"/>
<meta property="og:title" content="시선마루 · {title}"/>
<meta property="og:description" content="{desc}"/>
<meta property="og:image" content="{image}"/>
<meta property="og:image:alt" content="{image_alt}"/>
<meta property="og:url" content="{share_url}"/>
<meta property="article:published_time" content="{published}"/>
<meta property="article:section" content="{section}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="시선마루 · {title}"/>
<meta name="twitter:description" content="{desc}"/>
<meta name="twitter:image" content="{image}"/>
<meta name="twitter:image:alt" content="{image_alt}"/>
<link rel="icon" href="{site}/assets/favicon.svg" type="image/svg+xml"/>
<script type="application/ld+json">
{jsonld}
</script>
<style>
  :root {{ color-scheme: light; }}
  * {{ box-sizing: border-box; }}
  body {{ margin: 0; background: #f7f4ef; color: #241f1c;
        font-family: "Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
        line-height: 1.75; word-break: keep-all; }}
  .card {{ max-width: 720px; margin: 0 auto; padding: 34px 22px 72px; }}
  .brand {{ display: flex; align-items: baseline; gap: 10px; margin: 0 0 26px;
           font-size: 15px; font-weight: 800; color: #241f1c; text-decoration: none; }}
  .brand span {{ font-size: 12px; font-weight: 600; color: #5a534d; letter-spacing: .04em; }}
  .kicker {{ margin: 0 0 12px; color: #E0553F; font-size: 13px; font-weight: 700; letter-spacing: .08em; }}
  h1 {{ margin: 0 0 14px; font-size: clamp(24px, 4.4vw, 32px); line-height: 1.36; letter-spacing: -.02em; }}
  .dek {{ margin: 0 0 18px; font-size: 17px; line-height: 1.7; color: #312b26; }}
  .byline {{ margin: 0 0 10px; font-size: 13.5px; color: #4f4842; }}
  .byline span + span::before {{ content: " · "; }}
  .byline time {{ font-variant-numeric: tabular-nums; }}
  figure {{ margin: 22px 0; }}
  figure img {{ display: block; width: 100%; height: auto; border-radius: 12px; background: #eae4db; }}
  figcaption {{ margin-top: 8px; font-size: 13px; line-height: 1.65; color: #4f4842; }}
  figcaption .credit {{ color: #6b625b; }}
  .summary {{ margin: 26px 0; padding: 18px 20px; border-radius: 12px; background: #fff; border: 1px solid #ece4d9; }}
  .summary h2 {{ margin: 0 0 10px; font-size: 13px; letter-spacing: .06em; color: #E0553F; }}
  .summary ul {{ margin: 0; padding-left: 18px; font-size: 15px; }}
  .summary li {{ margin: 6px 0; }}
  article h2, article h3 {{ margin: 32px 0 10px; font-size: 20px; line-height: 1.45; letter-spacing: -.01em; }}
  article h3 {{ font-size: 18px; }}
  article h3 .h3-sub {{ display: block; margin-top: 4px; font-size: 13px; font-weight: 600; color: #4f4842; }}
  article p {{ margin: 0 0 16px; font-size: 16.5px; }}
  article ul, article ol {{ margin: 0 0 16px; padding-left: 20px; font-size: 16px; }}
  article li {{ margin: 6px 0; }}
  mark.hl {{ background: linear-gradient(transparent 62%, #ffe6a3 62%); }}
  .note {{ font-size: 14.5px !important; color: #3d3630; background: #fff; border-left: 3px solid #e6dccd; padding: 12px 14px; border-radius: 0 8px 8px 0; }}
  .src {{ font-size: 13.5px !important; color: #3d3630; }}
  .src a, .note a {{ color: #a8452c; }}
  .sign {{ margin-top: 26px !important; font-size: 14.5px !important; color: #312b26; }}
  .qa {{ margin: 0 0 16px; padding: 14px 16px; background: #fff; border-radius: 10px; border: 1px solid #ece4d9; }}
  .qa .q {{ font-weight: 700; margin: 0 0 6px !important; }}
  .qa .a {{ margin: 0 !important; font-size: 15.5px !important; color: #2b2622; }}
  table {{ width: 100%; border-collapse: collapse; margin: 0 0 18px; font-size: 14.5px; }}
  th, td {{ border: 1px solid #e6dccd; padding: 8px 10px; text-align: left; vertical-align: top; }}
  th {{ background: #fbf7f1; }}
  .tablewrap {{ overflow-x: auto; margin: 0 0 18px; }}
  .spec {{ margin: 0 0 20px; padding: 4px 14px; background: #fff; border: 1px solid #ece4d9; border-radius: 10px; }}
  .spec__row {{ display: grid; grid-template-columns: 78px minmax(0, 1fr); gap: 10px;
                padding: 9px 0; border-bottom: 1px solid #f2eade; font-size: 15px; }}
  .spec__row:last-child {{ border-bottom: none; }}
  .spec__key {{ font-weight: 700; font-size: 13.5px; color: #4f4842; }}
  .spec--film .spec__row {{ grid-template-columns: 92px minmax(0, 1fr); }}
  .spec__row .sub {{ display: block; color: #6b625b; font-size: 13px; line-height: 1.5; margin-top: 2px; }}
  article h3 .num {{ color: #E0553F; margin-right: .45em; font-weight: 700; }}
  table.overview--books {{ min-width: 680px; }}
  table.overview--books td:first-child {{ white-space: nowrap; }}
  table.overview--books td.ymin {{ white-space: nowrap; }}
  table.overview--books td .sub {{ display: block; color: #6b625b; font-size: 12px; font-weight: 400; }}
  table.overview--books tbody th .sub {{ display: block; color: #6b625b; font-size: 12.5px; font-weight: 500; margin-top: 2px; }}
  /* 책별 공식 표지 — 비율 그대로 담고, 서지 상자 옆에 나란히 */
  .book {{ display: grid; grid-template-columns: minmax(0, 188px) minmax(0, 1fr); gap: 16px; align-items: center; margin: 4px 0 20px; }}
  .book-cover {{ margin: 0; }}
  .book-cover img {{ display: block; width: 100%; height: auto; border: 1px solid #e6dccd; border-radius: 6px; background: #fff; }}
  .book-cover figcaption {{ margin-top: 6px; font-size: 12px; line-height: 1.5; color: #6b625b; text-align: center; }}
  .book .spec {{ margin: 0; }}
  @media (max-width: 560px) {{
    .book {{ grid-template-columns: minmax(0, 1fr); gap: 10px; }}
    .book-cover {{ width: min(58%, 190px); margin: 0 auto; }}
  }}
  /* 2026-12-28 정식 발행 — 제야의 종·카운트다운(포스터 격자·넓은 안내 사진·행사 표), 청소년 문학 20선(표지 모음) */
  article h4 {{ margin: 28px 0 8px; font-size: 17px; line-height: 1.45; letter-spacing: -.02em; }}
  figure.figure--lead {{ margin-top: 0; }}
  figure.figure--lead img {{ width: 100%; height: auto; }}
  .postergrid {{ display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px 10px; margin: 0 0 8px; align-items: start; }}
  .postergrid .pg {{ display: block; }}
  .postergrid .pg img {{ display: block; width: 100%; height: auto; aspect-ratio: 3 / 4; object-fit: cover; object-position: top center;
                         border: 1px solid #e6dccd; border-radius: 8px; background: #fbf7f1; }}
  .postergrid .pg b {{ display: block; margin-top: 6px; font-size: 12.5px; font-weight: 800; }}
  .postergrid .pg i {{ display: block; font-style: normal; font-size: 11.5px; color: #6b625b; }}
  .postergrid a.pg {{ color: inherit; text-decoration: none; cursor: pointer; }}
  .postergrid a.pg img {{ transition: opacity .16s ease; }}
  .postergrid a.pg:hover img, .postergrid a.pg:focus-visible img {{ opacity: .84; }}
  figure a.figlink {{ display: block; cursor: pointer; }}
  figure a.figlink img {{ transition: opacity .16s ease; }}
  figure a.figlink:hover img, figure a.figlink:focus-visible img {{ opacity: .86; }}
  .covergrid {{ display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 9px; align-items: end; margin: 0 0 8px; }}
  .covergrid a {{ display: block; }}
  .covergrid img {{ display: block; width: 100%; height: auto; margin: 0; border: 1px solid #e6dccd; border-radius: 5px; background: #fbf7f1; }}
  figure.figure--wide {{ max-width: 640px; margin: 22px auto; }}
  figure.figure--wide img {{ aspect-ratio: auto; object-fit: contain; }}
  figure.figure--poster.figure--center {{ max-width: 440px; margin: 22px auto; }}
  table.overview--events {{ min-width: 688px; }}
  table.overview--sunrise {{ min-width: 640px; }}
  table.overview--events td:first-child, table.overview--events td.ymin, table.overview--sunrise td.ymin {{ white-space: nowrap; }}
  @media (max-width: 560px) {{
    .postergrid {{ grid-template-columns: repeat(2, minmax(0, 1fr)); }}
    .covergrid {{ grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }}
  }}
  .spec__row .ott {{ display: inline-block; margin-right: 4px; padding: 1px 8px; border-radius: 999px; background: #fdeeea; color: #c2412c; font-size: 12.5px; font-weight: 700; }}
  .spoiler {{ margin: 0 0 16px; padding: 12px 16px; border: 1px solid #f3d9cf; border-left: 4px solid #E0553F; background: #fdeeea; color: #312b26; border-radius: 10px; font-size: 14.5px !important; line-height: 1.65; }}
  .spoiler strong {{ color: #a8452c; font-weight: 800; margin-right: .3em; }}
  p.ask {{ font-size: 18px !important; line-height: 1.75; font-weight: 700; color: #241f1c; }}
  .sources {{ list-style: none; padding-left: 0 !important; font-size: 13px; color: #3d3630; }}
  .sources li {{ margin: 4px 0; word-break: break-all; }}
  .wxcredit {{ display: block; margin: -8px 0 16px; font-size: 12.5px; color: #6b625b; }}
  /* 2026-12-30 정식 발행 — 2027 해돋이 명소(취소 안내 상자·서울 15곳 표·날씨 표) */
  .alert {{ margin: 0 0 16px; padding: 12px 16px; border: 1px solid #f3d9cf; border-left: 4px solid #E0553F; background: #fdeeea; color: #312b26; border-radius: 10px; font-size: 14.5px !important; line-height: 1.65; }}
  .alert strong {{ color: #a8452c; font-weight: 800; margin-right: .2em; }}
  table.overview--seoul {{ min-width: 700px; }}
  table.overview--seoul td.ymin, table.overview--weather td.ymin {{ white-space: nowrap; font-weight: 700; color: #241f1c; }}
  table.overview--weather {{ min-width: 640px; }}
  table.overview td .sub {{ display: block; color: #6b625b; font-size: 12px; font-weight: 400; }}
  table.overview tbody th .sub {{ display: block; color: #6b625b; font-size: 12px; font-weight: 500; margin-top: 2px; }}
  .back {{ margin: 34px 0 0; padding-top: 18px; border-top: 1px solid #e6dccd; font-size: 14px; }}
  .back a {{ color: #E0553F; font-weight: 700; text-decoration: none; }}
  /* 기사 하단 퍼가기(공유) — 메인 앱의 .sharebar 와 같은 모양 */
  .sharebar {{ display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
              gap: 14px 22px; margin: 28px 0 0; padding: 20px 22px;
              border: 1px solid #f2d3ca; border-radius: 16px;
              background: linear-gradient(180deg, #fff 0%, #fff8f6 100%); }}
  .sharebar__text {{ flex: 1 1 260px; min-width: 0; }}
  .sharebar__kicker {{ margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .14em; color: #c2412c; }}
  .sharebar__title {{ margin: 6px 0 0; font-size: 17px; font-weight: 800; line-height: 1.45; letter-spacing: -.02em; color: #241f1c; }}
  .sharebar__desc {{ margin: 4px 0 0; font-size: 13.5px; line-height: 1.7; color: #4f4842; }}
  .sharebar__actions {{ display: flex; flex-wrap: wrap; gap: 8px; }}
  .sharebtn {{ display: inline-flex; align-items: center; justify-content: center; gap: 7px;
              min-height: 44px; padding: 0 18px; border: 1px solid #e6e9ee; border-radius: 999px;
              background: #fff; font: inherit; font-size: 14px; font-weight: 700; color: #3b3640;
              cursor: pointer; white-space: nowrap; }}
  .sharebtn:hover {{ border-color: #d3d9e2; box-shadow: 0 2px 10px -4px rgba(17, 19, 23, .1); }}
  .sharebtn--primary {{ border-color: transparent; background: #16130f; color: #fff; }}
  .sharebtn--primary:hover {{ background: #e0553f; color: #fff; }}
  .sharebtn.is-done {{ border-color: transparent; background: #fdeeea; color: #c2412c; }}
  .sharebar__url {{ flex: 1 1 100%; margin: 0; padding-top: 10px; border-top: 1px solid #f0e2dd;
                   font-size: 12px; color: #6b625b; overflow-wrap: anywhere; }}
  .sharebar__url code {{ font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .95em; color: #3d3630; word-break: break-all; }}
  .toast {{ position: fixed; left: 50%; bottom: max(24px, env(safe-area-inset-bottom)); transform: translate(-50%, 10px);
           z-index: 20; max-width: min(520px, calc(100% - 32px)); padding: 11px 18px; border-radius: 999px;
           background: #16130f; color: #fff; text-align: center; font-size: 13.5px; font-weight: 500;
           opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .2s, transform .28s, visibility .2s; }}
  .toast.is-on {{ opacity: 1; visibility: visible; transform: translate(-50%, 0); }}
  @media (max-width: 560px) {{
    .sharebar {{ padding: 16px; gap: 12px; }}
    .sharebar__actions {{ flex: 1 1 100%; }}
    .sharebtn {{ flex: 1 1 0; }}
  }}
</style>
<script>location.replace({target_js});</script>
</head>
<body>
<main class="card">
  <a class="brand" href="{site}/">시선마루 <span>문화예술정보지</span></a>
  <article>
    <p class="kicker">{section}{subtag_line}</p>
    <h1>{title}</h1>
    <p class="dek">{desc}</p>
    <p class="byline">
      <span class="author">{reporter}</span>
      <time datetime="{date}">{date_label}</time>
      <span>읽는 시간 {read_min}분</span>
    </p>
{hero}
{summary}
    <div class="article__body">
{body}
    </div>
{sharebar}
    <p class="back"><a href="{target}">시선마루에서 이 기사 읽기 →</a></p>
  </article>
</main>
{share_script}
</body>
</html>
"""


def image_size(path: str, root: Path) -> str:
    """가능하면 실제 사진 크기를 width/height 로 넣어 둡니다(로딩 전 화면 밀림 방지)."""
    if re.match(r"^https?://", path):
        return ""
    try:
        from PIL import Image  # 선택 사항 — 없으면 크기를 빼고 그립니다
    except ImportError:
        return ""
    local = root / path.lstrip("./")
    try:
        with Image.open(local) as im:
            w, h = im.size
        return f' width="{w}" height="{h}"'
    except Exception:
        return ""


def hero_figure(article: dict, site: str, root: Path) -> str:
    """대표 사진 — 본문 첫머리에 들어가는 figure 한 장."""
    figure = article.get("figureHTML")
    if isinstance(figure, (str, list)) and as_str(figure).strip():
        return fix_links(as_str(figure))
    img_path = image_of(article)
    if not img_path:
        return ""
    alt = plain(article.get("alt")) or plain(article.get("title"))
    caption = plain(article.get("caption"))
    credit = plain(article.get("credit"))
    cap = f'<span class="cap">{html.escape(caption)}</span> ' if caption else ""
    cred = f'<span class="credit">{html.escape(credit)}</span>' if credit else ""
    figcap = f"<figcaption>{cap}{cred}</figcaption>" if (cap or cred) else ""
    return (f'<figure class="hero"><img src="{html.escape(to_url(img_path, site), quote=True)}" '
            f'alt="{html.escape(alt, quote=True)}"{image_size(img_path, root)}>'
            f"{figcap}</figure>")


def author_json(article: dict) -> dict:
    reporter = plain(article.get("reporter"))
    if "편집부" in reporter:
        author = {"@type": "Organization", "name": "시선마루 편집부"}
    else:
        author = {"@type": "Person", "name": "최하진"}
    if "최하진" in reporter and author["@type"] != "Person":
        author = dict(author)
        author["member"] = {"@type": "Person", "name": "최하진"}
    return author


def build_jsonld(article: dict, site: str, images: list[str], sources: list[str], desc: str) -> str:
    aid = article["id"]
    share_url = f"{site}/article/{aid}/"
    date = (article.get("date") or "").strip()
    updated = (article.get("updated") or "").strip()
    published = (article.get("datePublished") or "").strip() or (f"{date}T09:00:00+09:00" if date else "")
    modified = f"{updated}T09:00:00+09:00" if updated else published
    body_text = plain(as_str(article.get("body")))
    keywords = [plain(article.get("catLabel")), plain(article.get("subtag"))]
    keywords += [k.strip() for k in re.split(r"[·,]", plain(article.get("title"))) if k.strip()]
    data = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "@id": share_url + "#article",
        "mainEntityOfPage": {"@type": "WebPage", "@id": share_url},
        "url": share_url,
        "headline": plain(article.get("title"))[:110],
        "description": desc,
        "image": [to_url(p, site) for p in images[:6]],
        "datePublished": published,
        "dateModified": modified,
        "inLanguage": "ko-KR",
        "articleSection": plain(article.get("catLabel")),
        "keywords": [k for k in dict.fromkeys(keywords) if k],
        "wordCount": plain_words(body_text),
        "author": author_json(article),
        "publisher": {
            "@type": "NewsMediaOrganization",
            "@id": f"{site}/#organization",
            "name": "시선마루",
            "url": f"{site}/",
            "logo": {"@type": "ImageObject", "url": f"{site}/assets/maru-kkachi-cover-gat.jpg?v=20270102-gat"},
        },
        "isAccessibleForFree": True,
        "copyrightHolder": {"@type": "Organization", "name": "공간21 프로덕션"},
    }
    if sources:
        data["citation"] = sources
    return json.dumps(data, ensure_ascii=False, indent=2)


def sharebar_html(article: dict, site: str) -> str:
    """기사 하단 퍼가기 영역 — 메인 앱의 shareHTML(a) 과 같은 버튼·문구.

    보통은 스크립트가 곧바로 앱(/#/article/<id>)으로 넘겨 읽게 하지만,
    정적 기사만 보는 경우에도 다 읽은 자리에서 퍼갈 수 있도록 같은 모양을 둡니다.
    """
    aid = article["id"]
    share_url = f"{site}/article/{aid}/"
    title = "시선마루 · " + (plain(article.get("title")) or "시선마루")
    desc = description_of(article)
    return (
        '    <section class="sharebar" aria-label="이 기사 퍼가기">\n'
        '      <div class="sharebar__text">\n'
        '        <p class="sharebar__kicker">퍼가기</p>\n'
        '        <p class="sharebar__title">이 기사를 다른 분에게도 전해 주세요</p>\n'
        '        <p class="sharebar__desc">카카오톡·메신저로 보내거나, 아래 기사 주소를 복사해 붙여 넣으세요.</p>\n'
        '      </div>\n'
        '      <div class="sharebar__actions">\n'
        f'        <button class="sharebtn sharebtn--primary" type="button" data-share="native"'
        f' data-title="{html.escape(title, quote=True)}" data-text="{html.escape(desc, quote=True)}"'
        f' data-url="{html.escape(share_url, quote=True)}">\n'
        '          <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10.5V2m0 0L4.8 5.2M8 2l3.2 3.2M2.5 9.5v3a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>\n'
        '          <span data-share-label>공유하기</span>\n'
        '        </button>\n'
        f'        <button class="sharebtn" type="button" data-share="copy" data-url="{html.escape(share_url, quote=True)}">\n'
        '          <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 9.5a3 3 0 0 0 4.2 0l2.3-2.3a3 3 0 0 0-4.2-4.2l-1 1M9.5 6.5a3 3 0 0 0-4.2 0L3 8.8a3 3 0 0 0 4.2 4.2l1-1" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>\n'
        '          <span data-share-label>링크 복사</span>\n'
        '        </button>\n'
        '      </div>\n'
        f'      <p class="sharebar__url">기사 주소 <code>{html.escape(share_url)}</code></p>\n'
        '    </section>\n'
        '    <div class="toast" id="shareToast" role="status" aria-live="polite"></div>'
    )


# 정적 페이지용 퍼가기 스크립트 — 메인 앱(app.js)의 shareArticle / copyTextWithFeedback 과 같은 동작.
# (평소에는 <head> 의 location.replace 로 앱 기사 화면으로 넘겨 읽으므로,
#  이 버튼은 정적 기사만 열리는 경우를 위해 둡니다.)
SHARE_SCRIPT = """<script>
(function () {
  var toast = document.getElementById('shareToast');
  var timer = null;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('is-on'); }, 2800);
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyLink(url, btn) {
    function done(ok) {
      if (!ok) {
        say('링크를 자동으로 복사하지 못했어요. 주소창의 주소를 복사해 주세요.');
        return;
      }
      say('기사 링크를 복사했어요. 카톡이나 메시지에 붙여 넣으세요.');
      if (!btn) return;
      var label = btn.querySelector('[data-share-label]');
      var prev = label ? label.textContent : '';
      btn.classList.add('is-done');
      if (label) label.textContent = '복사했어요';
      setTimeout(function () {
        btn.classList.remove('is-done');
        if (label) label.textContent = prev || '링크 복사';
      }, 2400);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(legacyCopy(url)); });
    } else {
      done(legacyCopy(url));
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.sharebtn'), function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-url');
      var kind = btn.getAttribute('data-share');
      var copyBtn = document.querySelector('.sharebtn[data-share="copy"]') || btn;
      if (kind === 'native' && typeof navigator.share === 'function') {
        navigator.share({
          title: btn.getAttribute('data-title') || document.title,
          text: btn.getAttribute('data-text') || '',
          url: url
        }).then(function () {}, function (err) {
          if (err && (err.name === 'AbortError' || err.code === 20)) return;
          copyLink(url, copyBtn);
        });
      } else if (kind === 'native') {
        copyLink(url, copyBtn);
      } else {
        copyLink(url, btn);
      }
    });
  });
})();
</script>"""


def build_page(article: dict, site: str, root: Path) -> str:
    aid = article["id"]
    title = plain(article.get("title")) or "시선마루"
    desc = description_of(article) or plain(article.get("subtag"))
    img_path = image_of(article)
    image = to_url(img_path, site) if img_path else f"{site}/assets/maru-kkachi-cover-gat.jpg?v=20270102-gat"
    image_alt = plain(article.get("alt")) or title
    share_url = f"{site}/article/{aid}/"
    target = f"{site}/#/article/{aid}"
    date = (article.get("date") or "").strip()
    published = (article.get("datePublished") or "").strip() or (f"{date}T09:00:00+09:00" if date else "")
    section = article.get("catLabel") or ""
    subtag = article.get("subtag") or ""
    subtag_line = f" · {subtag}" if subtag else ""
    date_label = article.get("dateLabel") or date.replace("-", ". ")

    sources = sources_of(article)
    images = images_of(article)

    return PAGE.format(
        ga4=ga4_snippet(),
        title=html.escape(title, quote=True),
        desc=html.escape(desc, quote=True),
        image=html.escape(image, quote=True),
        image_alt=html.escape(image_alt, quote=True),
        share_url=html.escape(share_url, quote=True),
        target=html.escape(target, quote=True),
        target_js=json.dumps(target),
        published=html.escape(published, quote=True),
        section=html.escape(section, quote=True),
        subtag_line=html.escape(subtag_line, quote=True),
        site_name=html.escape(SITE_NAME, quote=True),
        site=html.escape(site, quote=True),
        date=html.escape(date, quote=True),
        date_label=html.escape(date_label, quote=True),
        read_min=article.get("readMin") or "",
        reporter=html.escape(plain(article.get("reporter")), quote=True),
        hero=hero_figure(article, site, root),
        summary=summary_html(article),
        body=body_html(article),
        sharebar=sharebar_html(article, site),
        share_script=SHARE_SCRIPT,
        jsonld=build_jsonld(article, site, images, sources, desc),
    )


# ---------------------------------------------------------------------------
# 5. sitemap.xml — 1면·기사 13편·상설 지도
# ---------------------------------------------------------------------------

SITEMAP_HEAD = ('<?xml version="1.0" encoding="UTF-8"?>\n'
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
MAP_PAGES = [("museum-map/", "2026-12-15"), ("subway-map/", "2026-12-15")]
# 상설 지도와 별도로 손으로 올린 단일 페이지 — sitemap 재생성 때 빠지지 않게 함께 적는다
EXTRA_PAGES = [("christmas-map/", "2026-12-25", "0.9", "daily")]


def build_sitemap(articles: list[dict], site: str) -> str:
    dates = [a.get("date") for a in articles if a.get("date")]
    latest = max(dates) if dates else "2026-12-14"
    rows = [(f"{site}/", latest, "1.0", "daily")]
    for path, lastmod, priority, freq in EXTRA_PAGES:
        rows.append((f"{site}/{path}", lastmod, priority, freq))
    for a in articles:
        rows.append((f"{site}/article/{a['id']}/", a.get("updated") or a.get("date") or latest, "0.7", "monthly"))
    for path, lastmod in MAP_PAGES:
        rows.append((f"{site}/{path}", lastmod, "0.8", "monthly"))
    out = [SITEMAP_HEAD]
    for loc, lastmod, priority, freq in rows:
        out.append("  <url>\n"
                   f"    <loc>{html.escape(loc)}</loc>\n"
                   f"    <lastmod>{lastmod}</lastmod>\n"
                   f"    <changefreq>{freq}</changefreq>\n"
                   f"    <priority>{priority}</priority>\n"
                   "  </url>\n")
    out.append("</urlset>\n")
    return "".join(out)


# ---------------------------------------------------------------------------
# 6. 실행
# ---------------------------------------------------------------------------


def main(argv: list[str]) -> int:
    here = Path(__file__).resolve().parent
    ap = argparse.ArgumentParser(description="시선마루 기사별 공유·검색 페이지 생성 (OG + 정적 본문 + JSON-LD)")
    ap.add_argument("--root", default=str(here.parent), help="저장소 루트 (기본: scripts 의 한 단계 위)")
    ap.add_argument("--site", default=SITE_DEFAULT, help=f"사이트 주소 (기본 {SITE_DEFAULT})")
    ap.add_argument("--check", action="store_true", help="파일을 쓰지 않고 최신 여부만 확인")
    ap.add_argument("--prune", action="store_true", help="ARTICLES 에 없는 기사의 옛 폴더 삭제")
    ap.add_argument("--no-sitemap", action="store_true", help="sitemap.xml 은 건드리지 않음")
    ap.add_argument("--quiet", action="store_true", help="결과 표를 간단히")
    args = ap.parse_args(argv)

    root = Path(args.root).resolve()
    site = args.site.rstrip("/")
    app_js = root / "app.js"
    if not app_js.exists():
        print(f"✗ app.js 가 없습니다: {app_js}", file=sys.stderr)
        return 2

    articles, rendered = load_all(app_js)
    if not articles:
        print("✗ ARTICLES 에서 기사를 하나도 읽지 못했습니다.", file=sys.stderr)
        return 2
    if not rendered:
        print("! 본문을 함수로 만드는 기사의 정적 본문이 비어 있습니다 — `pip install quickjs` 뒤 다시 실행하세요.",
              file=sys.stderr)

    out_dir = root / "article"
    rows: list[tuple[str, str, str, str]] = []
    missing: list[str] = []
    changed: list[str] = []
    skipped_dup: set[str] = set()
    no_src: list[str] = []
    empty_body: list[str] = []

    for article in articles:
        aid = article["id"]
        if aid in skipped_dup:
            print(f"! 기사 id 가 중복됩니다: {aid} (뒤엣것 무시)", file=sys.stderr)
            continue
        skipped_dup.add(aid)

        img_path = image_of(article)
        if img_path and not re.match(r"^https?://", img_path):
            local = root / img_path.lstrip("./")
            if not local.exists():
                missing.append(f"{aid}: {img_path}")
            elif img_path.lower().endswith(".svg"):
                print(f"! {aid}: 대표 사진이 SVG({img_path}) — 카톡·SNS 미리보기에 안 나올 수 있습니다. "
                      f"PNG/JPG 로 만들어 ogImage 로 지정하세요.", file=sys.stderr)

        is_col = article.get("cat") == "column" or bool(article.get("isColumn"))
        if not body_html(article).strip() and not is_col:
            empty_body.append(aid)

        if not sources_of(article) and not is_col:
            no_src.append(aid)

        page = build_page(article, site, root)
        dest = out_dir / aid / "index.html"
        old = dest.read_text(encoding="utf-8") if dest.exists() else None
        if old != page:
            changed.append(aid)
            if not args.check:
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_text(page, encoding="utf-8")

        desc = description_of(article)
        rows.append((aid, plain(article.get("title")), image_of(article),
                     f"{len(sources_of(article))}개 출처", desc[:52] + ("…" if len(desc) > 52 else "")))

    sitemap_path = root / "sitemap.xml"
    sitemap = build_sitemap(articles, site)
    sitemap_changed = False
    if not args.no_sitemap:
        old_map = sitemap_path.read_text(encoding="utf-8") if sitemap_path.exists() else None
        sitemap_changed = old_map != sitemap
        if sitemap_changed and not args.check:
            sitemap_path.write_text(sitemap, encoding="utf-8")

    if args.prune and not args.check:
        alive = {a["id"] for a in articles}
        if out_dir.exists():
            for child in sorted(out_dir.iterdir()):
                if child.is_dir() and child.name not in alive:
                    import shutil
                    shutil.rmtree(child)
                    print(f"- 옛 폴더 삭제: article/{child.name}/")

    if not args.quiet:
        print(f"시선마루 기사 공유·검색 페이지 — {len(rows)}편 (사이트: {site})")
        print("-" * 92)
        for aid, title, image, src, desc in rows:
            print(f"· {aid}  [{src}]")
            print(f"    제목: {title}")
            print(f"    사진: {image or '(없음 — 기본 커버 사용)'}")
            print(f"    설명: {desc}")
        print("-" * 92)

    verb = "확인" if args.check else "생성"
    if changed:
        print(f"{verb} 완료: 기사 페이지 {len(changed)}편이 바뀌었습니다 → {', '.join(changed)}")
    else:
        print(f"{verb} 완료: 모든 기사 페이지가 이미 최신입니다.")
    if not args.no_sitemap:
        print(f"sitemap.xml {'갱신됨' if sitemap_changed else '그대로'} — 모두 {len(articles)}편 기사 주소 포함")
    if no_src:
        print("! 출처 링크가 없는 정보성 기사: " + ", ".join(no_src), file=sys.stderr)
    if empty_body:
        print("! 정적 본문이 비어 있는 기사: " + ", ".join(empty_body), file=sys.stderr)

    if missing:
        print("\n✗ 대표 사진 파일이 저장소에 없습니다:", file=sys.stderr)
        for item in missing:
            print(f"    - {item}", file=sys.stderr)
        print("  사진을 assets/ 에 올리거나 ARTICLES 의 photo/card 경로를 고친 뒤 다시 실행하세요.", file=sys.stderr)
        return 1

    if args.check and (changed or sitemap_changed):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
