"use client";

import { controlStates } from "@/lib/interaction-states";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SpellingHint, MatchingSearchTypes, SEARCH_EXAMPLES, SEARCH_EXAMPLE_CLASS, SEARCH_PLACEHOLDER, SearchIcon, SearchResult, SearchTypeFilters } from "@/components/SearchPresentation";

import { searchHref, type ResultType } from "@/lib/search-types";

/**
 * Site-wide search: a header trigger plus a command-palette dialog. Opens on
 * click, on ⌘K / Ctrl-K, or on "/" (when not already typing). Full keyboard
 * navigation; results are the shared, dependency-free index so they match the
 * server-rendered /search page.
 */
export default function SearchDialog({ disabled = false, inline }: { disabled?: boolean; inline?: string } = {}) {
  const [open, setOpen] = useState(false);

  // Global shortcuts to open the palette.
  useEffect(() => {
    if (disabled) { setOpen(false); return; }
    function onKey(e: KeyboardEvent) {
      const cmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      const slash =
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !isTypingTarget(e.target);
      if ((cmdK || slash) && !document.querySelector("dialog:modal")) {
        e.preventDefault();
        // A page with its own search box (the homepage lookup) takes the
        // shortcut there instead of opening a second search on top of it.
        const field = inline ? document.getElementById(inline) : null;
        if (field instanceof HTMLInputElement) {
          field.focus({ preventScroll: true });
          field.scrollIntoView({ block: "center" });
        } else setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [disabled, inline]);

  if (inline) return null;
  return (
    <>
      <SearchTrigger disabled={disabled} open={open} onClick={() => setOpen(true)} />
      {open && !disabled && <Palette onClose={() => setOpen(false)} />}
    </>
  );
}

// The tooltip names the modifier the visitor's keyboard has. The server cannot
// know it, so it renders the universal "/" and the client fills in the rest.
const noSubscribe = () => () => {};
const platformKeys = () => (/Mac|iPhone|iPad|iPod/.test(navigator.userAgent) ? "⌘K /" : "Ctrl K /");

function SearchTrigger({ onClick, open, disabled }: { onClick: () => void; open: boolean; disabled: boolean }) {
  const keys = useSyncExternalStore(noSubscribe, platformKeys, () => "/");
  return (
    <button
      type="button"
      data-search-trigger disabled={disabled}
      onClick={onClick}
      aria-label="Search the reference"
      aria-haspopup="dialog"
      aria-expanded={open}
      title={`Search the reference (${keys})`}
      className="inline-flex size-10 items-center justify-center rounded-sm text-accent transition-colors hover:bg-surface-deep aria-expanded:bg-surface-deep"
    >
      <SearchIcon className="h-5 w-5 shrink-0" />
      <span>Search the reference</span><kbd aria-hidden="true">/</kbd>
    </button>
  );
}

function Palette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ResultType>("all");
  const [active, setActive] = useState(0);
  const [search, setSearch] = useState<typeof import("@/lib/search") | "unavailable" | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Start loading on open so the input can take focus while the index downloads.
  useEffect(() => {
    let mounted = true;
    import("@/lib/search").then(
      (module) => { if (mounted) setSearch(module); },
      () => { if (mounted) setSearch("unavailable"); },
    );
    return () => { mounted = false; };
  }, []);

  const matches = useMemo(
    () => search && search !== "unavailable"
      ? search.searchWithCounts(query, type, 24)
      : undefined,
    [query, search, type],
  );

  const results = matches?.results;

  function selectType(next: ResultType) {
    setType(next);
    setActive(0);
    listRef.current?.scrollTo({ top: 0 });
  }

  function changeQuery(value: string) {
    setQuery(value);
    setActive(0);
  }

  // The native modal keeps focus in the palette and restores it on close.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
    onClose();
  }, [onClose]);

  const go = useCallback(
    (href: string) => {
      close();
      router.push(href);
    },
    [close, router],
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.nativeEvent.isComposing) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, Math.max((results?.length ?? 0) - 1, 0)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const hit = results?.[active];
        if (hit) go(hit.href);
        else if (query.trim()) go(searchHref(query, type));
      }
    },
    [active, results, go, query, type, close],
  );

  // Keep the highlighted row scrolled into view.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const q = query.trim();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="palette-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-x-0 top-3 mx-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-xl border border-ink/15 bg-surface text-ink shadow-xl shadow-ink/15 backdrop:bg-ink/25 backdrop:backdrop-blur-[2px] sm:top-[10dvh]"
    >
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col sm:max-h-[80dvh]">
        <div className="search-dialog-heading flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <h2 id="palette-title" className="font-display text-lg font-semibold">Search the reference</h2>
          <button type="button" onClick={close} aria-label="Close search" className="grid size-9 shrink-0 place-items-center rounded-md bg-panel text-secondary hover:bg-surface-deep">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="mx-4 flex items-center gap-3 rounded-lg border border-ink/20 bg-surface px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15 sm:mx-5">
          <SearchIcon className="size-5 shrink-0 text-accent" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={SEARCH_PLACEHOLDER}
            aria-label="Search the reference"
            className="search-field-input min-w-0 flex-1 bg-transparent py-3 text-base text-ink placeholder:text-muted"
          />
        </div>

        <div className="mx-4 mb-3 sm:mx-5">
          <SearchTypeFilters selected={type} counts={q ? matches?.counts : undefined} onSelect={selectType} />
        </div>
        {q === "" ? (
          <div data-search-empty className="overflow-y-auto border-t border-ink/10 bg-panel/60 px-4 py-4 sm:px-5">
            <p className="mb-2 text-sm font-medium text-secondary">Try a search</p>
            <div className="flex flex-wrap gap-2">
              {SEARCH_EXAMPLES.map((example) => (
                <button key={example} type="button" className={SEARCH_EXAMPLE_CLASS} onClick={() => {
                  changeQuery(example);
                  inputRef.current?.focus();
                }}>{example}</button>
              ))}
            </div>
          </div>
        ) : !search || search === "unavailable" ? (
          <p data-search-status={search === "unavailable" ? "error" : "loading"} role="status" className="border-t border-ink/10 px-4 py-5 text-sm text-secondary sm:px-5">
            {search === "unavailable"
              ? "Quick search is unavailable. Open the full results below."
              : "Loading search results…"}
          </p>
        ) : (results?.length ?? 0) === 0 ? (
          <div className="overflow-y-auto wrap-break-word border-t border-ink/10 px-4 py-5 text-sm text-secondary sm:px-5">
            {matches && matches.counts.all > 0
              ? <MatchingSearchTypes query={q} selected={type} counts={matches.counts} onSelect={next => {
                  selectType(next);
                  inputRef.current?.focus();
                }} />
              : <p role="status">No matches for “{q}”. Try a shorter term or a different spelling.</p>}
            <SpellingHint result={matches?.suggestion} onFollow={close} />
          </div>
        ) : (
          <ul ref={listRef} className="min-h-0 divide-y divide-ink/10 overflow-y-auto overscroll-contain border-t border-ink/10">
            {results?.map((result, index) => (
              <li key={result.id} data-index={index}>
                <button
                  type="button"
                  onClick={() => go(result.href)}
                  onMouseMove={() => setActive(index)}
                  className={`flex w-full items-center gap-3 border-l-2 px-3.5 py-3 text-left focus-visible:outline-offset-[-2px] sm:px-[18px] ${index === active ? "border-accent bg-panel" : "border-transparent hover:bg-panel/50"}`}
                >
                  <SearchResult result={result} query={q} compact />
                </button>
              </li>
            ))}
          </ul>
        )}

        {q !== "" && (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-ink/10 px-4 py-3 text-sm sm:px-5">
            {(results?.length ?? 0) > 0 && (
              <span className="hidden text-secondary sm:inline">↑ ↓ Navigate · Enter to open</span>
            )}
            <Link href={searchHref(q, type)} onClick={close} className="font-semibold text-accent hover:underline">
              View full results <span aria-hidden>→</span>
            </Link>
          </div>
        )}
      </div>
    </dialog>
  );
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

SearchDialog.states = { ...controlStates("[data-search-trigger]", "[data-search-empty]"), loading: "[data-search-status=loading]", error: "[data-search-status=error]" };
