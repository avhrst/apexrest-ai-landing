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
WORKSHOP_PAIR = ("rest-workshop/index.html", "uk/rest-workshop/index.html")
PAGES = ["index.html", "uk/index.html", "404.html", "brand/social/en.html", "brand/social/uk.html", *ARTICLE_PAIR, *WORKSHOP_PAIR]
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
        elif "#" in value and path.endswith(".html"):
            fragment = value.partition("#")[2]
            if fragment and read(path).count(f' id="{fragment}"') != 1:
                failures.append(f"{page}: unknown or ambiguous fragment {value}")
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


def check_workshop(home, page, lang):
    path = "/" + os.path.dirname(page) + "/"
    link = f'href="{path}"'
    source = "https://github.com/apexrest-dev/apex-rest-app"
    ribbon = read(home).partition('id="rest-workshop"')[2].partition("</aside>")[0]
    if link not in ribbon or f'href="{source}"' not in ribbon:
        failures.append(f"{home}: missing REST Workshop announcement or source link")
    html = read(page)
    if f'<link rel="canonical" href="https://apex.rest{path}">' not in html or link not in html:
        failures.append(f"{page}: check canonical and language switch")
    for route in WORKSHOP_PAIR:
        if f'href="/{os.path.dirname(route)}/"' not in html:
            failures.append(f"{page}: missing workshop language link for {route}")
    if f"https://apex.rest{path}</loc>" not in read("sitemap.xml"):
        failures.append(f"{page}: missing workshop sitemap URL")
    player = re.search(r"<video\b[^>]*>", html)
    required = ('controls', 'playsinline', 'preload="none"', 'src="/assets/video/rest-workshop-en.mp4"',
                'poster="/assets/rest-workshop/poster.jpg"')
    if not player or "autoplay" in player[0] or not all(item in player[0] for item in required):
        failures.append(f"{page}: check REST Workshop controls, preload and media")
    for code in ("en", "uk"):
        file = f"assets/rest-workshop/{code}.vtt"
        if not re.search(rf'<track [^>]*src="/{file}"[^>]*srclang="{code}"', html):
            failures.append(f"{page}: missing {code} text track")
        if not os.path.isfile(os.path.join(ROOT, file)) or not read(file).startswith("WEBVTT"):
            failures.append(f"{page}: invalid captions at {file}")
    if 'srclang="uk" label="Українська" default' not in html and lang == "uk":
        failures.append(f"{page}: enable Ukrainian subtitles by default")
    if f'content="https://apex.rest/assets/rest-workshop/share-{lang}.jpg"' not in html:
        failures.append(f"{page}: check social image language")
    if not os.path.isfile(os.path.join(ROOT, f"assets/rest-workshop/share-{lang}.jpg")):
        failures.append(f"{page}: missing REST Workshop social image")


def software_version(page):
    match = re.search(r'"softwareVersion":\s*"([^"]+)"', read(page))
    return match.group(1) if match else None


def check_release(page):
    html = read(page)
    version = software_version(page)
    # Cloudflare otherwise treats package@version as an email address and hides it without JS.
    if not re.search(r'<code><!--email_off-->apexrest@[0-9.]+<!--/email_off--></code>', html):
        failures.append(f"{page}: keep the npm package name readable without JavaScript")
    if not version or f" · {version}</span>" not in html or f"APEXREST {version} / " not in html:
        failures.append(f"{page}: release heading, install version and softwareVersion must match")
    if not version:
        return
    fragment = "release-" + "-".join(version.split(".")[:2])
    if f'href="#{fragment}"' not in html or f'id="{fragment}"' not in html:
        failures.append(f"{page}: missing {version} release link or section")
    release = html.partition(f'id="{fragment}"')[2].partition('</section>')[0]
    canonical = re.search(r'<link rel="canonical" href="([^"]+)"', html)
    if not canonical or f'"releaseNotes": "{canonical[1]}#{fragment}"' not in html:
        failures.append(f"{page}: structured release URL must use the localized homepage")
    for marker in ('TypeSafe Jev', 'https://apexrest-dev.github.io/apexrest/jev/',
                   'TYPESAFE_API_KEY', 'decisionApi', 'apexrest-jev-en-4x5.mp4'):
        if marker not in release:
            failures.append(f"{page}: missing Jev reference {marker}")
    example = re.search(r'<pre><code id="decision-api">(.*?)</code></pre>', release, re.S)
    try:
        config = json.loads(example[1]) if example else None
    except json.JSONDecodeError:
        config = None
    if config != {"provider": "typesafe", "enabled": True, "envFile": ".env.typesafe.local",
                  "allowScreenshots": False}:
        failures.append(f"{page}: expected a text-only Jev configuration with a private env file")
    if re.search(r"apikey_[A-Za-z0-9_-]+|TYPESAFE_API_KEY\s*=", html):
        failures.append(f"{page}: do not publish API credentials")
    benchmark = html.partition('id="stat-title"')[2].partition('</aside>')[0]
    if 'id="release-3-1"' not in html or not all(item in benchmark for item in
            ('OpenAI Decisions', '52%', 'Home Finance', '11:00', '5:14', '#home-finance-qualification-2026-11-17')):
        failures.append(f"{page}: preserve the earlier release link and separate Home Finance attribution")
    controls = re.findall(r'<input [^>]*name="chart" id="chart-(\w+)" aria-controls="plot-\1"( checked)?>', html)
    if controls != [("bar", " checked"), ("line", ""), ("donut", "")]:
        failures.append(f"{page}: verify chart settings and the default example")
    styles = read("assets/css/site.css")
    for key, _ in controls:
        plot = html.partition(f'id="plot-{key}"')[2].partition('</div>')[0]
        if (f'for="chart-{key}"' not in html or f'plot-{key}.svg"' not in plot
                or f'chartType<span> = </span>{key}</code>' not in plot
                or not re.search(r"<p>[^<]+</p>", plot)
                or f"#chart-{key}:checked ~ .plot-canvas #plot-{key}" not in styles):
            failures.append(f"{page}: incomplete chart example for {key}")
    return controls, config


def check_local():
    ids = {page: check_page(page) for page in PAGES}
    english, ukrainian = LANGUAGE_PAIR
    if check_release(english) != check_release(ukrainian):
        failures.append("EN/UK Jev examples differ")
    if check_overview(english, "en") != check_overview(ukrainian, "uk"):
        failures.append("EN/UK overview chapter mismatch")
    if ids[english] != ids[ukrainian]:
        failures.append(f"EN/UK id mismatch: {sorted(ids[english] ^ ids[ukrainian])}")
    if ids[WORKSHOP_PAIR[0]] != ids[WORKSHOP_PAIR[1]]:
        failures.append("REST Workshop EN/UK id mismatch")
    for home, page, lang in zip(LANGUAGE_PAIR, WORKSHOP_PAIR, ("en", "uk")):
        check_workshop(home, page, lang)
    if ids[ARTICLE_PAIR[0]] != ids[ARTICLE_PAIR[1]]:
        failures.append(f"article EN/UK id mismatch: {sorted(ids[ARTICLE_PAIR[0]] ^ ids[ARTICLE_PAIR[1]])}")
    if read(ARTICLE_PAIR[0]).count("<img") != read(ARTICLE_PAIR[1]).count("<img"):
        failures.append("article EN/UK image count mismatch")
    if software_version(english) != software_version(ukrainian):
        failures.append("EN/UK softwareVersion mismatch")
    for page in LANGUAGE_PAIR:
        html = read(page)
        if not all(token in html for token in ("assets/js/stack.js", "assets/showcase/stack.webp",
                                               "data-pause=", "data-play=")):
            failures.append(f"{page}: missing database renderer, fallback or motion labels")
    for stylesheet in ("assets/css/site.css", "assets/css/workshop.css", "assets/css/article.css", "assets/fonts/fonts.css", "brand/brandbook.css"):
        css = read(stylesheet)
        if css.count("{") != css.count("}"):
            failures.append(f"{stylesheet}: unbalanced braces")
        for target in re.findall(r"""url\(["']?([^"')]+)""", css):
            if re.match(r"[a-z][a-z0-9+.-]*:|#", target):
                continue
            path = os.path.join(ROOT, os.path.dirname(stylesheet), re.split(r"[#?]", target)[0])
            if not os.path.isfile(path):
                failures.append(f"{stylesheet}: missing asset {target}")
    for path in ("sitemap.xml", "assets/showcase/circuit.svg", "assets/showcase/plotter.svg",
                 "assets/showcase/plot-bar.svg", "assets/showcase/plot-line.svg", "assets/showcase/plot-donut.svg"):
        try:
            xml.dom.minidom.parseString(read(path))
        except Exception as error:  # noqa: BLE001 - report any parse failure
            failures.append(f"{path}: {error}")


def fetch(url, method="GET"):
    request = urllib.request.Request(url, method=method, headers={"User-Agent": "apexrest-site-check"})
    return urllib.request.urlopen(request, timeout=20)


def check_external():
    links = set()
    for page in LANGUAGE_PAIR + ARTICLE_PAIR + WORKSHOP_PAIR + ("404.html",):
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
