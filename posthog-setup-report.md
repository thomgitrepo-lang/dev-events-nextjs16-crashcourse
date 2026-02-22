<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the DevEvent Next.js App Router application. Here's a summary of everything that was set up:

## What was done

- **`posthog-js` installed** via npm into the project dependencies.
- **`instrumentation-client.ts`** created at the project root — the correct Next.js 15.3+ pattern for initialising PostHog client-side. Includes error tracking (`capture_exceptions: true`) and debug mode in development.
- **`next.config.ts`** updated with reverse proxy rewrites (`/ingest/*` → PostHog ingestion endpoint) and `skipTrailingSlashRedirect: true`, reducing the chance of events being blocked by ad-blockers.
- **`.env.local`** created/updated with `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` — API key is never hardcoded in source files.
- **`components/ExploreBtn.tsx`** — converted onClick to a named handler that calls `posthog.capture('explore_events_clicked')` alongside the existing `console.log`.
- **`components/EventCard.tsx`** — converted to a `'use client'` component and added a click handler that calls `posthog.capture('event_card_clicked')` with rich metadata (title, slug, location, date).
- **`components/HomePageAnalytics.tsx`** — new minimal client component that fires `posthog.capture('home_page_viewed')` once on mount to mark the top of the discovery funnel.
- **`app/page.tsx`** — updated to render `<HomePageAnalytics />` alongside existing content.

## Events instrumented

| Event Name | Description | File |
|---|---|---|
| `home_page_viewed` | User lands on the home page and views the featured events listing — top of the discovery funnel. | `components/HomePageAnalytics.tsx` |
| `explore_events_clicked` | User clicks the "Explore Events" button to scroll down to the events list. | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on an event card to navigate to its detail page. Properties: `event_title`, `event_slug`, `event_location`, `event_date`. | `components/EventCard.tsx` |

## Next steps

We've built a dashboard and insights for you to keep an eye on user behavior, based on the events we just instrumented:

### Dashboard
- [Analytics basics](https://us.posthog.com/project/320295/dashboard/1298640)

### Insights
- [Discovery Funnel Overview](https://us.posthog.com/project/320295/insights/75g32DZK) — Trend line showing all three funnel events over the last 30 days
- [Event Discovery Funnel](https://us.posthog.com/project/320295/insights/WCfjIY4u) — Ordered conversion funnel: Home Page → Explore Click → Event Card Click
- [Unique Visitors Daily (Home Page)](https://us.posthog.com/project/320295/insights/M5UXfgcE) — Daily unique users reaching the home page
- [Top Clicked Events (Bar Chart)](https://us.posthog.com/project/320295/insights/lcUNPdyO) — Which event cards are clicked most, broken down by event title

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/posthog-integration-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
