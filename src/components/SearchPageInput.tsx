"use client";

import { controlStates } from "@/lib/interaction-states";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { useRouter } from "next/navigation";
import { SEARCH_PLACEHOLDER, SearchIcon, SearchTypeFilters } from "@/components/SearchPresentation";

import { searchHref, type SearchCounts, type ResultType } from "@/lib/search-types";

/**
 * The search field on the /search page. Submits to /search?q=… so results are
 * server-rendered and shareable; a short debounce keeps the URL in step while
 * typing without a request per keystroke.
 */
export default function SearchPageInput({ initialQuery, type, counts, disabled = false }: { disabled?: boolean; initialQuery: string; type: ResultType; counts: SearchCounts }) {
  const router = useRouter();
  const [value, setValue] = useState(initialQuery);

  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Keep the field in sync when navigation changes the query (back/forward,
  // suggestion links).
  useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  useEffect(() => () => clearTimeout(debounce.current), []);

  // Only settled full-page misses across all types. No query or identifier leaves this component.
  useEffect(() => {
    if (!initialQuery || initialQuery !== value.trim() || counts.all || disabled) return;
    const timer = setTimeout(() => track("search_no_results"), 1500);
    return () => clearTimeout(timer);
  }, [initialQuery, value, counts.all, disabled]);

  function submit(query: string, nextType: ResultType) {
    clearTimeout(debounce.current);
    router.replace(searchHref(query, nextType), { scroll: false });
  }

  return (<>
    <form
      data-page-search role="search"
      action="/search"
      className="flex items-center gap-3 rounded-lg border border-ink/20 bg-surface px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15 sm:px-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit(value, type);
      }}
    >
      {type !== "all" && <input type="hidden" name="type" value={type} />}
      <SearchIcon className="size-5 shrink-0 text-accent" />
      <input
        name="q"
        disabled={disabled}
        type="search"
        value={value}
        onChange={(e) => {
          const query = e.target.value;
          setValue(query);
          clearTimeout(debounce.current);
          debounce.current = setTimeout(() => submit(query, type), 220);
        }}
        placeholder={SEARCH_PLACEHOLDER}
        aria-label="Search the reference"
        className="search-field-input min-w-0 flex-1 bg-transparent py-3 text-base text-ink placeholder:text-muted"
      />
      <button disabled={disabled} className="search-submit" type="submit">Search</button>
    </form>
    <SearchTypeFilters disabled={disabled} selected={type} counts={initialQuery && initialQuery === value.trim() ? counts : undefined} onSelect={next => submit(value, next)} />
  </>
  );
}

SearchPageInput.states = controlStates("[data-page-search] button", "[data-page-search] input:placeholder-shown");
