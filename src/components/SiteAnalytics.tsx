"use client";

import { Analytics } from "@vercel/analytics/next";
import { measure } from "@/lib/experiment";

export function SiteAnalytics({ observeVisits }: { observeVisits: boolean }) {
  return <Analytics beforeSend={event => {
    const url = new URL(event.url, window.location.origin);
    if (event.type === "pageview") {
      // A sibling effect may run before the SDK installs its queue. Wait for
      // the actual pageview and finish its hook before emitting custom events.
      if (observeVisits) queueMicrotask(() => measure("visit"));
      if (url.pathname === "/tools/compare") {
        // Keep campaign attribution without sharing selections or view state.
        const campaign = new URL(url.pathname, url.origin);
        for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
          const value = url.searchParams.get(key);
          if (value) campaign.searchParams.set(key, value);
        }
        return { ...event, url: campaign.href };
      }
      if (url.pathname !== "/research" && url.pathname !== "/search") return event;
      // Keep search terms and prefilled questions private. Preserve campaign attribution.
      url.searchParams.delete("q");
      url.searchParams.delete("draft");
      url.hash = "";
      return { ...event, url: url.href };
    }
    // Custom events need the route only. Exclude drafts, inputs and fragments.
    return { ...event, url: url.origin + url.pathname };
  }} />;
}
