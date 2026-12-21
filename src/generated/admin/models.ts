// Generated from admin-api.yaml. Do not edit.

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

/** A listing category. Categories can contain sub-categories, to any depth. */
export interface Category {
  /** Category's unique identifier */
  id?: number;
  object?: string;
  title?: string;
  /** Number of listings in the category, sub-categories included */
  product_count?: number | null;
  /** Number of direct sub-categories */
  child_count?: number | null;
  /** Image of the category */
  image?: string | null;
  /** Alternative text of the image */
  image_alt?: string | null;
  /** Order types available in this category. Present only when the category has some. */
  order_types?: {
    id?: number;
    title?: string;
  }[];
  /** Unique identifier of the parent category, null for a top-level category */
  parent_id?: number | null;
  slug?: string | null;
  /** Path of the category page on your marketplace */
  url?: string | null;
  /** Sub-categories, each with the same fields as a category (except `order_types` and `parent_id`) and its own `children`. */
  children?: Record<string, unknown>[];
}

/** A redirect of the checkout to your own page. */
export interface CheckoutRedirect {
  id?: number;
  /** Returned when you retrieve or create one redirect, not in the list */
  object?: string;
  /** Step after which the customer is redirected */
  checkout_step?: 'cart' | 'shipping';
  /** Your page */
  redirect_url?: string;
  status?: 'active' | 'inactive';
  created?: string;
}

/** Represents a logical group of listings, such as construction projects or promotions, or a storefront page presenting listings or users. A collection made by a collection model follows its model's conditions; its fields left null show the model's patterns. */
export interface Collection {
  /** Collection's unique identifier */
  id?: number;
  /** URL-friendly identifier for the collection (slug) */
  handle: string;
  /** The code an integrator sent as its handle, kept as sent when it was not lowercase letters, digits and dashes (the handle is then derived from it); null otherwise. Calls may name the collection by either */
  source_handle?: string | null;
  /** Human-readable title of the collection. An integrator's collection may have none (absent or null); a storefront collection always has one, or null on a collection made by a model for the model's pattern */
  title?: string | null;
  /** Flexible metadata container for the collection */
  metadata?: Record<string, unknown> | null;
  /** Handle of the parent collection, if this is a sub-collection. It is not returned in responses: list a parent's sub-collections with `GET /collections/{parent_handle}`. */
  parent_handle?: string | null;
  /** Whether the collection is a storefront page, at /{handle} */
  storefront_enabled?: boolean;
  /** Whether its page is online */
  is_online?: boolean;
  /** What it presents: `listing` or `user` */
  type?: string;
  /** The title its page shows. On a collection made by a model: null for the model's pattern, empty for nothing, or its own */
  page_title?: string | null;
  /** Same three states as page_title */
  subtitle?: string | null;
  /** HTML; same three states as page_title */
  description?: string | null;
  /** Path of its image on the CDN, uploaded in the back office. On a collection made by a model: null for the model's image, empty for none */
  image?: string | null;
  /** Alternative text of the image (the image itself is uploaded in the back office) */
  image_alt?: string | null;
  /** Its conditions: `inclusion` {`type`: AND or OR, `rules`: [...]} and `exclusion` [...]. Read-only on a collection made by a model */
  rules?: Record<string, unknown> | null;
  /** Reserved for the order of the items on its page; not used yet */
  sort_by?: string | null;
  /** Suffix of the theme's collection template; empty, the default one */
  template?: string | null;
  /** Snippet drawing each item; empty, the default card of its type */
  thumbnail?: string | null;
  /** Full URL; never inherited */
  canonical_url?: string | null;
  /** SEO title */
  meta_title?: string | null;
  /** SEO description */
  meta_description?: string | null;
  /** SEO keywords */
  meta_keywords?: string | null;
  /** Kept out of search engines; null on a collection made by a model: as the model */
  no_index?: boolean | null;
  /** Links not followed; null on a collection made by a model: as the model */
  no_follow?: boolean | null;
  /** always, hourly, daily, weekly, monthly, yearly or never */
  sitemap_changefreq?: string | null;
  /** From 0 to 1, with one decimal place */
  sitemap_priority?: string | null;
  /** The id of the collection model it is made by; read-only */
  model_id?: number | null;
  /** The handle of that model; read-only */
  model_handle?: string | null;
  /** The model's value it stands for; read-only */
  pivot_value?: string | null;
  /** The label of that value; read-only */
  pivot_label?: string | null;
  /** The criterion its model varies on: `type`, `field` (an attribute's alias) and a readable `name` */
  model_pivot?: Record<string, unknown> | null;
  /** Collection creation date, `null` for a collection saved before dates were recorded */
  created_at?: string | null;
  /** Date of last update, `null` for a collection saved before dates were recorded */
  updated_at?: string | null;
}

/** Why a collection or collection model request was refused. */
export interface CollectionError {
  success?: boolean;
  message?: string;
  /** The problems found: for a collection, field by field, the rules not met and their messages. Present only when there are some. */
  errors?: unknown;
}

/** Represents a logical group of listings, such as construction projects or promotions, or a storefront page presenting listings or users. A collection made by a collection model follows its model's conditions; its fields left null show the model's patterns. */
export interface CollectionInput {
  /** Collection's unique identifier */
  id?: number;
  /** URL-friendly identifier for the collection (slug) */
  handle: string;
  /** The code an integrator sent as its handle, kept as sent when it was not lowercase letters, digits and dashes (the handle is then derived from it); null otherwise. Calls may name the collection by either */
  source_handle?: string | null;
  /** Human-readable title of the collection. An integrator's collection may have none (absent or null); a storefront collection always has one, or null on a collection made by a model for the model's pattern */
  title?: string | null;
  /** Flexible metadata container for the collection */
  metadata?: Record<string, unknown> | null;
  /** Handle of the parent collection, if this is a sub-collection. It is not returned in responses: list a parent's sub-collections with `GET /collections/{parent_handle}`. */
  parent_handle?: string | null;
  /** Whether the collection is a storefront page, at /{handle} */
  storefront_enabled?: boolean;
  /** Whether its page is online */
  is_online?: boolean;
  /** What it presents: `listing` or `user` */
  type?: string;
  /** The title its page shows. On a collection made by a model: null for the model's pattern, empty for nothing, or its own */
  page_title?: string | null;
  /** Same three states as page_title */
  subtitle?: string | null;
  /** HTML; same three states as page_title */
  description?: string | null;
  /** Path of its image on the CDN, uploaded in the back office. On a collection made by a model: null for the model's image, empty for none */
  image?: string | null;
  /** Alternative text of the image (the image itself is uploaded in the back office) */
  image_alt?: string | null;
  /** Its conditions: `inclusion` {`type`: AND or OR, `rules`: [...]} and `exclusion` [...]. Read-only on a collection made by a model */
  rules?: Record<string, unknown> | null;
  /** Reserved for the order of the items on its page; not used yet */
  sort_by?: string | null;
  /** Suffix of the theme's collection template; empty, the default one */
  template?: string | null;
  /** Snippet drawing each item; empty, the default card of its type */
  thumbnail?: string | null;
  /** Full URL; never inherited */
  canonical_url?: string | null;
  /** SEO title */
  meta_title?: string | null;
  /** SEO description */
  meta_description?: string | null;
  /** SEO keywords */
  meta_keywords?: string | null;
  /** Kept out of search engines; null on a collection made by a model: as the model */
  no_index?: boolean | null;
  /** Links not followed; null on a collection made by a model: as the model */
  no_follow?: boolean | null;
  /** always, hourly, daily, weekly, monthly, yearly or never */
  sitemap_changefreq?: string | null;
  /** From 0 to 1, with one decimal place */
  sitemap_priority?: string | number | null;
  /** The id of the collection model it is made by; read-only */
  model_id?: number | null;
  /** The handle of that model; read-only */
  model_handle?: string | null;
  /** The model's value it stands for; read-only */
  pivot_value?: string | null;
  /** The label of that value; read-only */
  pivot_label?: string | null;
  /** The criterion its model varies on: `type`, `field` (an attribute's alias) and a readable `name` */
  model_pivot?: Record<string, unknown> | null;
  /** Collection creation date, `null` for a collection saved before dates were recorded */
  created_at?: string | null;
  /** Date of last update, `null` for a collection saved before dates were recorded */
  updated_at?: string | null;
}

/** A collection model makes one storefront collection per value of a criterion and keeps them in step. Its text fields are patterns: `{value}` stands for each value's label. A collection leaving a field unset (null) shows the pattern; one setting it keeps its own. */
export interface CollectionModel {
  id?: number;
  /** Internal handle, unique among models: a model has no page, so it holds no address of the site. Set at creation and never changed after: themes read a model by it */
  handle: string;
  /** The model's own name */
  title: string;
  /** What its collections present */
  type?: 'listing' | 'user';
  /** The conditions every collection shares, all of them met: `inclusion` {`type`: AND, `rules`: [...]} and `exclusion` [...] */
  rules?: Record<string, unknown> | null;
  /** The criterion that varies: `type` (attribute, category, seller_group, order_type, city, country, department or tag; for users: seller_group, city, country, department), `field` (an attribute's alias) and `values`, in order, each a `value` and its `label`. Sent, it replaces the previous criterion whole. */
  pivot: Record<string, unknown>;
  /** The criterion as a person reads it */
  criterion?: Record<string, unknown>;
  /** The order of its collections: by label, by how many items each presents (the fullest first), or the order of the values */
  sort_by?: 'alphabetical' | 'count' | 'manual';
  /** Whether the theme's link block (Liquid `collection_models.<handle>.collections`) leaves out the collections presenting no item, counted every quarter of an hour; their pages stay online */
  hide_empty?: boolean;
  /** Its collections' handle, with {value} */
  handle_pattern: string;
  /** Its collections' name, with {value}; empty, the value's label */
  title_pattern?: string | null;
  page_title?: string | null;
  subtitle?: string | null;
  /** HTML */
  description?: string | null;
  /** Path of its collections' image on the CDN, uploaded in the back office */
  image?: string | null;
  /** The image itself is uploaded in the back office */
  image_alt?: string | null;
  /** Suffix of the theme's collection template */
  template?: string | null;
  /** Snippet drawing each item */
  thumbnail?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  /** Its collections' default */
  no_index?: boolean;
  /** Its collections' default */
  no_follow?: boolean;
  /** always, hourly, daily, weekly, monthly, yearly or never */
  sitemap_changefreq?: string | null;
  /** From 0 to 1, with one decimal place */
  sitemap_priority?: string | null;
  /** Model creation date; absent from a preview (dry_run) of a new model */
  created_at?: string;
  /** Date of last update; absent from a preview (dry_run) of a new model */
  updated_at?: string;
  /** Its collections, in its order: in short in a list of models; as they show (each unset field filled from the pattern, with `replaced` and `count`) for one model */
  collections?: (CollectionModelMember | CollectionModelSummary)[];
}

/** What saving a model does to one of its collections */
export interface CollectionModelChange {
  /** create: a new value's collection; update: its conditions rewritten; online: a value put back; offline: a value taken out (its texts kept) */
  action?: 'create' | 'update' | 'online' | 'offline';
  value?: string;
  label?: string;
  /** The collection's handle */
  handle?: string;
  /** The collection's id; null for one still to create */
  collection_id?: number | null;
  /** For a create whose address was held: what held it. The collection then takes the first free -2, -3… */
  reason?: 'page' | 'route' | 'collection' | null;
  /** For a create: the address the pattern gave */
  wanted?: string | null;
}

/** A collection model makes one storefront collection per value of a criterion and keeps them in step. Its text fields are patterns: `{value}` stands for each value's label. A collection leaving a field unset (null) shows the pattern; one setting it keeps its own. */
export interface CollectionModelInput {
  id?: number;
  /** Internal handle, unique among models: a model has no page, so it holds no address of the site. Set at creation and never changed after: themes read a model by it */
  handle: string;
  /** The model's own name */
  title: string;
  /** What its collections present */
  type?: 'listing' | 'user';
  /** The conditions every collection shares, all of them met: `inclusion` {`type`: AND, `rules`: [...]} and `exclusion` [...] */
  rules?: Record<string, unknown> | null;
  /** The criterion that varies: `type` (attribute, category, seller_group, order_type, city, country, department or tag; for users: seller_group, city, country, department), `field` (an attribute's alias) and `values`, in order, each a `value` and its `label`. Sent, it replaces the previous criterion whole. */
  pivot: Record<string, unknown>;
  /** The criterion as a person reads it */
  criterion?: Record<string, unknown>;
  /** The order of its collections: by label, by how many items each presents (the fullest first), or the order of the values */
  sort_by?: 'alphabetical' | 'count' | 'manual';
  /** Whether the theme's link block (Liquid `collection_models.<handle>.collections`) leaves out the collections presenting no item, counted every quarter of an hour; their pages stay online */
  hide_empty?: boolean;
  /** Its collections' handle, with {value} */
  handle_pattern: string;
  /** Its collections' name, with {value}; empty, the value's label */
  title_pattern?: string | null;
  page_title?: string | null;
  subtitle?: string | null;
  /** HTML */
  description?: string | null;
  /** Path of its collections' image on the CDN, uploaded in the back office */
  image?: string | null;
  /** The image itself is uploaded in the back office */
  image_alt?: string | null;
  /** Suffix of the theme's collection template */
  template?: string | null;
  /** Snippet drawing each item */
  thumbnail?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  /** Its collections' default */
  no_index?: boolean;
  /** Its collections' default */
  no_follow?: boolean;
  /** always, hourly, daily, weekly, monthly, yearly or never */
  sitemap_changefreq?: string | null;
  /** From 0 to 1, with one decimal place */
  sitemap_priority?: string | number | null;
  /** Model creation date; absent from a preview (dry_run) of a new model */
  created_at?: string;
  /** Date of last update; absent from a preview (dry_run) of a new model */
  updated_at?: string;
  /** Its collections, in its order: in short in a list of models; as they show (each unset field filled from the pattern, with `replaced` and `count`) for one model */
  collections?: (CollectionModelMemberInput | CollectionModelSummary)[];
}

/** One of a model's collections as it shows: each field it leaves unset filled from the model's pattern. */
export type CollectionModelMember = Collection & {
  /** The fields it sets itself, an empty one included */
  replaced?: string[];
  /** How many items it presents */
  count?: number;
};

/** One of a model's collections as it shows: each field it leaves unset filled from the model's pattern. */
export type CollectionModelMemberInput = CollectionInput & {
  /** The fields it sets itself, an empty one included */
  replaced?: string[];
  /** How many items it presents */
  count?: number;
};

/** A collection model as saved (or as it would be), and the changes to its collections */
export interface CollectionModelResult {
  /** True when nothing was written */
  dry_run?: boolean;
  model?: CollectionModel;
  /** One change per collection concerned; a collection already in step is not in it */
  plan?: CollectionModelChange[];
}

/** One of a model's collections in short, as a list of models gives it. */
export interface CollectionModelSummary {
  id?: number;
  handle?: string;
  /** The model's value it stands for */
  pivot_value?: string;
  /** The label of that value */
  label?: string;
  is_online?: boolean;
}

/** Error body returned when the API refuses a request. */
export interface ErrorResponse {
  /** HTTP status code, repeated in the body. */
  code?: number;
  status?: string;
  message?: string;
}

export interface Event {
  /** Event's unique identifier */
  id?: number;
  type?: string;
  status?: string;
  object?: string;
  object_id?: number;
  created?: string;
}

/** The account of one of your users at a payment gateway. */
export interface ExternalAccount {
  /** Identifier of the external account */
  id?: number;
  /** Returned when you create or update an account, not in the list */
  object?: string;
  /** Role of the account: `supplier` for a vendor, `customer` for a customer */
  type?: string | null;
  /** Identifier of the payment gateway */
  gateway_id?: number | null;
  /** Identifier of the account at the payment provider */
  external_account_id?: string | null;
  /** Your own data about the account */
  properties?: Record<string, unknown> | null;
  /** When and from where the user accepted the payment provider's terms */
  tos_acceptance?: {
    date?: string | null;
    user_agent?: string | null;
    ip?: string | null;
  };
  created?: string;
}

/** Error body of a request refused before it reaches the endpoint. */
export interface HttpError {
  message?: string;
  /** The path requested. */
  url?: string;
  /** HTTP status code, repeated in the body. */
  code?: number;
}

/** A listing (product or service) of your marketplace. Read-only fields are returned in responses; write-only fields are only accepted when you create or update a listing. */
export interface Listing {
  /** Listing's unique identifier */
  id?: number;
  object?: string;
  /** Admin validation status of the listing: waiting (awaiting approval), approved (visible if the status is also published), rejected or blocked (hidden from the marketplace). On creation it defaults to approved, or to blocked when `is_online` is 0. */
  admin_status?: 'waiting' | 'approved' | 'rejected' | 'blocked';
  /** Values of the listing attributes, keyed by attribute alias (see List listing attributes). When writing: For a `select` or `checkbox` attribute, send option identifiers or option titles (several values as an array, or as one string separated by `##`). A title matches an option whatever its case, accents or extra spaces. A value that matches no option is added to the options, or refused, as the attribute's `unknown_option` says (see List listing attributes): a refused value refuses the whole listing, with HTTP 422 and nothing saved. Unknown aliases are ignored. An attribute required in the listing's category must have a value when the listing is created or moves to another category; on any other update, only the required attributes sent are checked. A missing value refuses the listing with HTTP 422, code `_required`. */
  attributes?: Record<string, unknown> | null;
  /** Add-ons of the listing, null when there are none */
  add_ons?: AddOn[] | null;
  /** Address of the listing, grouped */
  address?: {
    location?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
  };
  /** Category of the listing. On write you can also send `category` with an `id`, or with a `title` matching an existing category, instead of `category_id`. */
  category?: {
    object?: string;
    id?: number;
    parent_id?: number | null;
    title?: string;
    slug?: string;
    url?: string;
  } | null;
  /** Unique identifier of the listing's category. Required on creation. */
  category_id?: number;
  city?: string | null;
  country?: string | null;
  /** URL of the cover image */
  cover?: string | null;
  currency?: string;
  /** Date the listing went online */
  date_online?: string | null;
  /** Description of the listing. Required on creation. HTML you send is converted to plain text. */
  description?: string | null;
  /** Your own reference for the listing */
  external_id?: string | null;
  /** Price formatted for display, with its currency and price unit; may contain HTML */
  formatted_price?: string | null;
  /** Set to 0 on creation to create the listing as a draft, blocked by an admin, unless you send `status` or `admin_status` yourself. */
  is_online?: boolean;
  lat?: string | null;
  lng?: string | null;
  location?: string | null;
  /** Minimum quantity a buyer must order */
  min_qty?: number | null;
  /** Logistic category of the listing */
  logistic_category?: {
    object?: string;
    id?: number;
    title?: string;
  } | null;
  /** Images attached to the listing, as returned in responses, null when there are none. On create and update this name is also accepted as an alias of `images` and takes the same value, a list of image URLs; if both are sent, `images` wins. Prefer `images` when writing — the alias exists so that posting back the field name you read does not fail silently. */
  medias?: {
    object?: string;
    id?: number;
    alt?: string | null;
    position?: number;
    media_type?: string;
    src?: string;
  }[] | null;
  /** Images to attach to the listing, as a JSON array of publicly reachable image URLs; a single URL on its own is accepted too. Each URL is downloaded server-side and re-uploaded to our own storage, so the source only needs to stay reachable for the duration of the request; the stored copy is returned in `medias`. The order of the array is the display order. On update, sending images replaces the whole set, so any existing image you want to keep must be sent again. Omit the field to leave the current images untouched. `medias` is accepted as an alias of this field. */
  images?: string[];
  /** Unique identifier of the listing's order type (see List order types). On creation, when it is missing or unknown, the first available order type is used. */
  order_type_id?: number;
  /** URL token of an order type (see List order types), as an alternative to `order_type_id` */
  order_type_url_token?: string;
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
  /** Whether the listing is shown on the homepage */
  on_homepage?: boolean;
  /** Price of the listing. Required (and not zero) on creation. */
  price?: string | null;
  /** Title of the price unit, for example per night */
  price_unit?: string | null;
  price_with_currency?: string;
  /** Quantity available for sale */
  quantity?: number | null;
  quantity_selector?: string | null;
  requires_shipping?: boolean;
  sku?: string | null;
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
  /** Public status of the listing: draft, published (visible) or archived (hidden). On creation, a listing is created as published, or as a draft when `is_online` is 0 and no status is sent. */
  status?: 'draft' | 'published' | 'archived';
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  supplier?: User | null;
  owner?: User;
  /** Tags of the listing (the Listing tags app), in the order of the marketplace's list of tags. Read: one object per tag, offline tags included (`online` is false for them); an empty array when the app is off. Write: tag identifiers, tag terms, or the objects as read (their `id` is used); a single value on its own is accepted too. A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag, online at once. An identifier that matches no tag is ignored. On update, sending `tags` replaces all the tags of the listing, and an empty array removes them; omit the field to leave them untouched. */
  tags?: (ListingTag | number | string)[];
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  user?: User | null;
  /** Unique identifier of the vendor (user) who owns the listing. Required on creation. */
  user_id?: number;
  /** Title of the listing. Required on creation. */
  title?: string;
  /** Full URL of the listing page on your marketplace */
  url?: string;
  /** Variants of the listing, null when there are none. On update, send the full list: each variant is matched to an existing one by `external_id`, then by `sku`; a variant with no match is created, and every existing variant missing from the list is deleted. */
  variants?: Variant[] | null;
  /** Where the listing is displayed: both (catalog and search), catalog (only the catalog), search (only search results) or none (not visible). Defaults to both on creation. */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  weight?: string | null;
  weight_unit?: string | null;
  /** Metafields of the listing, grouped by namespace then by title */
  metafields?: Record<string, unknown> | null;
  /** Date of the next availability, for listings that have one */
  next_date?: string | null;
  /** Settings the listing inherits from its order type, such as whether payment, shipping or stock are enabled */
  settings?: Record<string, unknown>;
  /** Who the listing is shown to: the public space, the pro space, or both */
  audience?: 'public' | 'pro' | 'both';
  /** The cancellation terms the vendor set, when the listing's order type lets vendors set them; `null` otherwise */
  cancellation_policy?: Record<string, unknown> | null;
  /** Whether the listing has variants */
  has_variants?: boolean;
  /** Videos of the listing, `null` when it has none */
  media_videos?: {
    object?: string;
    id?: number;
    position?: number | null;
    media_type?: string;
    src?: string;
    embed?: string | null;
  }[] | null;
  /** The options the variants are made of (size, colour…), with their values; `null` without variants */
  options?: {
    name?: string;
    values?: {
      id?: number;
      value?: string;
      swatch_hex?: string | null;
    }[];
  }[] | null;
  /** Whether the listing is published anonymously: `owner`, `user` and `supplier` are then a stand-in, without id or link */
  owner_hidden?: boolean;
  /** The lowest price over the variants in stock, for a "from" price; the listing's price without variants */
  price_from?: number | null;
  /** Extra key/value properties of the listing, `null` when it has none */
  properties?: Record<string, unknown> | null;
  /** The public space's price of a listing shown at its trade price in the pro space, when higher; `null` everywhere else */
  public_price?: string | number | null;
  /** Shop of the vendor that holds the item. Present only when your marketplace lets vendors manage several shops and the listing is assigned to one. */
  store?: Record<string, unknown>;
  /** Estimated environmental impact of the listing. Present only when your marketplace has the Impact app and the listing has an estimate. */
  impact?: Record<string, unknown>;
  /** End of validity of the listing, as `YYYY-MM-DD HH:MM:SS`. Present only when set. */
  valid_until?: string;
}

/** A listing (product or service) of your marketplace. Read-only fields are returned in responses; write-only fields are only accepted when you create or update a listing. */
export interface ListingInput {
  /** Listing's unique identifier */
  id?: number;
  object?: string;
  /** Admin validation status of the listing: waiting (awaiting approval), approved (visible if the status is also published), rejected or blocked (hidden from the marketplace). On creation it defaults to approved, or to blocked when `is_online` is 0. */
  admin_status?: 'waiting' | 'approved' | 'rejected' | 'blocked';
  /** Values of the listing attributes, keyed by attribute alias (see List listing attributes). When writing: For a `select` or `checkbox` attribute, send option identifiers or option titles (several values as an array, or as one string separated by `##`). A title matches an option whatever its case, accents or extra spaces. A value that matches no option is added to the options, or refused, as the attribute's `unknown_option` says (see List listing attributes): a refused value refuses the whole listing, with HTTP 422 and nothing saved. Unknown aliases are ignored. An attribute required in the listing's category must have a value when the listing is created or moves to another category; on any other update, only the required attributes sent are checked. A missing value refuses the listing with HTTP 422, code `_required`. */
  attributes?: Record<string, unknown> | null;
  /** Add-ons of the listing, null when there are none */
  add_ons?: AddOnInput[] | null;
  /** Address of the listing, grouped */
  address?: {
    location?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
  };
  /** Category of the listing. On write you can also send `category` with an `id`, or with a `title` matching an existing category, instead of `category_id`. */
  category?: {
    object?: string;
    id?: number;
    parent_id?: number | null;
    title?: string;
    slug?: string;
    url?: string;
  } | null;
  /** Unique identifier of the listing's category. Required on creation. */
  category_id?: number;
  city?: string | null;
  country?: string | null;
  /** URL of the cover image */
  cover?: string | null;
  currency?: string;
  /** Date the listing went online */
  date_online?: string | null;
  /** Description of the listing. Required on creation. HTML you send is converted to plain text. */
  description?: string | null;
  /** Your own reference for the listing */
  external_id?: string | null;
  /** Price formatted for display, with its currency and price unit; may contain HTML */
  formatted_price?: string | null;
  /** Set to 0 on creation to create the listing as a draft, blocked by an admin, unless you send `status` or `admin_status` yourself. */
  is_online?: boolean;
  lat?: string | number | null;
  lng?: string | number | null;
  location?: string | null;
  /** Minimum quantity a buyer must order */
  min_qty?: number | null;
  /** Logistic category of the listing */
  logistic_category?: {
    object?: string;
    id?: number;
    title?: string;
  } | null;
  /** Images attached to the listing, as returned in responses, null when there are none. On create and update this name is also accepted as an alias of `images` and takes the same value, a list of image URLs; if both are sent, `images` wins. Prefer `images` when writing — the alias exists so that posting back the field name you read does not fail silently. */
  medias?: {
    object?: string;
    id?: number;
    alt?: string | null;
    position?: number;
    media_type?: string;
    src?: string;
  }[] | null;
  /** Images to attach to the listing, as a JSON array of publicly reachable image URLs; a single URL on its own is accepted too. Each URL is downloaded server-side and re-uploaded to our own storage, so the source only needs to stay reachable for the duration of the request; the stored copy is returned in `medias`. The order of the array is the display order. On update, sending images replaces the whole set, so any existing image you want to keep must be sent again. Omit the field to leave the current images untouched. `medias` is accepted as an alias of this field. */
  images?: string[];
  /** Unique identifier of the listing's order type (see List order types). On creation, when it is missing or unknown, the first available order type is used. */
  order_type_id?: number;
  /** URL token of an order type (see List order types), as an alternative to `order_type_id` */
  order_type_url_token?: string;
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
  /** Whether the listing is shown on the homepage */
  on_homepage?: boolean;
  /** Price of the listing. Required (and not zero) on creation. */
  price?: string | number | null;
  /** Title of the price unit, for example per night */
  price_unit?: string | null;
  price_with_currency?: string;
  /** Quantity available for sale */
  quantity?: number | null;
  quantity_selector?: string | null;
  requires_shipping?: boolean;
  sku?: string | null;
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
  /** Public status of the listing: draft, published (visible) or archived (hidden). On creation, a listing is created as published, or as a draft when `is_online` is 0 and no status is sent. */
  status?: 'draft' | 'published' | 'archived';
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  supplier?: User | null;
  owner?: User;
  /** Tags of the listing (the Listing tags app), in the order of the marketplace's list of tags. Read: one object per tag, offline tags included (`online` is false for them); an empty array when the app is off. Write: tag identifiers, tag terms, or the objects as read (their `id` is used); a single value on its own is accepted too. A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag, online at once. An identifier that matches no tag is ignored. On update, sending `tags` replaces all the tags of the listing, and an empty array removes them; omit the field to leave them untouched. */
  tags?: (ListingTag | number | string)[];
  /** Vendor of the listing. Same value as `owner`, kept for compatibility: read `owner`. */
  user?: User | null;
  /** Unique identifier of the vendor (user) who owns the listing. Required on creation. */
  user_id?: number;
  /** Title of the listing. Required on creation. */
  title?: string;
  /** Full URL of the listing page on your marketplace */
  url?: string;
  /** Variants of the listing, null when there are none. On update, send the full list: each variant is matched to an existing one by `external_id`, then by `sku`; a variant with no match is created, and every existing variant missing from the list is deleted. */
  variants?: VariantInput[] | null;
  /** Where the listing is displayed: both (catalog and search), catalog (only the catalog), search (only search results) or none (not visible). Defaults to both on creation. */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  weight?: string | number | null;
  weight_unit?: string | null;
  /** Metafields of the listing, grouped by namespace then by title */
  metafields?: Record<string, unknown> | null;
  /** Date of the next availability, for listings that have one */
  next_date?: string | null;
  /** Settings the listing inherits from its order type, such as whether payment, shipping or stock are enabled */
  settings?: Record<string, unknown>;
  /** Who the listing is shown to: the public space, the pro space, or both */
  audience?: 'public' | 'pro' | 'both';
  /** The cancellation terms the vendor set, when the listing's order type lets vendors set them; `null` otherwise */
  cancellation_policy?: Record<string, unknown> | null;
  /** Whether the listing has variants */
  has_variants?: boolean;
  /** Videos of the listing, `null` when it has none */
  media_videos?: {
    object?: string;
    id?: number;
    position?: number | null;
    media_type?: string;
    src?: string;
    embed?: string | null;
  }[] | null;
  /** The options the variants are made of (size, colour…), with their values; `null` without variants */
  options?: {
    name?: string;
    values?: {
      id?: number;
      value?: string;
      swatch_hex?: string | null;
    }[];
  }[] | null;
  /** Whether the listing is published anonymously: `owner`, `user` and `supplier` are then a stand-in, without id or link */
  owner_hidden?: boolean;
  /** The lowest price over the variants in stock, for a "from" price; the listing's price without variants */
  price_from?: number | null;
  /** Extra key/value properties of the listing, `null` when it has none */
  properties?: Record<string, unknown> | null;
  /** The public space's price of a listing shown at its trade price in the pro space, when higher; `null` everywhere else */
  public_price?: string | number | number | null;
  /** Shop of the vendor that holds the item. Present only when your marketplace lets vendors manage several shops and the listing is assigned to one. */
  store?: Record<string, unknown>;
  /** Estimated environmental impact of the listing. Present only when your marketplace has the Impact app and the listing has an estimate. */
  impact?: Record<string, unknown>;
  /** End of validity of the listing, as `YYYY-MM-DD HH:MM:SS`. Present only when set. */
  valid_until?: string;
}

/** A custom value you attach to a resource, identified by its `namespace` and `title`. */
export interface Metafield {
  /** Group the metafield belongs to */
  namespace: string;
  /** Name of the metafield, unique within its namespace */
  title: string;
  /** Value of the metafield. Usually a string; it can be returned as a number or a JSON value depending on how the metafield was defined. */
  value: string;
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

/** A message exchanged between the customer and the vendor about an order. */
export interface OrderMessage {
  /** Message's unique identifier */
  id?: number;
  /** Identifier of the order */
  order_id?: number;
  /** Identifier of the user who wrote the message */
  user_id?: number;
  /** Who wrote it: 1 the customer, 2 the vendor, 3 an administrator */
  role?: number;
  subject?: string | null;
  content?: string | null;
  created?: string;
}

/** A payment provider set up on your marketplace. */
export interface PaymentGateway {
  id?: number;
  /** Returned when you retrieve one gateway, not in the list */
  object?: string;
  /** Name of the gateway */
  title?: string;
  /** Whether the gateway runs in test mode */
  sandbox?: boolean | null;
  status?: string | null;
  currency?: string | null;
  /** Text shown on the customers' bank statements */
  statement_descriptor?: string | null;
  /** Smallest amount accepted */
  min_transaction_size?: string | null;
  /** Largest amount accepted */
  max_transaction_size?: string | null;
  /** Options of the gateway */
  settings?: Record<string, unknown> | null;
  created?: string;
}

export interface SmartFees {
  fee_target?: string;
  rule_title?: string;
  fee_amount?: string;
}
