# SAM STORIES V6.4.1 — Windows setup

## Requirements
- Windows 10/11
- Node.js 20 or newer
- No `npm install` is required for this build.

## Run locally
1. Extract the ZIP to a folder such as `D:\SAM-STORIES-V6.4.1`.
2. Open the folder in File Explorer.
3. Click the address bar, type `cmd`, and press Enter.
4. Create your private Admin account:

```bat
npm run create-admin
```

Enter your Admin email and a strong password of at least 12 characters.

5. Start the site:

```bat
npm start
```

6. Open:
- Website: `http://localhost:3000`
- Admin Studio: `http://localhost:3000/admin.html`
- Official owner profile: `http://localhost:3000/sam-profile.html`

Keep the terminal open while using the local website. Press `Ctrl + C` to stop the server.

## First Admin setup
- Sign in at Admin Studio.
- Open **Service Control & Website Insights** to enable/disable features. A disabled feature appears as Coming Soon.
- The server starts with four published starter stories (seven chapters) and three Coming Soon entries. When Admin signs in, older browser-only stories, chapters, Coming Soon entries, payment details and author submissions are imported automatically where available. You can also use **Hamisha hadithi za awali za browser kwenda server** manually.
- Use the commerce controls to add Bookstore items, sponsor ads, send alerts to readers, set the author-submission fee and set each of the 10 theme prices.
- Approve and publish author submissions from the submissions panel.

## Reader accounts and Coins
- Home, Bookstore, Community, Author Studio, Alerts, Profile, Sam, Favorites and Themes use the same Node reader session when Supabase is not configured.
- New reader accounts receive 100 Coins once per account. The server stores the balance and records the welcome bonus. The first-time bonus message is shown only on registration; the Home banner hides for a signed-in account that has claimed it.
- Author submissions require a title, synopsis and first chapter (minimum 50 characters) and deduct the current Admin-set Coin fee. The submission is saved server-side and can be reviewed later.
- Chapter unlocks, theme purchases and Bookstore purchases are validated and deducted server-side.
- Existing browser-only accounts are not transferred as accounts; the old local user/password records are cleared on first migration. Readers should register again. Existing local stories/chapters can be imported separately using the Admin migration button.

## Payment and advertising status
- HaloPesa and Airtel Money are shown as Coming Soon. Coin checkout is disabled. No money is taken and no Coins are credited until a real merchant integration and verified callback are implemented. Read `PAYMENTS-SETUP.md`.
- Payment Details are edited in Admin and saved to the server, then shown in the public Payment Details modal. They are manual payment instructions only; they do not automatically credit Coins.
- Sponsor ads can be added manually by Admin and appear as clearly labelled sponsored placements. This is not an ad network, and no ad revenue is automatically earned or recorded.
- Author cash payouts are not active.

## Hosting and owner offline operation
- The local JSON database is suitable only for local/single-instance testing. Keep `data/backend.json` private and back it up.
- For a public site that stays online while you are offline, deploy to an always-on persistent Node.js host with HTTPS and a private persistent disk. The host, not your laptop, must remain online.
- Do not deploy this JSON-file backend to Vercel/serverless or run multiple instances. Migrate to PostgreSQL with transactions and backups before commercial public launch.
- The site can accept reader registrations, posts, purchases using existing Coins and author submissions while Admin is offline. Admin review and publication remain manual.

## Local checks
```bat
npm run check
```

Verify `/api/health` returns `ok: true` and that `/data/backend.json` and `/server.js` return 404.
