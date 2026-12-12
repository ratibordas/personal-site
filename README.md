# Personal site

## Local development

```sh
npm ci
npm run dev
```

Open [Russian](http://localhost:4321/ru/) or [English](http://localhost:4321/en/).

Project commands use the pinned Node.js 22.23.4 through `npm exec` without changing the system Node.js version. The first run requires access to npm.

## Verification and GitHub Pages build

```sh
npm run verify
SITE_BASE=/personal-site/ npm run verify
SITE_BASE=/personal-site/ npm run preview -- --port 4322
```

`verify` builds the site and checks both languages, links, anchors, assets, metadata and exclusion of the prototype from production.

Preview the Pages build at [Russian](http://localhost:4322/personal-site/ru/) or [English](http://localhost:4322/personal-site/en/).

With the preview server running, run UI checks in a second terminal using the installed Microsoft Edge:

```sh
UI_BASE_URL=http://localhost:4322/personal-site/ npm run test:edge
```

The checks open a visible Edge window without downloading a browser. Screenshots and results are saved under `.superpowers/sdd/2026-12-12-editorial-landing/edge/`.
