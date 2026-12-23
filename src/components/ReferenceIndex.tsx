import Link from "next/link";
import { referenceCounts } from "@/lib/reference-counts";
import styles from "./reference-index.module.css";

const sections = [
  { id: "molecules", label: "molecules", href: "/catalog",
    icon: <><path d="m8 12 8-5 8 5v9l-8 5-8-5zM24 12l5-4M8 21l-5 4" />
      {[[8,12],[16,7],[24,12],[24,21],[16,26],[8,21],[29,8],[3,25]].map(([x,y]) =>
        <circle key={x+"-"+y} cx={x} cy={y} r="2.25" fill="var(--mist)" />)}</> },
  { id: "families", label: "signaling families", href: "/families",
    icon: <><path d="M16 9v6M6 22v-7h20v7M16 15v7"/><circle cx="16" cy="6" r="3" />
      {[6,16,26].map(x => <circle key={x} cx={x} cy="25" r="3" />)}</> },
  { id: "essays", label: "essays", href: "/insights",
    icon: <><path d="M16 8Q11 4 3 6v20q7-2 13 2 6-4 13-2V6q-8-2-13 2v20M7 11q3-.5 5 1m-5 4q3-.5 5 1m8-5q2-1.5 5-1m-5 6q2-1.5 5-1" /></> },
  { id: "comparisons", label: "comparison pages", href: "/compare",
    icon: <path d="M3 10h25l-6-6m7 18H4l6 6M16 5v20" /> },
  { id: "tools", label: "tools", href: "/tools",
    icon: <><path d="M4 4v24h25M8 9c6 0 5 14 20 14M8 22l8-12 4 3 8-8" /><circle cx="16" cy="10" r="2" fill="var(--mist)" /></> },
] as const;

/** Inventory stays on the server. Keep the count, label and destination together. */
export function ReferenceIndex() {
  return (
    <nav aria-label="Reference by section" className={styles.index}>
      <ul className="page-shell">
        {sections.map(({ id, label, href, icon }) => (
          <li key={id}>
            <Link href={href}>
              <svg aria-hidden="true" width="35" height="35" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round">{icon}</svg>
              <span><data value={referenceCounts[id]}>{referenceCounts[id]}</data>{" "}{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
