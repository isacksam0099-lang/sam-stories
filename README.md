# SAM STORIES V6.4.1 — Owner Control & Reader Platform

V6.4.1 repairs the empty catalogue and server-side payment-details workflow. The platform moves reader accounts, story catalogue and chapters, chapter unlocks, favourites, themes, submissions, bookstore purchases, alerts, community posts and sponsor placements to a Node.js backend. The Home page and the newer reader pages now use the same server reader session when Supabase is not configured.

## Quick start (Windows 10/11)
Requires Node.js 20+. No third-party npm package installation is required.

```bat
npm run create-admin
npm start
```

Open `http://localhost:3000` and `http://localhost:3000/admin.html`. Detailed steps are in `SETUP.md`.

## V6.4 functionality
- Server-backed reader registration/login with a 100-Coin welcome bonus per account, stored once on the server.
- Shared story catalogue and chapter storage; Admin can publish stories and chapters.
- Paid chapter unlocks deduct Coins on the server and hide locked chapter content until purchase.
- Server-backed favourite hearts for stories/books.
- Ten purchasable themes; Admin can change each theme's Coin price. Theme purchase ownership is server-side; theme CSS can be downloaded.
- Author submissions require title, summary and first-chapter content; the configured Coin fee is deducted on the server. Submissions queue while the owner is offline. Admin can approve and publish them.
- Community posting, reader profiles, owner Sam profile/follow, alerts, bookstore and book purchases.
- Admin can pause individual services (shown as Coming Soon), add books, send alerts, manage sponsor placements and adjust submission/theme prices.
- Sponsor ads are manually entered by the owner. This is not an automatic Google AdSense/ad-network integration and does not create verified ad revenue.
- Story content, chapter content, account balances, unlocks, favourites, submissions, notifications and commerce records are stored server-side.

## Important limitations — do not treat this as fully commercial/live yet
1. **HaloPesa and Airtel Money checkout are not connected.** The UI is disabled so no real money is requested and no Coins are credited falsely. See `PAYMENTS-SETUP.md`. ClickPesa documents both methods, but merchant onboarding, credentials, callback verification, payment idempotency and reconciliation are still required. Its current quickstart says there is no sandbox and API calls move real funds; do not run live API tests casually.
2. **Author cash payouts are not active.** Authors can submit stories using Coins, but there is no verified cash-earnings/payout ledger yet.
3. **Email verification and password-reset email are not configured.** Welcome bonus is once per registered account/email, not verified human identity; duplicate email aliases could still create more than one account.
4. **The JSON database is for local/single-instance use.** It is not a production multi-user database. Before public launch, migrate to PostgreSQL or another transactional database and test backups/restore. Do not deploy this JSON-file backend to Vercel/serverless or multiple instances.
5. **Owner offline behavior:** once hosted on an always-on persistent Node.js service, readers can register, submit stories and receive alerts while the owner is offline. If the PC running `npm start` is switched off, the local website stops. Admin review/approval still requires the owner to return.
6. PDF unlocks, full-story bundle purchases, password recovery, automated ad rewards and some legacy comment features are intentionally disabled/not connected rather than pretending to work.
7. Existing browser-only seed stories are not automatically public. Sign into Admin Studio and use **Hamisha hadithi za awali za browser kwenda server** once to import local stories/chapters.

## Security notes
- Admin and reader passwords are hashed on the server using salted scrypt; sessions use HttpOnly, SameSite=Strict cookies and Secure in production.
- Login/registration are rate-limited; state-changing requests are same-origin checked. Private folders and server source are blocked from HTTP access.
- The old local browser account/password store is cleared on first migration to server authentication. Readers must register again on the server.
- Do not commit `data/backend.json`, `.env`, API keys or payment secrets. Use HTTPS and a private persistent disk.
