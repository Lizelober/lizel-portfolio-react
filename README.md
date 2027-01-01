# Lizel Graaff — React Portfolio

A responsive React portfolio built with Vite. The design uses a dark navy base, violet/cyan accents, developer-inspired details and responsive project case studies.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This project is configured for the repository path `/portfolio_web/` in `vite.config.js`.

1. Create a new branch or back up the existing `portfolio_web` repository before replacing files.
2. Copy the contents of this project into the repository root.
3. Run `npm install` and `npm run build`.
4. Deploy the generated `dist` folder using GitHub Pages. The simplest approach is GitHub Actions with the official Vite/GitHub Pages workflow, or publish `dist` from a `gh-pages` branch.
5. Confirm the repository's Pages settings and check the published site.

If you deploy at a different URL or repository name, update `base` in `vite.config.js`.

## Update project details

Project descriptions, stack badges and live/source links are in the `projects` array in `src/main.jsx`. Skills are in the `skills` array in the same file.

## Notes

- No email address or LinkedIn URL has been invented; the contact section currently links to GitHub.
- Project descriptions and technologies are based on the current portfolio content.
- Replace the CSS mock project previews with real screenshots when you have suitable images.
