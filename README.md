# Gopala Krishna Portfolio

React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React portfolio site.

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages

This repo includes a GitHub Actions workflow that builds and deploys the site to GitHub Pages.

If this is a project repository, the workflow builds with the repository name as the Vite base path.
If this is a user site repository named `YOUR_USERNAME.github.io`, edit `.github/workflows/deploy.yml` and use:

```bash
npm run build -- --base=/
```
