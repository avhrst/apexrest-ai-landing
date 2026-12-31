# Website content sources

## APEXREST 3.2 with TypeSafe Jev (31 December 2026)

- [GitHub source](https://github.com/apexrest-dev/apexrest/tree/f3a5bb5f37d223a40b29d257b52c4b8f9a32b481) and [installation instructions](https://github.com/apexrest-dev/apexrest/blob/f3a5bb5f37d223a40b29d257b52c4b8f9a32b481/README.md#install). Install the marketplace plugin for Jev. The [npm registry](https://registry.npmjs.org/apexrest/3.2.0) also lists version 3.2.0. The archive verified on 26 December predates the 31 December [Jev implementation](https://github.com/apexrest-dev/apexrest/commit/cd1311f3a5bba0d2931b0bf640833f3793a450ff).
- The [Jev guide](https://apexrest-dev.github.io/apexrest/jev/) documents text selection, optional screenshots, relative edits, preview drafts and one final save. The [implementation status](https://apexrest-dev.github.io/apexrest/implementation-status/#jev-ui-decisions-on-apex-262) specifies a maximum of ten design targets per request. The [TypeSafe API](https://docs.typesafe.ai/api/system-one) accepts text and separately enabled images. The website illustrates these concepts without transmitting visitor data to a provider.
- The hero illustrates the supported bar, line and donut choices. The [English demo](https://github.com/apexrest-dev/apexrest/tree/f3a5bb5f37d223a40b29d257b52c4b8f9a32b481/media/jev-3.2) and the [Cards example](https://github.com/apexrest-dev/apexrest/blob/f3a5bb5f37d223a40b29d257b52c4b8f9a32b481/media/jev-3.2/en/linkedin.txt) come from the upstream project. The diagrams are original illustrations. The Home Finance study below uses the earlier OpenAI Decisions setup.
- The [bundled 26.2 catalog](https://github.com/apexrest-dev/apexrest/blob/f3a5bb5f37d223a40b29d257b52c4b8f9a32b481/resources/public-templates/26.2/index.json) contains 1,377 template entries, excluding 37 guides. See the [component library](https://apexrest-dev.github.io/apexrest/features/#component-library-read-before-writing) for the other catalog figures.

## REST Workshop (26 December 2026)

- [Oracle APEX 26.2 release notes](https://docs.oracle.com/en/database/oracle/apex/26.2/htmrn/desupported-features.html) describe removal of the RESTful Services editor in SQL Workshop. Existing ORDS modules and metadata remain available.
- [REST Workshop](https://github.com/apexrest-dev/apex-rest-app/tree/fbcfc3bb7c817253ed2051d0decdc9c8757f78b9) is a standalone APEX application under Apache 2.0. Its README and developer guide document application 10001, workspace developer access, module administration, published and unpublished endpoints, the SQL and PL/SQL editor and JSON tools. Three screenshots come from the same revision.
- The project owner described the build as entirely by Codex with the APEXREST plugin, with no manual coding. This statement applies to this application. The 28-second film uses the application's screenshots, English narration and original music. Both localized pages serve it with English captions and Ukrainian subtitles.

## npm CLI 3.2.0 (26 December 2026)

- The [public npm registry](https://registry.npmjs.org/apexrest/latest) marked [apexrest@3.2.0](https://registry.npmjs.org/apexrest/3.2.0) as `latest`. A clean `npm install -g apexrest` selected 3.2.0 without a version or tag. The public tarball matched the verified build byte for byte.
- The [plugin source on GitHub](https://github.com/apexrest-dev/apexrest/blob/29e8220d894d8f3281b1aa9dd6a04c9cf3efd411/package.json) still reported 3.1.0. The plugin installation instructions, structured data and December 14 measurements refer to that version.

## Bilingual landing page (17 December 2026)

- The [plugin source](https://github.com/apexrest-dev/apexrest/tree/6fb40b61cafc3995b1666b8166b2c2de05857890) and the [npm registry](https://registry.npmjs.org/apexrest/latest) both report 3.1.0 at the time of this check. The [source catalog](https://github.com/apexrest-dev/apexrest/blob/6fb40b61cafc3995b1666b8166b2c2de05857890/docs/component-catalog.md) contains 1,350 public examples. The CLI section identifies the additional 27 in the npm distribution separately, following the 14 December verification below.
- The [project README](https://github.com/apexrest-dev/apexrest#quick-start) and [local preview guide](https://apexrest-dev.github.io/apexrest/local-preview/) support the first prompt for an existing APEXlang project. The [Oracle APEX overview](https://www.oracle.com/apex/) describes the role of APEXlang. The 3D illustration represents code and a database. The feature explorer uses the existing local captures.
- The [Home Finance study](https://apexrest-dev.github.io/apexrest/implementation-status/#home-finance-qualification-2026-11-17) measured mean authoring time including repairs. The hero displays the rounded means and conditions. Import timings remain in the separate 3.1.0 section.

## APEXREST 3.1.0 and APEX 26.2.1 (14 December 2026)

- [Upstream source at 6fb40b61](https://github.com/apexrest-dev/apexrest/tree/6fb40b61cafc3995b1666b8166b2c2de05857890) identifies version 3.1.0. The [release notes](https://apexrest-dev.github.io/apexrest/release-notes/), [change log](https://github.com/apexrest-dev/apexrest/blob/6fb40b61cafc3995b1666b8166b2c2de05857890/CHANGELOG.md) and [Composer guide](https://apexrest-dev.github.io/apexrest/composer/) cover thirteen MCP tools, six skills, authoring, setup, preview and sync. The source version and npm distribution are independent.
- The [public npm registry](https://registry.npmjs.org/apexrest/latest) lists [apexrest@3.1.0](https://registry.npmjs.org/apexrest/3.1.0) as `latest`. A clean `npm install -g apexrest` with no version or tag selected 3.1.0. The downloaded archive matched the reviewed tarball. The CLI and MCP server returned the same APEX 26.2 references. Blank and CRM starters used the 26.2 profile for APEX 26.2.1 and compiled with SQLcl 26.3 without warnings. The CLI installation and plugin registration are separate steps.
- [Multi-page edits](https://apexrest-dev.github.io/apexrest/apex-26.2/#change-several-pages-together) use up to four local workers and two concurrent direct SQLcl imports by default. Local rendering and remote import have separate limits. Each group can commit independently. Linked changes stay together. The saved plan fixes the partition and scope.
- [Published measurements](https://apexrest-dev.github.io/apexrest/implementation-status/#paired-page-changes-with-310) cover revision 7e591fc5 on macOS arm64, one 19-page Oracle Autonomous Database TEST application, APEX 26.2.1 and SQLcl 26.3. We recalculated the figures from the recorded `paired5` timings and verified the archive digests. The display uses the 18 repeated forward cases per method with full plan review. For 4, 8 and 16 pages there were 4, 14 and 50 label edits respectively. All six orders of the three methods were used. Controls used Oracle APEXlang 26.2 skills with a fresh import process or an already open SQLcl session.
- The chart measures known edits through confirmed import and readback. The 4.43× and 3.33× ratios divide totals before rounding. First requests, reversals, setup, model time, human approval and a second independent export are outside the chart. The first four-page APEXREST request on a synchronized project took 15.08 s. The separate audit matched 40 files after each of 114 operations. Including that audit gives 2.65× and 2.12× in the same order. The [fixed group study](https://apexrest-dev.github.io/apexrest/implementation-status/#holding-the-number-of-groups-constant) measured 6.09, 5.62, 6.25 and 7.19 s for one to four groups, with six repeated forward runs per setting. The two-group result applies to this sample. Parallelism alone does not explain the difference between complete workflows.
- A separate 14 December test used the installed 3.1.0 Codex plugin through stdio MCP. Five distinct synthetic pages, five fresh compiler calls and five first-attempt Oracle Cloud TEST imports. The original command confirmed four immediately. A read-only recovery confirmed the faceted page after Oracle changed filter order on export. A full export preserved all 27 prior files and added five. The corrected local Codex and npm builds each matched all five saved exports offline and rejected all 12 changed samples. No post-fix live write or browser check is claimed. The published npm package has the same 26.2.1 default and 1,377 public sample pages. In a separate offline check, this package regenerated and compiled each of the five pages once, matched all five saved exports and rejected all twelve altered samples. The same local build passed 1,220 unit, 150 contract, 58 installer and 30 packaging tests on macOS. One Windows command shim test was skipped. No project names, credentials, private exports or execution logs are published here.
- The earlier 52% Home Finance authoring result is a separate November study. It uses a different task and includes model authoring time.

## Sketchbook overview (2026-12-11)

The 68-second English and Ukrainian films illustrate one layout with two charts and a report. The opening artwork and social previews use the original drawing assets and the supplied logo. Only the film itself moves, after the visitor starts playback.

- The [component catalog](https://github.com/apexrest-dev/apexrest/blob/77c8a4063c1074652b50a952ac3506704dd6fed2/docs/component-catalog.md) contains 1,350 APEX 26.2 page examples. OpenAI Decisions API ranking is optional.
- The [local preview](https://github.com/apexrest-dev/apexrest/blob/77c8a4063c1074652b50a952ac3506704dd6fed2/docs/local-preview.md) supports layout iteration and region title edits. The film shows a simulation. Oracle validation and an authorized import are separate steps.
- [Peer review](https://github.com/apexrest-dev/apexrest/blob/77c8a4063c1074652b50a952ac3506704dd6fed2/docs/configuration.md#cross-vendor-peer-review) lets another provider review a source diff. The two changes shown are illustrative.
- Additional demos are on the [APEXREST YouTube channel](https://www.youtube.com/@apexrest-dev).

## Plugin source (2026-12-11)

- The [plugin source](https://github.com/apexrest-dev/apexrest/tree/77c8a4063c1074652b50a952ac3506704dd6fed2) declares version 2.9.0. See the [APEX 26.2 guide](https://github.com/apexrest-dev/apexrest/blob/77c8a4063c1074652b50a952ac3506704dd6fed2/docs/apex-26.2.md) for the conditions for partial imports. The CLI note dates the last verified registry version to 30 November.
## Home Finance measurement and feature showcase (2026-11-30)

- At the owner's request the hero leads with one measured number and a five-tab feature showcase (library + OpenAI Decisions API, local preview, review mode, precise changes, guarded delivery).
- **52%.** Source: upstream [implementation status, “Home Finance qualification (2026-11-17)”](https://apexrest-dev.github.io/apexrest/implementation-status/#home-finance-qualification-2026-11-17) at `b3d51d89`. Fixed twelve-page task, ten skills-only generations and ten optimized APEXREST generations, same model (GPT-6.1 Sol Medium). Mean native authoring including every repair: 659.704 s (shown as 11:00) against 313.511 s (5:14), a 52.477% reduction. Uncached main-model input fell from 178,394.8 to 65,964.6 tokens (−63%); Decisions ran in every optimized generation and its 22,305.4 input tokens are separate. The skills-only arm used Oracle's APEXlang 26.1 inventory, example-application and compile skills. Upstream states that this fixed-task observation establishes no general speed SLA; the site repeats that next to the number. The historical (non-optimized) APEXREST cohort averaged 648.849 s and is not shown.
- Showcase statements: Decisions shortlist of up to 64 candidates in one batched request, off by default with the user's own key, at most three lookups per change ([features](https://github.com/apexrest-dev/apexrest/blob/b3d51d89eddb59586f78007948cd3014fcbef298/docs/features.md)); exact plans that expire after 30 minutes and DEV/QA/TEST-only deployment ([deployment safety](https://apexrest-dev.github.io/apexrest/deployment/)). The APEXlang diff is the edit shown in episode 01.
- `assets/showcase/local-preview.jpg` and `review-mode.jpg` are real captures of the Preview Showcase application in the local preview, taken for the review-mode video and resized to 1600 px. They show Oracle Universal Theme as rendered by the preview.

## Plugin source 2.9.0 (2026-11-30)

- Upstream main at [`b3d51d89eddb59586f78007948cd3014fcbef298`](https://github.com/apexrest-dev/apexrest/commit/b3d51d89eddb59586f78007948cd3014fcbef298) (2026-11-28, “Tidy status docs and rebuild the documentation site”). `package.json` declares **2.9.0**. The [README](https://github.com/apexrest-dev/apexrest/blob/b3d51d89eddb59586f78007948cd3014fcbef298/README.md), [CHANGELOG](https://github.com/apexrest-dev/apexrest/blob/b3d51d89eddb59586f78007948cd3014fcbef298/CHANGELOG.md), [release notes](https://github.com/apexrest-dev/apexrest/blob/b3d51d89eddb59586f78007948cd3014fcbef298/docs/release-notes.md), [local preview](https://github.com/apexrest-dev/apexrest/blob/b3d51d89eddb59586f78007948cd3014fcbef298/docs/local-preview.md#review-comments), [configuration / peer review](https://github.com/apexrest-dev/apexrest/blob/b3d51d89eddb59586f78007948cd3014fcbef298/docs/configuration.md#cross-vendor-peer-review) and [implementation status](https://github.com/apexrest-dev/apexrest/blob/b3d51d89eddb59586f78007948cd3014fcbef298/docs/implementation-status.md) were read at that revision. Release notes for 2.6.0, 2.7.0 and 2.8.0 were read from upstream commits `559ea6e1`, `3824bf65` and `116d1fd7` because the current CHANGELOG keeps only the latest release.
- [npm registry](https://registry.npmjs.org/apexrest): `latest` = **2.8.0** (2026-11-18T11:18:33Z), `beta` = 1.3.0-beta.1. 2.9.0 exists only as repository source; its npm publication needs separate approval. The site shows `softwareVersion` 2.9.0 and names `apexrest@2.8.0` in the npm note.
- Supported statements used on the site:
  - Six skills and twelve MCP tools (2.6.0 added `apexrest_peer_review`).
  - 2.9.0: preview review mode (**Alt+Shift+C** selects a region, item, button, report column or page; comments for any agent; in-form edits of title, label, heading, format or sequence); semantic page edits (`project context`, `patch`, `insert`; digest-bound, atomic, unrelated bytes kept); CRUD and search scaffolds (modal form report, editable grid, master–detail, faceted search; authorization scheme, one primary key and lost-update detection required); incremental preview (affected-page reloads, in-place region and stylesheet refresh, last good page with a stale banner); separate source revisions in status; one development worker per project.
  - 2.8.0: `project scaffold` for native 26.2 interactive reports, KPI cards, bar charts and navigation from one bounded JSON specification.
  - 2.7.0: plan/apply reads share one SQLcl server; deployment of a changed application is described qualitatively (“less waiting”). The measured 23.8 s vs 51.4 s local result is not quoted.
  - 2.6.0: cross-vendor peer review bound to the plan digest (`advisory` or `required`); component selection on 26.2 returns an example from an Oracle sample page; live preview updates over WebSocket.
  - Library counts unchanged: 389 definitions, 269 recipes, 1,350 Oracle pages (README); 58 UX patterns (`resources/patterns/recipes/registry.json`).
- **Boundary:** the 2.8.0 Box-task trial (70.4% less time, 84.5% fewer tokens, three samples per arm) and the 2.9.0 semantic-edit timings are local small-sample results and are not quoted on the site. The CHANGELOG “Unreleased” items (toolchain install from project lock, sync init after full ship, CodeScan false positives) are not presented. Native runs and connected Oracle checks remain partial. Social preview images are unchanged because their text names no version. Sitemap dates for both landing pages updated to 2026-11-30.

## Plugin source 2.5.0 (2026-11-01)

- Upstream main at [`4d5ad3edfe1ec169cb1cf69ffe4824202dace165`](https://github.com/apexrest-dev/apexrest/commit/4d5ad3edfe1ec169cb1cf69ffe4824202dace165) (2026-11-01T14:29:34Z, “Add 93 official-source component recipes”). `package.json` declares **2.5.0**. The [README](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/README.md), [CHANGELOG](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/CHANGELOG.md), [release notes](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/docs/release-notes.md), [features](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/docs/features.md), [local preview](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/docs/local-preview.md), [APEX 26.2](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/docs/apex-26.2.md), [component catalog](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/docs/component-catalog.md) and [implementation status](https://github.com/apexrest-dev/apexrest/blob/4d5ad3edfe1ec169cb1cf69ffe4824202dace165/docs/implementation-status.md) were read at that revision.
- [npm registry](https://registry.npmjs.org/apexrest): `latest` = **2.1.0** (2026-10-16T08:02:16Z), `beta` = 1.3.0-beta.1. Published after the previous record: 1.3.0 (2026-10-06), 2.0.0 (2026-10-07), 2.1.0. Versions 2.2.0–2.5.0 exist only as repository source; the README says registry packages can lag and describes source 2.5.0. The site therefore shows `softwareVersion` 2.5.0 (marketplace installs read the repository) and names `apexrest@2.1.0` in the npm note. `check-site.py --external` now checks both values separately.
- Supported statements used on the site:
  - Six skills (`apexrest-work`, `-apexlang`, `-safety`, `-oracle-sync`, `-setup`, `-pattern-catalog`) and eleven MCP tools; 2.4.0 added `apexrest_preview`. Claude Code invokes skills as `/apexrest:apexrest-work`. Browser verification uses the host in-app browser; there are no automated application test runners.
  - Local preview (2.4.0, extended in 2.5.0): Node.js + SQLite, genuine Universal Theme 26.2 templates and JavaScript extracted from the official distribution, reports, grids, forms, items, faceted search, cards, template components, charts, calendars, maps, dynamic actions, a PL/SQL subset interpreter, one transaction per submit with rollback, developer toolbar. Unsupported features are listed in diagnostics; the preview is not compiler, import or Oracle evidence and needs neither Java nor SQLcl.
  - APEX 26.2 partial imports of changed pages and shared components with baseline/export comparison and conflict blocking; requires a trusted sync baseline, 26.2 sources and target and SQLcl 26.3 on a direct connection. APEX 26.1 keeps full imports (SQLcl 26.1.2).
  - Component library: 389 pinned Oracle 26.2 definitions, 269 compiler-checked component recipes (93 added 2026-11-01 from official Oracle sources), 58 UX patterns, 1,350 public Oracle pages, English/Ukrainian search.
  - Optional OpenAI Decisions selection: local unless `decisionApi.enabled` is true in `apexrest.json`; the host model composes the final APEXlang. The −48% single-page pilot is not quoted on the site as a performance claim.
  - Deployment only to DEV/QA/TEST; production targets always block deployment and restore. The site no longer describes a signed production runner path.
- **Boundary:** implementation status (labelled 2.4.0) lists six confirmed open defects from the 2026-10-31 review, partial native Codex (11/15) and Claude Code (6/15) task runs, and read-only connected checks on one APEX 26.1.5 test application. The site says native runs and connected Oracle checks are partial and that open defects are tracked upstream.
- Documentation links now point to the upstream docs site [apexrest-dev.github.io/apexrest](https://apexrest-dev.github.io/apexrest/), as the README does; this replaces the removed `docs/panel.md` with the development status page. Social preview images are unchanged because their text does not name a version or a changed feature. Sitemap dates updated to 2026-11-01.

## Blog link and description (2026-10-28)

- The user supplied [blog.apex.rest](https://blog.apex.rest/) as the blog destination. Sites metadata identifies it as **APEXREST Journal — ORCL APEX**, with the description “A home for Oracle APEX and PL/SQL enthusiasts.”
- The existing blog's local source (`dist/index.html` in its Sites checkout) describes Oracle APEX and PL/SQL community news, hands-on resources, tools, events and worldwide job listings. The landing page summarizes those categories in English and Ukrainian, with links in navigation, documentation and the footer. Organization structured data also points to the blog.
- An unauthenticated HTTPS request returned **401 / Sign in required** on 2026-10-28. The blog currently requires ChatGPT sign-in. This change does not alter its access policy or claim public access.
- Before this edit, `python3 scripts/check-site.py --external` found two existing issues: `docs/panel.md` returned **404**, and the [npm registry](https://registry.npmjs.org/apexrest) reported `latest` **2.1.0** while the landing page still presents **1.3.0**. They remain outside this blog-link change. The new blog link also returns 401 to the unauthenticated external checker; it is not treated as a passing public-link check.
- Product metadata and social preview artwork remain unchanged because this edit adds a related reading destination without changing the product description. Both landing-page sitemap dates are updated to 2026-10-28.

## Earlier product verification

Verified on **2026-10-04**. This document records the source basis for the landing-page content. It is a repository-only audit note, not a release announcement or proof that the landing page has been published. Updating these local files does not deploy the website.

## Verified source snapshot

- Canonical product repository: [apexrest-dev/apexrest](https://github.com/apexrest-dev/apexrest).
- GitHub's [main commit API](https://api.github.com/repos/apexrest-dev/apexrest/commits/main) returned **`13a5c617f7fa74d4cdf1ac09925b4322f4a77500`**, committed **2026-09-30T08:48:56Z**: “docs: verify npm 1.3.0 beta publication”. [Pinned commit](https://github.com/apexrest-dev/apexrest/commit/13a5c617f7fa74d4cdf1ac09925b4322f4a77500).
- [npm registry metadata](https://registry.npmjs.org/apexrest) reported `latest` = **`1.2.0`** (published **2026-09-24T15:16:40.929Z**) and `beta` = **`1.3.0-beta.1`**. Declared Node engine **`>=24 <27`**, license Apache-2.0. [Public package page](https://www.npmjs.com/package/apexrest).
- The site presents **1.2.0** as the current release and mentions 1.3.0-beta.1 only as an experimental preview. `scripts/check-site.py --external` compares the page's `softwareVersion` with npm `latest`.
- Upstream `docs/getting-started.md` and `docs/index.md` still name 1.1.0 at this revision; the README and the live registry are authoritative for the current version.
- The LinkedIn destination was supplied explicitly by the user. Treat it as the requested contact link; do not infer additional ownership, endorsement or customer claims from it.

## Change since the 2026-09-22 record

[Upstream 1.0.0](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/CHANGELOG.md#L15) removed plugin-owned model sessions, task registration, role routing, team tools/skill and panel controls. `docs/work-modes.md` and `docs/agent-workflow.md` no longer exist. The site no longer describes agent teams, work modes or model routing.

## Repository rename, 1.3.0 and Claude Code (2026-10-06)

The repository was renamed to [apexrest-dev/apexrest](https://github.com/apexrest-dev/apexrest) (main at `28bca28968ff11abb0cf4f7a3050933e7e9e69cb`); the site links use the new name. Upstream [README](https://github.com/apexrest-dev/apexrest/blob/28bca28968ff11abb0cf4f7a3050933e7e9e69cb/README.md), [CHANGELOG](https://github.com/apexrest-dev/apexrest/blob/28bca28968ff11abb0cf4f7a3050933e7e9e69cb/CHANGELOG.md) and [release notes](https://github.com/apexrest-dev/apexrest/blob/28bca28968ff11abb0cf4f7a3050933e7e9e69cb/docs/release-notes.md) declare `apexrest@1.3.0` the stable npm `latest`: 11 MCP tools instead of 21, 5 host-neutral skills instead of 14, a pooled SQLcl engine with structured diagnostics, `apexrest_ship` plan/apply with plan-bound grants, `apexrest_apex_sync` working copies, hardened deployment safety and Claude Code support (`claude plugin marketplace add apexrest-dev/apexrest`, `claude plugin install apexrest@apexrest`). The terminal UI, panel server, `$apexrest-menu`/`$apexrest-panel` and Ukrainian docs were removed; the panel is a read-only status snapshot. At the user's request the site presents 1.3.0 and these features in the "What's new" section.

**Boundary:** at 2026-10-06T07:40Z the [npm registry](https://registry.npmjs.org/apexrest) still reported `latest` = 1.2.0 and `beta` = 1.3.0-beta.1 with no 1.3.0 entry, so publication lagged the documentation; `check-site.py --external` fails until it lands. [Implementation status](https://github.com/apexrest-dev/apexrest/blob/28bca28968ff11abb0cf4f7a3050933e7e9e69cb/docs/implementation-status.md) records connected Oracle, authenticated browser and native-host Codex/Claude Code checks as NOT RUN; the site says so. Upstream has no `*.uk.md` documents, so the Ukrainian page links to the English docs. Sections below predate this change and describe the earlier 1.2.0 text.

## Installation text

Use the unpinned command documented by the README, which installs npm `latest`:

```sh
npm install -g apexrest
apexrest --version
apexrest
```

The last command opens the terminal menu. **Install tools** handles missing client dependencies; **Install plugin** separately registers APEXREST in Codex. Restart Codex and start a new task after registration. npm installation alone is not plugin registration, Oracle provisioning, connection configuration or application deployment. Pin with `apexrest@1.2.0`. Sources: [README 59–81](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L59-L81).

The alternative native registration path is unchanged:

```sh
codex plugin marketplace add apexrest-dev/apexrest
codex plugin add apexrest-apex@apexrest
```

Direct registration alone does not add an `apexrest` launcher to shell PATH.

## Claims and boundaries

| Topic | Supported website statement | Important boundary | Pinned source |
| --- | --- | --- | --- |
| Core purpose | Build and change Oracle APEX applications with Codex, from source changes to a controlled import and verification workflow. | Not a guarantee that every generated app passes or is production-ready. Independent of Oracle and OpenAI. | [README 9–13](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L9-L13) |
| Current conversation | Describe the change in the open Codex chat or use `$apexrest-work`; implementation uses that conversation's context, model and permissions. `$apexrest-menu` shows all functions. | No plugin startup call, model sessions, model selection or agent teams. | [Chat workflow 5](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/docs/chat-workflow.md#L5), [README 116](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L116) |
| Development panel | `$apexrest-panel` shows project/connection settings, Oracle/APEX jobs and diagnostics; Direct listener or ORDS; Codex or external verification browser. | The panel cannot grant trust or deployment authorization, or apply a plan. Opening a browser is not verification. | [Panel 25–39](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/docs/panel.md#L25-L39) |
| Catalogs | Offline catalogs: 109 component families and 58 reusable UX patterns with compiler-checked APEXlang recipes. | Compiler readiness does not imply SQL, import or browser verification; 1 component and 15 pattern recipes remain unresolved. | [README 29–31](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L29-L31) |
| Database access | Direct Oracle listener or ORDS HTTP(S), including APEXlang import/export. | Needs an existing authorized account; keep credentials out of prompts. | [README 25](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L25) |
| Controlled delivery | Plans bind source, toolchain and target; existing apps get verified SQL backups; an explicit dev/test request authorizes its scoped import. | Production needs an externally signed approval on a protected runner. Unknown outcomes require reconciliation. | [README 142](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L142), [Deployment safety 37](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/docs/deployment-safety.md#L37) |
| Cloud option | A documented setup runs the bundled CLI in a Cloud container over ORDS HTTPS. | Does not establish native Cloud plugin/MCP discovery, panel support or an end-to-end Cloud run. | [README 57](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L57), [Cloud guide 5](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/docs/codex-cloud.md#L5) |
| Release status | 1.2.0 is npm `latest`; 1.3.0-beta.1 previews experimental Composer and working copies. | No signed GitHub artifacts, Git tag or full platform/Oracle qualification. Connected imports, recovery and broader platforms remain open. | [README 19](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/README.md#L19), [Implementation status 55](https://github.com/apexrest-dev/apexrest/blob/13a5c617f7fa74d4cdf1ac09925b4322f4a77500/docs/implementation-status.md#L55) |

Prerequisites are unchanged from the previous record: Codex with native plugin support, Node 24 LTS (24–26), Java 21 and reviewed SQLcl 26.1.2, an existing Oracle APEX 26.1+ target, and a saved SQLcl connection or plugin-local ORDS credentials.

## Raw-source record

SHA-256 of the raw documents read at the pinned revision.

| File | SHA-256 |
| --- | --- |
| `README.md` | `3ebf67076704e27c1501e9a82ad9a08dbf39cac34cde96d1d2654c1d5e694fa4` |
| `README.uk.md` | `4aed4011b5c9612142b294af57b81e7691e7a723e0b2cbfcbc3e0943d62a42ee` |
| `CHANGELOG.md` | `75bc682fb6ba0b693b027c8c210169541d3941e90aada99afda1994aa3c69cb9` |
| `docs/getting-started.md` | `a842082dd09be491fd793f4594dec994952a41eb23ee15d68cc7bc4f8d4fd624` |
| `docs/getting-started.uk.md` | `ccc524a0c26293c414b56aa76b7b2a2cf4a436e626d14a5134aefb28ae7c3b20` |
| `docs/chat-workflow.md` | `1872dffe81582953a65c58c9b12cfe84060c50591310949d48f0b2e783777ca0` |
| `docs/chat-workflow.uk.md` | `6371281ff4ff708f1f008e065c65acff66d22c43b623c27e440f91744efc0ef8` |
| `docs/panel.md` | `4b1a9906b1d208c8fb64b50a3f542bb2506f4dafc70546affaf787355dd6966d` |
| `docs/panel.uk.md` | `a1d1830e8be2d495ab66dda62ffd57fc3324b8a81e945b11d1b34c34be0072ca` |
| `docs/deployment-safety.md` | `da5c8ad7c7c3d4aa26e29f8151e4f6db7a18da47e669a843b319f0a209f02063` |
| `docs/codex-cloud.md` | `389546c66bb931ecdd7f81843403ba29a25c3c6088ca130a81f8d657773a9210` |
| `docs/release-notes.md` | `990c34411ff24755f85cf6dca5aabe66737758377983fdd19913c7e001bd1ca5` |
| `docs/implementation-status.md` | `af6c5c065cf4339af12ced2b770ee1dcc33e518a72a03651d15f6ad756aff7fe` |
| `docs/pattern-catalog.md` | `1b91c415b5fbc60e182bc22c016d207e4af57951635ea34bbd7b4f7f43f4551e` |
| `docs/component-catalog.md` | `08b35fdfaba505c7a1f91721623c6c0300c75501c706cfb41643d5d5427fcac0` |

## Case study: replacing 1C with Oracle APEX (2026-11-10)

Source: the author's `apexrest-test` project — `demo/article/article.uk.md` and `demo/site/` (screenshots from the local APEX 26.2 stack, application 100 “Trade”). The English page is a translation of the Ukrainian original.

- Counts (120 pages, 107 tables, 70 views, 37 packages, ≈17.6k PL/SQL lines) were read from the database on 2026-11-10.
- 1,879 checks come from project notes; the full test run was not repeated on publication day. Linear figures (≈270 tasks, ≈70 closed) are estimates.
- “A few hours” of the author's involvement is the author's statement; git history spans 8–9 November 2026.
- The YouTube embeds from the draft were left out until the videos are published.
