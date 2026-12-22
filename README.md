# Brownstone AI & Infrastructure

A high-performance, edge-deployed lead generation and telemetry tracking platform for Fractional CIO & AI Strategy services.

## Architecture

This platform is engineered for maximum security, zero-trust data sovereignty, and zero-cost operational scalability.

- **Framework:** Next.js 16 (App Router)
- **Build Adapter:** OpenNext for Cloudflare (`@opennextjs/cloudflare`)
- **Deployment:** Cloudflare Workers (Edge Network via Wrangler)
- **Database:** Supabase (PostgreSQL)
- **Email Notifications:** Resend API (fetch-based, edge-compatible)
- **Styling:** Tailwind CSS v4
- **Security:**
  - Row-Level Security (Append-Only Ingestion Vault)
  - Next.js Server Actions with built-in Honeypot spam mitigation
  - Edge-runtime API processing

## Environment Variables

The following secrets must be configured in the Cloudflare Dashboard (**Workers & Pages > brownstone-web > Settings > Variables**) and in `.dev.vars` for local development:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (for server-side inserts) |
| `RESEND_API_KEY` | Resend API key for email notifications |
| `ADMIN_EMAIL` | Primary notification recipient (e.g., mychael.brown@brownstone-ai.com) |
| `ADMIN_SMS_GATEWAY` | Email-to-SMS gateway for high-priority alerts |

## Development

Build and preview the Cloudflare Worker locally:

```bash
npx opennextjs-cloudflare build
npm run preview
```

## Cloudflare Workers Deployment

This repository uses OpenNext to deploy to **Cloudflare Workers**. Configure the
environment variables above in the `brownstone-web` Worker, authenticate Wrangler,
then build and deploy:

```bash
npx opennextjs-cloudflare build
npm run deploy
```
