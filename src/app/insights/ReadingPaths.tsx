import { readingPaths as paths } from "@/lib/reading-paths";
import styles from "./insights.module.css";

export function ReadingPaths() {
  return (
    <details className={styles.paths} id="reading-paths">
      <summary>
        <span className="font-display text-xl">Reading paths</span>
        <span className="text-sm text-secondary">{paths.map(path => path.name).join(" · ")}</span>
      </summary>
      <div className={styles.tracks}>
        {paths.map(({ name, question, essays, minutes }) => (
          <section key={name} aria-label={name}>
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
    </details>
  );
}
