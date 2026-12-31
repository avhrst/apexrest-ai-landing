# APEXREST

Static English and Ukrainian landing pages for **APEXREST**, the open-source plugin for creating, changing and verifying Oracle APEX applications. It works in the user's current Codex or Claude Code session. People control the import scope and production release decisions.

The original APEXREST pencil-and-ruler logo sits on warm paper with graphite type and red accents. The landing pages use plain HTML, CSS and JavaScript with self-hosted assets. There is no build step.

The 3.2 hero uses native radio buttons and local SVGs to illustrate how a request maps to a chart setting. The examples work with scripts disabled and never call a model. The Jev section illustrates a relative Cards edit and includes the optional project settings. The copy button copies the configuration object only. The English Jev MP4 is linked from the upstream repository.

The import workflow pairs a circuit illustration with the three-layer database modeled in [stack.js](assets/js/stack.js). WebGL 2 animates the geometry while the illustration is visible. The motion control pauses the model and the signal paths. Reduced motion starts paused. The [static render](assets/showcase/stack.webp) is the fallback without WebGL or JavaScript.

Each homepage has one 68-second Sketchbook film. Playback starts on request. Chapter links work as native MP4 time fragments without JavaScript. The documentation section links to the APEXREST YouTube channel for more demos.

The REST Workshop ribbon opens the [English announcement](rest-workshop/) or [Ukrainian announcement](uk/rest-workshop/). Each page uses the same 28-second English film with local WebVTT tracks. The Ukrainian page enables Ukrainian subtitles by default. Playback is user-initiated. The native player, links and all screenshots work without JavaScript.

## Preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- English: <http://127.0.0.1:8000/>
- Ukrainian: <http://127.0.0.1:8000/uk/>
- REST Workshop: <http://127.0.0.1:8000/rest-workshop/> and <http://127.0.0.1:8000/uk/rest-workshop/>
- Brandbook: <http://127.0.0.1:8000/brand/brandbook.html>

The simple server above is useful for layout checks. For chapter seeking, use a static server with HTTP byte ranges for MP4.

Both language pages are complete static documents with an EN / UA switch and no automatic redirect. Their metadata, headings, product links and interactive messages remain aligned. HTML uses the standard `uk` language code; UA is the visible label. The sample mission is an illustration and executes no real imports or releases.

## Brandbook and assets

- [Brandbook PDF](brand/brandbook.pdf) — nine designed pages in Ukrainian.
- [Visual HTML brandbook](brand/brandbook.html) — editable, printable source.
- [Brand rules](brand/BRANDBOOK.md) — palette, typography, spacing, components and usage.
- [Original sources and provenance](brand/source/README.md) — all supplied files preserved with SHA-256 checksums.
- `assets/brand/` — cropped vector exports, monochrome and reversed logos, symbol and favicon.
- [Local fonts](assets/fonts/README.md) — Manrope and IBM Plex Mono, Latin/Cyrillic coverage and OFL licences.
- `brand/social/` — editable 1200 × 630 English and Ukrainian social-card sources.

The later `APEXREST-logo` folder supplies the primary identity. The earlier phonetic `apeks` mark, Oracle-related artwork and seasonal artwork remain archived references. They are not shown as partner logos or deployed as public website assets.

Regenerate logo exports with `python3 brand/tools/export_logos.py`. PDF and social-image render helpers are authoring tools only; the published site does not depend on them. See the brandbook notes for PDF rendering instructions. For social previews, run `PLAYWRIGHT_MODULE=/path/to/node_modules/playwright node brand/social/render.mjs` while the local server is running.

## Verification

The original visual redesign checks are recorded in [brand/VERIFICATION.md](brand/VERIFICATION.md). Product content refreshes, current sources and checks are recorded in [CONTENT-VERIFICATION.md](CONTENT-VERIFICATION.md).

After changes, check JavaScript syntax, XML, CSS braces, whitespace, local asset paths and unique fragment targets. Serve both languages and the 404 page, verify narrow/mobile layouts, keyboard navigation, sample mission switching, reduced motion and the no-JavaScript fallback.

```sh
node --check assets/js/site.js
node --check assets/js/stack.js
node --check assets/js/workshop.js
python3 scripts/check-site.py
git diff --check
```

`scripts/check-site.py` covers local paths, fragment targets, EN/UK ID parity, JSON-LD, CSS braces and the sitemap. Add `--external` to check product links, the plugin version on GitHub and the npm version note separately. `.github/workflows/site-checks.yml` runs the local checks after every push to `main`; `.github/workflows/site-links.yml` runs the external check weekly.

The two pages share `assets/css/site.css`, `assets/js/site.js` and local fonts.

## Publishing

Cloudflare serves `apex.rest` and deploys a push to `main` automatically; its configuration lives outside this repository. It publishes the repository files as they are, including the brandbook, source archive and authoring tools, so never commit secrets or private material. Pages are cached at the edge; add a query string such as `?v=1` to check a fresh deploy. GitHub Pages is not used. Pushing and changing Cloudflare or DNS settings require an explicit user request.

The implementation story is grounded in [APEXREST](https://github.com/apexrest-dev/apexrest), [pi-apex](https://github.com/avhrst/pi-apex), [pi-slack-team](https://github.com/avhrst/pi-slack-team), and [Oracle APEX documentation](https://docs.oracle.com/en/database/oracle/apex/26.1/apxdc/introduction.html).

Product questions link to [Oleksii Vykhrystiuk on LinkedIn](https://www.linkedin.com/in/avhrst/). See the additional [source record](docs/content-sources.md).
