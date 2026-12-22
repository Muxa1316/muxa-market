# NFT Market MUXA — MVP starter

A dark-underground Telegram Mini App interface prototype for a digital collectibles marketplace.

## Included in this MVP
- Responsive marketplace UI
- English / Russian language switch
- Category filters and search
- Saved/favorites state (in-memory demo)
- Demo listing creation (in-memory only)
- Telegram Mini App SDK bootstrap
- Dark underground visual identity

## Important limitations
This is a **front-end prototype**, not a live marketplace:
- Listings are not stored on a server.
- No real payment is processed.
- No Telegram gifts, collectible usernames, phone numbers, or TON assets are transferred.
- Demo items and prices are illustrative, not offers for sale.
- Telegram user data must be validated on a backend using Telegram's documented `initData` validation. Never trust `initDataUnsafe` for authentication or authorization.
- Do not collect seed phrases, private keys, Telegram login codes, or passwords.

## Run locally
You can open `index.html` directly for a basic preview. For a more realistic local server, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Telegram Mini Apps require the web app to be hosted at an HTTPS URL and connected to a bot through BotFather. `localhost` is only for local testing.

## Suggested production architecture
- Frontend: React + TypeScript (or retain this lightweight prototype initially)
- Backend: Python FastAPI
- Database: PostgreSQL
- Bot: Telegram Bot API
- Asset verification / transfer: official Telegram-supported flows and TON-compatible integrations where applicable
- Admin: role-based dashboard with audit log

## Suggested data model
- `users`: Telegram user ID, display name, locale, role, created_at
- `listings`: seller_id, category, title, description, price, currency, status, asset_reference
- `favorites`: user_id, listing_id
- `orders`: buyer_id, seller_id, listing_id, status, payment_reference, transfer_reference
- `audit_log`: actor_id, action, entity_type, entity_id, created_at

## Monetization configuration
For launch, monetization is disabled. Keep a server-side setting such as:
- `monetization_enabled = false`
- `marketplace_commission_bps = 500` (5%, reserved for a future phase)

The commission must not be charged while monetization is disabled. Never calculate or enforce marketplace fees solely in frontend code.

## Before real launch
1. Implement backend persistence and secure Telegram `initData` validation.
2. Add moderation and listing review.
3. Verify seller ownership and transferability for each asset category.
4. Implement supported payment and transfer flows.
5. Add dispute handling, refunds where supported, rate limits, and audit logs.
6. Test with non-production assets before enabling real transactions.
