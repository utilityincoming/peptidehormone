"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { FigureSwitcher } from "./FigureSwitcher";
import styles from "./pathway.module.css";

type Step = [name: string, context: string, slug?: string];
export type Route = {
  label: string;
  steps: [Step, Step, Step];
  verbs: [string, string];
  inward?: boolean;
  outward?: boolean;
  text: string;
};

export function PathwayExplorer({ routes, initial, slug }: { routes: Route[]; initial: number; slug: string }) {
  const [selected, select] = useState(initial);
  const { steps, verbs, text, inward, outward } = routes[selected];
  return (
    <div className={styles.pathway}>
      <FigureSwitcher label="Pathway views" options={routes.map(route => route.label)} selected={selected} select={select} />
      <div className={styles.flow}>
        {steps.map(([name, context, target], i) => (
          <Fragment key={name}>
            {i > 0 && <div className={styles.connector} aria-hidden="true"
              data-reverse={i === 1 ? outward : inward} data-inhibit={verbs[i - 1] === "inhibits"}>
              {verbs[i - 1]}<span />
            </div>}
            <div className={styles.node} data-current={target === slug}>
              <span>{context}</span>
              {target && target !== slug ? <Link href={`/hormones/${target}`}>{name}</Link> : <strong>{name}</strong>}
            </div>
          </Fragment>
        ))}
      </div>
      <p aria-live="polite">{text}</p>
    </div>
  );
}
