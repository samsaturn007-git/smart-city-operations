# Smart City Operations

A dashboard for city operators to review parking capacity, traffic conditions, street lighting and reported hazards. Area selection connects citywide summaries to individual locations.

![Parking analytics for Pune showing capacity and location-level availability](docs/screenshots/parking-analytics.png)

*Local preview of the parking tab with sample occupancy data.*

## Investigate a busy area

1. In **Analytics**, select **Parking** and compare occupied spaces with available capacity.
2. Look at the location breakdown. An area can have spaces available overall while a single location is close to capacity.
3. Switch to **Traffic Flow** or **Street Lights** to inspect another service in the same area. Use **Alerts** and **City Updates** for incidents and announcements.

[Analytics panels](src/components/analytics/) · [Alerts](src/pages/AlertsPage.tsx) · [Hazards](src/pages/HazardsPage.tsx) · [City updates](src/pages/CityUpdatesPage.tsx)

## Run locally

Copy `.env.example` to `.env` and configure the integrations you use. Keep private credentials out of client builds.

```sh
npm ci
npm run dev
```

The Vite command starts the web client. The [Express server](server/index.ts) uses MongoDB. Configure its mail and signing credentials in the server environment.

The [package scripts](package.json) build and serve the client. The server is a separate TypeScript entry point. Review `MONGODB_URI`, `JWT_SECRET` and mail settings before using it. Keep database credentials and signing keys in the server environment. Map integrations require their own restricted browser keys.
