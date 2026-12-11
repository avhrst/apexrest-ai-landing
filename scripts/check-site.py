#!/usr/bin/env python3
"""Static checks for the public site. Standard library only.

    python3 scripts/check-site.py             # local structure checks
    python3 scripts/check-site.py --external  # also external links, plugin source and npm versions

Exits non-zero and lists every failure.
"""
import json
import os
import re
import sys
import urllib.error
import urllib.request
import xml.dom.minidom

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARTICLE_PAIR = ("blog/replacing-1c-with-oracle-apex/index.html", "uk/blog/zamina-1c-na-oracle-apex/index.html")
PAGES = ["index.html", "uk/index.html", "404.html", "brand/social/en.html", "brand/social/uk.html", *ARTICLE_PAIR]
LANGUAGE_PAIR = ("index.html", "uk/index.html")
# These hosts reject automated requests; their links are checked by hand.
BOT_BLOCKED = ("linkedin.com", "npmjs.com")

failures = []


def read(path):
    with open(os.path.join(ROOT, path), encoding="utf-8") as handle:
        return handle.read()


def check_page(page):
    html = read(page)
    ids = re.findall(r'\sid="([^"]+)"', html)
    for duplicate in sorted({i for i in ids if ids.count(i) > 1}):
        failures.append(f"{page}: duplicate id #{duplicate}")
    for fragment in sorted(set(re.findall(r'href="#([^"]+)"', html))):
        if fragment not in ids:
            failures.append(f"{page}: fragment #{fragment} has no target")
    for attr, targets in re.findall(r'\s(aria-controls|aria-labelledby|aria-describedby|data-copy)="([^"]+)"', html):
        for target in targets.split():
            if target not in ids:
                failures.append(f"{page}: {attr} references missing #{target}")
    for value in re.findall(r'(?:href|src|poster)="([^"]+)"', html):
        target = re.split(r"[#?]", value)[0]
        if not target or re.match(r"[a-z][a-z0-9+.-]*:", target):
            continue
        path = target.lstrip("/") if target.startswith("/") else os.path.normpath(os.path.join(os.path.dirname(page), target))
        if target.endswith("/") or path in ("", "."):
            path = os.path.join(path, "index.html")
        if not os.path.exists(os.path.join(ROOT, path)):
            failures.append(f"{page}: missing local target {target}")
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            json.loads(block)
        except json.JSONDecodeError as error:
            failures.append(f"{page}: invalid JSON-LD ({error})")
    return set(ids)


def check_overview(page, language):
    html = read(page)
    path = ("" if language == "en" else "../") + f"assets/video/sketchbook-{language}"
    video = re.search(r'<video\b[^>]*\bid="overview-film"[^>]*>', html)
    required = ('controls', 'playsinline', 'preload="none"', f'poster="{path}.jpg"', f'src="{path}.mp4"')
    if not video or "autoplay" in video[0] or not all(item in video[0] for item in required):
        failures.append(f"{page}: check overview player controls, preload and localized media")
    if not re.search(rf'<a [^>]*href="{re.escape(path)}\.mp4" [^>]*\bdownload\b', html):
        failures.append(f"{page}: missing overview download")
    starts = [int(value) for value in re.findall(r'data-start="(\d+)"', html)]
    if starts != [0, 22, 32, 42, 52]:
        failures.append(f"{page}: check overview chapter times")
    for start in starts:
        if f'href="{path}.mp4#t={start}" data-start="{start}"' not in html:
            failures.append(f"{page}: broken chapter link at {start}s")
    videos = [json.loads(block) for block in re.findall(
        r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
        if '"VideoObject"' in block]
    if len(re.findall(r"<video\b", html)) != 1 or len(videos) != 1:
        failures.append(f"{page}: expected one film and one VideoObject")
    else:
        expected = f"https://apex.rest/assets/video/sketchbook-{language}"
        for key, value in {"contentUrl": expected + ".mp4", "thumbnailUrl": expected + ".jpg",
                           "inLanguage": language, "duration": "PT1M8S"}.items():
            if videos[0].get(key) != value:
                failures.append(f"{page}: check video metadata {key}")
    return starts


def software_version(page):
    match = re.search(r'"softwareVersion":\s*"([^"]+)"', read(page))
    return match.group(1) if match else None


def check_local():
    ids = {page: check_page(page) for page in PAGES}
    english, ukrainian = LANGUAGE_PAIR
    if check_overview(english, "en") != check_overview(ukrainian, "uk"):
        failures.append("EN/UK overview chapter mismatch")
    if ids[english] != ids[ukrainian]:
        failures.append(f"EN/UK id mismatch: {sorted(ids[english] ^ ids[ukrainian])}")
    if ids[ARTICLE_PAIR[0]] != ids[ARTICLE_PAIR[1]]:
        failures.append(f"article EN/UK id mismatch: {sorted(ids[ARTICLE_PAIR[0]] ^ ids[ARTICLE_PAIR[1]])}")
    if read(ARTICLE_PAIR[0]).count("<img") != read(ARTICLE_PAIR[1]).count("<img"):
        failures.append("article EN/UK image count mismatch")
    if software_version(english) != software_version(ukrainian):
        failures.append("EN/UK softwareVersion mismatch")
    for stylesheet in ("assets/css/site.css", "assets/css/article.css", "brand/brandbook.css"):
        css = read(stylesheet)
        if css.count("{") != css.count("}"):
            failures.append(f"{stylesheet}: unbalanced braces")
    try:
        xml.dom.minidom.parseString(read("sitemap.xml"))
    except Exception as error:  # noqa: BLE001 - report any parse failure
        failures.append(f"sitemap.xml: {error}")


def fetch(url, method="GET"):
    request = urllib.request.Request(url, method=method, headers={"User-Agent": "apexrest-site-check"})
    return urllib.request.urlopen(request, timeout=20)


def check_external():
    links = set()
    for page in LANGUAGE_PAIR + ARTICLE_PAIR + ("404.html",):
        links |= set(re.findall(r'href="(https://[^"]+)"', read(page)))
    for url in sorted(links):
        if any(host in url for host in BOT_BLOCKED):
            continue
        try:
            fetch(url, "HEAD").close()
        except urllib.error.HTTPError as error:
            failures.append(f"external link {error.code}: {url}")
        except urllib.error.URLError as error:
            failures.append(f"external link unreachable ({error.reason}): {url}")
    # The plugin installs from the repository, so softwareVersion follows its
    # package.json; the npm package can lag and is named separately on the page.
    try:
        with fetch("https://raw.githubusercontent.com/apexrest-dev/apexrest/main/package.json") as response:
            source = json.load(response)["version"]
        published = software_version(LANGUAGE_PAIR[0])
        if source != published:
            failures.append(f"plugin source is {source}, but the site shows {published}")
    except (urllib.error.URLError, KeyError, ValueError) as error:
        failures.append(f"plugin source version check failed: {error}")
    try:
        with fetch("https://registry.npmjs.org/apexrest") as response:
            latest = json.load(response)["dist-tags"]["latest"]
        for page in LANGUAGE_PAIR:
            if f"apexrest@{latest}" not in read(page):
                failures.append(f"{page}: does not name npm latest apexrest@{latest}")
    except (urllib.error.URLError, KeyError, ValueError) as error:
        failures.append(f"npm registry check failed: {error}")


def main():
    check_local()
    if "--external" in sys.argv[1:]:
        check_external()
    for failure in failures:
        print(f"FAIL {failure}")
    print("OK" if not failures else f"{len(failures)} failure(s)")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
