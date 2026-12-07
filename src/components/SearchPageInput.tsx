"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SEARCH_PLACEHOLDER, SearchIcon, SearchTypeFilters } from "@/components/SearchPresentation";

import { searchHref, type SearchCounts, type ResultType } from "@/lib/search-types";

/**
 * The search field on the /search page. Submits to /search?q=… so results are
 * server-rendered and shareable; a short debounce keeps the URL in step while
 * typing without a request per keystroke.
 */
export default function SearchPageInput({ initialQuery, type, counts }: { initialQuery: string; type: ResultType; counts: SearchCounts }) {
  const router = useRouter();
  const [value, setValue] = useState(initialQuery);

  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Keep the field in sync when navigation changes the query (back/forward,
  // suggestion links).
  useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  useEffect(() => () => clearTimeout(debounce.current), []);

  function submit(query: string, nextType: ResultType) {
    clearTimeout(debounce.current);
    router.replace(searchHref(query, nextType), { scroll: false });
  }

  return (<>
    <form
      role="search"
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
      <button className="search-submit" type="submit">Search</button>
    </form>
    <SearchTypeFilters selected={type} counts={initialQuery && initialQuery === value.trim() ? counts : undefined} onSelect={next => submit(value, next)} />
  </>
  );
}
