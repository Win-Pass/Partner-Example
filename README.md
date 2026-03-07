# Winpass Partner Example

This is a Cloudflare Worker that demonstrates how a partner site can integrate with the Winpass identity provider using the [Hono](https://hono.dev/) framework and `openid-client`.  
It renders a mock partner portal that lists promotional bonuses and pulls KYC details for the logged-in user after a successful OpenID Connect flow.

## Prerequisites

- Node.js 18+ and npm
- [Cloudflare Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- Access to a Winpass-compatible OpenID Connect issuer and a KYCAID API key

## Local Development

```bash
npm install
npm run dev
```

`npm run dev` starts Wrangler in local development mode, exposing the worker on <http://127.0.0.1:8787>.  
Use `npm run deploy` to publish the worker to Cloudflare once configuration is in place.

## Configuration

Set the required bindings in `wrangler.toml` or with `wrangler secret put`.  
Wrangler example values are already provided for the demo instance; replace them with your own credentials.

| Variable | Required | Description |
| --- | --- | --- |
| `ISSUER_URL` | ✅ | Base URL of the OIDC issuer (well-known configuration must be available). |
| `CLIENT_ID` | ✅ | Client identifier registered with the issuer. |
| `REDIRECT_URI` | ✅ | Callback URL registered in the OIDC client; must point to `/callback`. |
| `SESSION_SECRET` | ✅ | Secret used for signing session data. |
| `KYCAID_API_KEY` | ✅ | API key used to retrieve KYC profiles from KYCAID. Set as a secret (`wrangler secret put KYCAID_API_KEY`). |
| `SESSIONS_KV` | ✅ | Cloudflare KV namespace binding used to store sessions and PKCE state. |

The worker persists PKCE state and user sessions in KV and issues the `winpass_session_id` cookie after login.

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Main landing page. If a valid `winpass_session_id` cookie exists, renders the authenticated dashboard with user info and available bonuses; otherwise shows the login screen. |
| `GET` | `/login` | Starts the OIDC authorization flow. Generates PKCE values, stores them in KV, sets transient cookies (`oidc_state`, `oidc_nonce`), and redirects the browser to the issuer. Accepts an optional `redirect` query parameter that is sanitized to the same origin before being reused. |
| `GET` | `/callback` | Receives the OIDC authorization response. Exchanges the authorization code for tokens, fetches user info, creates a session entry in KV, sets the `winpass_session_id` cookie, and redirects to the sanitized post-login target. Returns an error page if verification fails. |
| `GET` | `/logout` | Logs the user out by deleting the KV session (if present), clearing cookies, and redirecting to the global Winpass logout endpoint. |
| `GET` | `/bonus/:bonus_id` | Requires an authenticated session. Retrieves the user’s KYC profile via the KYCAID API and renders the bonus detail page if the bonus exists; otherwise serves a “no bonus” message. |

Generated HTML for each route lives under `src/` (`login.ts`, `main.ts`, `bonus.ts`, `no_bonus.ts`). The bonus catalog data is stored in `src/data/bonuses.js`.

## Deployment Notes

1. Log in with Wrangler: `wrangler login`
2. Ensure the KV namespace referenced in `wrangler.toml` exists (or run `wrangler kv namespace create SESSIONS_KV` and update the IDs).
3. Configure secrets and variables in the target environment.
4. Publish with `npm run deploy`.

With the worker deployed, direct users to `/login` (optionally with a `redirect` query) to initiate authentication, then let the worker serve bonus content and KYC-driven experiences.

