# Drakland

Frontend for the personal domain of **Iván Serrano (`Drakonico`)** — a static, host-agnostic, bilingual (`EN` / `ES`) website built with **Astro 7** and **Tailwind CSS v4**.

- **Iván Serrano**: real name (professional Senior DevOps / AWS identity).
- **Drakonico**: online alias and blue-and-white dragon fursona.
- **Drakland**: personal domain and site name (not a commercial brand or service provider).

## Routes & Localization

Configured with Astro's built-in static i18n (`prefixDefaultLocale: true`, `redirectToDefaultLocale: false`) in `astro.config.mjs`, using uniform slugs across both locales:

| Route        | Purpose                                                                                                                                               |
| :----------- | :---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`          | Static locale router: redirects `es*` browsers to `/es/` and others to `/en/`, with a `<meta http-equiv="refresh">` and visible no-JS fallback links. |
| `/en/`       | **Drakland Home** (English) — centered dragon-shield emblem, portal dock to _About Me_, upcoming spaces directory, and compact footer.                |
| `/es/`       | **Drakland Home** (Spanish) — mirrored layout and content.                                                                                            |
| `/en/about/` | **About Me** (English) — _For Recruiters_, _For Peers & Collaborators_, _Beyond Work — Drakonico_, and the full _Links & Contact_ directory.          |
| `/es/about/` | **About Me** (Spanish) — mirrored layout and content.                                                                                                 |

The header and footer `EN | ES` switchers preserve the current page (`/en/` ↔ `/es/`, `/en/about/` ↔ `/es/about/`), and every page emits matching `hreflang` alternates (`en`, `es`, `x-default`).

## Architecture Highlights

- **100% static & host-agnostic**: `output: "static"` in `astro.config.mjs` with zero server adapters, server islands, or Astro Actions. All assets resolve inside `dist/`.
- **Styling & design tokens**: Tailwind CSS v4 via `@tailwindcss/vite` (`@import "tailwindcss";` in `src/styles/global.css`), with all dark-only slate-obsidian, ice-cyan, cobalt, and burnished-gold tokens defined in `@theme`.
- **Self-hosted fonts without stutter**: `Space Grotesk`, `IBM Plex Sans`, and `IBM Plex Mono` (`latin` + `latin-ext` `.woff2` only) declared in `src/styles/fonts.css` using `font-display: block`, paired with `<link rel="preload" as="font" type="font/woff2" crossorigin>` tags for the 5 critical above-the-fold Latin weights in `src/layouts/Layout.astro`.
- **Pure-SVG emblem & favicon**: Hand-crafted faceted dragon-shield vector emblem (`src/components/DraklandMark.astro` and `public/favicon.svg`) — zero raster/JPEG assets.
- **Motion & View Transitions**:
  - Staggered SVG facet unfold, compass ring settle, gold hairline trace, and crystal hover light shift (pure CSS).
  - CSS `:has()` directory spotlight dimming siblings on hover or keyboard focus (pure CSS).
  - Astro static `<ClientRouter />` View Transitions across `site-header`, `page-main`, and `site-footer` so navigation glides smoothly and keeps fonts warm.
  - All animations and transitions honor `prefers-reduced-motion: reduce`.

## Project Structure

```text
.
├── .github/workflows/
│   ├── pages.yml             # GitHub Pages deployment (calls verify.yml)
│   ├── release.yml           # Automated semantic-release workflow (calls verify.yml)
│   └── verify.yml            # Reusable CI health, lint, check, commitlint & build workflow
├── .pre-commit-config.yaml   # Local pre-commit & commit-msg hooks matching CI checks
├── .prettierrc.mjs           # Prettier formatting config (with Astro plugin)
├── .releaserc.json           # semantic-release configuration (Conventional Commits)
├── astro.config.mjs          # Static output, i18n config, @tailwindcss/vite
├── commitlint.config.mjs     # Conventional Commits validation rules
├── eslint.config.mjs         # ESLint flat config (JS, TS, Astro)
├── LICENSE                   # Split license: MIT for code; All Rights Reserved for original personal content & assets
├── Makefile                  # Unified shortcuts for setup, dev, build, verify, and hooks
├── package.json              # Scripts and dependencies (Node >= 22.23.4)
├── public/
│   └── favicon.svg           # Pure-SVG dragon-shield favicon
├── scripts/
│   └── health-check.mjs      # Post-build static output & link health checks
└── src/
    ├── components/
    │   ├── AboutPage.astro   # Composes the About Me page
    │   ├── DraklandMark.astro# Pure-SVG faceted dragon-shield emblem
    │   ├── Footer.astro      # Compact (Home) & full (About Me) footers
    │   ├── Header.astro      # Sticky site-level nav + page-preserving EN | ES
    │   ├── Hero.astro        # About Me hero + 3-way Audience Jump Bar
    │   ├── HomePage.astro    # Centered Emblem & Realm Atlas Home page
    │   ├── Icon.astro        # Consistent 1.6px-stroke inline SVG icon set
    │   ├── PeersSection.astro# Technical focus & 3-row Daily Stack
    │   ├── RecruitersSection.astro # Role summary, NDA-safe sectors, languages
    │   └── VisitorsSection.astro   # Beyond Work — Drakonico, RPGs, VR
    ├── data/
    │   ├── i18n.ts           # Typed EN / ES copy, anchors, and upcoming spaces
    │   └── links.ts          # Centralized professional & community links
    ├── layouts/
    │   └── Layout.astro      # Font preloads, hreflang, ClientRouter shell
    ├── pages/
    │   ├── index.astro       # Static locale redirect + no-JS fallback
    │   ├── en/
    │   │   ├── index.astro   # /en/
    │   │   └── about/index.astro # /en/about/
    │   └── es/
    │       ├── index.astro   # /es/
    │       └── about/index.astro # /es/about/
    └── styles/
        ├── fonts.css         # Lean self-hosted .woff2 @font-face rules
        └── global.css        # Tailwind v4 @theme tokens, base rules, motion
```

## Editing Content & Expanding

- **Copy & translations**: Edit `src/data/i18n.ts` (`CONTENT.en` and `CONTENT.es`).
- **Contact & social links**: Edit `src/data/links.ts`. Phone number and private email are intentionally omitted, and no CV PDF is hosted (CV is offered on request via LinkedIn).
- **Adding a new page**: Create symmetrical routes under `src/pages/en/<slug>/index.astro` and `src/pages/es/<slug>/index.astro`, pass `pagePath="<slug>/"` to `Layout.astro`, update `nav` / `Header.astro` and `Footer.astro` as needed, and switch its status inside `home.spaces.items` in `src/data/i18n.ts`.

## Prerequisites & Commands

- **Node.js**: `>= 22.23.4`

| Command                   | Action                                                                            |
| :------------------------ | :-------------------------------------------------------------------------------- |
| `npm install`             | Installs dependencies                                                             |
| `npm run dev`             | Starts the local dev server at `http://localhost:4321`                            |
| `npm run build`           | Builds the static site into `./dist/`                                             |
| `npm run preview`         | Serves `./dist/` locally to verify the production build                           |
| `npm run check`           | Runs `astro check` for TypeScript and Astro diagnostics                           |
| `npm run lint`            | Runs ESLint across JS, TS, and Astro files                                        |
| `npm run format`          | Formats repository files with Prettier                                            |
| `npm run format:check`    | Verifies Prettier formatting without modifying files                              |
| `npm run health`          | Runs post-build static route, link, asset, font, and security checks on `./dist/` |
| `npm run verify`          | Runs `format:check`, `lint`, `check`, `build`, and `health` in sequence           |
| `npm run commitlint`      | Validates commit messages against Conventional Commits                            |
| `npm run release:dry-run` | Previews the next `semantic-release` version and changelog notes locally          |
| `npm run astro ...`       | Runs Astro CLI commands                                                           |

### Makefile Shortcuts

[`Makefile`](./Makefile) wraps setup, local serving, builds, verification, and hook commands into consistent targets:

```bash
make help            # List all available targets
make setup           # Install dependencies + pre-commit & commit-msg hooks
make dev             # Start local dev server (override HOST/PORT, e.g. make dev PORT=4331)
make preview         # Build and serve ./dist/ locally
make verify          # Run format-check, lint, check, build, and health
make release-dry-run # Preview the next semantic-release version and notes locally
make clean           # Remove ./dist/ and ./.astro/
```

### Pre-commit Hooks

[`.pre-commit-config.yaml`](./.pre-commit-config.yaml) runs the same five `verify` checks locally (`format:check`, `lint`, `check`, `build`, `health`) on every commit and validates Conventional Commit messages via `commitlint` on `commit-msg`.

After installing `pre-commit`, enable both hooks once in this repository (`make hooks` runs both commands):

```bash
pre-commit install
pre-commit install --hook-type commit-msg
```

To run all hooks manually against the entire repository:

```bash
pre-commit run --all-files
```

## Deployment

Run `npm run build` and deploy the contents of `dist/` to any static file host, object storage bucket, or CDN (no Node runtime or hosting adapter required).

### GitHub Pages (CI/CD)

CI checks and deployment are split into two workflows under `.github/workflows/`:

- **[`verify.yml`](./.github/workflows/verify.yml):** runs `format:check`, `lint`, `check`, `build`, and `health` (plus `commitlint` on PR commits, and on PR titles targeting `master`) on pull requests to `master` and `develop` and manual dispatch, and is reused by `pages.yml` and `release.yml` via `workflow_call`.
- **[`pages.yml`](./.github/workflows/pages.yml):** runs on pushes to `master` and manual dispatch, calls `verify.yml` with `upload-pages-artifact: true`, and deploys `./dist/` to GitHub Pages once all checks pass.

One-time repository setup in GitHub:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. _(Optional)_ Configure your custom domain (e.g., `drakland.com`) in **Settings → Pages → Custom domain** and enforce HTTPS once DNS propagates.

### Automated Releases & Changelog

[`.github/workflows/release.yml`](./.github/workflows/release.yml) runs on pushes to `master` and `develop` (and manual dispatch) to automate versioning, changelog generation, and GitHub Releases using [`semantic-release`](./.releaserc.json) and [Conventional Commits](./commitlint.config.mjs):

- **Branches:**
  - `master` → stable releases (`vX.Y.Z`)
  - `develop` → snapshot pre-releases (`vX.Y.Z-snapshot.N`), marked as GitHub Pre-releases
- **Commit prefixes that trigger releases:**
  - `fix:` → patch release (`0.0.1` → `0.0.2`)
  - `feat:` → minor release (`0.0.1` → `0.1.0`)
  - `BREAKING CHANGE:` in footer or `feat!:` / `fix!:` → major release (`0.x.y` → `1.0.0`)
- **What it publishes:** generates/updates `CHANGELOG.md`, bumps `package.json` and `package-lock.json` (with `"private": true` and `npmPublish: false` so nothing is published to npm), commits them back to the triggering branch with `[skip ci]`, and creates a GitHub Release with generated notes.
- **GitHub App setup (required for `release.yml`):**
  1. Create a GitHub App with Webhook disabled and repository permissions: **Contents: Read and write**, **Issues: Read and write**, **Pull requests: Read and write** (plus **Metadata: Read-only**).
  2. Install the App on this repository.
  3. Add two repository Actions secrets: `RELEASE_APP_ID` and `RELEASE_APP_PRIVATE_KEY`.
  4. Add the GitHub App to the **Bypass list** in any `master` / `develop` branch or `v*` tag rulesets so it can push release commits, tags, and GitHub Releases directly.

## License

This repository uses a split license — see [LICENSE](./LICENSE) for full terms:

- **Original source code** (layouts, templates, styling, scripts, and build configuration) is licensed under the **MIT License**.
- **Original personal content and visual assets** (present and future) — original written prose/translations and original personal images, emblems, and custom SVGs created or owned by Iván Serrano (Drakonico) — are **All Rights Reserved**.
- **Personal identity and contact links** — no permission is granted to use personal names, aliases, domain name, handles, or links to imply affiliation, endorsement, or impersonation.
- **Third-party materials and public knowledge** — dependencies, fonts (SIL OFL 1.1), brand marks, trademarks, and public facts remain with their respective owners and are not claimed under this license.
