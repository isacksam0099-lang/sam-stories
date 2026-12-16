# SAM STORIES V5.0 — Change Log

- Retained original V4.2 pages, styles, data store, reader, story and Admin Studio layout.
- Added V5 pages for Community, Reader Profile, Author Studio, Bookstore and Notifications.
- Added V5 responsive dark UI stylesheet and PWA manifest/service-worker shell caching.
- Added Supabase migration for social graph, reading lists, reviews, community, notifications, drafts, analytics foundation, achievements, streaks and ebook catalogue/purchase intents.
- Replaced browser PIN-based Admin Studio access with Supabase Auth plus server-side platform-admin role verification.
- Removed public hard-coded admin PIN/master recovery credentials.
- Restricted broad V4 story/chapter/comment/chat policies and locked legacy sensitive tables.
- Changed coin purchase initiation to create PENDING transactions; only verified webhook processing can credit Coins.
- Added server-side price lookup for PDF unlock and ebook purchase intent.
- Disabled client-issued rewarded-ad credit until provider verification is integrated.

See README.md for mandatory Supabase migration, admin bootstrap and payment-provider configuration steps.
