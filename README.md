# Smart City Operations

A React dashboard for monitoring traffic, parking, public safety and street lighting. Operators can review alerts and publish city updates.

## Run locally

Copy `.env.example` to `.env` and configure the integrations you use. Keep private credentials out of client builds.

```sh
npm ci
npm run dev
```

The Vite command starts the web client. The [Express server](server/index.ts) uses MongoDB. Configure its mail and signing credentials in the server environment.
