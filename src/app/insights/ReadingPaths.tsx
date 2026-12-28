import { readingPaths } from "@/lib/reading-paths";
import styles from "./insights.module.css";

const groups = new Map<string, typeof readingPaths>();
for (const path of readingPaths) {
  const group = groups.get(path.group) ?? [];
  group.push(path);
  groups.set(path.group, group);
}
const [[, featured], ...more] = groups;

export function ReadingPaths() {
  return (
    <details className={styles.paths} id="reading-paths">
      <summary>
        <span className="font-display text-xl">Reading paths</span>
        <span className="text-sm text-secondary">{readingPaths.length} paths · {featured.map(path => path.name).join(" · ")}</span>
      </summary>
      {/* A fragment inside the disclosure lets the browser open it without JavaScript. */}
      <div id="reading-path-options" tabIndex={-1} className="scroll-mt-48">
        <TrackGrid paths={featured} />
        {more.map(([group, paths]) => (
          <details className={styles.collection} key={group}>
            <summary>
              <span className="font-display text-xl">{group}</span>
              <span className="text-sm text-secondary">{paths.map(path => path.name).join(" · ")}</span>
            </summary>
            <TrackGrid paths={paths} />
          </details>
        ))}
      </div>
    </details>
  );
}

function TrackGrid({ paths }: { paths: typeof readingPaths }) {
  return (
    <div className={styles.tracks}>
      {paths.map(({ id, name, question, essays, minutes }) => (
        <section key={name} id={id} className="scroll-mt-28" aria-label={name}>
          <p className="flex justify-between gap-2 font-mono text-xs text-accent">
            <span className="uppercase tracking-widest">{name}</span>
            <span>{minutes} min</span>
          </p>
          <h2 className="my-3 font-display text-2xl leading-tight text-balance">{question}</h2>
          <ol>
            {essays.map(post => (
              <li key={post.slug}>
                <a href={`/insights/${post.slug}`}>
                  <span>{post.title}</span>
                  <span className="text-xs whitespace-nowrap text-secondary">{post.readingMinutes} min</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
