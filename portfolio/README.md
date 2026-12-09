# Aryan Pandit Portfolio

A Vite + React single-page portfolio, styled with Tailwind CSS.

## Requirements

- Node.js 20.19 or newer
- npm 10 or newer

## Local development

```bash
npm ci
npm run dev
```

## Release check

```bash
npm run check
```

This runs the linter and produces the production bundle in `dist/`.

## Deploy

Deploy the contents of `dist/` to any static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages). Use these settings when a host asks:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 20.19+

The Vite `base` is relative, so the built asset paths work both at a domain root and under a project subpath.
