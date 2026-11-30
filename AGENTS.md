# APEXREST repository guidance

## Scope

These instructions apply to the entire repository.

## Project purpose

This repository contains the public product site for APEXREST, the open-source plugin for creating and changing Oracle APEX applications in Codex and Claude Code. It works in the user's current session. Upstream 1.0.0 removed plugin-owned agent teams, model routing and work modes; do not advertise them. The product combines readable APEXlang, compiler-backed validation, scoped imports and runtime verification. Preserve explicit human authority for development targets and production release.

Do not restore the former 1C/BAS news blog, monitoring feeds, bilingual redirect, or daily generated-news workflow.

## Architecture

Keep the site static and framework-free unless the user explicitly requests an architectural change. Cloudflare publishes the repository files as they are, without a package manager or build framework, so every committed file is public at `apex.rest`.

- `index.html` — page content, metadata, and structured data
- `assets/css/site.css` — visual system and responsive layout
- `assets/js/site.js` — mobile navigation, the hero feature tabs, the illustrative mission-gate interaction and the video-series player
- `assets/brand/` — supplied APEXREST logo exports and favicon
- `assets/fonts/` — self-hosted Manrope and IBM Plex Mono with OFL licences
- `assets/og.png` and `assets/og-uk.png` — social preview images
- `assets/showcase/` — real captures of the local preview and review mode used in the hero feature showcase
- `assets/video/` — self-hosted thumbnails (960 × 540) for the “Oracle APEX with AI agents” YouTube episodes; the player loads `youtube-nocookie.com` only after the visitor presses play, and every episode stays a plain YouTube link without JavaScript
- `uk/index.html` — complete Ukrainian page with a visible language switch
- `blog/replacing-1c-with-oracle-apex/` and `uk/blog/zamina-1c-na-oracle-apex/` — the single EN/UK case-study article (styles in `assets/css/article.css`, screenshots in `assets/blog/trade-1c/`); it is one case study, not a restored 1C/BAS news blog
- `brand/` — editable HTML/PDF brandbook, source archive and authoring tools (not linked from the site, but publicly reachable)
- `404.html` — branded not-found page
- `.github/workflows/site-checks.yml` — runs the local site checks after a push to `main`
- `.github/workflows/site-links.yml` — weekly external-link, plugin-source and npm-version check
- `scripts/check-site.py` — standard-library site checks (not linked from the site)
- `robots.txt` and `sitemap.xml` — crawler configuration

## Local preview

Run a static server from the repository root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Content guardrails

- Say “production-grade foundation” rather than claiming every AI-generated application is automatically production-ready.
- “Deterministic vibe coding” describes the delivery gates, not deterministic LLM behavior.
- Do not claim autonomous deployment, zero defects, guaranteed security, customer results, or unsupported performance metrics.
- The hero shows one measured result at the owner's request: 52% less authoring time than Oracle's APEXlang skills alone (Home Finance qualification, upstream implementation status, 2026-11-17). Always keep its conditions next to the number — fixed 12-page task, 10 runs per arm, same model, repairs included, Decisions on, not a general speed guarantee — and the link to the measurement. Do not shorten it to an unconditional “52% faster” or “twice as fast”.
- Keep import and release described as explicit human decisions.
- Preserve the disclaimer that APEXREST is independent of Oracle and `pi-apex` is an independent integration, not an Oracle product.
- Use current `apexrest-dev/apexrest` documentation and Oracle documentation as primary sources. Check npm publication before making installation claims; record evidence in `docs/content-sources.md`.
- The site presents plugin source 2.9.0 (12 tools, 6 skills, preview review mode, semantic page edits, CRUD/report scaffolds, cross-vendor peer review, faster guarded deployment, database-free local preview, APEX 26.2 partial imports) because the marketplace installs from the repository and upstream README, CHANGELOG and release notes describe that source. npm `latest` lags (2.8.0 on 2026-11-30); name it as `apexrest@<version>` in the npm note. `check-site.py --external` compares `softwareVersion` with upstream `package.json` and checks that both pages name npm `latest`. Describe the local preview as a design aid, never as compiler, import or Oracle evidence. Describe Claude Code installation through the plugin marketplace only, and keep the caveat that native Codex/Claude Code runs and connected Oracle checks are partial. APEXREST deploys only to DEV/QA/TEST; production stays outside the plugin. Distinguish the local native plugin from the separate Cloud CLI + ORDS setup. Do not imply unverified native Cloud integration or end-to-end Cloud support. Do not quote the single-page Decisions pilot timings as general performance. Do not quote the 2.7.0 deployment or 2.8.0 Box-task timings; apart from the Home Finance result above, performance numbers stay off the site.
- Product questions link to `https://www.linkedin.com/in/avhrst/`; keep the removed general email contact out of the site.
- Keep the site in English unless the user asks for another language.

## Change expectations

- Follow `brand/BRANDBOOK.md`: warm paper, near-black Manrope typography, IBM Plex Mono labels, fine rules and numbered gates. Use the supplied APEXREST pencil-and-ruler logo with its original blue, yellow and coral colours; dark red is the accessible action/focus colour and green marks verified states.
- Preserve supplied artwork geometry and the immutable originals in `brand/source/`. Do not recreate the wordmark as text or introduce archived Oracle-related marks as endorsements.
- Keep the English and existing Ukrainian pages visually and semantically aligned, including metadata and accessible labels.
- Avoid generic AI imagery, neon, glassmorphism, particles, fake terminals, unsupported logos, testimonials, or invented metrics.
- Maintain keyboard access, visible focus, reduced-motion behavior, semantic landmarks, descriptive labels, and mobile layouts.
- Update page metadata, structured data, sitemap dates, and the social preview when a content change makes them stale.
- Do not add dependencies or external runtime services for behavior that can remain static.

## Verification

After relevant changes:

- Run `node --check assets/js/site.js` for JavaScript changes.
- Run `python3 scripts/check-site.py` after every change; add `--external` before content changes to catch moved upstream docs and a newer npm `latest`.
- Run `xmllint --noout sitemap.xml` when the sitemap changes.
- Check CSS brace balance and run `git diff --check`.
- Verify that local `href` and `src` targets exist and that fragment links resolve to unique IDs.
- Serve the site locally when changes affect routing, public assets, or runtime interaction.

## Publishing

Cloudflare serves `apex.rest` and picks up a push to `main` on its own; its configuration lives outside this repository. It publishes the whole repository, not a staged subset: never commit secrets or private material, and keep repository-only files unlinked from the site. Cloudflare caches pages, so check a fresh deploy with a cache-busting query. GitHub Pages is not used. Cloudflare, DNS and HTTPS changes remain repository-owner actions. Do not push or change Cloudflare or DNS settings unless the user explicitly asks.
