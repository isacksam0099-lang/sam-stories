# SAM STORIES — HaloPesa & Airtel Money setup

This build exposes a safe payment-status endpoint and deliberately refuses to create a payment until a real merchant adapter is configured. It does not collect phone numbers or credit Coins from a screenshot/manual reference.

## Gateway option for both requested networks
ClickPesa's official Tanzania payment pages list both HaloPesa and Airtel Money as supported methods through one integration: https://clickpesa.com/payment-gateway/ . Their integration guides are https://clickpesa.com/payment-gateway/payment-and-payout-methods/halopesa-api-integration-guide/ and https://clickpesa.com/payment-gateway/payment-and-payout-methods/airtel-money-api-integration-guide/ . API reference: https://docs.clickpesa.com/ .

Important: ClickPesa's current Quickstart says it does not provide a sandbox; API requests are against production and move real funds, and API access requires approved KYC. Do not test live API calls with real money until an eligible merchant account, callbacks, ledger, and reconciliation have been reviewed and approved.

## What is needed before live checkout
1. A registered merchant/business account accepted by the selected payment provider/gateway. Provider onboarding/KYC requirements may require an eligible adult/guardian or registered business representative if the owner is under 18; do not bypass those checks.
2. Official merchant API documentation for the specific Tanzania merchant product, sandbox credentials, production credentials, and webhook signing/verification method from each provider.
3. A public HTTPS callback URL on the deployed SAM STORIES host.
4. A persistent database with unique payment references and an immutable ledger.

## Environment variable names reserved by this build
- `CLICKPESA_CLIENT_ID`
- `CLICKPESA_API_KEY`
- `CLICKPESA_WEBHOOK_SECRET` (only if supported/configured in your merchant dashboard)

The earlier direct-provider placeholders `HALOPESA_API_URL`, `HALOPESA_API_KEY`, `AIRTEL_MONEY_API_URL`, and `AIRTEL_MONEY_API_KEY` are not an implemented integration.

These variable names are only readiness indicators at this stage. The provider request/response adapter and signed callback verification are not implemented because the exact official merchant API contract and credentials were not supplied. Setting these variables alone does NOT enable payment processing.

## Required payment lifecycle
Create a pending server-side payment -> redirect/request payment using provider API -> verify provider callback signature server-side -> verify amount, currency, merchant reference and status -> credit Coins once using an idempotent transaction -> record provider reference and ledger entry. Never trust browser success screens or user-submitted SMS screenshots as proof.

Do not accept live payments until the full lifecycle is implemented and tested in each provider's sandbox.
