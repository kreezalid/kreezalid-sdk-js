// Generated from front-api.yaml, admin-api.yaml and partners-api.yaml. Do not edit.

/** A tag carried by a listing. */
export interface ListingTag {
  /** Unique identifier of the tag. */
  id?: number;
  /** The tag's name. */
  term?: string;
  /** The tag's slug, null for an older tag that has none. */
  slug?: string | null;
  /** Whether the tag is online. An offline tag is not shown on the storefront. */
  online?: boolean;
}

/** Paging information, added next to the results of a paginated list. Request another page with the `page` query parameter and change the page size with `limit` (at most 100). */
export interface Pagination {
  /** Number of results across all pages. */
  totalResultsCount?: number;
  /** Number of the page returned, starting at 1. */
  currentPage?: number;
  /** Whether a next page exists. */
  nextPage?: boolean;
  /** Whether a previous page exists. */
  prevPage?: boolean;
  /** Number of results on this page. */
  resultOnPageCount?: number;
  /** Number of pages. */
  pageCount?: number;
}
