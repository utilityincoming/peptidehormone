import { track } from "@vercel/analytics";

type Visit = { start: number; last: number; returned: boolean; asks: number };

// Counts and timestamps stay local. Never emit a browser ID or a question.
export function observe(previous: Visit | null, action: "visit" | "ask", now: number) {
  const first = !previous || now - previous.start >= 28 * 86400000;
  const state = first ? {start: now, last: now, returned: false, asks: 0} : {...previous};
  const events: string[] = [];
  if (first) events.push("experiment_visitor");
  if (first || now - state.last >= 1800000) {
    events.push("experiment_session");
    if (!first && !state.returned) {
      events.push("experiment_return");
      state.returned = true;
    }
  }
  if (action === "ask") {
    state.asks++;
    if (state.asks === 1) events.push("experiment_asker");
    if (state.asks === 2) events.push("experiment_second_question");
  }
  state.last = now;
  return { state, events };
}

export function measure(action: "visit" | "ask") {
  try {
    const key = "ph-authority-1";
    const {state, events} = observe(JSON.parse(localStorage.getItem(key) || "null"),action,Date.now());
    localStorage.setItem(key, JSON.stringify(state));
    for (const event of events) track(event);
  } catch { /* Storage is optional. */ }
}
