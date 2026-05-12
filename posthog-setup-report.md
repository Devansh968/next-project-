<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into your DevEvent Next.js app. Here's a summary of all changes made:

- **`instrumentation-client.ts`** (new): Initializes PostHog client-side using the Next.js 16 `instrumentation-client` pattern. Configured with a reverse proxy path (`/ingest`), exception capturing, and debug mode in development.
- **`next.config.ts`** (updated): Added reverse proxy rewrites so PostHog traffic routes through `/ingest` on your own domain, reducing the chance of tracking blockers intercepting events.
- **`.env.local`** (new): Created with `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` environment variables.
- **`components/ExploreBtn.tsx`** (updated): Added `explore_events_clicked` capture to the existing `onClick` handler.
- **`components/EventCard.tsx`** (updated): Added `'use client'` directive and `event_card_clicked` capture (with `title`, `slug`, `location`, and `date` properties) to the card's `onClick`.

| Event | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the "Explore Events" CTA button on the home page | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on an event card to view event details | `components/EventCard.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](/dashboard/1555391)
- [Explore Events Button Clicks](/insights/4bwgUCWQ) — total CTA clicks (bold number)
- [Event Card Clicks Over Time](/insights/dO07fIib) — daily trend of event card interactions
- [Most Clicked Events](/insights/6v3SruWz) — bar chart broken down by event title
- [Unique Users Engaging with Events](/insights/NgbIqJJy) — daily active users clicking event cards
- [Explore to Event Click Funnel](/insights/fCtxa59S) — conversion funnel from CTA click to event card click

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
