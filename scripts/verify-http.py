"""Smoke-test a running ZX production build using only Python's standard library."""
import hashlib
import json
import os
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ORIGIN = os.environ.get("ZX_VERIFY_ORIGIN", "http://localhost:3000").rstrip("/")


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.lang = None
        self.links = []
        self.canonical = None
        self.media = 0
        self.hidden_depth = 0
        self.text = []
        self.feed(html)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "a":
            self.links.append(attrs)
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href")
        if tag in ("video", "iframe", "img"):
            self.media += 1
        if tag in ("script", "style"):
            self.hidden_depth += 1

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.hidden_depth -= 1

    def handle_data(self, data):
        if not self.hidden_depth:
            self.text.append(data)


def request(path, headers=None):
    try:
        response = urllib.request.urlopen(
            urllib.request.Request(ORIGIN + path, headers=headers or {}), timeout=20
        )
    except urllib.error.HTTPError as error:
        response = error
    with response:
        return response.status, response.headers, response.read(), response.url


checked = []
for locale in ("zh", "en"):
    paths = ["", "/research", "/career", "/contact", "/blog"]
    index_status, _, index_body, _ = request(f"/{locale}/blog")
    assert index_status == 200
    index = Page(index_body.decode())
    posts = sorted({a["href"] for a in index.links if a.get("href", "").startswith(f"/{locale}/blog/")})
    assert len(posts) == 5, posts
    for path in [f"/{locale}{suffix}" for suffix in paths] + posts:
        status, _, body, _ = request(path)
        assert status == 200, (path, status)
        page = Page(body.decode())
        assert page.lang == ("zh-CN" if locale == "zh" else "en"), path
        assert page.canonical == ORIGIN + path, (path, page.canonical)
        text = " ".join(page.text)
        for foreign in ("AnxForever", "chanhdai.com", "anx-portfolio"):
            assert foreign not in text, (path, foreign)
        for link in page.links:
            assert not link.get("href", "").endswith(".docx"), (path, link)
            if link.get("target") == "_blank":
                assert {"noopener", "noreferrer"} <= set(link.get("rel", "").split()), (path, link)
        assert page.media == 0, (path, page.media)
        checked.append(path)

for path in ("/zh/missing.page", "/en/craft", "/cv.docx", "/craft.md", "/bookmarks.md"):
    status, _, body, _ = request(path, {"Accept-Language": "zh-CN"})
    assert status == 404 and body, (path, status)
status, headers, body, _ = request("/ZX-CV.pdf")
assert status == 200 and "application/pdf" in headers.get("Content-Type", "")
assert hashlib.sha256(body).hexdigest() == "dd56c03678b6d052fc403581e84c12255aaafe88430f57c0758648bb2c8418cb"
_, _, sitemap, _ = request("/sitemap.xml")
urls = ET.fromstring(sitemap).findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url")
assert len(urls) == 20
_, _, robots, _ = request("/robots.txt")
assert b"/craft.md" not in robots and b"/bookmarks.md" not in robots
_, _, _, final_url = request("/research?keep=1", {"Cookie": "zx_locale=zh", "Accept-Language": "en"})
assert "/zh/research?keep=1" in final_url
report = {"date": "2026-12-03", "origin": ORIGIN, "html_routes": checked, "checks": ["SSR language and canonical", "20 public HTML routes", "safe external links", "no DOCX entry", "no page media", "localized and inactive 404", "PDF content type and supplied hash", "20 sitemap URLs", "inactive mirrors absent from robots", "saved-language redirect keeps query"]}
if os.environ.get("ZX_VERIFY_REPORT"):
    Path(os.environ["ZX_VERIFY_REPORT"]).write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(report, ensure_ascii=False, indent=2))
