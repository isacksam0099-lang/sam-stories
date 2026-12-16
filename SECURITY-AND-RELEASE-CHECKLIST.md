# SAM STORIES V6.4 — Security and release status

## Implemented in this build
- Blocks HTTP access to `data/`, `scripts/`, `supabase/`, hidden paths, server source and package/setup documentation.
- Adds security headers, same-origin checks for state-changing requests and login/registration throttling (5 attempts per IP per 15 minutes).
- Uses salted scrypt hashes for server-side Admin/reader passwords and HttpOnly, SameSite=Strict cookies (Secure in production).
- Clears the legacy local browser account/password records on first migration to server authentication. New local-mode account registration/login uses the Node backend.
- Stores reader balances, welcome bonus, chapter unlocks, favourites, themes, author submissions, stories/chapters, Bookstore purchases, alerts, community posts and sponsor placements server-side.
- Validates Coin deductions for chapter, theme, book and author-submission purchases on the server. Locked chapter content is not sent until unlocked.
- Admin can suspend readers, control feature availability, manage theme/submission prices, add books/sponsor placements, send alerts, and publish reviewed submissions.
- Escapes reader/story/comment content in rendered HTML to reduce stored XSS risk.
- Disables unverified payment, PDF, bundle, ad-reward and payout flows rather than generating fake balances or revenue.

## Not ready for live commercial launch
1. HaloPesa/Airtel Money checkout and signed provider callback verification are not implemented. Coin top-up is disabled.
2. Author cash earnings and payout/disbursement ledger are not implemented.
3. Email verification, secure email password reset, account recovery and multi-factor Admin authentication are not implemented.
4. The JSON file database is single-instance and not transaction-safe for high concurrency. Migrate to PostgreSQL or another transactional database before public commercial use.
5. Manual sponsor placements are not an automatic ad network and do not establish real ad revenue.
6. PDF uploads/unlocks, full-story bundle purchases and some legacy comment functions remain disabled/local.
7. Welcome bonus is once per account/email; without email verification, it is not proof of one bonus per real person.

## Before public launch
- Use an always-on persistent Node.js host, HTTPS, private persistent storage, database backups and tested restoration. Do not use Vercel/serverless for the JSON-file backend.
- Migrate to a transactional database and test concurrent account, Coin and payment operations.
- Complete merchant onboarding with the payment provider/gateway. Follow KYC and legal requirements; if the owner is under 18, an eligible adult/guardian or registered business representative may need to complete merchant onboarding. Do not bypass age or identity checks.
- Implement payment initiation, signed callbacks, idempotent payment references, amount/currency validation, refund handling and reconciliation.
- Add email verification/password reset, Admin MFA, audit logs and content moderation.
- Test all feature toggles, backups, reader suspension, author submission moderation, Coin accounting and mobile layouts.

## Local smoke test
```bash
npm run check
npm start
```
Check `/api/health`; verify `/data/backend.json` and `/server.js` return 404. Do not use real customer money in local testing.
