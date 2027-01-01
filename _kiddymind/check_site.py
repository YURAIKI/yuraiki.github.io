"""Validate indexable pages against localized copy and their visible public content."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://" + (ROOT / "CNAME").read_text(encoding="utf-8").strip()
COPY = json.loads((ROOT / "_kiddymind/copy.json").read_text(encoding="utf-8"))
ROUTES = {tag: "apps/kiddymind/" + ("" if tag == "ko" else tag.lower() + "/") for tag in COPY}
ANCHORS = ["modes", "pages", "free", "photos", "games", "audio"]
HAMMER = json.loads((ROOT / "_hammer/copy.json").read_text(encoding="utf-8"))
HAMMER_ROUTES = {tag: "games/smash-your-way-up/" + ("" if tag == "ko" else tag.lower() + "/") for tag in HAMMER}
HAMMER_ANCHORS = [f"answer-{i}" for i in range(1, 6)]
GUIDES = {"vidlens": ("vidlens", 8), "smart-glasses-scanner": ("scanbluetooth", 7)}
POLICIES = ["parent-guide.html", "contact.html", "privacy.html", "terms.html", "refund.html",
            "child-safety.html", "data-deletion.html", "apps/smart-glasses-scanner/privacy.html",
            "apps/smart-glasses-scanner/terms.html"] + [
    f"apps/vidlens/{tag}/{name}.html" for tag in ("ko", "en")
    for name in ("privacy", "terms", "refund", "data-deletion")
]


class Page(HTMLParser):
    """Collect metadata, visible FAQ text, and links without requiring a browser."""

    def __init__(self, path):
        """Parse one UTF-8 page and retain its source path for local link resolution."""
        super().__init__(convert_charrefs=True)
        self.path = path
        self.lang = None
        self.title = ""
        self.h1 = 0
        self.meta = {}
        self.canonical = []
        self.alternates = {}
        self.ids = set()
        self.links = []
        self.graphs = []
        self.faq = {}
        self.text = []
        self._title = False
        self._json = False
        self._buffer = ""
        self._detail = None
        self._faq_part = None
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        """Track only the elements needed for content and discovery invariants."""
        attrs = dict(attrs)
        if attrs.get("id"):
            assert attrs["id"] not in self.ids, f"Duplicate HTML ID: {self.path}: {attrs['id']}"
            self.ids.add(attrs["id"])
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "title":
            self._title = True
        if tag == "h1":
            self.h1 += 1
        if tag == "meta":
            key = attrs.get("name", attrs.get("property"))
            self.meta.setdefault(key, []).append(attrs.get("content", ""))
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical.append(attrs["href"])
        if tag == "link" and attrs.get("rel") == "alternate":
            self.alternates[attrs["hreflang"]] = attrs["href"]
        if tag in ("a", "link") and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag in ("img", "script", "source") and attrs.get("src"):
            self.links.append(attrs["src"])
        if tag == "video" and attrs.get("poster"):
            self.links.append(attrs["poster"])
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self._json = True
            self._buffer = ""
        if tag == "details" and attrs.get("id"):
            self._detail = attrs["id"]
            self.faq[self._detail] = {"question": "", "answer": ""}
        if self._detail and tag in ("summary", "p"):
            self._faq_part = "question" if tag == "summary" else "answer"

    def handle_data(self, data):
        """Keep JSON separate from user-visible text and collect complete FAQ answers."""
        if self._title:
            self.title += data
        if self._json:
            self._buffer += data
            return
        self.text.append(data)
        if self._detail and self._faq_part:
            self.faq[self._detail][self._faq_part] += data

    def handle_endtag(self, tag):
        """Finish structured-data blocks and reset FAQ capture at element boundaries."""
        if tag == "title":
            self._title = False
        if tag == "script" and self._json:
            self.graphs.append(json.loads(self._buffer))
            self._json = False
        if tag in ("summary", "p"):
            self._faq_part = None
        if tag == "details":
            self._detail = None

    def nodes(self):
        """Return linked entities keyed by their stable public identifier."""
        return {node["@id"]: node for graph in self.graphs for node in graph.get("@graph", [])}


VIDLENS_LANGS = ("ko", "en", "de", "fr", "fr-CA", "es", "es-US", "es-419", "it")
VIDLENS_TASKS = ("pdf-editor", "document-scanner", "image-to-text", "video-to-text", "subtitle-to-srt", "searchable-pdf")


def vidlens_links(slug):
    """Map each task to its own regional language cluster."""
    urls = {tag: SITE + "/apps/vidlens/" + ("" if tag == "ko" else tag.lower() + "/") + slug for tag in VIDLENS_LANGS}
    return {**urls, "x-default": urls["en"]}


def validate_vidlens():
    """Check localized task links, page identity, visible answers and referral targets."""
    paths = []
    extra_answers = 0
    for tag in VIDLENS_LANGS:
        parent = vidlens_links("")[tag]
        for slug in [""] + [task + "/" for task in VIDLENS_TASKS]:
            url = vidlens_links(slug)[tag]
            path = url.removeprefix(SITE + "/")
            page = Page(ROOT / path / "index.html")
            assert page.lang == tag and page.h1 == 1 and page.title, path
            assert page.canonical == page.meta["og:url"] == [url], path
            assert page.alternates == vidlens_links(slug), path
            assert page.meta["description"] == page.meta["og:description"], path
            assert page.meta["description"][0] in page.text and page.meta["og:title"] == [page.title], path
            assert any(link.startswith("https://play.google.com/store/apps/details?id=com.yuraiki.vidlens&") for link in page.links), path
            assert "https://cloud.google.com/translate" in page.links, path
            nodes = page.nodes()
            assert nodes[url+"#trail"]["itemListElement"][-1]["item"] == url, path
            answers = nodes[url+"#faq"]["mainEntity"]
            assert len(answers) == len(page.faq) > 0, path
            for question in answers:
                anchor = urlsplit(question["url"]).fragment
                assert page.faq[anchor] == {"question": question["name"], "answer": question["acceptedAnswer"]["text"]}, path
            if not slug:
                assert all(urlsplit(parent).path + task + "/" in page.links for task in VIDLENS_TASKS), path
            if slug or tag not in ("ko", "en"):
                validate_local_links(page)
                paths.append(path)
                extra_answers += len(answers)
    return paths, extra_answers


def validate_local_links(page):
    """Reject missing local assets, pages, and cross-page fragment destinations."""
    page_url = SITE + "/" + page.path.relative_to(ROOT).as_posix()
    for link in page.links:
        absolute = urlsplit(urljoin(page_url, link))
        if absolute.scheme not in ("http", "https") or absolute.netloc != urlsplit(SITE).netloc:
            continue
        target = (ROOT / unquote(absolute.path).lstrip("/")).resolve()
        assert target.is_relative_to(ROOT.resolve()), (page.path, link)
        if target.is_dir():
            target /= "index.html"
        assert target.is_file(), f"Missing local target: {page.path}: {link}"
        if absolute.fragment and target.suffix == ".html":
            ids = page.ids if target == page.path.resolve() else Page(target).ids
            assert unquote(absolute.fragment) in ids, f"Missing fragment: {page.path}: {link}"


def validate_product(tag, path):
    """Verify localized discovery signals and exact agreement between FAQ HTML and JSON-LD."""
    page = Page(ROOT / path / "index.html")
    url = SITE + "/" + path
    text = COPY[tag]
    assert page.lang == tag and page.title == text["title"], tag
    assert page.h1 == 1 and page.canonical == [url], tag
    assert page.meta.get("description") == [text["lead"]], tag
    assert text["lead"] in page.text, f"Description not present in visible content: {tag}"
    assert page.meta.get("og:url") == [url] and page.meta.get("og:title") == [text["title"]], tag
    assert not any("noindex" in value for value in page.meta.get("robots", [])), tag
    expected = {key: SITE + "/" + route for key, route in ROUTES.items()}
    expected["x-default"] = SITE + "/" + ROUTES["en"]
    assert page.alternates == expected, f"Missing reciprocal language alternatives: {tag}"
    nodes = page.nodes()
    app_id = SITE + "/apps/kiddymind/#app"
    assert nodes[app_id]["url"] == SITE + "/apps/kiddymind/", tag
    assert nodes[app_id]["installUrl"] == "https://play.google.com/store/apps/details?id=com.yuraiki.drawing", tag
    assert "aesop" in page.ids and text["aesop"][0] in nodes[app_id]["featureList"], tag
    assert len(set(text["books"])) == 11 and all(book in page.text for book in text["books"]), tag
    web_page = nodes[url + "#page"]
    assert web_page["mainEntity"] == {"@id": app_id}, tag
    assert web_page["hasPart"] == {"@id": url + "#faq"}, tag
    assert web_page["isPartOf"] == {"@id": SITE + "/#website"}, tag
    questions = nodes[url + "#faq"]["mainEntity"]
    assert len(questions) == len(ANCHORS) == len(text["faq"]) == len(page.faq), tag
    for anchor, question, (expected_question, expected_answer) in zip(ANCHORS, questions, text["faq"]):
        assert page.faq[anchor] == {"question": expected_question, "answer": expected_answer}, (tag, anchor)
        assert question["name"] == expected_question, (tag, anchor)
        assert question["acceptedAnswer"]["text"] == expected_answer, (tag, anchor)
        assert question["url"] == url + "#" + anchor, (tag, anchor)
    for asset in [nodes[app_id]["image"], *nodes[app_id]["screenshot"]]:
        assert (ROOT / urlsplit(asset).path.lstrip("/")).is_file(), asset
    validate_local_links(page)
    return len(questions)


def validate_hammer(tag, path):
    """Require matching localized answers, an accessible game preview and the correct store destination."""
    page = Page(ROOT / path / "index.html")
    url = SITE + "/" + path
    text = HAMMER[tag]
    assert page.lang == tag and page.title == text["title"] and page.h1 == 1, tag
    assert page.canonical == [url] and page.meta["og:url"] == [url], tag
    assert page.meta["description"] == page.meta["og:description"] == [text["desc"]], tag
    assert page.meta["og:title"] == [page.title] and text["lead"] in page.text, tag
    assert not any("noindex" in value for value in page.meta.get("robots", [])), tag
    expected = {key: SITE + "/" + route for key, route in HAMMER_ROUTES.items()}
    expected["x-default"] = expected["en"]
    assert page.alternates == expected, tag
    nodes = page.nodes()
    app_id = SITE + "/games/smash-your-way-up/#app"
    app = nodes[app_id]
    assert app["installUrl"] == app["sameAs"] == "https://play.google.com/store/apps/details?id=com.yuraiki.hammer", tag
    assert nodes[url + "#page"]["mainEntity"] == {"@id": app_id}, tag
    assert nodes[url + "#page"]["isPartOf"] == {"@id": SITE + "/#website"}, tag
    assert page.meta["og:image"] == [nodes[url + "#cover"]["url"]], tag
    page.links.extend([app["image"], app["screenshot"], *page.meta["og:image"]])
    store = [parse_qs(urlsplit(link).query) for link in page.links if link.startswith("https://play.google.com/")]
    assert len(store) == 3 and all(q["id"] == ["com.yuraiki.hammer"] for q in store), tag
    assert all(q["utm_campaign"] == ["hammer_" + tag.lower()] for q in store), tag
    questions = nodes[url + "#faq"]["hasPart"]
    assert len(questions) == len(HAMMER_ANCHORS) == len(page.faq) == len(text["qa"]), tag
    for anchor, question, (name, answer) in zip(HAMMER_ANCHORS, questions, text["qa"]):
        assert page.faq[anchor] == {"question": name, "answer": answer}, (tag, anchor)
        assert question["name"] == name and question["acceptedAnswer"]["text"] == answer, (tag, anchor)
        assert question["url"] == url + "#" + anchor, (tag, anchor)
    validate_local_links(page)
    return len(questions)


def validate_guide(key, tag, path):
    """Require app links, localized metadata and exact FAQ parity for the utility apps."""
    package, expected_count = GUIDES[key]
    page = Page(ROOT / path / "index.html")
    url = SITE + "/" + path
    base = SITE + "/apps/" + key + "/"
    assert page.lang == tag and page.h1 == 1 and page.title, path
    assert page.canonical == page.meta["og:url"] == [url], path
    assert page.meta["og:title"] == [page.title], path
    assert page.meta["description"] == page.meta["og:description"], path
    assert page.meta["description"][0] in page.text, path
    if key == "vidlens":
        assert page.alternates == vidlens_links(""), path
    else:
        assert page.alternates == {"ko": base, "en": base + "en/", "x-default": base + "en/"}, path
    nodes = page.nodes()
    app = nodes[base + "#app"]
    feature = "searchable-pdf" if key == "vidlens" else "magnetic"
    assert feature in page.ids and ("#tools" if key == "vidlens" else "#" + feature) in page.links, path
    if key == "vidlens":
        assert len(app["featureList"]) == 6 and all(name + " ↗" in page.text for name in app["featureList"]), path
    else:
        assert app["featureList"][0] + " ↓" in page.text, path
    assert app["description"] == page.meta["description"][0], path
    store = "https://play.google.com/store/apps/details?id=com.yuraiki." + package
    assert app["installUrl"] == app["sameAs"] == store, path
    assert app["url"] == base and app["image"] == page.meta["og:image"][0], path
    assert nodes[url + "#page"]["mainEntity"] == {"@id": base + "#app"}, path
    assert any(link.startswith(store + "&") for link in page.links), path
    questions = nodes[url + "#faq"]["mainEntity"]
    assert len(questions) == len(page.faq) == expected_count, path
    for anchor, item in zip(page.faq, questions):
        assert item["url"] == url + "#" + anchor, path
        assert page.faq[anchor] == {"question": item["name"], "answer": item["acceptedAnswer"]["text"]}, path
    validate_local_links(page)
    return len(questions)


def validate_topics():
    """Check reciprocal links, breadcrumb paths and visible answers for both languages."""
    paths = []
    for base, slug in (("apps/kiddymind/", "coloring-stories"), ("apps/vidlens/", "ocr-export"),
                       ("apps/smart-glasses-scanner/", "earbud-signal"), ("games/smash-your-way-up/", "climbing-tips")):
        locales = {lang: SITE + "/" + base + prefix + slug + "/" for lang, prefix in (("ko", ""), ("en", "en/"))}
        for lang, url in locales.items():
            path = urlsplit(url).path.lstrip("/")
            paths.append(path)
            page = Page(ROOT / path / "index.html")
            parent = Page(page.path.parent.parent / "index.html")
            assert slug + "/" in parent.links and page.lang == lang and page.h1 == 1, path
            assert page.canonical == page.meta["og:url"] == [url] and page.meta["og:title"] == [page.title], path
            assert page.alternates == {**locales, "x-default": locales["en"]}, path
            node = page.nodes()[url + "#page"]
            assert node["description"] in page.text and node["name"] in page.text, path
            assert node["about"]["@id"] == SITE + "/" + base + "#app", path
            trail = page.nodes()[node["breadcrumb"]["@id"]]["itemListElement"]
            assert [item["item"] for item in trail] == [SITE + "/", parent.canonical[0], url], path
            assert len([link for link in page.links if link.startswith("../#")]) == 3, path
            page.links.extend(page.meta["og:image"])
            validate_local_links(page)
    return paths


def main():
    """Fail the publication check if content, links, or discovery metadata are inconsistent."""
    count = sum(validate_product(tag, route) for tag, route in ROUTES.items())
    count += sum(validate_hammer(tag, route) for tag, route in HAMMER_ROUTES.items())
    guides = []
    for key in GUIDES:
        for tag in ("ko", "en"):
            path = f"apps/{key}/" + ("" if tag == "ko" else "en/")
            count += validate_guide(key, tag, path)
            guides.append(path)
    home = Page(ROOT / "index.html")
    assert home.canonical == [SITE + "/"] and home.h1 == 1
    assert home.meta["og:title"] == [home.title]
    assert home.meta["og:description"] == home.meta["description"]
    assert home.meta["og:url"] == home.canonical
    assert home.nodes()[SITE + "/#company"]["url"] == SITE + "/"
    items = home.nodes()[SITE + "/#app"]["itemListElement"]
    assert len(items) == 4
    for record, route in zip(items, [ROUTES["ko"], HAMMER_ROUTES["ko"], guides[0], guides[2]]):
        app = record["item"]
        assert app["url"] == SITE + "/" + route and route in home.links, route
        assert any(href.startswith(app["installUrl"] + "&") for href in home.links), route
    for route in ("kiddymind/#aesop", "vidlens/#searchable-pdf", "smart-glasses-scanner/#magnetic"):
        assert "apps/" + route in home.links, route
    for name in ("키디마인드", "VidLens", "블루투스 스캐너"):
        assert home.text.count(name) >= 2, name
    for name in ("이솝우화", "PDFBox", "자성 검색"):
        assert name in home.meta["description"][0] and any(name in line for line in home.text), name
    validate_local_links(home)
    for path in POLICIES:
        policy = Page(ROOT / path)
        assert policy.canonical == [SITE + "/" + path] and policy.meta["description"][0], path
        assert policy.h1 == 1, path
        if path.startswith("apps/vidlens/"):
            base = SITE + "/apps/vidlens/"
            assert all(policy.alternates[lang] == base + lang + "/" + policy.path.name
                       for lang in ("ko", "en")), path
        validate_local_links(policy)
    sitemap = ET.parse(ROOT / "sitemap.xml")
    urls = [node.text for node in sitemap.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    vidlens, additional = validate_vidlens()
    count += additional
    routes = [*ROUTES.values(), *HAMMER_ROUTES.values(), *guides, *validate_topics(), *vidlens]
    expected = {SITE + "/", *[SITE + "/" + value for value in routes + POLICIES]}
    assert set(urls) == expected and len(urls) == len(expected)
    assert f"Sitemap: {SITE}/sitemap.xml" in (ROOT / "robots.txt").read_text(encoding="utf-8")
    print(f"PASS: homepage, {len(routes)} localized pages, {count} visible FAQ answers, language links, local assets and sitemap.")


if __name__ == "__main__":
    main()
