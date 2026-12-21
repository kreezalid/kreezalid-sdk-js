// Generated from front-api.yaml, admin-api.yaml and partners-api.yaml. Do not edit.

/** An extra product or service a buyer can add to a listing, such as gift wrapping or an extended warranty. */
export interface AddOn {
  /** Add-on's unique identifier */
  id?: number;
  object?: string;
  /** Unique identifier of the listing the add-on belongs to */
  listing_id?: number;
  title?: string;
  description?: string | null;
  /** Price of the add-on, with two decimal places */
  price?: string | null;
}

/** An extra product or service a buyer can add to a listing, such as gift wrapping or an extended warranty. */
export interface AddOnInput {
  /** Add-on's unique identifier */
  id?: number;
  object?: string;
  /** Unique identifier of the listing the add-on belongs to */
  listing_id?: number;
  title?: string;
  description?: string | null;
  /** Price of the add-on, with two decimal places */
  price?: string | number | null;
}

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
  /** Group's unique identifier, `null` for a member without a group */
  id?: number | null;
  name?: string | null;
  alias?: string | null;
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

/** An add-on of an order item. */
export interface OrderAddOn {
  object?: 'AddOn' | 'AdminAddOn';
  title?: string | null;
  qty?: string;
  unit_price?: string;
  /** `qty` times `unit_price` */
  amount?: number;
  currency?: string | null;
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

export interface Payout {
  /** `success` once an amount has been paid out to the vendor, `not_available` otherwise */
  status?: 'not_available' | 'success';
  /** Amount paid out to the vendor */
  amount?: string | null;
  /** Amount paid out, formatted with its currency */
  amount_with_currency?: string;
  /** When the payout was requested from the payment provider, as a Unix timestamp */
  requested_at?: number | null;
  /** When the payment provider sent the payout to the bank, as a Unix timestamp */
  completed_at?: number | null;
  /** When the funds reach the bank account, as a Unix timestamp */
  arrival_date?: number | null;
}

/** A shipping rate customers can choose at checkout. */
export interface ShippingRates {
  /** Shipping rate's unique identifier */
  id?: number;
  object?: string;
  /** Name shown to customers */
  title?: string | null;
  /** Short description */
  description?: string | null;
  /** Details shown in the cart */
  details_in_cart?: string | null;
  /** Price of the shipping */
  price?: string | null;
  /** Price added for each additional item */
  step_price?: string | null;
  /** Whether the rate is selected by default */
  always_selected?: boolean | null;
  /** Whether the rate is offered */
  is_online?: boolean | null;
  /** Whether the customer collects the order in person, so that no shipping address is needed */
  pickup_delivery?: boolean | null;
  /** Whether the shipping fees are paid out to the vendor (otherwise they go to the marketplace) */
  shipping_fees_paid_out_to_supplier?: boolean | null;
  /** Whether the rate applies to every country */
  apply_to_all_countries?: boolean | null;
  /** Countries the rate is restricted to, when it does not apply to every country */
  restricted_countries?: string[] | null;
  /** Identifier of the carrier */
  carrier_alias?: string | null;
  /** Expected format of the tracking numbers */
  tracking_number_pattern?: string | null;
  /** Tracking URL of the carrier */
  tracking_url?: string | null;
  /** Position of the rate in lists, lowest first */
  sort_priority?: number | null;
  /** Your own identifier for this rate */
  external_id?: string | null;
}

export interface Shippings {
  /** Identifier of the shipping method */
  id?: number | null;
  amount?: string | null;
  /** Carrier of the shipping method */
  carrier?: string | null;
  /** Name of the shipping method */
  title?: string | null;
  /** Tracking number of the parcel, `null` until the vendor sets it */
  tracking_number?: string | null;
  /** Tracking URL of the parcel, or the tracking number when there is no URL */
  tracking_url?: string | null;
  /** Details of the pickup point chosen by the customer, as HTML, when the carrier uses pickup points */
  pickup_details?: string | null;
  /** Identifier of the pickup point chosen by the customer */
  pickup_id?: string | null;
  address?: {
    id?: number;
    object?: string;
    city?: string;
    country?: string;
    mobile?: string;
    /** Last name and first name */
    name?: string;
    phone?: string;
    postcode?: string;
    state?: string;
    street?: string;
    street_option?: string;
  };
}

/** A member of your marketplace, customer or vendor, as the API returns it. */
export interface User {
  /** User's unique identifier */
  id?: number;
  object?: string;
  /** Your own identifier for this user */
  external_id?: string | null;
  account_type?: 'individual' | 'company' | 'non_profit' | 'soletrader' | null;
  address_city?: string | null;
  /** Two-letter country code */
  address_country?: string | null;
  address_line1?: string | null;
  address_line2?: string | null;
  address_state?: string | null;
  address_zipcode?: string | null;
  /** Values of the user's custom profile fields */
  attributes?: Record<string, unknown> | null;
  /** Absolute URL of the profile image */
  avatar?: string | null;
  birthday?: string | null;
  /** Company or organization name */
  business_name?: string | null;
  /** Whether the user's group may publish listings; `false` without a group */
  can_post_listing?: boolean | null;
  /** Whether the user's group goes through onboarding; `false` without a group */
  is_onboarding?: boolean | null;
  /** Company details. Absent when `account_type` is `individual`. */
  company?: {
    object?: string;
    address_line1?: string | null;
    address_line2?: string | null;
    address_city?: string | null;
    address_country?: string | null;
    address_state?: string | null;
    address_zipcode?: string | null;
    name?: string | null;
    /** Company registration number */
    number?: string | null;
    website_url?: string | null;
  };
  /** Sign-up date, `YYYY-MM-DD HH:MM:SS` */
  created_at?: string | null;
  email?: string;
  first_name?: string | null;
  group?: Group;
  /** Identifier of the user's group, `null` without a group. Deprecated in responses: read `group.id`. */
  group_id?: number | null;
  /** Key of the user's public profile, as in its address `/s/{key}/{name}`: what the Front API's member routes take. `null` for a user without a public profile. */
  key?: string | null;
  /** Language code */
  lang?: string | null;
  last_name?: string | null;
  /** Number of the user's listings */
  listing_count?: number | null;
  /** Number of the user's listings, whatever their status */
  listing_count_any_status?: number;
  /** Same value as `lang` */
  locale?: string | null;
  /** The user's metafields, grouped by namespace then keyed by title, when they are loaded; `null` otherwise */
  metafields?: Record<string, Record<string, unknown>> | null;
  /** Two-letter country code */
  nationality?: string | null;
  /** Average rating from the reviews the user received */
  average_rating?: number | null;
  phone_country_code?: string | null;
  phone_number?: string | null;
  /** Absolute URL of the user's public profile */
  profile_url?: string | null;
  /** Name shown publicly, following your display settings */
  public_name?: string;
  /** Account status */
  status?: 'enabled' | 'disabled' | 'unknown';
  /** Whether the user completed their identity details */
  identity_status?: 'not_completed' | 'completed' | null;
  /** Number of reviews the user received */
  review_count?: number | null;
  timezone?: string | null;
  username?: string | null;
}

/** A version of a listing that differs by size, color or any other characteristic, with its own price, SKU and stock. */
export interface Variant {
  /** Variant's unique identifier */
  id?: number;
  object?: string;
  /** Your own reference for the variant */
  external_id?: string | null;
  /** Unique identifier of the listing the variant belongs to */
  listing_id?: number;
  price?: string | null;
  price_unit?: number | null;
  /** The quantity of the variant that is available for sale, with four decimal places */
  quantity?: string | null;
  /** Sorts the variants with the lowest number first. Negative numbers are allowed. */
  sort_priority?: number | null;
  sku?: string | null;
  title: string;
  weight?: string | null;
  /** Unique identifier of the listing image used for this variant */
  cover_id?: number | null;
  /** Barcode of the variant (EAN, UPC…) */
  barcode?: string | null;
  /** Whether the variant can still be bought once out of stock: `deny` (no, the default) or `continue` (yes) */
  inventory_policy?: 'deny' | 'continue';
  /** The variant's value of each of the listing's options, in option order. Only in the `variants` of a listing. */
  options?: string[];
  /** Identifiers of the option values the variant is made of. Only in the `variants` of a listing. */
  option_value_ids?: number[];
  /** Whether the variant can be bought now. Only in the `variants` of a listing. */
  available?: boolean;
}

/** A version of a listing that differs by size, color or any other characteristic, with its own price, SKU and stock. */
export interface VariantInput {
  /** Variant's unique identifier */
  id?: number;
  object?: string;
  /** Your own reference for the variant */
  external_id?: string | null;
  /** Unique identifier of the listing the variant belongs to */
  listing_id?: number;
  price?: string | number | null;
  price_unit?: number | null;
  /** The quantity of the variant that is available for sale, with four decimal places */
  quantity?: string | number | null;
  /** Sorts the variants with the lowest number first. Negative numbers are allowed. */
  sort_priority?: number | null;
  sku?: string | null;
  title: string;
  weight?: string | number | null;
  /** Unique identifier of the listing image used for this variant */
  cover_id?: number | null;
  /** Barcode of the variant (EAN, UPC…) */
  barcode?: string | null;
  /** Whether the variant can still be bought once out of stock: `deny` (no, the default) or `continue` (yes) */
  inventory_policy?: 'deny' | 'continue';
  /** The variant's value of each of the listing's options, in option order. Only in the `variants` of a listing. */
  options?: string[];
  /** Identifiers of the option values the variant is made of. Only in the `variants` of a listing. */
  option_value_ids?: number[];
  /** Whether the variant can be bought now. Only in the `variants` of a listing. */
  available?: boolean;
}
