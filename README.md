# Shivam Rawat · Academic Portfolio & Computational Chemistry Workbench

Static portfolio website built with React, TypeScript, Tailwind CSS, and HTML5 Canvas / SVG interactive visualizations, configured for zero-config deployment on **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Build Static Output (`dist/`)

```bash
npm run build
```

Because `vite.config.ts` sets `base: './'`, the built files in `dist/` work automatically on both root user pages (`https://<username>.github.io/`) and project repositories (`https://<username>.github.io/<repo-name>/`).

## Deploy to GitHub Pages

1. Initialize a Git repository in this folder and push to GitHub on branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial academic portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow builds `dist/` and deploys automatically on every push to `main`.
