import type { SearchKind } from "./search";

export const SEARCH_TYPES = {
  all: "All",
  molecule: "Molecules",
  family: "Families",
  article: "Articles",
} as const;

export type ResultType = keyof typeof SEARCH_TYPES;

export type SearchCounts = Record<ResultType, number>;

export const SEARCH_KIND = {
  all: undefined,
  molecule: "Hormone",
  family: "Family",
  article: "Insight",
} as const satisfies Record<ResultType, SearchKind | undefined>;

export function resultType(value: string | string[] | undefined): ResultType {
  const type = Array.isArray(value) ? value[0] : value;
  return type && Object.hasOwn(SEARCH_TYPES, type) ? type as ResultType : "all";
}

export function searchHref(query: string, type: ResultType) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (type !== "all") params.set("type", type);
  return params.size ? `/search?${params}` : "/search";
}
