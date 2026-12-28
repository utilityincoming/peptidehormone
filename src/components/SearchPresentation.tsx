import { controlStates } from "@/lib/interaction-states";
import Link from "next/link";
import type { SearchKind, SearchRecord } from "@/lib/search";

import { searchHref, SEARCH_TYPES, type ResultType, type SearchCounts } from "@/lib/search-types";

const KIND_LABEL: Record<SearchKind, string> = {
  Hormone: "Molecule",
  Insight: "Article",
  Path: "Reading path",
  Family: "Family",
  Receptor: "Receptor",
  Term: "Glossary",
  Tool: "Page",
};

export const SEARCH_EXAMPLES = ["GLP-1", "half-life", "melanocortin"];
export const SEARCH_PLACEHOLDER = "Search molecules, topics, and terms";
export const SEARCH_EXAMPLE_CLASS = "inline-flex min-h-8 items-center rounded-md border border-ink/15 bg-surface px-3 text-sm text-accent hover:bg-panel";

export function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" strokeLinecap="round" />
    </svg>
  );
}

function MatchedText({ text, query }: { text: string; query: string }) {
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (!query || index < 0) return <>{text}</>;
  const end = index + query.length;
  return <>{text.slice(0, index)}<mark className="search-match">{text.slice(index, end)}</mark>{text.slice(end)}</>;
}

export function SearchResult({ result, query, compact = false }: { result: SearchRecord; query: string; compact?: boolean }) {
  return (
    <>
      <span className="grid min-w-0 flex-1 grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <span className="min-w-0">
          <span className="block wrap-break-word text-[15px] font-semibold leading-snug text-ink">
            <MatchedText text={result.title} query={query} />
          </span>
          {result.matchedName && <span className="mt-1 block text-sm text-secondary">
            Matched {result.matchedName.label}{result.matchedName.note && ` · ${result.matchedName.note}`}
          </span>}
          <span className={`mt-1 block wrap-break-word text-sm leading-snug text-secondary ${compact ? "line-clamp-2" : ""}`}>
            <MatchedText text={result.subtitle} query={query} />
          </span>
        </span>
        <span className="w-fit self-start rounded-sm bg-surface-deep px-2 py-0.5 text-xs font-medium text-secondary">
          {result.badge ?? KIND_LABEL[result.kind]}
        </span>
      </span>
      <span className="shrink-0 self-center text-accent" aria-hidden>→</span>
    </>
  );
}

export function SearchTypeFilters({ selected, counts, onSelect, disabled = false }: {
  disabled?: boolean;
  selected: ResultType;
  counts?: SearchCounts;
  onSelect: (type: ResultType) => void;
}) {
  return <div role="group" aria-label="Result type" data-search-types-empty={counts?.all === 0 || undefined} className="search-types">
    {(Object.keys(SEARCH_TYPES) as ResultType[]).map(type => (
      <button disabled={disabled} key={type} type="button"
        title={counts ? `${counts[type]} ${counts[type] === 1 ? "match" : "matches"}` : undefined}
        aria-pressed={selected === type} onClick={() => onSelect(type)}>
        {SEARCH_TYPES[type]}{counts && <span className="search-count" aria-hidden="true">{counts[type]}</span>}
      </button>
    ))}
  </div>;
}

export function MatchingSearchTypes({ query, selected, counts, onSelect, disabled = false }: {
  disabled?: boolean;
  query: string;
  selected: ResultType;
  counts: SearchCounts;
  onSelect?: (type: ResultType) => void;
}) {
  const options: ResultType[] = ["molecule", "family", "article", "all"];
  if (!counts.all) return <p data-search-alternatives-empty role="status">No filter has matches. Try a molecule, abbreviation or task such as GLP-1, molarity or reading paths.</p>;
  return <>
    <p role="status">No {selected} results for “{query}”. Try a filter with matches.</p>
    <div role="group" aria-label="Filters with matches" className="mt-3 flex flex-wrap gap-2">
      {options.filter(type => type !== selected && counts[type] > 0).map(type => {
        const label = <>{type === "all" ? "All results" : SEARCH_TYPES[type]} <span className="search-count">{counts[type]}</span></>;
        const style = "inline-flex min-h-11 items-center rounded-md border border-ink/20 bg-surface px-3 font-medium text-accent hover:bg-panel";
        return onSelect
          ? <button disabled={disabled} key={type} type="button" className={style} onClick={() => onSelect(type)}>{label}</button>
          : disabled ? <span key={type} aria-disabled="true" className={style}>{label}</span> : <Link key={type} href={searchHref(query, type)} scroll={false} className={style}>{label}</Link>;
      })}
    </div>
  </>;
}


SearchTypeFilters.states = controlStates(".search-types button", "[data-search-types-empty]");
MatchingSearchTypes.states = {
  ...controlStates('[aria-label="Filters with matches"] :is(button,a)', "[data-search-alternatives-empty]"),
  disabled: '[aria-label="Filters with matches"] :is(button:disabled,[aria-disabled=true])',
};

export function SpellingHint({ result, onFollow }: { result?: SearchRecord; onFollow?: () => void }) {
  if (!result) return null;
  return <p className="mt-3">Did you mean <Link className="font-medium text-accent underline" onClick={onFollow} href={result.href}>{result.title}</Link>?</p>;
}
