// Generated from partners-api.yaml. Do not edit.

import type { AttributeValueError, Group, ListingTag, Pagination } from '../shared.ts';

export type { AttributeValueError, Group, ListingTag, Pagination };

export interface AddOn {
  /** AddOn's unique identifier */
  id?: number;
  object?: string;
  listing_id?: number;
  title?: string;
  description?: string;
  price?: string | null;
}

export interface Category {
  /** Category's unique identifier */
  id?: number;
  object?: string;
  title?: string;
  url?: string;
}

/** Error body returned when the API refuses a request. */
export interface ErrorResponse {
  /** HTTP status code, repeated in the body. */
  code?: number;
  status?: string;
  message?: string;
  /** The path that was requested. */
  url?: string;
  /** Stable code of a refusal, for a program; sent with some `403` only. `partners_api_disabled`: the Partners API is not enabled on the marketplace. `seller_not_allowed`: the marketplace does not allow your vendor account on the Partners API. */
  error?: string;
}

export interface Listing {
  /** Listing's unique identifier */
  id?: number;
  object?: string;
  /** Admin validation status of the listing. Possible values: waiting (awaiting approval), approved (visible if status also published), rejected (hidden from the marketplace). */
  admin_status?: 'waiting' | 'approved' | 'rejected' | 'blocked';
  /** Values of the listing attributes, keyed by attribute alias (see `GET /listings/attributes`). When writing: For a `select` or `checkbox` attribute, send option identifiers or option titles (several values as an array, or as one string separated by `##`). A title matches an option whatever its case, accents or extra spaces. A value that matches no option is added to the options, or refused, as the attribute's `unknown_option` says (see `GET /listings/attributes`): a refused value refuses the whole listing, with HTTP 422 and nothing saved. Unknown aliases are ignored. An attribute required in the listing's category must have a value when the listing is created or moves to another category; on any other update, only the required attributes sent are checked. A missing value refuses the listing with HTTP 422, code `_required`. */
  attributes?: Record<string, unknown>;
  category?: Category;
  /** Category's unique identifier */
  category_id?: number;
  city?: string | null;
  country?: string | null;
  cover?: string | null;
  currency?: string;
  date_online?: string;
  description?: string | null;
  external_id?: string | null;
  lat?: string | null;
  lng?: string | null;
  location?: string | null;
  min_qty?: number | null;
  medias?: string;
  /** Order type's unique identifier */
  order_type_id?: number;
  price?: string | null;
  price_unit?: number | null;
  price_with_currency?: string;
  /** Quantity available for sale */
  quantity?: number | null;
  quantity_selector?: string | null;
  requires_shipping?: boolean;
  shipping_methods?: {
    id?: number;
    carrier_alias?: string;
    price?: string;
    sort_priority?: number;
    step_price?: string;
    title?: string;
  }[];
  slug?: string | null;
  state?: string | null;
  /** Public status of the listing. Possible values: draft, published (visible), archived (hidden). */
  status?: 'draft' | 'published' | 'archived';
  /** The store that holds this listing, by its `id` (as returned by GET /stores). The listing then shows at that store's address, and buyers are told where to collect it. Leave the field out entirely to keep whatever store it already had. To move the listing, send the store it moves TO: a listing already in a store CANNOT be taken out of one by sending an empty value, because attaching replaced its own address and there is none to fall back to — unpublish it instead. A store that is not one of yours is refused. Send either `store_id` or `store_external_id`, not both. */
  store_id?: number | null;
  /** Optional alternative to `store_id`: YOUR OWN code for the store, the `external_id` you gave it. Only usable for a store that has one. Same rules as `store_id`: leave it out to keep the current store, send the code of the store the listing moves to, an empty value cannot take a listing out of its store. Send either `store_id` or `store_external_id`, not both. */
  store_external_id?: string | null;
  supplier?: User;
  /** Supplier's unique identifier */
  supplier_id?: number;
  /** Tags of the listing (the Listing tags app), in the order of the marketplace's list of tags. Read: one object per tag, offline tags included (`online` is false for them: the marketplace has not accepted them yet, and they are not shown on the storefront); an empty array when the app is off. Write: tag identifiers, tag terms, or the objects as read (their `id` is used); a single value on its own is accepted too. A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag offline, until the marketplace accepts it. An identifier that matches no tag is ignored. On update, sending `tags` replaces all the tags of the listing, and an empty array removes them; omit the field to leave them untouched. */
  tags?: (ListingTag | number | string)[];
  title: string;
  url?: string;
  variants?: Variant;
  /** Defines where the listing is displayed. Possible values: both (visible in catalog and search), catalog (only catalog), search (only search results), none (not visible). */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  weight?: string | null;
}

/** Outcome of a listing creation. */
export interface ListingCreateResult {
  /** ID of the new listing, or null when it was not created. */
  id?: number | null;
  /** Whether the listing was created. */
  success?: boolean;
  /** `Listing created`, or the reason of the refusal. */
  message?: string | null;
  /** In a bulk creation, only when attribute values refused the listing. */
  errors?: AttributeValueError[];
}

export interface ListingInput {
  /** Listing's unique identifier */
  id?: number;
  object?: string;
  /** Admin validation status of the listing. Possible values: waiting (awaiting approval), approved (visible if status also published), rejected (hidden from the marketplace). */
  admin_status?: 'waiting' | 'approved' | 'rejected' | 'blocked';
  /** Values of the listing attributes, keyed by attribute alias (see `GET /listings/attributes`). When writing: For a `select` or `checkbox` attribute, send option identifiers or option titles (several values as an array, or as one string separated by `##`). A title matches an option whatever its case, accents or extra spaces. A value that matches no option is added to the options, or refused, as the attribute's `unknown_option` says (see `GET /listings/attributes`): a refused value refuses the whole listing, with HTTP 422 and nothing saved. Unknown aliases are ignored. An attribute required in the listing's category must have a value when the listing is created or moves to another category; on any other update, only the required attributes sent are checked. A missing value refuses the listing with HTTP 422, code `_required`. */
  attributes?: Record<string, unknown>;
  category?: Category;
  /** Category's unique identifier */
  category_id?: number;
  city?: string | null;
  country?: string | null;
  cover?: string | null;
  currency?: string;
  date_online?: string;
  description?: string | null;
  external_id?: string | null;
  lat?: string | number | null;
  lng?: string | number | null;
  location?: string | null;
  min_qty?: number | null;
  medias?: string;
  /** Order type's unique identifier */
  order_type_id?: number;
  price?: string | number | null;
  price_unit?: number | null;
  price_with_currency?: string;
  /** Quantity available for sale */
  quantity?: number | null;
  quantity_selector?: string | null;
  requires_shipping?: boolean;
  shipping_methods?: {
    id?: number;
    carrier_alias?: string;
    price?: string | number;
    sort_priority?: number;
    step_price?: string | number;
    title?: string;
  }[];
  slug?: string | null;
  state?: string | null;
  /** Public status of the listing. Possible values: draft, published (visible), archived (hidden). */
  status?: 'draft' | 'published' | 'archived';
  /** The store that holds this listing, by its `id` (as returned by GET /stores). The listing then shows at that store's address, and buyers are told where to collect it. Leave the field out entirely to keep whatever store it already had. To move the listing, send the store it moves TO: a listing already in a store CANNOT be taken out of one by sending an empty value, because attaching replaced its own address and there is none to fall back to — unpublish it instead. A store that is not one of yours is refused. Send either `store_id` or `store_external_id`, not both. */
  store_id?: number | null;
  /** Optional alternative to `store_id`: YOUR OWN code for the store, the `external_id` you gave it. Only usable for a store that has one. Same rules as `store_id`: leave it out to keep the current store, send the code of the store the listing moves to, an empty value cannot take a listing out of its store. Send either `store_id` or `store_external_id`, not both. */
  store_external_id?: string | null;
  supplier?: User;
  /** Supplier's unique identifier */
  supplier_id?: number;
  /** Tags of the listing (the Listing tags app), in the order of the marketplace's list of tags. Read: one object per tag, offline tags included (`online` is false for them: the marketplace has not accepted them yet, and they are not shown on the storefront); an empty array when the app is off. Write: tag identifiers, tag terms, or the objects as read (their `id` is used); a single value on its own is accepted too. A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag offline, until the marketplace accepts it. An identifier that matches no tag is ignored. On update, sending `tags` replaces all the tags of the listing, and an empty array removes them; omit the field to leave them untouched. */
  tags?: (ListingTag | number | string)[];
  title: string;
  url?: string;
  variants?: VariantInput;
  /** Defines where the listing is displayed. Possible values: both (visible in catalog and search), catalog (only catalog), search (only search results), none (not visible). */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  weight?: string | number | null;
}

export interface Metafield {
  namespace?: string;
  title?: string;
  value?: string;
  value_type?: string;
}

export interface Order {
  /** Order's unique identifier */
  id?: number;
  object?: string;
  number?: string;
  order_number?: string;
  /** Total amount of the order */
  amount?: string;
  currency?: string;
  /** Total amount formatted with its currency */
  amount_with_currency?: string;
  status?: string;
  refusal_reason?: string;
  supplier?: User;
  customer?: User;
  checkout_message?: string;
  customer_url?: string;
  supplier_url?: string;
  checkout_at?: string;
  /** When the order is cancelled unless you accept it, as a Unix timestamp. Only present while the order is `new` and has an acceptance deadline. */
  acceptance_deadline?: number;
  fulfillment_status?: 'started' | 'scheduled' | 'prepared' | 'shipped' | 'in_transit' | 'available' | 'delivered' | 'executed' | 'canceled' | 'error';
  shippings?: Shippings;
  shipping_fees_destination?: 'platform' | 'supplier';
  payout?: Payout;
  smart_fees?: SmartFees[];
  order_items?: OrderItem[];
}

export interface OrderItem {
  object?: string;
  /** Order item's unique identifier */
  id?: number;
  add_ons?: unknown[];
  /** Total amount of the item */
  amount?: string;
  configurable_options?: unknown[];
  currency?: string;
  downloadable_assets?: unknown[];
  listing?: Listing;
  listing_id?: number;
  listing_image?: string;
  listing_sku?: string;
  listing_title?: string;
  listing_unit_price?: string;
  /** Unit price charged for this item when it differs from the listing's */
  custom_unit_price?: string | null;
  listing_weight?: string;
  qty?: number;
  token?: string;
  properties?: unknown[];
}

export interface Payout {
  /** The payout status depends on the payment provider of the marketplace */
  status?: string;
  /** Amount paid out to the vendor */
  amount?: string | null;
  /** Three-letter ISO 4217 currency code, in lowercase */
  currency_code?: string;
  /** The payout has been requested from the payment provider */
  requested_at?: string;
  /** The payout has been submitted to the bank by the payment provider */
  completed_at?: string | null;
  /** Date of arrival of the funds in the bank account */
  arrival_date?: string | null;
}

export interface ShippingRates {
  /** Shipping rate's unique identifier */
  id?: number;
  price?: string;
  step_price?: string;
  always_selected?: boolean;
  title?: string;
  tracking_number?: string | null;
  tracking_url?: string | null;
}

export interface Shippings {
  id?: number;
  amount?: string;
  carrier?: string;
  title?: string;
  tracking_number?: string;
  tracking_url?: string;
  address?: {
    id?: number;
    object?: string;
    city?: string;
    country?: string;
    mobile?: string;
    /** First name and last name */
    name?: string;
    phone?: string;
    postcode?: string;
    state?: string;
    street?: string;
    street_option?: string;
  };
}

export interface SmartFees {
  fee_target?: string;
  rule_title?: string;
  /** Amount of the fee, formatted with two decimal places in the marketplace's language */
  fee_amount?: string;
}

/** A place one of your vendors operates from. */
export interface Store {
  /** Kreezalid's identifier for this store, returned by GET /stores. Use it to read, update or delete the store (GET, PATCH, DELETE /stores/{id}) and to attach a listing to it (`store_id`). It is the only way to reach a store that has no `external_id`. */
  id?: number;
  object?: string;
  /** Optional: YOUR OWN reference for this store, if your system names its stores. Posting a store whose `external_id` already exists UPDATES it instead of creating a second one, so you can replay your whole store list as often as you like. Unique per vendor: two vendors may each use "01". Leave it out for a store you do not track on your side. */
  external_id?: string | null;
  name: string;
  line1?: string | null;
  line2?: string | null;
  zipcode?: string | null;
  city?: string | null;
  /** Top-level subdivision: région in France, state in the US. */
  state?: string | null;
  /** Second-level subdivision: département in France, county elsewhere. */
  district?: string | null;
  /** ISO-3166-1 alpha-2. A country name is accepted and converted — `Belgique`, `Belgium`, `Bélgica` and `Belgien` all store `BE` — but send the code: it is what comes back, and what the listings placed at this store will carry. */
  country?: string | null;
  /** The address on one line, as your geocoder returned it. Shown to buyers in preference to the parts above. */
  formatted?: string | null;
  /** Latitude, between -90 and 90, as a decimal string with seven digits after the point. A number is accepted as well. A store with no coordinates never appears on a map and never places a listing. */
  lat?: string | null;
  /** Longitude, between -180 and 180, written like `lat`. */
  lng?: string | null;
  /** The address on one line: `formatted` when there is one, otherwise the parts above joined, with the country's name. Empty when the store has no address. */
  full_address?: string;
  /** The store's phone, as a country and a number - the shape a phone attribute has. Send `country_iso` (ISO-3166-1 alpha-2) and `phone_number` as typed, national or international; it is checked for that country, and a number carrying its own country code keeps it. Read back, `phone_number` is the national number without its trunk zero, with `e164` (to dial) and `formatted` (to show) beside it. Send null to remove the phone. Free text is refused. A phone stored as text before this field was structured comes back with `formatted` only. */
  phone?: {
    country_iso: string;
    phone_number: string;
    e164?: string;
    formatted?: string;
  } | null;
  /** Whether this store is in use. A store holding listings cannot be switched off: move them to another store, or unpublish them, first. */
  is_active?: boolean;
  /** The vendor's main store. At most one per vendor: setting it here clears it from whichever store held it. */
  is_default?: boolean;
  /** Whether orders can be collected here. Being a collection point and being shown on the public map are two separate roles of the same place. A collection point must say when to collect: `pickup_hours` or `pickup_instructions` - either is enough, `opening_hours` do not count. Checked when a store is created and when a write touches `is_pickup_point`, `pickup_instructions` or `pickup_hours`. */
  is_pickup_point?: boolean;
  /** Free text about collecting here, in your own words: hours written out ("Monday to Friday, 9am to 4pm") or instructions ("ring at the service entrance"). Shown to buyers below the collection hours, or on its own when there are none. */
  pickup_instructions?: string | null;
  /** Whether this store appears on the marketplace's public store map. */
  display_in_locator?: boolean;
  /** When the shop is open. What you send REPLACES the store's opening hours, and leaves its `pickup_hours` alone. A day you do not mention is closed. Leave the field out to keep the opening hours as they are; send an empty array to remove them. Opening hours are never shown to buyers as collection hours. */
  opening_hours?: StoreOpeningHour[];
  /** When orders can be collected - often narrower than the opening hours. What you send REPLACES the store's collection hours, and leaves its `opening_hours` alone. A day you do not mention has no collection. Leave the field out to keep them as they are; send an empty array to remove them. Shown to buyers on the product page and in the order e-mail, followed by `pickup_instructions`. */
  pickup_hours?: StoreOpeningHour[];
  created?: string;
  modified?: string;
}

/** A place one of your vendors operates from. */
export interface StoreInput {
  /** Kreezalid's identifier for this store, returned by GET /stores. Use it to read, update or delete the store (GET, PATCH, DELETE /stores/{id}) and to attach a listing to it (`store_id`). It is the only way to reach a store that has no `external_id`. */
  id?: number;
  object?: string;
  /** Optional: YOUR OWN reference for this store, if your system names its stores. Posting a store whose `external_id` already exists UPDATES it instead of creating a second one, so you can replay your whole store list as often as you like. Unique per vendor: two vendors may each use "01". Leave it out for a store you do not track on your side. */
  external_id?: string | null;
  name: string;
  line1?: string | null;
  line2?: string | null;
  zipcode?: string | null;
  city?: string | null;
  /** Top-level subdivision: région in France, state in the US. */
  state?: string | null;
  /** Second-level subdivision: département in France, county elsewhere. */
  district?: string | null;
  /** ISO-3166-1 alpha-2. A country name is accepted and converted — `Belgique`, `Belgium`, `Bélgica` and `Belgien` all store `BE` — but send the code: it is what comes back, and what the listings placed at this store will carry. */
  country?: string | null;
  /** The address on one line, as your geocoder returned it. Shown to buyers in preference to the parts above. */
  formatted?: string | null;
  /** Latitude, between -90 and 90, as a decimal string with seven digits after the point. A number is accepted as well. A store with no coordinates never appears on a map and never places a listing. */
  lat?: string | number | null;
  /** Longitude, between -180 and 180, written like `lat`. */
  lng?: string | number | null;
  /** The address on one line: `formatted` when there is one, otherwise the parts above joined, with the country's name. Empty when the store has no address. */
  full_address?: string;
  /** The store's phone, as a country and a number - the shape a phone attribute has. Send `country_iso` (ISO-3166-1 alpha-2) and `phone_number` as typed, national or international; it is checked for that country, and a number carrying its own country code keeps it. Read back, `phone_number` is the national number without its trunk zero, with `e164` (to dial) and `formatted` (to show) beside it. Send null to remove the phone. Free text is refused. A phone stored as text before this field was structured comes back with `formatted` only. */
  phone?: {
    country_iso: string;
    phone_number: string;
    e164?: string;
    formatted?: string;
  } | null;
  /** Whether this store is in use. A store holding listings cannot be switched off: move them to another store, or unpublish them, first. */
  is_active?: boolean;
  /** The vendor's main store. At most one per vendor: setting it here clears it from whichever store held it. */
  is_default?: boolean;
  /** Whether orders can be collected here. Being a collection point and being shown on the public map are two separate roles of the same place. A collection point must say when to collect: `pickup_hours` or `pickup_instructions` - either is enough, `opening_hours` do not count. Checked when a store is created and when a write touches `is_pickup_point`, `pickup_instructions` or `pickup_hours`. */
  is_pickup_point?: boolean;
  /** Free text about collecting here, in your own words: hours written out ("Monday to Friday, 9am to 4pm") or instructions ("ring at the service entrance"). Shown to buyers below the collection hours, or on its own when there are none. */
  pickup_instructions?: string | null;
  /** Whether this store appears on the marketplace's public store map. */
  display_in_locator?: boolean;
  /** When the shop is open. What you send REPLACES the store's opening hours, and leaves its `pickup_hours` alone. A day you do not mention is closed. Leave the field out to keep the opening hours as they are; send an empty array to remove them. Opening hours are never shown to buyers as collection hours. */
  opening_hours?: StoreOpeningHour[];
  /** When orders can be collected - often narrower than the opening hours. What you send REPLACES the store's collection hours, and leaves its `opening_hours` alone. A day you do not mention has no collection. Leave the field out to keep them as they are; send an empty array to remove them. Shown to buyers on the product page and in the order e-mail, followed by `pickup_instructions`. */
  pickup_hours?: StoreOpeningHour[];
  created?: string;
  modified?: string;
}

/**
 * One slot, on one weekday. Which hours it belongs to is said by the list it is sent in -
 * a store's `opening_hours` or its `pickup_hours` - not by the slot.
 *
 * A lunch break is TWO slots on the same day, not one slot with a hole in it. That is the
 * whole reason this is a list rather than a string.
 */
export interface StoreOpeningHour {
  /** ISO-8601 weekday: 1 is Monday, 7 is Sunday. */
  day: number;
  /** 24-hour clock. */
  start_time: string;
  /** Must be later than `start_time`. */
  end_time: string;
  /** IANA name. Null, or left out, means the marketplace's own timezone. */
  timezone?: string | null;
}

/** Outcome of a store creation or update. */
export interface StoreWriteResult {
  /** ID of the store, or null when nothing was saved. */
  id?: number | null;
  /** Whether this call created the store (false when it updated one). */
  created?: boolean;
  /** Whether the store was saved. */
  success?: boolean;
  /** `Store created`, `Store updated`, or the reason of the refusal (field errors are listed as `field: reason`, separated by ` - `). */
  message?: string;
  /** The store as it now stands, or an empty array when nothing was saved. */
  content?: Store | unknown[];
}

export interface User {
  /** User's unique identifier */
  id?: number;
  object?: string;
  account_type?: 'individual' | 'company' | 'non-profit';
  external_id?: string | null;
  address_city?: string;
  address_country?: string;
  address_line1?: string | null;
  address_line2?: string | null;
  address_state?: string | null;
  address_zipcode?: string | null;
  attributes?: unknown[] | null;
  /** Absolute URL of the profile image */
  avatar?: string | null;
  /** Company or organization name */
  business_name?: string | null;
  can_post_listing?: boolean;
  created?: string;
  email: string;
  first_name?: string | null;
  group?: Group[];
  last_name?: string;
  locale?: string | null;
  /** Average note based on reviews */
  note?: number;
  phone_country_number?: string | null;
  phone_number?: string | null;
  profile_url?: string;
  public_name?: string;
  /** Account status. Possible values are "enabled2" or "disabled" */
  status?: 'enabled' | 'disabled';
  store_id?: number | null;
  review_count?: number;
  timezone?: string;
  username?: string | null;
}

export interface Variant {
  /** Variant's unique identifier */
  id?: number;
  object?: string;
  external_id?: string | null;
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
}

export interface VariantInput {
  /** Variant's unique identifier */
  id?: number;
  object?: string;
  external_id?: string | null;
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
}
