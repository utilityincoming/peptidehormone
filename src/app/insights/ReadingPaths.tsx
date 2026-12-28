import { INDEX_ESSAYS } from "@/lib/insights";
import styles from "./insights.module.css";

const paths = [
  {
    name: "Discovery",
    question: "How do you find a hormone?",
    slugs: ["the-first-word", "the-hormone-discovered-twice", "the-hormone-found-after-its-drug"],
  },
  {
    name: "Mechanisms",
    question: "What changes a signal?",
    slugs: ["two-residues-apart", "the-receptor-outlived-the-drug", "the-pulse-is-the-message"],
  },
  {
    name: "Pharmacokinetics",
    question: "How does a peptide reach the blood and stay there?",
    slugs: ["getting-the-molecule-in", "the-lizard-that-ate-twice-a-year", "peptide-half-life-engineering"],
  },
].map(({ slugs, ...path }) => {
  const essays = slugs.map(slug => {
    const essay = INDEX_ESSAYS.find(post => post.slug === slug);
    if (!essay) throw new Error(`Missing indexed essay in ${path.name}: ${slug}`);
    return essay;
  });
  return { ...path, essays, minutes: essays.reduce((sum, post) => sum + post.readingMinutes, 0) };
});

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
