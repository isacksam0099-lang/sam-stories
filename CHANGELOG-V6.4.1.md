# SAM STORIES V6.4.1 — Content recovery and navigation repair

- Fixed the empty public catalogue: the server now seeds four starter stories, seven chapters and three Coming Soon entries on a fresh install. Existing V6.4 databases with an empty catalogue are recovered once without overwriting populated catalogues.
- Fixed the Payment Details modal, which called a missing render function. Payment details now load from and save to the server, so all visitors see the Admin-managed values.
- Fixed Coming Soon administration to read, create and delete entries through the server database.
- Extended legacy-browser migration to include author submissions and payment details, and made Admin import available automatically at sign-in.
- Fixed Admin submissions to read server submissions and publish imported legacy submissions correctly.
- Added a visible SAM STORIES house-promotion fallback when no paid sponsor placement exists. It does not claim ad revenue or reward Coins.
- Corrected the older sponsor form so it creates a real sponsor placement with a destination URL instead of displaying fictitious reward/revenue promises.
- Kept HaloPesa/Airtel automatic checkout disabled until the official merchant integration is implemented and verified.
