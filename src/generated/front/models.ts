// Generated from front-api.yaml. Do not edit.

import type { ListingTag, Pagination } from '../shared.ts';

export type { ListingTag, Pagination };

/** An access token and the refresh token that renews it. */
export interface AuthTokens {
  /** Access token, sent as `Authorization: Bearer <token>`. */
  token: string;
  /** Refresh token for `POST /auth/refresh`, valid for 30 days and once. `null` on the few marketplaces that cannot keep refresh tokens: the access token then lasts 30 days. */
  refresh_token: string | null;
  /** Seconds until the access token expires: 3600, or 2592000 without a refresh token. */
  expires_in: number;
}

/** A shopping cart and everything in it. A cart holds one order per vendor (several when the vendor's items differ in order type, currency or logistic category); each order holds the items bought from that vendor. Amounts are summed over the cart's orders, in the cart's currency. */
export interface Cart {
  /** Always `Cart`. */
  object?: string;
  id?: number;
  /** The cart's key, used in every `/carts/{url_key}` path. Anyone holding the key of a guest cart can read and change it: keep it private to the visitor it was created for. */
  url_key?: string;
  /** State of the cart, such as `open`, `checkout_in_progress` or `closed`. A closed cart is answered with `404` by GET /carts/{url_key}. */
  cart_status?: string;
  created?: string;
  modified?: string;
  /** Id of the member who owns the cart, or `null` for a guest cart. */
  customer_id?: number | null;
  /** Identifier of the guest visitor the cart was created for, when it was created without a token. */
  tmp_customer_id?: number | null;
  /** Public profile of the member who owns the cart, or `null` for a guest cart. */
  customer?: User | null;
  /** Number of orders in the cart. */
  order_count?: number;
  /** Number of item lines in the cart. */
  order_item_count?: number;
  /** Sum of the orders' subtotals. */
  subtotal_amount?: number;
  /** Sum of the add-ons selected on the items. */
  addons_amount?: number;
  /** Sum of the service fees charged to the buyer. */
  service_charge_amount?: number;
  /** Sum of the orders' shipping amounts. */
  shipping_amount?: number;
  /** Amount the buyer pays at checkout, before any coupon. */
  checkout_amount?: number;
  /** Discount of the coupon applied to the cart, `0` when there is none. */
  coupon_discount?: number;
  /** Code of the coupon applied to the cart. */
  applied_coupon_code?: string | null;
  /** Whether a coupon is applied to the cart. */
  has_coupon?: boolean;
  /** `checkout_amount` minus `coupon_discount`. */
  total_after_discount?: number;
  /** Currency of the cart (ISO 4217 code). */
  currency?: string;
  /** The cart's orders that hold at least one item, or `null` when the cart is empty. Each order lists its items in `order_items`: use an order's `id` as `{order_id}` and an item's `id` as `{order_item_id}` in the other cart endpoints. */
  orders?: Order[] | null;
  /** Details of the applied coupon. Only present when a coupon is applied to the cart. */
  coupon_details?: {
    code?: string;
    description?: string;
    /** How the coupon's value applies, as set on the coupon. */
    discount_type?: string;
    /** Value set on the coupon. */
    discount_value?: number;
    /** Discount applied to this cart. */
    total_discount?: number;
    /** `total_discount` formatted in the cart's currency. */
    formatted_discount?: string;
    /** Vendors the coupon applies to, as shown to buyers. */
    vendors?: unknown[];
  };
}

/** A shipping option the buyer can choose for one order of a cart, with what it costs for that order. When a custom shipping amount was forced on the order, every amount is `null`: the order keeps the forced amount whatever option is chosen. */
export interface CartShippingRate {
  /** For `ShippingRate` and `CustomShippingRate`, the id of the shipping method: send it as `shipping_method_id` to PATCH /carts/{url_key}/orders/{order_id}/shipping-method. For `LogisticCategoriesShippingRate` and `CustomLogisticCategoriesShippingRate`, the id of the rate of the order's logistic category for that shipping method, which is not a shipping method id. */
  id?: number;
  /** `ShippingRate`: the shipping method's own price. `LogisticCategoriesShippingRate`: the price set for the order's logistic category. The `Custom` variants are returned instead when a custom shipping amount was forced on the order. */
  object?: 'ShippingRate' | 'CustomShippingRate' | 'LogisticCategoriesShippingRate' | 'CustomLogisticCategoriesShippingRate';
  /** Name of the shipping method. */
  title?: string;
  /** Description of the shipping method. */
  description?: string | null;
  /** Shipping amount for this order: the initial price, plus the additional-item price for each unit after the first. `0` when the order reaches the free-shipping threshold. `null` when a custom shipping amount was forced on the order. */
  shipping_amount?: number | null;
  /** Currency of the marketplace (ISO 4217 code). */
  currency?: string;
  /** Whether the order ships for free with this option. Only set for logistic-category rates; `null` otherwise. */
  free_shipping?: boolean | null;
  /** How `shipping_amount` is computed. Every value is `null` when a custom shipping amount was forced on the order. */
  shipping_rate_attributes?: {
    /** Price for the first unit. */
    initial_price?: number | null;
    /** Price added for each unit after the first (the field name is spelled this way). */
    additionnal_item_step_price?: number | null;
    /** Order amount from which shipping is free. Only set for logistic-category rates that have one; `null` otherwise. */
    free_shipping_threshold?: number | null;
  };
}

/** What the listings found offer to filter on, with their counts, as the storefront's filter sidebar shows them. Each count leaves out the facet's own criterion, so picking a second option shows what it adds. */
export interface CatalogFacets {
  /** Sub-categories of the category searched (all filter categories without one) that hold listings found. */
  categories?: {
    id?: number;
    title?: string;
    count?: number;
  }[];
  /** The marketplace's filter attributes. `list`: options to pick, with `options`. `range`: bounds, with `min` and `max` found and the bounds asked for. `toggle`: yes or no, with the count of each. */
  attributes?: {
    alias: string;
    type: 'list' | 'range' | 'toggle';
    title: string;
    /** For a `list`. */
    options?: {
      id?: number;
      title?: string;
      slug?: string;
      count?: number;
      selected?: boolean;
    }[];
    /** For a `range`. */
    unit?: 'number' | 'price';
    /** For a `range`: the lowest value found. */
    min?: number;
    /** For a `range`: the highest value found. */
    max?: number;
    /** For a `range`. */
    selected_min?: number | null;
    /** For a `range`. */
    selected_max?: number | null;
    /** For a `toggle`. */
    yes_count?: number;
    /** For a `toggle`. */
    no_count?: number;
    /** For a `toggle`: the answer asked for, `null` for either. */
    selected?: boolean | null;
  }[];
  /** The lowest and highest prices found, the price criterion left out; `null` when the listings found share one price or have none. */
  price?: {
    min?: number;
    max?: number;
  } | null;
  /** Where the marketplace separates the kinds of offer of a category (sale and rental, say): one entry per kind, with its count. Empty everywhere else. */
  order_types?: {
    id?: number;
    title?: string;
    slug?: string;
    count?: number;
    selected?: boolean;
  }[];
}

/** A listing of the catalogue: the fields of a `Listing`, where `owner`, `user` and `supplier` are the vendor's public profile (a `PublicUser`, or a stand-in without id or link for an anonymous listing), and `metafields` and `external_id` are `null`. In a list, the variants, add-ons, videos and shipping methods are not read: get the listing for them. */
export type CatalogListing = Listing & {
  /** In a list: whether the listing is put first by a sponsored placement. Always `false` on a listing read alone. */
  sponsored?: boolean;
};

/** A listing category, with its sub-categories nested in `children`. Texts are translated into the requested `locale` when the marketplace provides a translation. */
export interface Category {
  /** A listing category, as the Front API returns it. */
  object?: string;
  /** Unique identifier of the category. */
  id?: number;
  title?: string | null;
  slug?: string | null;
  /** Path of the category page on the marketplace, relative to its domain. `null` when the category has no slug. */
  url?: string | null;
  /** Identifier of the parent category; `0` or `null` for a top-level category. Not returned for the entries of `children`. */
  parent_id?: number | null;
  /** Number of listings in the category. */
  product_count?: number | null;
  /** Number of sub-categories. */
  child_count?: number | null;
  /** Image of the category. */
  image?: string | null;
  /** Alternative text of the image. */
  image_alt?: string | null;
  /** Short description. Only returned by `GET /categories/{id}`, for the requested category. */
  description?: string | null;
  /** Long description. Only returned by `GET /categories/{id}`, for the requested category. */
  description_long?: string | null;
  /** Search-engine title and description of the category page. Only returned by `GET /categories/{id}`, for the requested category, when one of them is set. */
  meta?: {
    title?: string;
    description?: string;
  };
  /** Whether the marketplace features the category. Sent on a few marketplaces only. */
  is_featured?: boolean;
  /** Custom data attached to the category, grouped by namespace then keyed by title; `null` when it has none. Sent on a few marketplaces only. */
  metafields?: Record<string, Record<string, unknown>> | null;
  /** The attributes of the category a buyer picks a value of, with their values keyed by option identifier. Sent on a few marketplaces only, when the category has some. */
  configurable_attributes?: {
    id?: number;
    alias?: string;
    title?: string;
    input_type?: string;
    value_type?: string | null;
    required?: boolean;
    values?: Record<string, string>;
  }[];
  /** Sub-categories, each with its own `children`. Their entries carry `object`, `id`, `title`, `slug`, `url`, `product_count`, `child_count`, `image`, `image_alt` and `children`. */
  children?: Category[];
}

/** Where the payment of a cart stands. Which fields are set depends on `status`. */
export interface Checkout {
  /** `ready`: the cart can be paid (GET). `blocked`: `blockers` says what stops it (GET). `requires_payment_method`: collect the card with Stripe.js using `payment.setup_intent_client_secret`, then call POST /carts/{url_key}/checkout/confirm. `requires_action`: the bank asks for 3-D Secure; run `stripe.handleNextAction()` with each `client_secret` of `payments`, then call the confirmation again without `payment_method`. `placed`: every order of the cart is placed; the cart is closed. */
  status: 'ready' | 'blocked' | 'requires_payment_method' | 'requires_action' | 'placed';
  /** The cart's key. */
  url_key?: string;
  /** What the buyer pays now, buyer fees included: the sum of the orders that have something to pay. Read from the orders by the server, never sent by the client. */
  amount_due?: number;
  currency?: string;
  /** The orders: still to be paid (GET, POST /checkout), or placed by this call (`placed`, `requires_action`). */
  orders?: Order[];
  /** What the buyer accepts before paying: send the answers to POST /carts/{url_key}/checkout. */
  terms?: {
    marketplace?: {
      /** Whether the marketplace's terms of service must be accepted (`accept_terms`). */
      required?: boolean;
      /** The marketplace's own text for the checkbox; it may contain HTML links. */
      label?: string | null;
    };
    /** Sellers whose own terms of sale must each be accepted (`accept_seller_terms`). */
    sellers?: {
      seller_id?: number;
      /** The seller's public name. */
      seller?: string;
      /** The seller's terms of sale. */
      url?: string;
    }[];
  };
  /** How to collect the card; `null` when there is nothing to pay. */
  payment?: {
    provider?: 'stripe';
    /** The marketplace's Stripe publishable key, for `Stripe(publishable_key)`. */
    publishable_key?: string;
    /** Set by POST /carts/{url_key}/checkout: confirm it with `stripe.confirmCardSetup()`, then send its `payment_method` to the confirmation. */
    setup_intent_client_secret?: string;
  } | null;
  /** What stops the payment (GET). */
  blockers?: CheckoutBlocker[];
  /** The card holds waiting for 3-D Secure (`requires_action`), one per order. */
  payments?: {
    order_id?: number;
    /** For `stripe.handleNextAction({clientSecret})`. */
    client_secret?: string;
  }[];
}

/** An address saved in the signed-in member's address book, to reuse at checkout. */
export interface CheckoutAddress {
  /** A saved address of the signed-in member. */
  object?: string;
  /** Unique identifier of the address. */
  id?: number;
  /** Label the member gives to the address. */
  description?: string | null;
  gender?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  business_name?: string | null;
  address_line1?: string | null;
  address_line2?: string | null;
  address_zipcode?: string | null;
  address_city?: string | null;
  address_state?: string | null;
  /** Country code. */
  address_country?: string | null;
  mobile?: string | null;
  phone?: string | null;
}

/** Something that stops a cart from being paid. */
export interface CheckoutBlocker {
  /** `cart_empty`: nothing left to pay in the cart. `checkout_not_started`: call POST /carts/{url_key}/checkout first. `payment_in_progress`: another confirmation of the cart is still running; try again in a moment. `own_listing`: the buyer sells one of the listings. `seller_not_ready`: the seller cannot take orders yet. `listing_unavailable`: the listing is no longer for sale; remove the line. `insufficient_quantity`: the line asks for more than is in stock. `address_missing`: set the checkout address (PUT /carts/{url_key}/checkout-addresses/{id}). `shipping_country`: the delivery method does not ship to the address's country. `mixed_collection`: an order collects from two of a seller's shops. `capture_at_checkout`: the order is charged at once, which only the marketplace's own pages do. `payment_unavailable`: the marketplace does not take this payment outside its own pages. */
  code: 'cart_empty' | 'checkout_not_started' | 'payment_in_progress' | 'own_listing' | 'seller_not_ready' | 'listing_unavailable' | 'insufficient_quantity' | 'address_missing' | 'shipping_country' | 'mixed_collection' | 'capture_at_checkout' | 'payment_unavailable';
  /** For the buyer. */
  message: string;
  /** The order it is about. */
  order_id?: number;
  /** The line it is about. */
  order_item_id?: number;
  /** The listing of that line. */
  listing_id?: number;
}

/** The one error body of the Front API, whatever the route and the status. */
export interface ErrorResponse {
  /** HTTP status code, repeated in the body. */
  code: number;
  status: 'error';
  /** Human-readable reason, for a person. Its wording may change: a program reads `error`. */
  message: string;
  /** Stable code of the error, for a program. */
  error: 'bad_request' | 'invalid_token' | 'forbidden' | 'signed_in' | 'storefront_closed' | 'external_access_disabled' | 'invalid_storefront_key' | 'invalid_server_secret' | 'cross_site_request' | 'not_found' | 'feature_unavailable' | 'listings_cap_reached' | 'sellers_cap_reached' | 'checkout_blocked' | 'payment_failed' | 'method_not_allowed' | 'payload_too_large' | 'validation_failed' | 'invalid_credentials' | 'rate_limited' | 'server_error' | 'not_implemented' | 'service_unavailable';
  /** On a `422`: each field refused. */
  errors?: FieldError[];
  /** When the order type is refused: the order types the listing may take. */
  order_types?: {
    id?: number;
    title?: string;
  }[];
  /** On a listing refused at its update, the listing's id; `null` at its creation. */
  id?: number | null;
}

/** One field a `422` refused. */
export interface FieldError {
  /** The field, dotted when nested. */
  field: string;
  /** Why, stable: a validation rule (`_required`, `_empty`, `minimum_price`…) or `unknown_option`, `option_not_added`, `not_allowed`. */
  code: string;
  message: string;
  /** For an attribute value refused: the value sent. */
  value?: string | null;
  /** For an attribute value refused: the nearest option, if one is near. */
  closest?: string | null;
}

/** A listing (product, service or offer) of the marketplace. */
export interface Listing {
  object?: string;
  /** Unique identifier of the listing. */
  id?: number;
  /** Options a buyer can add to the listing. `null` when the listing has none. */
  add_ons?: {
    object?: string;
    id?: number;
    listing_id?: number;
    price?: string;
    description?: string | null;
    title?: string;
  }[] | null;
  /** Address of the listing, also given as separate top-level fields. */
  address?: {
    location?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
  };
  /** Moderation status set by the marketplace: waiting (awaiting approval), approved, rejected or blocked. A listing is visible to buyers only when it is approved and published. */
  admin_status?: 'waiting' | 'approved' | 'rejected' | 'blocked';
  /** Values of the listing attributes, keyed by attribute alias (see `GET /listings/attributes`). An attribute required in the listing's category must have a value when the listing is created or moves to another category; on any other update, only the required attributes sent are checked. A missing value refuses the listing with HTTP 422, code `_required`. */
  attributes?: Record<string, unknown> | null;
  /** Category of the listing. Only `object` and `id` are always present. */
  category?: {
    object?: string;
    id?: number;
    parent_id?: number | null;
    title?: string;
    slug?: string;
    url?: string;
  } | null;
  city?: string | null;
  country?: string | null;
  /** URL of the cover image: the first image of the listing (or the vendor's avatar when the listing type is set up that way), or a default placeholder image. */
  cover?: string;
  currency?: string | null;
  /** Date the listing went online, as `YYYY-MM-DD HH:MM:SS`. */
  date_online?: string | null;
  /** Description of the listing, as plain text. */
  description?: string | null;
  /** Your own reference for the listing. */
  external_id?: string | null;
  /** Price ready for display, with currency and price unit. May contain HTML markup. When the price is zero, the free label of the listing type (or `Free`). */
  formatted_price?: string;
  lat?: string | null;
  lng?: string | null;
  location?: string | null;
  /** Logistic category of the listing, used to compute shipping rates. */
  logistic_category?: {
    object?: string;
    id?: number;
    title?: string;
  } | null;
  /** Minimum quantity a buyer must order. */
  min_qty?: number | null;
  /** Images of the listing, in display order. `null` when the listing has none. */
  medias?: {
    object?: string;
    id?: number;
    alt?: string | null;
    position?: number;
    media_type?: string;
    src?: string;
  }[] | null;
  /** Videos of the listing. `null` when the listing has none. */
  media_videos?: {
    object?: string;
    id?: number;
    position?: number;
    media_type?: string;
    src?: string;
    embed?: string | null;
  }[] | null;
  /** Custom data attached to the listing, grouped by namespace then by key. */
  metafields?: Record<string, unknown> | null;
  /** Price before discount. */
  original_price?: string | null;
  /** Price of the listing. When the listing has variants, the lowest variant price. */
  price?: string | null;
  /** Title of the price unit (for example `night`), or `null`. */
  price_unit?: string | null;
  /** Price with its currency, or the free label when the price is zero. */
  price_with_currency?: string;
  /** Extra key/value properties of the listing, `null` when it has none. */
  properties?: Record<string, unknown> | null;
  /** Who the listing is shown to: the public space, the pro space, or both. */
  audience?: 'public' | 'pro' | 'both';
  /** The cancellation terms the seller set, when the listing's order type lets sellers set them; `null` otherwise. */
  cancellation_policy?: Record<string, unknown> | null;
  /** Whether the listing has variants. */
  has_variants?: boolean;
  /** The variant options a buyer picks from (size, colour…), with their values; `null` without variants. */
  options?: Record<string, unknown>[] | null;
  /** The lowest price over the variants in stock, for a "from" price; the listing's price without variants. */
  price_from?: number | null;
  /** The public space's price of a listing shown at its trade price in the pro space, when higher; `null` everywhere else. */
  public_price?: string | number | null;
  /** Whether the listing is published anonymously: `owner`, `user` and `supplier` are then a stand-in, without id or link. */
  owner_hidden?: boolean;
  /** Publication status chosen by the vendor. */
  status?: 'draft' | 'published' | 'archived';
  /** Stock. */
  quantity?: number | null;
  /** How the buyer picks the quantity. */
  quantity_selector?: string | null;
  /** Whether the listing must be shipped. */
  requires_shipping?: boolean | null;
  sku?: string | null;
  state?: string | null;
  /** Shipping methods selected for the listing. */
  shipping_methods?: {
    id?: number;
    object?: string;
    carrier_alias?: string | null;
    /** Whether the buyer collects the item in person. */
    is_hand_delivery?: boolean;
    price?: string;
    sort_priority?: number;
    /** Price added for each extra item. */
    step_price?: string;
    title?: string;
    logistic_category_id?: number | null;
  }[] | null;
  slug?: string | null;
  /** Online tags of the listing (the Listing tags app), in the order of the marketplace's list of tags; an empty array when the app is off. Offline tags are not shown on the storefront, so they are left out. */
  tags?: ListingTag[];
  title?: string;
  /** Public URL of the listing page. */
  url?: string;
  /** Variants of the listing. `null` when it has none. */
  variants?: ListingVariant[] | null;
  /** Where the listing is shown: both (catalog and search), catalog, search, or none. */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  weight?: string | null;
  weight_unit?: string | null;
  /** Coordinates of the listing. */
  _geoloc?: {
    lat?: string | null;
    lng?: string | null;
  };
  /** Public profile of the vendor. Present only when the vendor is known. */
  owner?: User;
  /** Same value as `owner`, kept for compatibility. `null` when the vendor is unknown. */
  user?: User | null;
  /** Same value as `owner`, kept for compatibility. `null` when the vendor is unknown. */
  supplier?: User | null;
  /** Shop of the vendor that holds the item. Present only when your marketplace lets vendors manage several shops and the listing is assigned to one. */
  store?: Record<string, unknown>;
  /** End of validity of the listing, as `YYYY-MM-DD HH:MM:SS`. Present only when set. */
  valid_until?: string | null;
  /** Next available date of the listing, or `null`. */
  next_date?: string | null;
  /** Listing type of the listing. Present only when the listing has one. */
  order_type?: {
    object?: string;
    id?: number;
    title?: string;
    transaction_type?: string | null;
    enable_cart?: boolean;
  };
  /** Settings inherited from the listing type (which fields are enabled, whether listings need approval, button label…). Present only when the listing has a listing type. */
  settings?: {
    booking_type?: string | null;
    calendar_enabled?: boolean;
    contact_supplier_enabled?: boolean;
    contact_supplier_label?: string | null;
    display_map?: boolean;
    display_on_homepage?: boolean;
    free_label?: string | null;
    listings_needs_approval?: boolean;
    /** Always `null`: the address the marketplace's moderation notices go to is not returned. */
    listings_approval_email?: string | null;
    listings_always_accessible_via_url?: boolean;
    listings_editable_offline?: boolean;
    live_preview_active?: boolean;
    live_preview_label?: string | null;
    max_image_number?: number | null;
    min_qty_enabled?: boolean;
    order_btn_text?: string | null;
    original_price_enabled?: boolean;
    payment_enabled?: boolean;
    price_enabled?: boolean;
    requires_billing?: boolean;
    shipping_enabled?: boolean;
    sku_enabled?: boolean;
    stock_enabled?: boolean;
    digital_assets_enabled?: boolean;
    upload_images_enabled?: boolean;
    use_supplier_avatar_as_listing_cover?: boolean;
    weight_enabled?: boolean;
    [key: string]: unknown;
  };
}

/** A digital file delivered to buyers of a listing. */
export interface ListingAsset {
  id?: number;
  listing_id?: number;
  /** Variant the file belongs to, or `null` for the whole listing. */
  variant_id?: number | null;
  filename?: string | null;
  /** Download link of the file. */
  download_url?: string | null;
  /** Size in bytes. */
  file_size?: number | null;
  /** Media type of the file. */
  file_type?: string | null;
}

/** A document attached to a listing, such as a user manual or a warranty. */
export interface ListingAttachment {
  id?: number;
  /** Identifier of your marketplace. Returned by the list and get operations only. */
  app_id?: number;
  /** Listing the document belongs to. */
  listing_id?: number;
  /** Member who added the document. */
  createdBy?: number | null;
  /** Member who last changed the document. Returned by the list and get operations only. */
  updatedBy?: number | null;
  /** Display name of the document. */
  name?: string | null;
  type?: 'USER_MANUAL' | 'WARRANTY' | 'CERTIFICATES' | 'OTHER' | 'MEASURE_INSTRUCTIONS';
  /** Public URL of the stored file. */
  url?: string;
  /** File name of the stored file. */
  filename?: string | null;
  created?: string;
  modified?: string;
}

/** A custom field the marketplace defines for its listings. */
export interface ListingAttribute {
  id?: number;
  /** Key of the attribute in a listing's `attributes`. */
  alias?: string;
  /** Label of the attribute. May contain HTML set by the marketplace. */
  title?: string;
  /** Label of the attribute with HTML removed (icon tags `<i>` are kept). */
  sanitized_title?: string | null;
  /** Kind of input, for example `select` or `checkbox` for attributes with a list of options. */
  input_type?: string;
  /** Whether a value is required. */
  required?: boolean;
  /** Whether the value is used by the marketplace search. */
  searchable?: boolean;
  /** Whether the attribute is offered as a search filter. */
  search_filter?: boolean;
  /** Display order; the list is sorted on it. */
  sort_priority?: number | null;
}

/** A variant of a listing (for example one size or one colour). */
export interface ListingVariant {
  object?: string;
  id?: number;
  /** Your own reference for the variant. */
  external_id?: string | null;
  listing_id?: number;
  price?: string | null;
  /** Price unit of the variant, or `null`. */
  price_unit?: Record<string, unknown> | null;
  /** Stock of the variant, with four decimal places. */
  quantity?: string | null;
  sort_priority?: number | null;
  sku?: string | null;
  title?: string | null;
  weight?: string | null;
  /** Identifier of the listing image shown for this variant. */
  cover_id?: number | null;
  /** Barcode of the variant (EAN, UPC…). */
  barcode?: string | null;
  /** Whether the variant can still be bought once out of stock: `deny` (no, the default) or `continue` (yes). */
  inventory_policy?: 'deny' | 'continue';
  /** The variant's value of each of the listing's options, in option order. */
  options?: string[];
  /** Identifiers of the option values the variant is made of. */
  option_value_ids?: number[];
  /** Whether the variant can be bought now: it has stock left or no stock count, it may be sold out of stock (`inventory_policy` `continue`), or its listing does not count stock. */
  available?: boolean;
}

/** An order placed by a customer with one vendor. A checkout with items from several vendors creates one order per vendor. */
export interface Order {
  object?: string;
  /** Unique identifier of the order. */
  id?: number;
  /** Order number shown to the customer and the vendor. Same value as `order_number`. */
  number?: string;
  /** Order number shown to the customer and the vendor. */
  order_number?: string;
  /** Total amount of the order. */
  amount?: string;
  /** Total amount, formatted with its currency for display. */
  amount_with_currency?: string;
  /** Currency code of the order. */
  currency?: string;
  /** Amount due to the vendor for this order. Only returned to the vendor of the order. */
  net_supplier_amount?: number | null;
  /** Amount of the order at checkout, before any later change (for instance a declined item). */
  original_checkout_amount?: string | null;
  /** Status of the order. */
  status?: 'draft' | 'pending' | 'new' | 'accepted' | 'service_provided' | 'shipped' | 'customer_confirmed' | 'supplier_confirmed' | 'declined' | 'completed' | 'failed' | 'canceled' | 'error';
  /** Progress of the delivery or of the service. */
  fulfillment_status?: 'started' | 'scheduled' | 'prepared' | 'shipped' | 'in_transit' | 'available' | 'delivered' | 'executed' | 'canceled' | 'error' | null;
  /** Reason given by the vendor when declining the order. */
  refusal_reason?: string | null;
  /** Whether the vendor declined some of the items of the order. */
  has_declined_items?: boolean;
  /** `true` when the payment was collected at checkout, `false` when it was only authorized at checkout and is collected when the vendor accepts the order. */
  psp_capture_funds_at_checkout?: boolean;
  /** Checkout date, as a Unix timestamp in seconds. `null` when the checkout did not complete. */
  checkout_at?: number | null;
  /** When the order is cancelled unless the vendor accepts it, as a Unix timestamp. Only present while the order is `new` and has an acceptance deadline. */
  acceptance_deadline?: number;
  /** Message left by the customer at checkout. */
  checkout_message?: string | null;
  /** Public profile of the customer, or only the customer's identifier when the profile cannot be loaded. `null` in a guest's cart. */
  customer?: User | number | null;
  /** The vendor. In a cart, the vendor's public profile (`null` when the vendor is hidden from visitors). Elsewhere, the vendor's profile, or only the vendor's identifier when the profile cannot be loaded. */
  supplier?: PublicUser | User | number | null;
  /** Link to the order page of the customer on the marketplace. */
  customer_url?: string | null;
  /** Link to the sale page of the vendor on the marketplace. */
  supplier_url?: string | null;
  /** Code that confirms a hand delivery. Only the customer reads it: the customer hands it over at delivery and the vendor types it in. `null` for the vendor. */
  hand_delivery_code?: string | null;
  /** Custom data attached to the order, grouped by namespace then keyed by title: `{"namespace": {"title": "value"}}`. `null` when the order has none. */
  metafields?: Record<string, Record<string, unknown>> | null;
  /** Cancellation policy of a booking, in the customer's words, and what cancelling now gives back. `null` when the order type of the order has no cancellation policies. */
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
    /** Vendor of the order only: how a canceled booking was split. */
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
    /** Vendor of the order only: handling fee held back on the vendor's next payout when the vendor canceled. */
    owner_charge?: number;
    /** Vendor of the order only: `owner_charge` formatted with its currency. */
    owner_charge_text?: string;
  } | null;
  /** Whether the order is shipped. */
  requires_shipping?: boolean;
  /** Who receives the shipping fees: the vendor or the marketplace. Empty when the order is not shipped. */
  shipping_fees_destination?: '' | 'supplier' | 'platform';
  /** Shipping details. An empty array (`[]`) when the order is not shipped. */
  shippings?: {
    /** Identifier of the shipping method. */
    id?: number | null;
    /** Name of the shipping method. */
    title?: string | null;
    /** Carrier of the shipping method. */
    carrier?: string | null;
    /** Shipping amount. */
    amount?: string | null;
    tracking_number?: string | null;
    /** When a tracking link is known, an HTML link (`<a target="_blank" href="…">tracking number</a>`); otherwise the tracking number itself; `null` without a tracking number. */
    tracking_url?: string | null;
    /** Address of the pickup point, as HTML with `<br>` line breaks, for relay-point deliveries. */
    pickup_details?: string | null;
    /** Identifier of the pickup point, for relay-point deliveries. */
    pickup_id?: string | null;
    address?: OrderAddress;
  };
  billing_address?: OrderAddress;
  /** Payment of the order to the vendor. Only returned to the vendor of the order. */
  payout?: {
    /** `success` once an amount has been paid out to the vendor. */
    status?: 'not_available' | 'success';
    amount?: string | null;
    amount_with_currency?: string | null;
    /** Unix timestamp in seconds. */
    requested_at?: number | null;
    /** Unix timestamp in seconds. */
    completed_at?: number | null;
    /** Unix timestamp in seconds. */
    arrival_date?: number | null;
  };
  /** Marketplace fees the signed-in member pays on this order: the customer gets the buyer fees, the vendor the seller fees. Present only when there are some. */
  smart_fees?: {
    /** Who pays the fee. */
    fee_target?: 'buyer' | 'seller';
    /** Name of the fee rule. */
    rule_title?: string;
    /** Fee amount, formatted with two decimals. */
    fee_amount?: string;
  }[];
  /** Items of the order. Present only when the order has items. */
  order_items?: OrderItem[];
  /** The shop the order is collected from, when the marketplace has several shops per vendor and all items of the order come from the same shop. Absent otherwise. */
  store?: Record<string, unknown>;
}

/** A postal address of an order. An empty array (`[]`) when the order has no such address. */
export interface OrderAddress {
  object?: string;
  id?: number;
  /** Last name followed by first name. */
  name?: string;
  street?: string;
  street_option?: string | null;
  postcode?: string;
  city?: string;
  state?: string | null;
  country?: string;
  phone?: string | null;
  mobile?: string | null;
}

/** A file attached to an order by its customer or its vendor. */
export interface OrderAttachment {
  id?: number;
  order_id?: number;
  /** Identifier of the member who attached the file. */
  createdBy?: number;
  /** Identifier of the member who last changed the attachment. Returned by the list and read operations only. */
  updatedBy?: number | null;
  /** Name given to the attachment. */
  name?: string | null;
  type?: 'USER_MANUAL' | 'WARRANTY' | 'CERTIFICATES' | 'DELIVERY_BILL' | 'CUSTOMER_INVOICE' | 'OTHER' | null;
  /** Public link to the file. */
  url?: string;
  /** Name of the stored file. */
  filename?: string;
  created?: string;
  modified?: string;
}

/** One line of an order: a listing, its quantity and its options. */
export interface OrderItem {
  object?: string;
  id?: number;
  listing_id?: number | null;
  listing_title?: string | null;
  listing_sku?: string | null;
  /** Cover image of the listing. */
  listing_image?: unknown;
  /** Unit price of the listing at checkout. */
  listing_unit_price?: string | null;
  /** Unit price set for this order, when it differs from the listing price. */
  custom_unit_price?: string | null;
  /** Weight of the listing, with four decimals. */
  listing_weight?: string | null;
  /** The listing, without its vendor. `null` when the listing is no longer available. */
  listing?: Listing | null;
  /** Quantity ordered. A decimal number for listings sold in decimal quantities, an integer otherwise. */
  qty?: number;
  /** Total amount of the line, after discount. */
  amount?: string | null;
  /** Total amount of the line before the coupon discount: the same as `amount` without a coupon. */
  base_amount?: string | null;
  /** Type of the coupon applied to the line, if any (percentage or fixed amount). */
  coupon_type?: string | null;
  currency?: string;
  /** Status of the line. `new` until the vendor reviews it. */
  status?: string;
  /** Reason given by the vendor when declining this line. */
  refusal_reason?: string | null;
  /** Unique key of the line. */
  token?: string | null;
  /** Custom properties of the line, as free-form JSON. */
  properties?: unknown;
  /** Options chosen by the customer. `null` when there are none. */
  options?: {
    name?: string;
    value?: string;
  }[] | null;
  /** Variants ordered. `null` when there are none. */
  variants?: {
    object?: string;
    id?: number;
    title?: string;
    qty?: string;
    unit_weight?: string | null;
    total_weight?: string | null;
    unit_price?: string;
    price_unit_label?: string | null;
    amount?: string;
    currency?: string;
  }[] | null;
  /** Add-ons chosen by the customer. `null` when there are none. */
  add_ons?: OrderItemAddOn[] | null;
  /** Add-ons set by the marketplace. `null` when there are none. */
  admin_add_ons?: OrderItemAddOn[] | null;
  /** Files delivered with the line, for digital products. In a cart, `null` until the vendor accepts the order, and for a line they declined. `null` when there are none. */
  downloadable_assets?: {
    object?: string;
    /** File name. */
    title?: string;
    version?: string | null;
    download_url?: string;
    file_size?: number | null;
    file_type?: string | null;
  }[] | null;
  /** Start of the booking. Present only for bookings. */
  start_datetime?: string;
  /** Display format of `start_datetime`. Present only when set. */
  start_datetime_format?: string;
  /** End of the booking. Present only for bookings. */
  end_datetime?: string;
  /** Display format of `end_datetime`. Present only when set. */
  end_datetime_format?: string;
}

/** An add-on of an order line. */
export interface OrderItemAddOn {
  object?: 'AddOn' | 'AdminAddOn';
  title?: string;
  qty?: string;
  unit_price?: string;
  /** `qty` times `unit_price`. */
  amount?: number;
  currency?: string;
}

/** A message of the conversation between the customer and the vendor of an order. */
export interface OrderMessage {
  /** Returned when the message is created only. */
  object?: string;
  id?: number;
  order_id?: number;
  /** Identifier of the member who wrote the message. */
  user_id?: number;
  /** Role of the author: `1` customer, `2` vendor, `3` marketplace. */
  role?: number;
  subject?: string | null;
  content?: string | null;
  created?: string;
}

/** A payment record attached to an order (payment, refund, payout…). The vendor reads all of them; the customer reads only their own payment (authorisation, capture, refund…), without the commission taken on it. The exchange with the payment provider is not returned. */
export interface OrderTransaction {
  id?: number;
  /** Identifier of the order. */
  ref_id?: number;
  /** Identifier of the member the record belongs to. */
  customer_id?: number | null;
  /** Payment provider. */
  psp?: string | null;
  /** Identifier of the payment provider configuration of the marketplace. */
  psp_config_id?: number | null;
  /** Identifier of the payment provider, whose name is `psp`. */
  psp_id?: number | null;
  /** Identifier of the transaction at the payment provider. */
  psp_transaction_id?: string | null;
  /** Kind of record. */
  type?: string | null;
  total?: number | null;
  currency?: string | null;
  /** Commission taken on the payment. Returned to the vendor only. */
  fees?: number | null;
  status?: string | null;
  /** Free-text details. */
  details?: string | null;
  created?: string;
}

/** Public profile of a member: what their profile page on the marketplace shows. Returned for the parties of a review, for the vendor of a cart's order, and in the wishlist. */
export interface PublicUser {
  /** Another member, as anyone may see them. */
  object?: string;
  /** Unique identifier of the member. */
  id?: number;
  /** Key of the member's public profile: what `GET /directories/{user_key}` and `GET /reviews/user/{user_key}` take, and the segment after `/s/` in `profile_url`. Not guessable, unlike `id`. `null` when the member has no public profile page. */
  key?: string | null;
  /** Name shown to other members, built from the member's details according to the marketplace's display settings. Plain text, not HTML: escape it where a page prints it. */
  public_name?: string;
  /** URL of the member's profile picture. */
  avatar?: string | null;
  /** Public profile page of the member on the marketplace. */
  profile_url?: string | null;
  /** The member group (type of account) the member belongs to. */
  group?: {
    object?: string;
    id?: number | null;
    /** Name of the group. */
    name?: string | null;
    /** Handle of the group. */
    alias?: string | null;
  };
}

/** What the listing owes before it can go online, on a marketplace that sells publications. Until it is paid, the listing stays a draft (or waits for its moderator). The seller pays on the marketplace's page, signed in there. */
export interface PublicationFee {
  /** The amount owed, in `currency`. */
  amount: string;
  currency: string;
  /** The marketplace's payment page for this listing. */
  payment_url: string;
}

/** A relationship from a parent listing to a related listing (for example a cross-sell suggestion). */
export interface RelatedListing {
  id?: number;
  /** Listing the relationship starts from. */
  parent_listing_id?: number;
  /** Related listing. */
  listing_id?: number;
  /** Member who created the relationship. Always `null` for relationships created through the Front API. */
  createdBy?: number | null;
  /** Kind of relationship. `up-sell`, `cross-sell` and `other` are the values the list and delete operations recognise. */
  type?: string;
  /** Position of the related listing; lists are sorted on it, lowest first. */
  sort_priority?: number;
  description?: string | null;
  /** Free-form extra data. */
  extra?: string | null;
  created?: string;
  modified?: string;
}

/** A review written after an order, by the customer about the vendor or by the vendor about the customer. */
export interface Review {
  /** Unique identifier of the review. */
  id?: number;
  /** Who wrote the review: `1` the customer, `2` the vendor. */
  role?: number;
  /** Listing the review is about. */
  listing_id?: number | null;
  /** Identifier of the member who wrote the review. */
  user_id?: number | null;
  customer_id?: number | null;
  /** Identifier of the vendor. */
  supplier_id?: number | null;
  /** `0` waiting to be written, `3` completed, `9` expired. */
  status?: number;
  is_public?: boolean;
  /** Whether the review stays hidden until the other party has reviewed too. */
  double_blind?: boolean;
  /** Rating, as a decimal number in a string. */
  note?: string;
  /** Text of the review. */
  review?: string | null;
  /** Public answer of the reviewed member. */
  answer?: string | null;
  answer_at?: string | null;
  completed_at?: string | null;
  reviewed_at?: string | null;
  created?: string;
  modified?: string;
  /** Public profile of the customer; `null` when the member is hidden from visitors. */
  customer?: PublicUser | null;
  /** Public profile of the vendor; `null` when the member is hidden from visitors. */
  supplier?: PublicUser | null;
}

/** A member of the marketplace (a buyer, a vendor, or both). Returned for the signed-in member by `GET /auth/me` and `POST /account/create`, and as the customer or the vendor of a review or an order. */
export interface User {
  /** A member of the marketplace, as the Front API returns it. */
  object?: string;
  /** Unique identifier of the member. */
  id?: number;
  /** Key of the member's public profile: what `GET /directories/{user_key}` and `GET /reviews/user/{user_key}` take, and the segment after `/s/` in `profile_url`. Not guessable, unlike `id`. `null` when the member has no public profile page. */
  key?: string | null;
  /** Identifier of the member in your own system, if you set one. */
  external_id?: string | null;
  /** Legal form of the member. */
  account_type?: 'individual' | 'company' | 'soletrader' | 'non_profit' | null;
  first_name?: string | null;
  last_name?: string | null;
  username?: string | null;
  /** Name shown to other members, built from the member's details according to the marketplace's display settings. Plain text, not HTML: escape it where a page prints it. */
  public_name?: string;
  business_name?: string | null;
  email?: string;
  /** URL of the member's profile picture. */
  avatar?: string | null;
  birthday?: string | null;
  /** Country code. */
  nationality?: string | null;
  /** Preferred language of the member. */
  lang?: string | null;
  /** Same value as `lang`. */
  locale?: string | null;
  timezone?: string | null;
  phone_country_code?: string | null;
  phone_number?: string | null;
  address_line1?: string | null;
  address_line2?: string | null;
  address_city?: string | null;
  address_zipcode?: string | null;
  address_state?: string | null;
  /** Country code. */
  address_country?: string | null;
  /** Company details. Absent when `account_type` is `individual`. */
  company?: {
    object?: string;
    /** Same value as the member's `business_name`. */
    name?: string | null;
    /** Company registration number. */
    number?: string | null;
    website_url?: string | null;
    address_line1?: string | null;
    address_line2?: string | null;
    address_city?: string | null;
    address_zipcode?: string | null;
    address_state?: string | null;
    address_country?: string | null;
  };
  /** The member group (type of account) the member belongs to. */
  group?: {
    object?: string;
    id?: number | null;
    /** Name of the group. */
    name?: string | null;
    /** Handle of the group. */
    alias?: string | null;
  };
  /** Whether the member's group may publish listings: `false` without a group, `null` when the group does not say. */
  can_post_listing?: boolean | null;
  /** Whether the member's group is an onboarding group. */
  is_onboarding?: boolean | null;
  /** Whether the account is active. */
  status?: 'enabled' | 'disabled' | 'unknown';
  /** Progress of the member's identity verification. Read-only: the member cannot change it. */
  identity_status?: 'not_completed' | 'completed' | null;
  /** Values of the custom member fields defined by the marketplace, keyed by field alias. A value is a string, or a list for multiple-choice fields. */
  attributes?: Record<string, unknown> | null;
  /** Custom data attached to the member, grouped by namespace then keyed by title: `{"namespace": {"title": "value"}}`. `null` when the member has none. */
  metafields?: Record<string, Record<string, unknown>> | null;
  /** Number of the member's listings online. */
  listing_count?: number | null;
  /** Number of the member's listings, whatever their status. */
  listing_count_any_status?: number;
  /** Average rating received in reviews. */
  average_rating?: number | null;
  /** Number of reviews received. */
  review_count?: number | null;
  /** Public profile page of the member on the marketplace. */
  profile_url?: string;
  /** Registration date, as `YYYY-MM-DD HH:MM:SS`. */
  created_at?: string | null;
}

/** An entry of the signed-in member's wishlist. A listing entry carries `listing_id` and `listing`; a vendor entry carries `vendor_id` and `user`. */
export interface WishlistItem {
  /** Listing saved in the wishlist (listing entries only). */
  listing_id?: number;
  /** The saved listing (listing entries only). Only listings that are online appear in the wishlist. Besides the fields below, the object carries display fields computed for the marketplace's own pages. */
  listing?: {
    id?: number;
    title?: string;
    slug?: string | null;
    url_key?: string | null;
    /** Path of the listing page on the marketplace. */
    url?: string | null;
    description?: string | null;
    /** Price, as a decimal number in a string. */
    price?: string | null;
    /** Price before discount, as a decimal number in a string. */
    original_price?: string | null;
    currency?: string | null;
    quantity?: number | null;
    status?: string;
    admin_status?: string;
    location?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    category_id?: number | null;
    /** Identifier of the vendor of the listing. Left out for a listing published anonymously. */
    user_id?: number;
    expiration_date?: string | null;
    valid_until?: string | null;
    /** First image of the listing. */
    image_cover?: {
      id?: number;
      listing_id?: number;
      path?: string;
      /** Same value as `path`. */
      src?: string;
    } | null;
    category?: {
      id?: number;
      title?: string;
      slug?: string;
      /** Path of the category page on the marketplace. */
      url?: string | null;
    } | null;
    /** Unit the price applies to, such as a night or a day. */
    price_unit?: {
      id?: number;
      slug?: string;
      title?: string;
    } | null;
    /** Public profile of the vendor of the listing. For a listing published anonymously, a stand-in with `public_name` only, and `user_id` is left out. `null` when the vendor is hidden from the member. */
    user?: PublicUser | null;
    [key: string]: unknown;
  };
  /** Vendor saved in the wishlist (vendor entries only). */
  vendor_id?: number;
  /** Public profile of the saved vendor (vendor entries only). Only active vendors appear in the wishlist, and not those hidden from the member. */
  user?: PublicUser;
}
