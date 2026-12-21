// Generated from partners-api.yaml. Do not edit.

import type {
  AddOn,
  AddOnInput,
  AttributeValueError,
  Group,
  ListingTag,
  OrderAddOn,
  Pagination,
  Payout,
  ShippingRates,
  Shippings,
  User,
  Variant,
  VariantInput,
} from '../shared.ts';

export type { AddOn, AddOnInput, AttributeValueError, Group, ListingTag, OrderAddOn, Pagination, Payout, ShippingRates, Shippings, User, Variant, VariantInput };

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
  /** Category of the listing. */
  category?: {
    object?: string;
    id?: number;
    parent_id?: number | null;
    title?: string;
    slug?: string;
    url?: string;
  } | null;
  /** Category's unique identifier */
  category_id?: number;
  city?: string | null;
  country?: string | null;
  /** URL of the cover image */
  cover?: string | null;
  currency?: string;
  /** Date the listing went online */
  date_online?: string | null;
  description?: string | null;
  external_id?: string | null;
  lat?: string | null;
  lng?: string | null;
  location?: string | null;
  min_qty?: number | null;
  /** Images attached to the listing, as returned in responses, null when there are none. */
  medias?: {
    object?: string;
    id?: number;
    alt?: string | null;
    position?: number;
    media_type?: string;
    src?: string;
  }[] | null;
  /** Order type's unique identifier */
  order_type_id?: number;
  price?: string | null;
  /** Title of the price unit, for example per night */
  price_unit?: string | null;
  price_with_currency?: string;
  /** Quantity available for sale */
  quantity?: number | null;
  quantity_selector?: string | null;
  requires_shipping?: boolean;
  /** Shipping methods selected for the listing */
  shipping_methods?: {
    id?: number;
    object?: string;
    carrier_alias?: string | null;
    /** Whether the buyer collects the item from the vendor */
    is_hand_delivery?: boolean;
    price?: string | null;
    sort_priority?: number | null;
    step_price?: string | null;
    title?: string;
    /** Logistic category of the listing, whose own rates the price and step price are, or `null` */
    logistic_category_id?: number | null;
  }[] | null;
  slug?: string | null;
  state?: string | null;
  /** Public status of the listing. Possible values: draft, published (visible), archived (hidden). */
  status?: 'draft' | 'published' | 'archived';
  /** The store that holds this listing, by its `id` (as returned by GET /stores). The listing then shows at that store's address, and buyers are told where to collect it. Leave the field out entirely to keep whatever store it already had. To move the listing, send the store it moves TO: a listing already in a store CANNOT be taken out of one by sending an empty value, because attaching replaced its own address and there is none to fall back to — unpublish it instead. A store that is not one of yours is refused. Send either `store_id` or `store_external_id`, not both. */
  store_id?: number | null;
  /** Optional alternative to `store_id`: YOUR OWN code for the store, the `external_id` you gave it. Only usable for a store that has one. Same rules as `store_id`: leave it out to keep the current store, send the code of the store the listing moves to, an empty value cannot take a listing out of its store. Send either `store_id` or `store_external_id`, not both. */
  store_external_id?: string | null;
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  supplier?: User | null;
  /** Supplier's unique identifier */
  supplier_id?: number;
  /** Tags of the listing (the Listing tags app), in the order of the marketplace's list of tags. Read: one object per tag, offline tags included (`online` is false for them: the marketplace has not accepted them yet, and they are not shown on the storefront); an empty array when the app is off. Write: tag identifiers, tag terms, or the objects as read (their `id` is used); a single value on its own is accepted too. A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag offline, until the marketplace accepts it. An identifier that matches no tag is ignored. On update, sending `tags` replaces all the tags of the listing, and an empty array removes them; omit the field to leave them untouched. */
  tags?: (ListingTag | number | string)[];
  title: string;
  url?: string;
  /** Variants of the listing, null when there are none. */
  variants?: Variant[] | null;
  /** Defines where the listing is displayed. Possible values: both (visible in catalog and search), catalog (only catalog), search (only search results), none (not visible). */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  weight?: string | null;
  /** Add-ons of the listing, null when there are none */
  add_ons?: AddOn[] | null;
  /** Address of the listing, grouped */
  address?: {
    location?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
  };
  /** Who the listing is shown to: the public space, the pro space, or both */
  audience?: 'public' | 'pro' | 'both';
  /** The cancellation terms the vendor set, when the listing's order type lets vendors set them; `null` otherwise */
  cancellation_policy?: Record<string, unknown> | null;
  /** Price formatted for display, with its currency and price unit; may contain HTML */
  formatted_price?: string | null;
  /** Whether the listing has variants */
  has_variants?: boolean;
  /** Logistic category of the listing */
  logistic_category?: {
    object?: string;
    id?: number;
    title?: string;
  } | null;
  /** Videos of the listing, `null` when it has none */
  media_videos?: {
    object?: string;
    id?: number;
    position?: number | null;
    media_type?: string;
    src?: string;
    embed?: string | null;
  }[] | null;
  /** Metafields of the listing, grouped by namespace then by title */
  metafields?: Record<string, unknown> | null;
  /** Date of the next availability, for listings that have one */
  next_date?: string | null;
  /** The options the variants are made of (size, colour…), with their values; `null` without variants */
  options?: {
    name?: string;
    values?: {
      id?: number;
      value?: string;
      swatch_hex?: string | null;
    }[];
  }[] | null;
  /** Order type of the listing */
  order_type?: {
    object?: string;
    id?: number;
    title?: string;
    transaction_type?: string;
    enable_cart?: boolean;
  };
  /** Price before discount */
  original_price?: string | null;
  owner?: User;
  /** Whether the listing is published anonymously: `owner`, `user` and `supplier` are then a stand-in, without id or link */
  owner_hidden?: boolean;
  /** The lowest price over the variants in stock, for a "from" price; the listing's price without variants */
  price_from?: number | null;
  /** Extra key/value properties of the listing, `null` when it has none */
  properties?: Record<string, unknown> | null;
  /** The public space's price of a listing shown at its trade price in the pro space, when higher; `null` everywhere else */
  public_price?: string | number | null;
  /** Settings the listing inherits from its order type, such as whether payment, shipping or stock are enabled */
  settings?: Record<string, unknown>;
  sku?: string | null;
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  user?: User | null;
  weight_unit?: string | null;
  /** Shop of the vendor that holds the item. Present only when your marketplace lets vendors manage several shops and the listing is assigned to one. */
  store?: Record<string, unknown>;
  /** Estimated environmental impact of the listing. Present only when your marketplace has the Impact app and the listing has an estimate. */
  impact?: Record<string, unknown>;
  /** End of validity of the listing, as `YYYY-MM-DD HH:MM:SS`. Present only when set. */
  valid_until?: string;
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
  /** Category of the listing. */
  category?: {
    object?: string;
    id?: number;
    parent_id?: number | null;
    title?: string;
    slug?: string;
    url?: string;
  } | null;
  /** Category's unique identifier */
  category_id?: number;
  city?: string | null;
  country?: string | null;
  /** URL of the cover image */
  cover?: string | null;
  currency?: string;
  /** Date the listing went online */
  date_online?: string | null;
  description?: string | null;
  external_id?: string | null;
  lat?: string | number | null;
  lng?: string | number | null;
  location?: string | null;
  min_qty?: number | null;
  /** Images attached to the listing, as returned in responses, null when there are none. */
  medias?: {
    object?: string;
    id?: number;
    alt?: string | null;
    position?: number;
    media_type?: string;
    src?: string;
  }[] | null;
  /** Order type's unique identifier */
  order_type_id?: number;
  price?: string | number | null;
  /** Title of the price unit, for example per night */
  price_unit?: string | null;
  price_with_currency?: string;
  /** Quantity available for sale */
  quantity?: number | null;
  quantity_selector?: string | null;
  requires_shipping?: boolean;
  /** Shipping methods selected for the listing */
  shipping_methods?: {
    id?: number;
    object?: string;
    carrier_alias?: string | null;
    /** Whether the buyer collects the item from the vendor */
    is_hand_delivery?: boolean;
    price?: string | number | null;
    sort_priority?: number | null;
    step_price?: string | number | null;
    title?: string;
    /** Logistic category of the listing, whose own rates the price and step price are, or `null` */
    logistic_category_id?: number | null;
  }[] | null;
  slug?: string | null;
  state?: string | null;
  /** Public status of the listing. Possible values: draft, published (visible), archived (hidden). */
  status?: 'draft' | 'published' | 'archived';
  /** The store that holds this listing, by its `id` (as returned by GET /stores). The listing then shows at that store's address, and buyers are told where to collect it. Leave the field out entirely to keep whatever store it already had. To move the listing, send the store it moves TO: a listing already in a store CANNOT be taken out of one by sending an empty value, because attaching replaced its own address and there is none to fall back to — unpublish it instead. A store that is not one of yours is refused. Send either `store_id` or `store_external_id`, not both. */
  store_id?: number | null;
  /** Optional alternative to `store_id`: YOUR OWN code for the store, the `external_id` you gave it. Only usable for a store that has one. Same rules as `store_id`: leave it out to keep the current store, send the code of the store the listing moves to, an empty value cannot take a listing out of its store. Send either `store_id` or `store_external_id`, not both. */
  store_external_id?: string | null;
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  supplier?: User | null;
  /** Supplier's unique identifier */
  supplier_id?: number;
  /** Tags of the listing (the Listing tags app), in the order of the marketplace's list of tags. Read: one object per tag, offline tags included (`online` is false for them: the marketplace has not accepted them yet, and they are not shown on the storefront); an empty array when the app is off. Write: tag identifiers, tag terms, or the objects as read (their `id` is used); a single value on its own is accepted too. A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag offline, until the marketplace accepts it. An identifier that matches no tag is ignored. On update, sending `tags` replaces all the tags of the listing, and an empty array removes them; omit the field to leave them untouched. */
  tags?: (ListingTag | number | string)[];
  title: string;
  url?: string;
  /** Variants of the listing, null when there are none. */
  variants?: VariantInput[] | null;
  /** Defines where the listing is displayed. Possible values: both (visible in catalog and search), catalog (only catalog), search (only search results), none (not visible). */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  weight?: string | number | null;
  /** Add-ons of the listing, null when there are none */
  add_ons?: AddOnInput[] | null;
  /** Address of the listing, grouped */
  address?: {
    location?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
  };
  /** Who the listing is shown to: the public space, the pro space, or both */
  audience?: 'public' | 'pro' | 'both';
  /** The cancellation terms the vendor set, when the listing's order type lets vendors set them; `null` otherwise */
  cancellation_policy?: Record<string, unknown> | null;
  /** Price formatted for display, with its currency and price unit; may contain HTML */
  formatted_price?: string | null;
  /** Whether the listing has variants */
  has_variants?: boolean;
  /** Logistic category of the listing */
  logistic_category?: {
    object?: string;
    id?: number;
    title?: string;
  } | null;
  /** Videos of the listing, `null` when it has none */
  media_videos?: {
    object?: string;
    id?: number;
    position?: number | null;
    media_type?: string;
    src?: string;
    embed?: string | null;
  }[] | null;
  /** Metafields of the listing, grouped by namespace then by title */
  metafields?: Record<string, unknown> | null;
  /** Date of the next availability, for listings that have one */
  next_date?: string | null;
  /** The options the variants are made of (size, colour…), with their values; `null` without variants */
  options?: {
    name?: string;
    values?: {
      id?: number;
      value?: string;
      swatch_hex?: string | null;
    }[];
  }[] | null;
  /** Order type of the listing */
  order_type?: {
    object?: string;
    id?: number;
    title?: string;
    transaction_type?: string;
    enable_cart?: boolean;
  };
  /** Price before discount */
  original_price?: string | number | null;
  owner?: User;
  /** Whether the listing is published anonymously: `owner`, `user` and `supplier` are then a stand-in, without id or link */
  owner_hidden?: boolean;
  /** The lowest price over the variants in stock, for a "from" price; the listing's price without variants */
  price_from?: number | null;
  /** Extra key/value properties of the listing, `null` when it has none */
  properties?: Record<string, unknown> | null;
  /** The public space's price of a listing shown at its trade price in the pro space, when higher; `null` everywhere else */
  public_price?: string | number | number | null;
  /** Settings the listing inherits from its order type, such as whether payment, shipping or stock are enabled */
  settings?: Record<string, unknown>;
  sku?: string | null;
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  user?: User | null;
  weight_unit?: string | null;
  /** Shop of the vendor that holds the item. Present only when your marketplace lets vendors manage several shops and the listing is assigned to one. */
  store?: Record<string, unknown>;
  /** Estimated environmental impact of the listing. Present only when your marketplace has the Impact app and the listing has an estimate. */
  impact?: Record<string, unknown>;
  /** End of validity of the listing, as `YYYY-MM-DD HH:MM:SS`. Present only when set. */
  valid_until?: string;
}

export interface Metafield {
  namespace?: string;
  title?: string;
  value?: string;
  value_type?: string;
}

/** A customer's purchase from one vendor. */
export interface Order {
  /** Order's unique identifier */
  id?: number;
  object?: string;
  /** Same value as `order_number` */
  number?: string;
  order_number?: string;
  /** Total amount of the order */
  amount?: string;
  currency?: string;
  /** Total amount formatted with its currency */
  amount_with_currency?: string;
  /** Amount due to the vendor */
  net_supplier_amount?: number | null;
  /** Amount of the order when the customer checked out, before any change */
  original_checkout_amount?: string | null;
  status?: 'draft' | 'pending' | 'new' | 'accepted' | 'service_provided' | 'shipped' | 'customer_confirmed' | 'supplier_confirmed' | 'declined' | 'completed' | 'failed' | 'canceled';
  refusal_reason?: string | null;
  /** Whether some items of the order were declined */
  has_declined_items?: boolean;
  /** The vendor; only the vendor's identifier when the account no longer exists */
  supplier?: User | number;
  /** The customer; only the customer's identifier when the account no longer exists */
  customer?: User | number;
  /** Message the customer left at checkout */
  checkout_message?: string | null;
  /** Link to the order on the customer's side of the marketplace, `null` without a token */
  customer_url?: string | null;
  /** Link to the order on the vendor's side of the marketplace, `null` without a token */
  supplier_url?: string | null;
  /** Checkout date, as a Unix timestamp; null when the checkout did not complete */
  checkout_at?: number | null;
  /** When the order is cancelled unless the vendor accepts it, as a Unix timestamp. Only present while the order is `new` and has an acceptance deadline. */
  acceptance_deadline?: number;
  /** Code the customer gives the vendor on a hand delivery */
  hand_delivery_code?: string | null;
  requires_shipping?: boolean;
  /** Whether the funds were captured at checkout (true), or only authorized then, to be captured later (false) */
  psp_capture_funds_at_checkout?: boolean;
  /** Billing address; an empty array when the order has none */
  billing_address?: {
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
  /** The order's metafields, grouped by namespace then keyed by title: `{"namespace": {"title": "value"}}`; `null` when it has none */
  metafields?: Record<string, Record<string, unknown>> | null;
  /** The shop the order is collected from, when all its items come from one shop. Absent otherwise. */
  store?: Record<string, unknown>;
  /** Where the delivery stands, `null` until the vendor sets it */
  fulfillment_status?: 'started' | 'scheduled' | 'prepared' | 'shipped' | 'in_transit' | 'available' | 'delivered' | 'executed' | 'canceled' | 'error' | null;
  shippings?: Shippings;
  /** Who receives the shipping fees; empty when the order does not require shipping */
  shipping_fees_destination?: 'platform' | 'supplier' | '';
  payout?: Payout;
  /** Fees applied to the order. Absent when there are none. */
  smart_fees?: SmartFees[];
  /** The items of the order. Absent when it has none. */
  order_items?: OrderItem[];
  /** Cancellation policy of a booking, and what cancelling now gives back. `null` when the order type of the order has no cancellation policies. */
  cancellation?: {
    /** Whether the listing has its own cancellation policy. Without one, the customer is refunded in full. */
    set?: boolean;
    /** Whether cancelling after the vendor confirmed the booking still refunds the customer, under `free_days` and `retention_percent`. `false`: nothing is refunded once confirmed. */
    accepted?: boolean | null;
    /** Days before the start of the rental until which cancelling is free. */
    free_days?: number | null;
    /** Share of the rental price the vendor keeps after the free period, in percent. */
    retention_percent?: number | null;
    /** Handling fee the marketplace keeps on any cancellation, in percent. `0` when there is none. */
    handling_fee_percent?: number;
    /** Minimum of the handling fee. `0` when there is none. */
    handling_fee_min?: number;
    /** The policy, one sentence per item, in the customer's language. */
    sentences?: string[];
    /** `sentences` joined in one paragraph. */
    summary?: string;
    /** Amount refunded: what cancelling now would give back, or what was given back once the booking is canceled. */
    refund?: number | null;
    /** `refund` formatted with its currency. */
    refund_text?: string;
    /** Rule that decides the refund. */
    rule?: string | null;
    /** `rule` in the customer's words. */
    rule_label?: string;
    /** Handling fee this cancellation keeps. */
    handling_fee?: number;
    /** `handling_fee` formatted with its currency. Only present when there is a fee. */
    handling_fee_text?: string;
    /** Last day to cancel free of charge. */
    free_until?: string;
    /** `free_until` formatted for display. */
    free_until_text?: string;
    /** How a canceled booking was split. */
    breakdown?: {
      /** What the customer paid for the booking. */
      paid?: number;
      /** What went back to the customer. */
      refunded?: number;
      /** What the vendor keeps of the rental price, fees included. */
      retained?: number;
      /** What the marketplace keeps for handling the cancellation. */
      handling_fee?: number;
      /** What the marketplace keeps as its commission. */
      commission?: number;
      /** What reaches the vendor. */
      seller_receives?: number;
      /** Rule that decided the split. */
      rule?: string | null;
    } | null;
    /** Handling fee held back on the vendor's next payout when the vendor canceled. */
    owner_charge?: number;
    /** `owner_charge` formatted with its currency. */
    owner_charge_text?: string;
  } | null;
}

export interface OrderItem {
  object?: string;
  /** Order item's unique identifier */
  id?: number;
  /** Add-ons chosen by the customer, `null` when there are none */
  add_ons?: OrderAddOn[] | null;
  /** Add-ons set by the marketplace, `null` when there are none */
  admin_add_ons?: OrderAddOn[] | null;
  /** Total amount of the item, after discount */
  amount?: string | null;
  /** Total amount of the item before the coupon discount: the same string as `amount` without a coupon, a number with one */
  base_amount?: string | number | null;
  /** Type of the coupon applied to the item, `null` without a coupon */
  coupon_type?: string | null;
  /** Options chosen for the item, `null` when there are none */
  options?: {
    name?: string;
    value?: string;
  }[] | null;
  /** Variants ordered, `null` when there are none */
  variants?: {
    object?: string;
    id?: number | null;
    title?: string | null;
    qty?: string | null;
    unit_weight?: string | null;
    total_weight?: string | null;
    unit_price?: string | null;
    price_unit_label?: string | null;
    amount?: string | null;
    currency?: string | null;
  }[] | null;
  currency?: string;
  /** Files delivered with the item, for digital products; `null` when there are none */
  downloadable_assets?: {
    object?: string;
    /** File name */
    title?: string;
    version?: string | null;
    download_url?: string;
    file_size?: number | null;
    file_type?: string | null;
  }[] | null;
  /** The listing, without its `supplier`; `null` when the listing is no longer available */
  listing?: Listing | null;
  /** Identifier of the listing, `null` once it is deleted */
  listing_id?: number | null;
  /** Cover image of the listing */
  listing_image?: string | null;
  listing_sku?: string | null;
  listing_title?: string | null;
  listing_unit_price?: string | null;
  /** Unit price charged for this item when it differs from the listing's */
  custom_unit_price?: string | null;
  listing_weight?: string | null;
  qty?: number;
  /** Unique key of the item */
  token?: string | null;
  /** Custom properties of the item, `null` when it has none */
  properties?: Record<string, unknown> | null;
  /** Status of the item; `new` until the vendor handles it */
  status?: string;
  /** Why the vendor declined the item */
  refusal_reason?: string | null;
  /** Start of the booking. Present only for bookings. */
  start_datetime?: string;
  /** What `start_datetime` holds. Present only when set. */
  start_datetime_format?: 'date' | 'time' | 'datetime';
  /** End of the booking. Present only for bookings. */
  end_datetime?: string;
  /** What `end_datetime` holds. Present only when set. */
  end_datetime_format?: 'date' | 'time' | 'datetime';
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
