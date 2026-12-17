// Generated from front-api.yaml, admin-api.yaml and partners-api.yaml. Do not edit.

/** An attribute value that refused the listing. */
export interface AttributeValueError {
  /** `unknown_option`: the value is not an option of the attribute, and the attribute refuses such values. `option_not_added`: the attribute adds such values to its options, but this one could not be added. `_required`: the attribute is required in the listing's category and has no value. */
  code?: 'unknown_option' | 'option_not_added' | '_required';
  /** Alias of the attribute. */
  attribute?: string;
  /** The value sent, null for a required attribute without value. */
  value?: string | null;
  message?: string;
  /** Title of the option nearest to the value, when one is near enough to be a likely typo. */
  closest?: string | null;
}

export interface Group {
  object?: string;
  /** Group's unique identifier */
  id?: number;
  name?: string;
  alias?: string;
}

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
