#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
시선마루 — 기사별 공유 페이지(OG 미리보기) 생성기
=================================================

`app.js` 의 ARTICLES 배열을 읽어, 기사마다 정적 HTML 한 장을 만듭니다.

    <id>/index.html   →   https://siseonmaru.com/article/<id>/

카톡·SNS 크롤러는 자바스크립트를 실행하지 않고 <head> 의 OG 태그만 읽습니다.
그래서 이 페이지의 <head> 에 그 기사 자체의 제목·부제·대표 사진을 넣어 두면,
링크를 붙였을 때 기사마다 다른 미리보기 카드가 뜹니다.
사람이 브라우저로 열면 곧바로 본문(/#/article/<id>)으로 넘어갑니다.

사용법 (저장소 루트 기준)
------------------------
    python3 scripts/generate-article-share-pages.py

새 기사를 app.js 의 ARTICLES 에 추가한 뒤 위 한 줄만 실행하면
모든 기사의 공유 페이지가 한꺼번에 다시 만들어집니다.
(기존 기사 페이지도 함께 갱신되므로, 제목·사진을 고쳤을 때도 같은 명령을 씁니다.)

자주 쓰는 옵션
--------------
    --check      파일을 쓰지 않고, 지금 저장된 페이지가 최신인지만 확인 (다르면 종료코드 1)
    --prune      ARTICLES 에서 빠진 기사의 옛 폴더(article/<id>/)를 지움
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
# 3. 페이지 한 장 만들기
# ---------------------------------------------------------------------------

PAGE = """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · 시선마루</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{share_url}"/>
<meta property="og:type" content="article"/>
<meta property="og:site_name" content="{site_name}"/>
<meta property="og:locale" content="ko_KR"/>
<meta property="og:title" content="{title}"/>
<meta property="og:description" content="{desc}"/>
<meta property="og:image" content="{image}"/>
<meta property="og:image:alt" content="{image_alt}"/>
<meta property="og:url" content="{share_url}"/>
<meta property="article:published_time" content="{published}"/>
<meta property="article:section" content="{section}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="{title}"/>
<meta name="twitter:description" content="{desc}"/>
<meta name="twitter:image" content="{image}"/>
<meta name="twitter:image:alt" content="{image_alt}"/>
<meta http-equiv="refresh" content="0;url={target}"/>
<link rel="icon" href="{site}/assets/favicon.svg" type="image/svg+xml"/>
<style>
  :root {{ color-scheme: light; }}
  * {{ box-sizing: border-box; }}
  body {{ margin: 0; background: #f7f4ef; color: #241f1c;
        font-family: "Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }}
  .card {{ max-width: 640px; margin: 0 auto; padding: 40px 22px 64px; }}
  .kicker {{ margin: 0 0 14px; color: #E0553F; font-size: 13px; font-weight: 700; letter-spacing: .08em; }}
  .thumb {{ display: block; width: 100%; height: auto; border-radius: 14px; margin: 0 0 22px; background: #eae4db; }}
  h1 {{ margin: 0 0 12px; font-size: 26px; line-height: 1.4; letter-spacing: -.02em; }}
  .dek {{ margin: 0 0 18px; font-size: 16px; line-height: 1.7; color: #5d544d; }}
  .meta {{ margin: 0 0 26px; font-size: 13px; color: #8a7f76; }}
  .go {{ display: inline-block; padding: 12px 22px; border-radius: 999px; background: #E0553F; color: #fff;
        font-size: 15px; font-weight: 700; text-decoration: none; }}
  .note {{ margin: 22px 0 0; font-size: 13px; color: #8a7f76; line-height: 1.6; }}
</style>
<script>location.replace({target_js});</script>
</head>
<body>
<main class="card">
  <p class="kicker">{section}{subtag_line}</p>
  <img class="thumb" src="{image}" alt="{image_alt}"{img_size}/>
  <h1>{title}</h1>
  <p class="dek">{desc}</p>
  <p class="meta">{date_label} · 시선마루</p>
  <a class="go" href="{target}">기사 읽기</a>
  <p class="note">잠시 뒤 기사 본문으로 이동합니다. 화면이 그대로면 위의 &lsquo;기사 읽기&rsquo;를 눌러 주세요.</p>
</main>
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


def build_page(article: dict, site: str, root: Path) -> str:
    aid = article["id"]
    title = plain(article.get("title")) or "시선마루"
    desc = description_of(article) or plain(article.get("subtag"))
    img_path = image_of(article)
    image = to_url(img_path, site) if img_path else f"{site}/assets/maru-kkachi-cover.jpg"
    image_alt = plain(article.get("alt")) or title
    share_url = f"{site}/article/{aid}/"
    target = f"{site}/#/article/{aid}"
    date = (article.get("date") or "").strip()
    published = f"{date}T09:00:00+09:00" if date else ""
    section = article.get("catLabel") or ""
    subtag = article.get("subtag") or ""
    subtag_line = f" · {subtag}" if subtag else ""
    date_label = article.get("dateLabel") or date.replace("-", ". ")

    return PAGE.format(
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
        date_label=html.escape(date_label, quote=True),
        img_size=image_size(img_path, root),
    )


# ---------------------------------------------------------------------------
# 4. 실행
# ---------------------------------------------------------------------------


def main(argv: list[str]) -> int:
    here = Path(__file__).resolve().parent
    ap = argparse.ArgumentParser(description="시선마루 기사별 공유 페이지(OG 미리보기) 생성")
    ap.add_argument("--root", default=str(here.parent), help="저장소 루트 (기본: scripts 의 한 단계 위)")
    ap.add_argument("--site", default=SITE_DEFAULT, help=f"사이트 주소 (기본 {SITE_DEFAULT})")
    ap.add_argument("--check", action="store_true", help="파일을 쓰지 않고 최신 여부만 확인")
    ap.add_argument("--prune", action="store_true", help="ARTICLES 에 없는 기사의 옛 폴더 삭제")
    ap.add_argument("--quiet", action="store_true", help="결과 표를 간단히")
    args = ap.parse_args(argv)

    root = Path(args.root).resolve()
    site = args.site.rstrip("/")
    app_js = root / "app.js"
    if not app_js.exists():
        print(f"✗ app.js 가 없습니다: {app_js}", file=sys.stderr)
        return 2

    articles = load_articles(app_js)
    if not articles:
        print("✗ ARTICLES 에서 기사를 하나도 읽지 못했습니다.", file=sys.stderr)
        return 2

    out_dir = root / "article"
    rows: list[tuple[str, str, str, str]] = []
    missing: list[str] = []
    changed: list[str] = []
    skipped_dup: set[str] = set()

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

        page = build_page(article, site, root)
        dest = out_dir / aid / "index.html"
        old = dest.read_text(encoding="utf-8") if dest.exists() else None
        status = "갱신" if old is not None and old != page else ("신규" if old is None else "그대로")
        if old != page:
            changed.append(aid)
            if not args.check:
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_text(page, encoding="utf-8")

        desc = description_of(article)
        rows.append((aid, plain(article.get("title")), image_of(article), desc[:60] + ("…" if len(desc) > 60 else "")))

    if args.prune and not args.check:
        alive = {a["id"] for a in articles}
        if out_dir.exists():
            for child in sorted(out_dir.iterdir()):
                if child.is_dir() and child.name not in alive:
                    import shutil
                    shutil.rmtree(child)
                    print(f"- 옛 폴더 삭제: article/{child.name}/")

    if not args.quiet:
        print(f"시선마루 기사 공유 페이지 — {len(rows)}편 (사이트: {site})")
        print("-" * 96)
        for aid, title, image, desc in rows:
            print(f"· {aid}")
            print(f"    제목: {title}")
            print(f"    사진: {image or '(없음 — 기본 커버 사용)'}")
            print(f"    설명: {desc}")
        print("-" * 96)

    verb = "확인" if args.check else "생성"
    if changed:
        print(f"{verb} 완료: {len(changed)}편이 바뀌었습니다 → {', '.join(changed)}")
    else:
        print(f"{verb} 완료: 모든 기사 페이지가 이미 최신입니다.")

    if missing:
        print("\n✗ 대표 사진 파일이 저장소에 없습니다:", file=sys.stderr)
        for item in missing:
            print(f"    - {item}", file=sys.stderr)
        print("  사진을 assets/ 에 올리거나 ARTICLES 의 photo/card 경로를 고친 뒤 다시 실행하세요.", file=sys.stderr)
        return 1

    if args.check and changed:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
