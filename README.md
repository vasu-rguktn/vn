# Srinivasu Challapalli (Vasu neninthe) — Minimalist Portfolio

A clean, responsive, zero-build static portfolio built with **React 18 + HTM**, **Bootstrap 5.3**, and custom CSS variables following color theory (60% neutral canvas, 30% elevated surface & ink, 10% sapphire & warm amber accents) and editorial typography (**Instrument Serif** + **Plus Jakarta Sans** + **Courier Prime**).

## Folder Structure

```text
vn-folio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── favicon.svg
    ├── og-cover.svg
    ├── profile-placeholder.svg
    ├── resume.pdf
    └── icons/
        ├── corda.svg
        ├── excel.svg
        ├── justinmind.svg
        └── powerbi.svg
```

## Customizing Content

All text, links, experience entries, skills, and projects live in `PORTFOLIO_DATA` at the top of `script.js`:

1. **Photo**: Replace `assets/profile-placeholder.svg` with your portrait photo (or update the `<img src>` in `script.js`).
2. **Résumé**: Replace `assets/resume.pdf` with your actual CV PDF.
3. **Showreel**: Update `PORTFOLIO_DATA.identity.showreelUrl` in `script.js`.
4. **Contact Form**: Update `PORTFOLIO_DATA.identity.formEndpoint` in `script.js` with your Formspree or Web3Forms URL (defaults to `mailto:` fallback).
5. **Social & Project Links**: Update `PORTFOLIO_DATA.socials` and `PORTFOLIO_DATA.projects` in `script.js`.

## Deploy

- **GitHub Pages**: Push to `main`, open **Settings → Pages**, and deploy from `main / (root)`.
- **Vercel**: Import the repo with **Framework Preset: Other** and no build command.
- **Render Static**: Create a **Static Site**, leave **Build Command** empty, and set **Publish Directory** to `.`.
