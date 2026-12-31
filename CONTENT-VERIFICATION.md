# APEXREST website verification

## 31 December 2026 · APEXREST 3.2 and Jev

The two homepages distinguish the GitHub plugin from the earlier npm package with the same version. The current [source record](docs/content-sources.md) covers the optional TypeSafe provider, native APEX 26.2 components, the Cards example and the English demo. The Home Finance result retains its separate study conditions. The previous release anchor links to the original 3.1 measurements.

- Local Google Chrome checks covered 26 widths from 320 to 1,920 px in each language, plus five widths with scripts disabled. The illustrative chart selector worked with pointer and keyboard input without network calls to a model.
- At 390 and 1,370 px in both languages we checked section and language links, the optional Jev settings, all four copy actions with a test clipboard, feature tabs, sample workflow, screenshot viewer, motion control and video playback. We also checked the mobile menu at 390 px.
- The two article pages, both REST Workshop pages and the 404 page fit seven widths from 320 to 1,440 px. We followed the new Jev links to the correct localized section and verified direct navigation to the setup and earlier release disclosures.
- Rendered the social previews from their local sources at 1200 × 630. JavaScript syntax, site checks including external links and the separate source and registry versions, sitemap and SVG parsing, CSS brace balance and whitespace checks passed.

## 26 December 2026 · REST Workshop

The English and Ukrainian homepages link to localized REST Workshop pages and the public application repository. The 28-second film matches the original MP4 and uses English captions and Ukrainian subtitles. The [source record](docs/content-sources.md) links to the application revision and the Oracle APEX 26.2 release notes.

Local Chrome checks covered the two homepages and two announcement pages from 320 to 1,920 px across 20 viewport widths. Five widths were checked with JavaScript disabled. The checks exercised the announcement and language links, keyboard navigation, screenshot zoom, the mobile menu, user-initiated video playback, seeking and timed text. No video requests were made before playback. The static check also covers workshop assets, localized links, the sitemap and the video settings.

## 14 December 2026 · APEXREST 3.1.0

The English and Ukrainian pages share a versioned release section, interactive timing chart, first-attempt import summary and installation guidance. The artwork and overview film contain no release-specific version and were retained. [Source notes](docs/content-sources.md) distinguish the published source from the standalone npm release and the local APEX 26.2.1 test build.

The timing selector uses native radio buttons and works without JavaScript. The local checker compares both languages, the default selection, labels, durations, ratios and proportional bar widths. The older Home Finance study remains separate from the repeated page-edit comparison.

Local Chromium checks exercised both languages at twelve viewport widths from 320 to 1,440 px. Four additional checks used JavaScript disabled on phone and desktop layouts. They covered all chart values against the recorded means, radio keyboard navigation, the expandable notes, horizontal overflow, the language links and the film's initial paused state. The interactive checks also covered the mobile menu and example scenario. Static checks covered the sitemap, references, metadata and local assets.

## 2026-10-04 refresh

A full project review found the site behind upstream: npm `latest` had moved from 0.4.0-beta.1 to **1.2.0**, and upstream 1.0.0 had removed agent teams, so section 04 linked to two deleted guides (`work-modes`, `agent-workflow`, both languages). Sources were re-read at upstream commit `13a5c617f7fa74d4cdf1ac09925b4322f4a77500`; see [docs/content-sources.md](docs/content-sources.md).

Content (EN and UK kept aligned):

- Section 04 now describes the current Codex conversation (`$apexrest-work`, `$apexrest-menu`) and the development panel, linking `chat-workflow` and `panel`.
- Release banner, install tag, boundaries paragraph, changelog label and `softwareVersion` describe 1.2.0; 1.3.0-beta.1 is mentioned only as an experimental preview. The install command is unpinned `npm install -g apexrest`, with the pin shown in the note.
- Capability 01 describes the offline component (109 families) and pattern (58 patterns) catalogs.
- Social cards re-rendered from `brand/social/*.html` with “OPEN SOURCE / ВІДКРИТИЙ КОД” in place of “BETA”. Sitemap `lastmod` set to 2026-10-04.

Code and accessibility:

- Minimum rendered text size raised from 7–9px to 10px. 115 dead selectors from removed sections deleted from `site.css`.
- The hero demo keeps the visitor's chosen example: the IntersectionObserver no longer replays “change” after a selection.
- Language links have accessible names that contain their visible label (`EN — English`, `UA — Українська`). The 404 page adds Ukrainian text and a `/uk/` link.
- `scripts/check-site.py` added; Pages runs it before deploying and `site-links.yml` runs `--external` weekly. Removed the obsolete Jira-era `assets/og-uk.prompt.txt`.

Checks: `node --check`, `xmllint`, `git diff --check`, `scripts/check-site.py` and `--external` passed. Run against the previous commit, the external check reports the four 404 links and the version mismatch. Browser checks at 320, 375, 390, 768, 1024, 1280 and 1440 px in both languages found no horizontal overflow, no text below 10px and no console errors; demo scenario switching, the observer race, mobile menu and 404 were exercised.

## 2026-09-22 refresh (historical)

Verified on 2026-09-22. Initial QA covered the local implementation. A subsequent explicit user request authorized committing and pushing this result to main; Pages settings and DNS remain unchanged.

## Scope

English and Ukrainian homepages now lead with the Codex plugin, practical APEX tasks, compiler-backed checks, the current-session default, optional reviewed teams, installation and documentation. The former Jira/team sales narrative is removed from the main flow; pi-apex and pi-slack-team remain related projects in the footer. Existing logo geometry, palette, typography and static architecture are preserved. CSS changes support the new content only.

Metadata, SoftwareApplication structured data, sitemap dates and both 1200 × 630 social previews match the product focus. The original visual brandbook remains the design reference; its historical positioning is not the current product specification.

## Current product sources

GitHub API resolved `apexrest-dev/apexrest-codex` main to **`c590dd64cd1240e3972519a84302ca3d85b5c926`**, committed 2026-09-22, “Document public apexrest npm installation and publication”. Sources were read at that revision, including their Ukrainian counterparts:

- [README](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/README.md) and [README.uk](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/README.uk.md): positioning, current version, capabilities and publication.
- [Getting started](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/docs/getting-started.md): npm / marketplace registration and prerequisites.
- [Work modes](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/docs/work-modes.md): existing Codex session by default; teams require explicit Settings opt-in.
- [Deployment safety](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/docs/deployment-safety.md): source/target plan, backup, scoped dev/test authorization and separate production approval.
- [ORDS](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/docs/ords.md) and [Codex Cloud](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/docs/codex-cloud.md): direct/HTTPS connections; Cloud CLI + ORDS does not establish native Cloud plugin/MCP/panel support.
- [Release notes](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/docs/release-notes.md), [changelog](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/CHANGELOG.md), [implementation status](https://github.com/apexrest-dev/apexrest-codex/blob/c590dd64cd1240e3972519a84302ca3d85b5c926/docs/implementation-status.md): compact context and programmatic waiting; no claimed token-saving percentage or new blanket integration evidence.
- [Oracle APEX overview](https://docs.oracle.com/en/database/oracle/apex/26.1/apxdc/introduction.html): platform components and runtime foundation.

The live [npm registry](https://registry.npmjs.org/apexrest) confirmed public package **`apexrest`**, version **`0.4.0-beta.1`**, both `latest` and `beta` tags, published **2026-09-22T07:28:12.643Z**. The displayed command pins that version. npm installs the CLI/resources; **Install plugin** is a separate registration step. GitHub tags and Releases were empty at verification. Historical changelog statements about earlier non-publication do not override the current registry result. Cached web rendering of the GitHub root showed an older README; the live pinned GitHub API documents were used instead.

## Validation

- `node --check assets/js/site.js`, `xmllint --noout sitemap.xml`, CSS brace balance and `git diff --check`: passed.
- Local HTML links/assets and unique fragment IDs: passed across EN, UK, 404 and the two social sources. EN/UK IDs match; JSON-LD parses and identifies version 0.4.0-beta.1.
- All 20 linked plugin guide/changelog paths exist in the live GitHub tree at the revision above. The repository, license, npm metadata and linked Oracle overview were also checked. External sites were read, not installed or modified.
- Headless Chrome via existing Playwright: both languages at **320, 390, 768, 1024 and 1440 px**, with no horizontal overflow, broken images, failed page resources or JavaScript errors.
- Checked three example requests, source labels and animated gate states; reduced-motion behavior; mobile navigation, Escape/focus return, close on anchor selection and viewport resize; language switching; skip link; expandable alternative installation; no-JavaScript navigation; 404 rendering.
- Social previews rendered from existing HTML authoring sources, 1200 × 630, and visually inspected. Desktop/mobile hero and content sections were also inspected.

No plugin installation, database mutation or Oracle runtime test was performed: this task changes website information. Product evidence retains the version and scope documented by its upstream project.

## Preview

From this worktree:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- English: <http://127.0.0.1:8000/>
- Ukrainian: <http://127.0.0.1:8000/uk/>

The QA screenshots and machine-readable browser report stayed outside the published files.

## Publication preparation

The parallel main-checkout contact change was retained: public email links and Organization email metadata were removed in favor of the supplied LinkedIn destination. The parallel source notes and updated repository guidance were preserved. Other parallel changes are retained in a named Git stash before integrating this reviewed worktree.
