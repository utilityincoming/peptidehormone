import { controlStates } from "@/lib/interaction-states";
import styles from "./structure.module.css";

export function FigureSwitcher({ label, options, selected, select, inDialog = false }: {
  label: string;
  options: string[];
  selected: number;
  select: (index: number) => void;
  inDialog?: boolean;
}) {
  if (!options.length) return <p data-figure-empty>No views available.</p>;
  return (
    <div role="group" aria-label={label} data-figure-switcher className={inDialog ? styles.options : styles.switcher}>
      {options.map((option, index) => (
        <button key={option} type="button" aria-pressed={index === selected} disabled={options.length === 1}
          onClick={() => select(index)}>{option}</button>
      ))}
    </div>
  );
}

FigureSwitcher.states = controlStates("[data-figure-switcher] button", "[data-figure-empty]");
