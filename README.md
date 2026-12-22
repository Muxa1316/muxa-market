# MUXA — Telegram Collectible Gifts catalogue

A static Telegram Mini App frontend prototype for GitHub Pages.

## Included
- 50 real Telegram collectible gift collection names.
- Collection floor prices in USD, sourced from Sales Tracker snapshot (22 Dec 2026).
- Responsive catalogue: 5 columns on desktop, 2 on phones.
- Search, sorting, collection detail modal, Telegram Mini App SDK bootstrap.
- Attempts to load Fragment collection thumbnail artwork using the documented thumbnail URL pattern. If an image is unavailable, the card falls back to initials; no generated art is used.

## Important limitations
- This is a catalogue prototype, not a functioning marketplace.
- Prices are a dated snapshot and are not guaranteed live prices. Refresh them from https://salestracker.tg/gifts before relying on them.
- Image endpoint pattern is based on the public Telegram Gifts reference; individual thumbnail availability has not been verified from this environment. The page hides broken images and shows a typographic fallback.
- No login, listing submission, moderation, database, ownership verification, wallet, payments, or actual NFT transfer is implemented.
- MUXA is not affiliated with Telegram. Floor price means the cheapest current listing in a collection, not a guaranteed transaction price.

## Deploy to GitHub Pages
1. Unzip the project.
2. In the `muxa-market` GitHub repository, replace the existing `index.html`, `styles.css`, `app.js`, and `README.md` with these files.
3. Commit the changes to the branch/folder currently used by GitHub Pages.
4. Open `https://muxa1316.github.io/muxa-market/` and refresh. If the old version remains, wait a minute and hard-refresh.
5. Your Telegram Mini App uses the same URL, so it will show the updated site after the cache refreshes.
