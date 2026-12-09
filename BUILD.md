# PSM Innovation Pvt Ltd — Build Documentation

> **Primary build:** PSM Innovations Private Limited is the primary and going-forward application build. The repository root is now the canonical codebase. The Onlines reference clone lives in `cloned/`, and the previous root codebase lives in `old_code_data/`.

## 1. Scope

The repository root is the clean home for the Problem Solving Mind website under the legal/brand identity **PSM Innovation Pvt Ltd**.

- Repository root — canonical application code, configuration, assets and images.
- `app/` — routes, layouts, metadata, global CSS, generated reference markup and app components.
- `lib/` — site data, navigation and schema helpers.
- `public/` — static assets; kept at the root as required.
- `app/images/` — source images; kept at the root as required.
- `cloned/` — Onlines.com.ar mirror, clone script and reference renderer.
- `old_code_data/` — previous root codebase, retained for reference only.

Do not import application code from `cloned/` or `old_code_data/`. Port anything needed into the root application deliberately.

## 2. Brand and content source of truth

| Field | Canonical value |
| --- | --- |
| Legal / primary name | PSM Innovations Private Limited |
| Legacy brand | Problem Solving Mind (PSM) |
| Tagline | Building Products. Solving Problems. |
| Existing public domain | `https://www.problemsolvingmind.com` |
| Existing contact email | `hello@problemsolvingmind.com` |
| Existing contact phone | `+91 93602 07861` |
| Location | Pondicherry, Tamil Nadu, India |

Rules:

- Use **PSM Innovations Private Limited** in legal, metadata, schema, footer, README and documentation contexts.
- Keep **Problem Solving Mind (PSM)** where it is still needed for legacy recognition, SEO continuity and external citations.
- Do not introduce a third name, acronym expansion or brand spelling.
- Every new documentation file must open with the canonical primary-build statement above.

## 3. Target stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- Static export where hosting requires it (`output: "export"`)
- `tsc --noEmit` as the typecheck gate
- Browser check of the exported output as the visual gate

There is no lint or test runner configured yet. Add one here first before retrofitting any legacy code.

## 4. Root structure

```text
.
├── BUILD.md                 # this file
├── app/                     # routes, layouts, metadata, global CSS
│   ├── components/          # reusable UI and section components
│   ├── images/              # source images; kept at the root
│   └── reference/           # generated PSM reference markup
├── lib/                     # site data, navigation and schema helpers
├── public/                  # static assets; kept at the root
├── scripts/                 # prepare and serve scripts
├── cloned/                  # Onlines mirror, cloner and reference renderer
├── old_code_data/           # previous root codebase
├── package.json
├── tsconfig.json
└── next.config.mjs
```

## 5. Commands

Run all commands from the repository root:

```bash
npm run dev          # local dev server
npm run prepare:home # regenerate PSM home markup, CSS and assets
npm run build        # production build / static export
npm start            # serve the static export from out/
npx tsc --noEmit     # typecheck
```

`prepare:home` reads the canonical source `scripts/data/psm-home-source.json` (ported from the Onlines mirror) at prepare/build time and copies source images from `app/images/optimized/`. It does not read anything from `cloned/` and does not fetch from the network or read a mirror at runtime.

If static export is enabled, remember that `headers()`, redirects and rewrites in `next.config.mjs` are inert at export time. Do not rely on them for required behaviour.

## 6. Build gates

A change is not done until all of these pass:

1. `npx tsc --noEmit`
2. `npm run build`
3. Browser check of the generated output at desktop and mobile widths
4. Internal links, canonical URLs, sitemap, robots and metadata use the canonical name/domain rules above
5. Images and fonts resolve locally; no accidental runtime dependency on a scraping mirror
6. Reduced-motion and keyboard navigation still work

Record any intentional exception in this file rather than leaving it implicit.

## 7. Legacy and cloned material

- `old_code_data/` contains the previous PSM routes, components, data, configs and docs. Treat it as read-only reference.
- `cloned/` contains the Onlines mirror and cloner. Treat it as read-only reference unless the reference design needs to be refreshed.
- Static assets and images remain at the root: `public/` and `app/images/`.
- Preserve useful public URLs where possible, or document redirects explicitly if the routing differs.
- Keep the `/llms.txt`, `/llms-full.txt`, `/robots.txt` and `/sitemap.xml` surfaces in scope; they are part of the public contract.

## 8. Open decisions

- Final URL strategy for legacy PSM routes.
- Whether to retain the existing domain as the sole canonical domain.
- Whether to add automated a11y and link checks to the build gates.
- Whether to delete `old_code_data/` after all useful material has been ported.
