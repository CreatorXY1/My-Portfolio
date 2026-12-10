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

## Visible page-view counter (CounterAPI)
1. Create a free account at [CounterAPI](https://counterapi.dev/) and create a workspace.
2. Create a **public** counter in that workspace.
3. Set `COUNTER_WORKSPACE` to the workspace **Slug** and `COUNTER_NAME` to the counter **API Slug** shown in CounterAPI. In the current setup, both are `page-views-for-counts`; the counter's display name is `page-views`. The footer increments on every page load, including reloads.

The total is global, but it counts page views rather than unique people. The page calls CounterAPI directly with the browser's Fetch API, then reads the current counter value to avoid displaying a buffered stale increment response. If that read fails after a successful increment, it logs a warning and displays the successful increment response instead. If the configured counter API slug is missing, the footer shows “Not configured”; other increment failures show “Unavailable.” Do not put an API key in this public page; a public counter can be changed by anyone who knows its workspace and slug, so treat the number as an approximate display rather than protected analytics.

## Editing content
All text lives in the `view` object and `shots` array inside the `<script>` of `index.html`.
