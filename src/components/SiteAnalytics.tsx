"use client";

import { Analytics } from "@vercel/analytics/next";

export function SiteAnalytics() {
  return <Analytics beforeSend={event => {
    if (event.type !== "event") return event;
    const url = new URL(event.url, window.location.origin);
    if (url.pathname !== "/pipeline") return event;
    // Keep user-supplied query parameters and fragments out of report events.
    return { ...event, url: url.origin + url.pathname };
  }} />;
}
