// Generated from front-api.yaml. Do not edit.

import type {
  AuthTokens,
  Cart,
  CartShippingRate,
  CatalogFacets,
  CatalogListing,
  Category,
  Checkout,
  CheckoutAddress,
  Listing,
  ListingAsset,
  ListingAttachment,
  ListingAttribute,
  Order,
  OrderAttachment,
  OrderMessage,
  OrderTransaction,
  Pagination,
  PublicationFee,
  RelatedListing,
  Review,
  User,
  WishlistItem,
} from './models.ts';

export interface AccountActivateBody {
  /** Token from the confirmation link. */
  token: string;
}

export interface AccountChangePasswordBody {
  /** The password in force. */
  current_password: string;
  /** The new password, from 8 to 64 characters. */
  password: string;
}

export interface AccountCreateQuery {
  /** When present (whatever its value), no welcome or confirmation email is sent. */
  'no-confirmation-email'?: string;
}

export interface AccountCreateBody {
  email: string;
  /** From 8 to 64 characters. */
  password: string;
  first_name?: string;
  last_name?: string;
  display_name?: string;
  username?: string;
  business_name?: string;
  account_type?: 'individual' | 'company' | 'soletrader' | 'non_profit';
  /** Member group (type of account) to join. The group must be active, and public or moderated: the other groups are assigned by the marketplace only. */
  group_id?: number;
  /** Identifier of the member in your own system. */
  external_id?: string;
  lang?: string;
  currency?: string;
  timezone?: string;
  birthday?: string;
  /** Country code. */
  nationality?: string;
  /** Presentation shown on the member's profile. */
  description?: string;
  phone_country_code?: string;
  phone_number?: string;
  address_line1?: string;
  address_line2?: string;
  address_city?: string;
  address_zipcode?: string;
  address_state?: string;
  /** Country code. */
  address_country?: string;
  /** Company registration number. */
  company_number?: string;
  company_website_url?: string;
  company_address_line1?: string;
  company_address_line2?: string;
  company_postal_code?: string;
  company_city?: string;
  company_state?: string;
  company_country?: string;
  /** Last four digits of the member's social security number. */
  ssn_last_4?: string;
  /** Search-engine title of the member's profile page. */
  meta_title?: string;
  /** Search-engine description of the member's profile page. */
  meta_description?: string;
  meta_keywords?: string;
  /** Values of the custom member fields defined by the marketplace, keyed by field alias. The fields the marketplace keeps for its admins are ignored. */
  attributes?: Record<string, unknown>;
}

export interface AccountEmailExistsBody {
  email: string;
}

export interface AccountRequestPasswordResetBody {
  email: string;
}

export interface AccountResetPasswordBody {
  email: string;
  /** The new password, from 8 to 64 characters. */
  password: string;
  /** Token from the reset link. */
  token: string;
}

export interface AccountUpdateBody {
  /** New sign-in address. Accepted only when the marketplace lets members change it (its profile form locks it by default), and with `current_password`. */
  email?: string;
  /** The password in force: required to change `email`. */
  current_password?: string;
  /** Profile picture. */
  image?: string;
  first_name?: string;
  last_name?: string;
  display_name?: string;
  username?: string;
  business_name?: string;
  account_type?: 'individual' | 'company' | 'soletrader' | 'non_profit';
  /** Member group to move to. The group must be active, and public or moderated: the other groups are assigned by the marketplace only. The moderators of a moderated group are told of the move. */
  group_id?: number;
  /** Identifier of the member in your own system. */
  external_id?: string;
  lang?: string;
  currency?: string;
  timezone?: string;
  birthday?: string;
  /** Country code. */
  nationality?: string;
  /** Presentation shown on the member's profile. */
  description?: string;
  phone_country_code?: string;
  phone_number?: string;
  address_line1?: string;
  address_line2?: string;
  address_city?: string;
  address_zipcode?: string;
  address_state?: string;
  /** Country code. */
  address_country?: string;
  /** Company registration number. */
  company_number?: string;
  company_website_url?: string;
  company_address_line1?: string;
  company_address_line2?: string;
  company_postal_code?: string;
  company_city?: string;
  company_state?: string;
  company_country?: string;
  /** Last four digits of the member's social security number. */
  ssn_last_4?: string;
  /** Search-engine title of the member's profile page. */
  meta_title?: string;
  /** Search-engine description of the member's profile page. */
  meta_description?: string;
  meta_keywords?: string;
  /** Values of the custom member fields defined by the marketplace, keyed by field alias. The fields the marketplace keeps for its admins are ignored. */
  attributes?: Record<string, unknown>;
}

export interface AuthLoginBody {
  email: string;
  password: string;
}

export interface AuthMeResult {
  user?: User;
  /** Whether the member can create a listing now: their group lets them publish, the marketplace has not reached the number of listings its offer includes, and, unless they are a seller already, nor the number of sellers. Check it before showing a listing form: a creation refused for a cap answers `403` (`listings_cap_reached` or `sellers_cap_reached`). */
  can_create_listing?: boolean;
}

export interface AuthRefreshBody {
  /** The refresh token returned by `POST /auth/login` or by the previous refresh. */
  refresh_token: string;
}

export interface CartsAddItemBody {
  /** Id of the listing to add. */
  listing_id: number;
  /** Number of units to add, a whole number of at least 1. */
  quantity?: number;
  /** Options the buyer selected on the listing, as key/value pairs. They are stored on the item as sent. */
  options?: Record<string, unknown>;
  /** Free-form properties of the item (for example a personalisation text), as name/value pairs. They are stored on the item as sent. */
  properties?: Record<string, unknown>;
  /** Ids of the listing's add-ons to include. Ids that are not add-ons of this listing are ignored. A single id is accepted too. */
  addons?: number[];
  /** Ids of the marketplace-wide add-ons to include. Ids that do not apply to this listing are ignored. A single id is accepted too. */
  admin_addons?: number[];
  /** Ids of the listing's variants to buy. The item's amount is then the sum of the variants' prices times the quantity. A single id is accepted too. */
  variants?: number[];
  /** Token of an offer made on this listing to the cart's buyer and not yet closed. Its amount replaces the listing's price. Ignored when `variants` are sent. */
  ofid?: string;
}

export interface CartsListItem {
  object?: string;
  id?: number;
  url_key?: string;
  /** State of the cart, such as `open`, `checkout_in_progress` or `closed`. */
  cart_status?: string;
  customer_id?: number;
  /** Set when the cart was started as a guest cart. */
  tmp_customer_id?: number | null;
  order_count?: number;
  order_item_count?: number;
  currency?: string;
  created?: string;
  modified?: string;
}

export interface CartsSetShippingMethodBody {
  /** Id of the shipping method, as returned in `id` by GET /carts/{url_key}/orders/{order_id}/available-shipping-methods for options of type `ShippingRate` or `CustomShippingRate`. */
  shipping_method_id: number;
}

export interface CartsUpdateItemBody {
  /** New quantity of the item. To take the item out of the cart, use DELETE on the same path. */
  quantity: number;
}

export interface CatalogGetQuery {
  /** Language of the category title. A category without a translation in this language keeps its original title. */
  locale?: string;
}

export interface CatalogSearchQuery {
  /** Text to search for, in the title, the description, the category, the vendor's name, the place and the attributes. */
  q?: string;
  /** Only this category and its sub-categories, as its category page. */
  category_id?: number;
  /** Only the listings of this vendor. Their anonymous listings are left out. */
  seller_id?: number;
  /** Lowest price. */
  price_min?: number;
  /** Highest price. */
  price_max?: number;
  /** Attribute criteria, by alias (see the `attributes` facets). A list: option IDs, or option slugs, separated by commas, any of them (`attributes[brand]=peugeot,renault`). A range: `attributes[year][min]=2015&attributes[year][max]=2020`. A yes or no: `attributes[first_hand]=1` or `0`. An alias that is not a filter of the marketplace is ignored. */
  attributes?: Record<string, unknown>;
  /** Where the marketplace separates the kinds of offer of a category: the slug of the one to show (see the `order_types` facet). */
  order_type?: string;
  /** Handle of one of the marketplace's sort options (see `sort_options`). Without it: relevance for a text search, the marketplace's first sort option otherwise, after the sponsored listings. */
  sort?: string;
  /** Language of the category titles. Categories without a translation in this language keep their original titles. */
  locale?: string;
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of listings per page (at most 100). The marketplace's own number by default, as on its storefront. */
  limit?: number;
}

export interface CatalogSearchResult {
  listings: CatalogListing[];
  pagination: Pagination;
  facets: CatalogFacets;
  /** The marketplace's sort options. */
  sort_options: {
    handle?: string;
    title?: string;
    selected?: boolean;
  }[];
}

export interface CategoriesGetQuery {
  /** Language of the texts. Categories without a translation in this language keep their original texts. */
  locale?: string;
}

export interface CategoriesListQuery {
  /** Language of the texts. Categories without a translation in this language keep their original texts. */
  locale?: string;
  /** Only categories with this parent. Top-level categories usually have `0` as parent. */
  parent_id?: number;
  /** Only the categories the marketplace features (`true`), or only the others (`false`). */
  is_featured?: boolean;
  /** Only categories with exactly this number of sub-categories (`0` for the categories without any). */
  child_count?: number;
  /** Only categories with at least this number of listings. */
  product_count?: number;
  /** Maximum number of categories read, sub-categories included, in tree order. */
  limit?: number;
  /** Comma-separated list of the fields to return for each top-level category, for instance `id,title,children`. Other fields are left out. */
  fields?: string;
}

export interface CheckoutConfirmBody {
  /** The card: the `payment_method` of the SetupIntent confirmed by Stripe.js. Leave it out to confirm again after 3-D Secure. */
  payment_method?: string;
}

export interface CheckoutStartBody {
  /** The buyer accepts the marketplace's terms of service. Required when `terms.marketplace.required` is true. */
  accept_terms?: boolean;
  /** Ids of the sellers whose terms of sale the buyer accepts: every seller of `terms.sellers`. */
  accept_seller_terms?: number[];
  /** A message from the buyer to the sellers, kept on each order. */
  message?: string;
}

export interface CheckoutAddressesCreateBody {
  /** Label of the address. */
  description: string;
  gender?: string;
  first_name: string;
  last_name: string;
  business_name?: string;
  address_line1: string;
  address_line2?: string;
  address_zipcode: string;
  address_city: string;
  address_state?: string;
  /** Country code. */
  address_country: string;
  mobile: string;
  phone?: string;
}

export interface CheckoutAddressesUpdateBody {
  /** Label of the address. */
  description?: string;
  gender?: string;
  first_name?: string;
  last_name?: string;
  business_name?: string;
  address_line1?: string;
  address_line2?: string;
  address_zipcode?: string;
  address_city?: string;
  address_state?: string;
  /** Country code. */
  address_country?: string;
  mobile?: string;
  phone?: string;
}

export interface DirectoriesGetResult {
  object?: string;
  id?: number;
  /** Key of the member's public profile, as in the request. */
  key?: string;
  /** Name shown to other members. Plain text, not HTML: escape it where a page prints it. */
  public_name?: string;
  /** URL of the member's profile picture. */
  avatar?: string | null;
  /** The member group the member belongs to. */
  group?: {
    object?: string;
    id?: number | null;
    name?: string | null;
    alias?: string | null;
  };
  /** Presentation of the member's store. Both fields are `null` when the member has no store. */
  store?: {
    description?: string | null;
    /** Cover image of the store. */
    cover?: string | null;
  };
}

/** The listing. Other listing fields are stored as sent. */
export interface ListingsCreateBody {
  title: string;
  /** Description. HTML is converted to plain text. */
  description?: string;
  category_id?: number;
  /** Order type of the listing. */
  order_type_id?: number;
  /** URL key of the order type, used when `order_type_id` is not sent. */
  order_type_url_token?: string;
  /** Required when the order type has prices enabled. */
  price?: number;
  /** Required when the order type has SKUs enabled. */
  sku?: string;
  /** Stock. */
  quantity?: number;
  /** Your own reference. */
  external_id?: string;
  location?: string;
  city?: string;
  state?: string;
  country?: string;
  lat?: number;
  lng?: number;
  weight?: number;
  /** Defaults to `both`. */
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  /** Defaults to `published`. */
  status?: 'draft' | 'published' | 'archived';
  /** Tags of the listing, as tag IDs, tag terms, or the objects as read (their `id` is used). A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag offline, until the marketplace accepts it. An ID that matches no tag is ignored. */
  tags?: string[];
  /** Attribute values keyed by attribute alias (see `GET /listings/attributes`). For `select` and `checkbox` attributes, send option IDs or option titles, as an array or as one string separated by `##`. A title matches an option whatever its case, accents or extra spaces. A value that matches no option is added to the attribute's options, or refused, as the marketplace set the attribute: a refused value refuses the whole listing, with HTTP 422 and nothing saved. Unknown aliases, and attributes the member may not set, are dropped. */
  attributes?: Record<string, unknown>;
  /** Public image URLs. Each image is downloaded and stored by the marketplace; the order of the array is the display order. Images that cannot be fetched are skipped. */
  images?: string[];
}

export interface ListingsCreateResult {
  listing: Listing;
  /** What the listing owes before it can go online, `null` when nothing is owed. A listing that owes a fee is kept as a draft until it is paid. */
  publication_fee: PublicationFee | null;
}

export interface ListingsListQuery {
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of listings per page (at most 100). */
  limit?: number;
  /** Comma-separated list of listing fields to return, for example `id,title,price`. Each listing then only contains the requested fields that it has. */
  fields?: string;
}

export interface ListingsListAttachmentsQuery {
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of documents per page (at most 100). */
  limit?: number;
}

export interface ListingsListAttributesQuery {
  /** Only return attributes that have at least one of these tags, as a comma-separated list (or repeated `tags[]` parameters). */
  tags?: string;
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of attributes per page (at most 100). */
  limit?: number;
}

export interface ListingsListRelatedQuery {
  /** Only return relationships of this kind. Any other value is ignored. */
  type?: 'up-sell' | 'cross-sell' | 'other';
}

/** The fields to change. Other listing fields are stored as sent, except those the marketplace or the platform keeps (moderation, homepage, owner, pre-publication, counters, deletion…), which are ignored. */
export interface ListingsUpdateBody {
  /** Title of the listing. */
  title?: string;
  /** Description. HTML is converted to plain text. */
  description?: string;
  category_id?: number;
  /** URL key of the order type to move the listing to. An approved listing moved into an order type whose listings the marketplace reviews goes back to its review (`admin_status` `waiting`). */
  order_type_url_token?: string;
  price?: number;
  sku?: string;
  quantity?: number;
  external_id?: string;
  location?: string;
  city?: string;
  country?: string;
  status?: 'draft' | 'published' | 'archived';
  visibility?: 'both' | 'catalog' | 'search' | 'none';
  /** Attribute values keyed by attribute alias (see `GET /listings/attributes`). For `select` and `checkbox` attributes, send option IDs or option titles, as an array or as one string separated by `##`. A title matches an option whatever its case, accents or extra spaces. A value that matches no option is added to the attribute's options, or refused, as the marketplace set the attribute: a refused value refuses the whole listing, with HTTP 422 and nothing saved. Unknown aliases, and attributes the member may not set, are dropped. */
  attributes?: Record<string, unknown>;
  /** Tags of the listing, as tag IDs, tag terms, or the objects as read (their `id` is used). A term matches a tag whatever its case or accents, and so does the former term of a renamed tag; a term that matches no tag creates the tag offline, until the marketplace accepts it. An ID that matches no tag is ignored. Sending `tags` replaces all the tags of the listing, and an empty array removes them; omit the field to leave them untouched. */
  tags?: string[];
  /** Image URLs. When the array is not empty, it replaces all the images of the listing, in this order. The URLs are stored as sent, not copied. */
  medias?: string[];
}

export interface ListingsUpdateResult {
  listing: Listing;
  /** What the listing owes before it can go online, `null` when nothing is owed. A listing that owes a fee is kept as a draft until it is paid. */
  publication_fee: PublicationFee | null;
}

export interface OrdersAddAttachmentBody {
  /** Kind of document. */
  type: 'USER_MANUAL' | 'WARRANTY' | 'CERTIFICATES' | 'DELIVERY_BILL' | 'CUSTOMER_INVOICE' | 'OTHER';
  /** Name to show for the attachment. */
  name?: string;
  /** Public `http` or `https` link to the file. Links to private or reserved addresses are refused. The stored file keeps the last segment of the link as its name. */
  url?: string;
  /** The file as a data URI: `data:<media type>;base64,<content>`. The stored file name ends with the subtype of the media type (`pdf` for `application/pdf`). */
  file?: string;
}

export interface OrdersListQuery {
  /** Only these orders. Comma-separated (`id=4242,4243`) or repeated (`id[]=4242&id[]=4243`). */
  id?: string;
  /** Only orders with one of these statuses, comma-separated. Without it, every status except `draft` is returned. */
  status?: string;
  /** Only orders with one of these order numbers, comma-separated. */
  order_number?: string;
  /** Only orders created from these carts. Comma-separated or repeated identifiers. */
  cart_id?: string;
  /** Only orders received by these vendors. Comma-separated or repeated identifiers. */
  supplier_id?: string;
  /** Only orders placed by these customers. Comma-separated or repeated identifiers. */
  customer_id?: string;
  /** Only orders with at least one item starting on this date (bookings). */
  start_on_date?: string;
  /** Comma-separated list of the order fields to return. Fields that do not exist are left out. Without it, every field is returned. */
  fields?: string;
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of orders per page. */
  limit?: number;
}

export interface OrdersListAttachmentsQuery {
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of attachments per page. */
  limit?: number;
}

export interface OrdersSendMessageBody {
  subject?: string;
  content?: string;
  /** Ignored, except when the signed-in member is both the customer (1) and the vendor (2) of the order: it then says which of the two writes. Defaults to the vendor. */
  role?: number;
}

export interface OrdersUpdateBody {
  /** Optional wrapper: when present, the fields are read from it instead of the top level. */
  order?: Record<string, unknown>;
  /** New status of the order: `customer_confirmed` for the customer, the others for the vendor. */
  status?: 'accepted' | 'shipped' | 'service_provided' | 'customer_confirmed' | 'declined' | 'canceled';
  /** New fulfillment status of the order. */
  fulfillment_status?: 'started' | 'scheduled' | 'prepared' | 'shipped' | 'in_transit' | 'available' | 'delivered' | 'executed' | 'canceled' | 'error' | null;
  /** Vendor only. Items of the order to update, each identified by its `id`, with `status` (`accepted` or `declined`, to answer a new order item by item), `refusal_reason` or `external_id`. `items` is accepted as an alias. Every item sent is saved; an item that does not belong to the order refuses the whole update with `422`. */
  order_items?: {
    id: number;
    [key: string]: unknown;
  }[];
}

export interface ReviewsListForUserQuery {
  /** `customer` for the reviews about the member as a customer; any other value, or none, for the reviews about the member as a vendor. */
  as?: 'vendor' | 'customer';
  /** Maximum number of reviews returned, at most 100. */
  limit?: number;
}

export interface WishlistAddBody {
  /** Identifier of the listing or of the vendor to save. */
  item_id?: number;
  /** Accepted instead of `item_id`. */
  listing_id?: number;
  /** Kind of item to save. With any other value, nothing is saved. */
  type?: 'listing' | 'vendor';
}

export interface WishlistHasQuery {
  /** Kind of item to look for. */
  type?: 'listing' | 'vendor';
}

export interface WishlistListQuery {
  /** Kind of entries to list. */
  type?: 'listing' | 'vendor';
  /** Page to return. A page beyond the last one answers `404`. */
  page?: number;
  /** Number of entries per page. */
  limit?: number;
}

export interface WishlistRemoveQuery {
  /** Kind of item to remove. */
  type?: 'listing' | 'vendor';
}
