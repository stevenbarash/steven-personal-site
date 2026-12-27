# Steven Barash personal site

A personal professional site for Steven Barash, Senior Solutions Engineer at Descope, aimed primarily at hiring managers and solutions engineering leaders. The homepage introduces Steven, describes his work with customers, and tells the stories behind Localizr and Pult with links to their interactive demos. Personal interests and a direct email link follow. The cycling story links to the Amsterdam photo in the gallery at `/photos`. The shared portrait is the only homepage photograph. The resume stays focused on professional experience. The working Windows 95 version is available at `/desktop` with `noindex, follow`.

The introduction covers sign-in and access for people and AI agents. The technical background explains how Steven tests designs with customers before they commit to an architecture.

The background and experience summary use the same conversational voice, covering customer identity, identity for AI agents, and familiarity with web, mobile, backend, and SDK development. The shared profile photograph lives at `public/images/profile-photo.png`.

The code-side canonical origin is `https://barash.me`. DNS, Vercel project settings, redirects, and deployment are managed separately and are not changed by this repository phase.

## Requirements

- Node.js 22.19.0+ (22.x) or 24.0.0+; required by the lint and Lighthouse tooling
- pnpm 12.30.1, pinned by `packageManager` in `package.json`
- Playwright Chromium and WebKit builds, installed once with `pnpm exec playwright install chromium webkit`
- Chrome or Chromium for Lighthouse

## Local development

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

Direct dependencies target stable releases, with exact resolutions in `pnpm-lock.yaml`. Sass 2.3.0 is pinned outside the Next.js 16.5.3 peer range. Verify the production build and portfolio and desktop styles with Playwright when upgrading. Use pnpm for installs and scripts; do not generate a second package-manager lockfile. Keep Next.js and `eslint-config-next`, React and React DOM, and the Tailwind packages aligned when upgrading. Preserve the TypeScript aliases: `@typescript/native` runs TypeScript 7 through its explicit `lib/tsc.js` entry point, while `typescript` supplies the TypeScript 6 compatibility API for tooling.

`pnpm-workspace.yaml` applies the shared PostCSS override and install-script policy. Only `unrs-resolver@1.12.2` is approved to run dependency lifecycle scripts; `@parcel/watcher` is explicitly denied, and unlisted packages are not approved. Review version-specific approvals when upgrading rather than allowing all builds.

CI and deployment installs must use pnpm 12.30.1 with `pnpm install --frozen-lockfile`, then `pnpm run build`. Vercel can detect the pnpm lockfile and package-manager pin; remove any npm install/build command overrides in the separately managed project settings.

Open `http://localhost:3000`.

## Verification commands

```bash
pnpm test
pnpm run lint
pnpm run type-check
pnpm run build
pnpm audit --prod --audit-level=high
pnpm run lighthouse
```

`pnpm test` builds and tests an isolated production server on port 3101. `pnpm run lighthouse` builds and audits an isolated production server on port 3102. Both workflows own their build directories and clean up their servers.

`pnpm run build` also scans deployable output for private material and stale public identities. The scanner supports standard Next output and Vercel's adapter layout, including `output/functions/*.prerender-fallback.*` and `output/static` within the build directory. It still requires all three output classes: rendered HTML, route payloads, and first-party JavaScript. Do not disable this check to work around deployment path differences.

## One-page resume

The full career history stays on `/resume`. Printing that page uses the same one-page layout as the downloadable PDF. `src/app/resume/PrintResume.tsx` selects recent roles, recognition, skills and education from the shared resume data.

After changing print content or styles, run `pnpm run resume:pdf` with Playwright Chromium installed. It renders the production print view on US Letter and checks the page count before writing `public/Steven-Barash-Resume.pdf` and `tests/e2e/resume-pdf.sha256`. Review the PDF and commit both files together. The resume tests check the saved PDF against the print component, stylesheet, text and links. The published site serves the file directly without running a browser.

## Public routes

- `/`
- `/resume`
- `/projects`
- `/projects/localizr`
- `/projects/hisense-canvas-art-import`
- `/projects/pult`
- `/projects/uptick`
- `/projects/bike-cli`
- `/projects/personal-site`
- `/photos`
- `/contact`

The sitemap contains exactly those routes. `/desktop` and the `/credits` attribution utility page each have their own canonical URL, use `noindex, follow`, and are not listed in the sitemap.

Localizr and Pult have interactive diagrams on `/projects` and in their writeups. Follow a new or cached translation at `/projects/localizr#architecture`. Use Pult’s remote at `/projects/pult#architecture` to see the Android key code and protobuf frame for each tap. Every published project has a 1200×630 sharing image at `/projects/<slug>/opengraph-image`.

## Markdown for agents

Request a page at its usual URL with `Accept: text/markdown` to get its text and links without the HTML layout. For example, with the local server running:

```bash
curl -i -H 'Accept: text/markdown' http://localhost:3000/projects/localizr
```

`GET` and `HEAD` support negotiation. Browsers and wildcard-only requests still get HTML. When both formats are listed, `Accept` quality weights determine the preference. Both representations vary on `Accept`; images, the sitemap, and other non-page resources keep their original types.

Clients that cannot set headers can use `/index.md` for the homepage or append `.md` to a page path, for example `/resume.md`, `/projects/localizr.md`, or `/photos.md?photo=amsterdam`. Each HTML page advertises its Markdown URL with `rel="alternate"` and `type="text/markdown"` in both the document head and the HTTP `Link` header. Direct Markdown URLs point back to the canonical page and stay out of search results and the sitemap.

## Route split and compatibility

Server-rendered portfolio documents are the primary public experience. The Windows 95 desktop and its focused application windows live only at `/desktop`.

Legacy links remain supported through fixed redirects and client normalization:

- `/?app=projects` redirects to `/projects`.
- `/?app=explorer` redirects to `/contact`.
- Known embedded applications move to `/desktop?app=<id>`.
- Recognized `#section-*` links resolve to their current stable destination.

Unknown project slugs return a clean 404. The dynamic project route keeps `dynamicParams = true` so Next 16 can reach `notFound()` without an internal `NoFallbackError` log.

## Design systems

The public site adapts [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) using `@once-ui-system/core`: self-hosted IBM Plex Sans, dark and light themes, cyan atmosphere, and rounded controls. Content is capped at 960px, with an 800px homepage reading column. The centered introduction pairs a portrait and greeting with career context, LinkedIn/GitHub/X links, and Resume and Contact actions. Below 375px the actions stack at full width. On `/projects`, each project title links to the full writeup.

The Once UI LiquidGlass desktop bar and glass TabBar on phones share five destinations: Home, Resume, Projects, Photos, and Contact. The dock uses 12px labels (11px below 360px) and a rounded selection, with the theme toggle in the top-right header. An authentic Windows 95 Start shortcut stays fixed bottom-left across public pages, including 404s, and opens `/desktop`. Its visible face matches the desktop Start button's screen coordinates. The photo modal covers navigation and makes it inert until dismissed.

`/photos` uses a masonry grid with two columns on desktop, one on mobile, and 24px gutters. The first optimized thumbnail loads eagerly; others are lazy. Open a photo with click, touch, Enter, or Space. Swipe or use the arrows to browse, pinch or double-click to zoom, and drag to pan. Swipe down, press Escape, click the backdrop, or use Close to return to the gallery. Share the current URL (for example, `/photos?photo=amsterdam`) to open that photograph directly.

Local gallery uploads live in `public/images/photos/uploads/` and are cataloged in `src/content/photography.ts`, separate from the generated Instagram import. Original aspect ratios are preserved; unknown capture dates are omitted.

The grid shows location and camera rows; the viewer combines them in its caption. Locations are curated; camera details are shown only when present in EXIF or an existing caption. The Amsterdam original identifies a Fujifilm X100VI at 23mm and f/11; Instagram files and the Tashkent upload have no camera EXIF.

Instagram camera credits were recovered from the matching `@steven.photography` captions: Sony a7IV and 24–105mm f/4 lenses for the two Jerusalem photographs, iPhone 15 Pro Max with Halide for LGA, Sony a7C for the tomatoes, Sony a7R II for Nukus, and Sony a7C with Sony 85mm f/1.8 for the Halloween dog. Unspecified equipment remains blank rather than inheriting the profile's current camera.

The homepage portrait uses a 72px optimized, eager-loaded `next/image`, avoiding the full-resolution PNG download for a small avatar. Contact retains descriptive bordered social links in a two-column grid that stacks on phones.

The `/desktop` route retains teal, silver, navy, hard bevels, Windows 95 raster icons, compact system type, menus, windows, and a taskbar. Floating windows support captured mouse, touch, and pen dragging, with cancellation and interruption cleanup; phone windows stay pinned. See `DESIGN.md` for tokens and `ARCHITECTURE.md` for rendering boundaries.

Magic Portfolio is used under its [CC BY-NC 4.0 license](https://creativecommons.org/licenses/by-nc/4.0/). A compact Credits footer link leads to `/credits`, which credits Once UI, identifies this adaptation, and links the template source and license. This free license permits noncommercial use; commercial use requires the template's commercial license. The Once UI core package is MIT-licensed.

`PortfolioProviders` keeps theme attributes and persisted preference inside `.portfolio-site`. Sass scopes Once UI's foundational CSS to that boundary, preserving desktop resets and typography. Next's `optimizePackageImports` excludes unused Once UI modules from deployed bundles.

## Browser test matrix

| Playwright project | Browser | Coverage |
| --- | --- | --- |
| `chromium` | Desktop Chromium | Public routes, metadata, redirects, keyboard, desktop interaction |
| `mobile-webkit` | iPhone 13 WebKit | Mobile layout, touch behavior, overflow, responsive desktop interaction |

Visual review covers Home, Experience, Photography, and Contact at desktop and mobile sizes. Retained project routes receive production smoke coverage.

## Metadata and source centralization

`src/constants/site.ts` is the code source of truth for the canonical origin, visible email, and social identities. Route metadata, robots, sitemap, manifest, Person JSON-LD, profile content, and resume links derive from it. The root share image is generated at 1200 by 630 pixels from `src/app/opengraph-image.tsx`.

The professional headline, broad `professionalLabel`, public biography, technical background, interests (including building agents), and personal details are centralized in `src/content/profile.ts`. The public homepage, Windows 95 About Me, and terminal biography render the same shared paragraphs; the desktop home shares the headline and background, with first-class X and GitHub links from `siteConfig`. Global metadata, the manifest, and the root share image reuse the profile identity. Both interfaces use the same complete résumé, photograph catalog, published projects, and contact destinations; their layouts remain distinct. The supplied biography confirms Descope coverage across the U.S. East Coast and Europe and the anonymous ID.me deployment becoming the company's largest deal closed that fiscal year; it does not establish a customer name, revenue amount, or segment-specific ranking.

## Windows icon provenance

The raster assets in `public/images/win95-icons/` come from `@react95/icons` 2.5.3. Their licensing note is recorded in `public/images/win95-icons/SOURCE.md`. They remain limited to the optional desktop experience.
