# Jeffrey L. Autentico — Portfolio

Static site (no build step). Files: `index.html`, `assets/` (résumé PDF, project screenshots).

## Deploy on GitHub Pages (free)
1. Create a public repo (e.g. `CreatorXY1.github.io` for a root URL, or any name for `/<repo>` URL).
2. Upload everything in this folder to the repo root (keep `index.html` at the top level).
3. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`. Save.
4. Wait ~1 minute; your site appears at `https://creatorxy1.github.io/` (or `/<repo>/`).

## Contact form (email via Formspree, free tier)
1. Sign up at formspree.io, create a form, and copy its endpoint (`https://formspree.io/f/xxxxxxx`).
2. In `index.html`, set `const FORM_ENDPOINT="https://formspree.io/f/xxxxxxx";`.
3. Submit once to confirm the email address. Until set, the form opens the visitor's email app (mailto fallback).

## Editing content
All text lives in the `view` object and `shots` array inside the `<script>` of `index.html`.
