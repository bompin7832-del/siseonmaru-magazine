#!/usr/bin/env python3
"""시선마루 RSS 2.0 피드(rss.xml) 생성기.

sitemap.xml 에 등재된 정식 공개 기사(article/<slug>/index.html) 31편의
실제 <title>, <meta name="description">, article:published_time, canonical 을 읽어
저장소 루트의 rss.xml 을 만든다. 비공개 검토 폴더(review-*)는 대상에서 제외한다.
"""
import html
import os
import re
import sys
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import format_datetime
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://siseonmaru.com/"
KST = timezone(timedelta(hours=9))

CHANNEL = {
    "title": "시선마루 · 문화예술정보지",
    "link": "https://siseonmaru.com/",
    "description": "서울·전국 공연·전시·영화·도서·여행·인터뷰를 전하는 가족 문화예술정보지 시선마루 (인터넷신문 등록 서울, 아56963)",
    "language": "ko",
}


def clean(text: str) -> str:
    """HTML 엔티티를 풀고 XML 에 못 들어가는 제어문자와 과도한 공백을 정리한다."""
    text = html.unescape(text)
    text = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def sitemap_articles():
    """sitemap.xml 의 article URL 을 등장 순서대로 돌려준다."""
    tree = ET.parse(os.path.join(ROOT, "sitemap.xml"))
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    out = []
    for url in tree.getroot().findall("s:url", ns):
        loc = (url.findtext("s:loc", "", ns) or "").strip()
        lastmod = (url.findtext("s:lastmod", "", ns) or "").strip()
        m = re.match(r"^https://siseonmaru\.com/article/([^/]+)/$", loc)
        if not m:
            continue
        slug = m.group(1)
        if slug.startswith("review-"):
            continue
        out.append((slug, loc, lastmod))
    return out


def read_article(slug, loc, lastmod):
    path = os.path.join(ROOT, "article", slug, "index.html")
    if not os.path.exists(path):
        return None
    s = open(path, encoding="utf-8").read()

    tm = re.search(r"<title[^>]*>(.*?)</title>", s, re.S)
    title = clean(tm.group(1)) if tm else slug
    dm = re.search(r'<meta name="description" content="(.*?)"', s, re.S)
    desc = clean(dm.group(1)) if dm else ""
    cm = re.search(r'<link rel="canonical" href="(.*?)"', s)
    canonical = cm.group(1).strip() if cm else loc

    pm = re.search(r'property="article:published_time" content="(.*?)"', s)
    if not pm:
        pm = re.search(r'"datePublished"\s*:\s*"(.*?)"', s)
    if pm:
        dt = datetime.fromisoformat(pm.group(1).strip())
    elif lastmod:
        dt = datetime.strptime(lastmod, "%Y-%m-%d").replace(hour=9, tzinfo=KST)
    else:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=KST)
    dt = dt.astimezone(KST)

    if not desc:
        # 요약 메타가 없을 때만 본문 첫 문단을 사용
        bm = re.search(r"<p[^>]*>(.*?)</p>", s, re.S)
        if bm:
            desc = clean(re.sub(r"<[^>]+>", "", bm.group(1)))

    return {
        "title": title,
        "link": canonical,
        "guid": canonical,
        "pub": dt,
        "description": desc,
    }


def build():
    rows = []
    for idx, (slug, loc, lastmod) in enumerate(sitemap_articles()):
        item = read_article(slug, loc, lastmod)
        if item:
            item["_i"] = idx
            rows.append(item)
    # 최신 발행일 순(동시각은 sitemap 순서 유지)
    rows.sort(key=lambda r: (-r["pub"].timestamp(), r["_i"]))

    now = datetime.now(KST).replace(microsecond=0)
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        "  <channel>",
        f"    <title>{escape(CHANNEL['title'])}</title>",
        f"    <link>{escape(CHANNEL['link'])}</link>",
        f"    <description>{escape(CHANNEL['description'])}</description>",
        f"    <language>{CHANNEL['language']}</language>",
        f"    <lastBuildDate>{format_datetime(now)}</lastBuildDate>",
        '    <atom:link href="https://siseonmaru.com/rss.xml" rel="self" type="application/rss+xml" />',
    ]
    for r in rows:
        lines += [
            "    <item>",
            f"      <title>{escape(r['title'])}</title>",
            f"      <link>{escape(r['link'])}</link>",
            f'      <guid isPermaLink="true">{escape(r["guid"])}</guid>',
            f"      <pubDate>{format_datetime(r['pub'])}</pubDate>",
            f"      <description>{escape(r['description'])}</description>",
            "    </item>",
        ]
    lines += ["  </channel>", "</rss>", ""]
    out_path = os.path.join(ROOT, "rss.xml")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    return out_path, len(rows)


def validate(path, expected):
    raw = open(path, "rb").read()
    text = raw.decode("utf-8")
    root = ET.fromstring(text)
    assert root.tag == "rss" and root.attrib.get("version") == "2.0", root.tag
    ch = root.find("channel")
    items = ch.findall("item")
    assert len(items) == expected, (len(items), expected)
    assert "review-" not in text, "비공개 review-* 항목 발견"
    links = [it.findtext("link") for it in items]
    assert len(set(links)) == len(links), "중복 link"
    prev = None
    from email.utils import parsedate_to_datetime
    for it in items:
        for tag in ("title", "link", "guid", "pubDate", "description"):
            assert it.findtext(tag) and it.findtext(tag).strip(), f"{tag} 비어 있음"
        assert it.find("guid").attrib.get("isPermaLink") == "true"
        pd = parsedate_to_datetime(it.findtext("pubDate"))
        assert pd.utcoffset() == timedelta(hours=9), it.findtext("pubDate")
        if prev is not None:
            assert pd <= prev, f"정렬 오류: {it.findtext('pubDate')}"
        prev = pd
    assert ch.find("{http://www.w3.org/2005/Atom}link").attrib.get("href") == "https://siseonmaru.com/rss.xml"
    print(f"OK: rss.xml well-formed, {len(items)} items, UTF-8, KST +0900, 최신순 정렬, review-* 0건")


if __name__ == "__main__":
    path, n = build()
    validate(path, n)
    print(path)
