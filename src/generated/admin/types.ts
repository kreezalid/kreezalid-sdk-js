// Generated from admin-api.yaml. Do not edit.

import type {
  AddOn,
  AttributeValueError,
  Category,
  CheckoutRedirect,
  Collection,
  CollectionModel,
  CollectionModelResult,
  Event,
  ExternalAccount,
  Listing,
  Metafield,
  Order,
  OrderMessage,
  PaymentGateway,
  ShippingRates,
  User,
  Variant,
} from './models.ts';

export interface AddOnsListQuery {
  /** Page number, starting at 1. */
  page?: number;
  /** Number of results per page (at most 100). */
  limit?: number;
  /** Comma-separated list of the fields to return for each add-on. */
  fields?: string;
}

/** The fields to change. They can also be wrapped in an `add_on` object. Any other field is ignored. */
export interface AddOnsUpdateBody {
  title?: string;
  description?: string;
  price?: number;
  /** Moves the add-on to another listing */
  listing_id?: number;
}

export interface CategoriesCreateBody {
  title: string;
  /** Parent category, to create a sub-category */
  parent_id?: number | null;
  description?: string;
  slug?: string;
  /** Your own reference for the category */
  external_id?: string;
}

export interface CategoriesCreateResult {
  /** Identifier of the new category, null on failure */
  id?: number | null;
  success?: boolean;
  /** `Category created`, or the reason of the failure */
  message?: unknown;
}

export interface CategoriesListQuery {
  /** Page number, starting at 1. */
  page?: number;
  /** Number of results per page (at most 100). */
  limit?: number;
}

export interface CategoriesSearchQuery {
  /** Page number, starting at 1. */
  page?: number;
  /** Number of results per page (at most 100). */
  limit?: number;
  /** Example of a field filter: only the direct sub-categories of this category. */
  parent_id?: number;
}

export interface CheckoutConfirmPreauthorizationBody {
  /** What the customer checked out */
  checkout_entity_type: 'cart' | 'order';
  /** Identifier of the cart or the order */
  checkout_entity_id: string;
  /** Identifier of the authorization at your payment provider */
  transaction_id: string;
  /** When the customer accepted your terms, `YYYY-MM-DD HH:MM:SS` */
  tos_acceptance_at: string;
  /** Message the customer left at checkout */
  customer_checkout_message?: string;
  /** Accepted for compatibility; must be a string when sent */
  request?: string;
  /** Accepted for compatibility; must be a string when sent */
  response?: string;
  /** Accepted for compatibility; must be a string when sent */
  note?: string;
}

export interface CheckoutConfirmPreauthorizationResult {
  code?: number;
  status?: string;
  message?: string;
  /** The updated cart, when you sent a cart */
  cart?: Record<string, unknown>;
  /** The updated order, when you sent an order */
  order?: Record<string, unknown>;
}

export interface CheckoutRedirectsCreateBody {
  checkout_step: 'cart' | 'shipping';
  redirect_url?: string;
  status: 'active' | 'inactive';
}

export interface CollectionModelsCreateQuery {
  /** 1 to preview, writing nothing */
  dry_run?: boolean;
}

export interface CollectionModelsDeleteQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
}

export interface CollectionModelsDeleteResult {
  success?: boolean;
  message?: string;
}

export interface CollectionModelsGetQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
}

export interface CollectionModelsListQuery {
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of models per page, at most 100. */
  limit?: number;
}

export interface CollectionModelsUpdateQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
  /** 1 to preview, writing nothing */
  dry_run?: boolean;
}

export interface CollectionsCreateBody {
  /** Lowercase letters, digits and dashes, or your own code (see above) */
  handle: string;
  title?: string;
  /** Your own data, as an object or a JSON string */
  metadata?: Record<string, unknown>;
}

export interface CollectionsCreateChildBody {
  /** Lowercase letters, digits and dashes, or your own code (see above) */
  handle: string;
  title?: string;
  /** Your own data, as an object or a JSON string */
  metadata?: Record<string, unknown>;
}

export interface CollectionsDeleteQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
}

export interface CollectionsDeleteResult {
  success?: boolean;
  message?: string;
}

export interface CollectionsDetachQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
}

export interface CollectionsListQuery {
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of collections per page, at most 100. */
  limit?: number;
}

export interface CollectionsListChildrenQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of collections per page, at most 100. */
  limit?: number;
}

export interface CollectionsListListingsQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
}

export interface CollectionsUpdateQuery {
  /** How the path names the collection: `handle` (the default, which also finds an integrator's source handle) or `id`. A handle may be made of digits only, so an id is never guessed. */
  by?: 'handle' | 'id';
}

export interface EventsGetQuery {
  /** Comma-separated list of the fields to return, e.g. `id,type,object_id`. The other fields are left out. */
  fields?: string;
}

export interface EventsListQuery {
  /** Number of events per page, at most 100. */
  limit?: number;
  /** Keep only the events of this type. */
  type?: string;
  /** Keep only the events about this kind of resource, e.g. `Order`. */
  object?: string;
  /** Keep only the events about the resource with this identifier. */
  object_id?: number;
}

export interface ListingsAddMetafieldsResult {
  /** When you sent one metafield */
  metafield?: Metafield[];
  /** When you sent an array */
  metafields?: Metafield[];
}

export interface ListingsBulkCreateItem {
  /** Identifier of the new listing, null on failure */
  id?: number | null;
  success?: boolean;
  /** `Listing created`, or the reason of the failure */
  message?: string;
  /** Only when attribute values refused the listing. */
  errors?: AttributeValueError[];
}

export interface ListingsCreateResult {
  /** Identifier of the new listing, null on failure */
  id?: number | null;
  success?: boolean;
  /** `Listing created`, or the reason of the failure */
  message?: string;
}

export interface ListingsDeleteResult {
  success?: boolean;
  message?: string;
}

export interface ListingsListQuery {
  /** Page number, starting at 1. */
  page?: number;
  /** Number of results per page (at most 100). */
  limit?: number;
  /** Filter by admin status: a single value, a comma-separated list or an array (approved, rejected, waiting or blocked). */
  admin_status?: string;
  /** Filter by category identifier(s): a single identifier, a comma-separated list or an array. */
  category_id?: string;
  /** Comma-separated list of fields to include in the response (e.g. title,price,attributes). */
  fields?: string;
  /** Filter listings that are marked to appear on the homepage (1 = yes, 0 = no). */
  on_homepage?: number;
  /** Filter by order type identifier(s): a single identifier, a comma-separated list or an array. */
  order_type_id?: string;
  /** Filter by listing status: a single value, a comma-separated list or an array (published, draft or archived). */
  status?: string;
  /** Filter by user (vendor) identifier(s): a single identifier, a comma-separated list or an array. */
  user_id?: string;
}

export interface ListingsListAttributesItem {
  id?: number;
  alias?: string;
  title?: string;
  /** Title without markup */
  sanitized_title?: string | null;
  description?: string | null;
  /** Kind of input, for example select, checkbox or boolean */
  input_type?: string;
  value_type?: string | null;
  required?: boolean;
  /** For select and checkbox attributes: what is done with a value that matches none of the options. `create` adds it to the options, `refuse` rejects it. */
  unknown_option?: 'create' | 'refuse';
  /** Possible values, for select and checkbox attributes */
  options?: {
    id?: number;
    alias?: string | null;
    title?: string;
    attribute_id?: number;
  }[];
}

export interface ListingsListCategoriesQuery {
  /** Page number, starting at 1. */
  page?: number;
  /** Number of results per page (at most 100). */
  limit?: number;
}

export interface ListingsListCategoriesItem {
  id?: number;
  title?: string;
  page_title?: string | null;
  description?: string | null;
  slug?: string | null;
  /** Number of listings in the category */
  listing_count?: number | null;
  /** Path of the category page on your marketplace */
  url?: string | null;
  /** Path of the category in your admin panel */
  admin_url?: string | null;
}

export interface ListingsListOrderTypesQuery {
  /** Page number, starting at 1. */
  page?: number;
  /** Number of results per page (at most 100). */
  limit?: number;
}

export interface ListingsListOrderTypesItem {
  /** Token identifying the order type, `null` when it has none */
  url_token?: string | null;
  title?: string;
  transaction_type?: string;
  /** Always null in this list */
  admin_url?: string | null;
}

export interface ListingsListStatusesItem {
  id?: number;
  label?: string;
}

export interface ListingsReindexQuery {
  /** `not_indexed` (default) to process only the listings changed since they were last refreshed, or any other value, such as `all`, to process every online listing. */
  scope?: string;
  /** Maximum number of listings to process in this call (at most 999). */
  limit?: number;
}

export interface ListingsReindexResult {
  /** Number of listings in the scope */
  totalListingsToReindex?: number;
  /** Number of listings refreshed by this call */
  listingsReindexedCount?: number;
  /** Processing time, in seconds */
  duration?: number;
}

export interface ListingsSearchQuery {
  /** Number of results (at most 100). */
  limit?: number;
  /** Example of a field filter: listings of this vendor. */
  user_id?: number;
  /** Example of a field filter: listings with this status. */
  status?: string;
}

export interface ListingsUpdateResult {
  success?: boolean;
  message?: string;
}

export interface NotificationsSendBody {
  /** The notification to send, one per call */
  type: 'new_order_customer' | 'new_order_supplier' | 'order_accepted_customer' | 'order_canceled_customer' | 'order_canceled_supplier' | 'order_shipping_fulfilment' | 'order_rejected_customer' | 'order_customer_confirmed';
  /** Identifier of the order */
  object_id: number;
}

export interface NotificationsSendResult {
  success?: boolean;
  data?: {
    /** Identifier of the e-mail sent */
    id?: number;
    object_id?: number;
    content?: {
      subject?: string;
      /** Body of the e-mail */
      body?: string;
    };
    /** `YYYY-MM-DD HH:MM:SS` */
    created?: string;
    recipient?: string;
    transport?: string;
    /** Kind of e-mail sent */
    type?: string;
  };
}

export interface OrdersAddMetafieldsResult {
  metafield?: Metafield[];
  metafields?: Metafield[];
}

export interface OrdersCreateBody {
  /** The buyer: a member of the marketplace (see Users). */
  customer_id: number;
  /** What was bought. Listings of several sellers make one order per seller. */
  items: {
    listing_id: number;
    quantity?: number;
  }[];
  /** The Stripe PaymentIntent (`pi_…`) or Charge (`ch_…`) of the payment, on the marketplace's Stripe account. */
  stripe_payment_id: string;
}

export interface OrdersDeleteResult {
  success?: boolean;
  /** `Order deleted`, `Order not found` or `Order not deleted` */
  message?: string;
}

export interface OrdersListQuery {
  /** Keep only these orders: one identifier, a comma-separated list or an array (`id[]=1&id[]=2`). */
  id?: string;
  /** Keep only the orders with these statuses, separated by commas. Without it, every status but `draft` is returned. */
  status?: string;
  /** Keep only the orders of these carts: one identifier, a comma-separated list or an array. */
  cart_id?: string;
  /** Keep only the orders of these vendors: one identifier, a comma-separated list or an array. */
  supplier_id?: string;
  /** Keep only the orders of these customers: one identifier, a comma-separated list or an array. */
  customer_id?: string;
  /** Keep only the orders with these numbers, separated by commas. */
  order_number?: string;
  /** Keep only the orders with an item starting on this date. For another comparison, use `start_on_date[value]` and `start_on_date[condition_type]` instead. */
  start_on_date?: string;
  /** Date to compare the start date of the order's items with. With `in` or `notIn`, a comma-separated list of dates. */
  'start_on_date[value]'?: string;
  /** How to compare: greater than, greater than or equal, lower than, lower than or equal, equal, not equal, like, not like, in the list, not in the list. Both `start_on_date[value]` and `start_on_date[condition_type]` are needed, or the filter is ignored. */
  'start_on_date[condition_type]'?: 'gt' | 'gte' | 'lt' | 'lte' | 'eq' | 'notEq' | 'like' | 'notLike' | 'in' | 'notIn';
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of orders per page, at most 100. */
  limit?: number;
  /** Comma-separated list of the fields to return for each order, e.g. `id,status,amount`. */
  fields?: string;
}

export interface OrdersListStatusesItem {
  /** Symbolic name of the status */
  const?: string;
  /** The status, as orders carry it */
  label?: string;
}

export interface OrdersUpdateBody {
  status?: 'draft' | 'pending' | 'new' | 'accepted' | 'service_provided' | 'shipped' | 'customer_confirmed' | 'supplier_confirmed' | 'declined' | 'completed' | 'failed' | 'canceled';
  fulfillment_status?: 'started' | 'scheduled' | 'prepared' | 'shipped' | 'in_transit' | 'available' | 'delivered' | 'executed' | 'canceled' | 'error' | null;
  /** Why the order was declined */
  refusal_reason?: string;
  tracking_number?: string;
  /** Changes to items of the order, each named by its `id`; `items` is accepted too. Only the last entry of the list is applied, so send one item per request. Items of other orders are ignored. */
  order_items?: {
    /** Identifier of the order item */
    id: number;
    status?: string;
    refusal_reason?: string;
  }[];
}

export interface OrdersUpdateResult {
  success?: boolean;
  /** `Order updated`, or `Error. No update.` when nothing was saved */
  message?: string;
}

export interface PaymentGatewaysCreateExternalAccountBody {
  /** `supplier` for a vendor, `customer` for a customer */
  type?: string;
  /** Identifier of the payment gateway (see `GET /payment-gateways`) */
  gateway_id?: number;
  /** Identifier of the user's account at the payment provider */
  external_account_id?: string;
  /** Your own data about the account */
  properties?: Record<string, unknown>;
  tos_acceptance?: {
    date?: string;
    user_agent?: string;
    ip?: string;
  };
}

export interface PaymentGatewaysUpdateExternalAccountBody {
  /** `supplier` for a vendor, `customer` for a customer */
  type?: string;
  /** Identifier of the payment gateway (see `GET /payment-gateways`) */
  gateway_id?: number;
  /** Identifier of the user's account at the payment provider */
  external_account_id?: string;
  /** Your own data about the account */
  properties?: Record<string, unknown>;
  tos_acceptance?: {
    date?: string;
    user_agent?: string;
    ip?: string;
  };
}

export interface ShippingRatesCreateBody {
  /** Name shown to customers */
  title?: string;
  description?: string;
  /** Details shown in the cart, returned as `details_in_cart` */
  cart_info?: string;
  price?: number;
  /** Price added for each additional item */
  step_price?: number;
  always_selected?: boolean;
  is_online?: boolean;
  /** The customer collects the order in person: no shipping address is asked */
  pickup_delivery?: boolean;
  shipping_fees_paid_out_to_supplier?: boolean;
  apply_to_all_countries?: boolean;
  restricted_countries?: string[];
  carrier_alias?: string;
  tracking_number_pattern?: string;
  tracking_url?: string;
  sort_priority?: number;
  external_id?: string;
}

export interface ShippingRatesCreateResult {
  /** Identifier of the new rate; null when it was not created */
  id?: number | null;
  success?: boolean;
  message?: string;
  content?: ShippingRates;
}

export interface ShippingRatesListQuery {
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of rates per page, at most 100. */
  limit?: number;
  /** Comma-separated list of the fields to return for each rate, e.g. `id,title,price`. */
  fields?: string;
}

export interface UsersAddMetafieldsResult {
  metafield?: Metafield[];
  metafields?: Metafield[];
}

export interface UsersCreateBody {
  /** Must not be used by another user */
  email: string;
  /** Identifier of an existing group */
  group_id: number;
  /** If you leave it out on creation, a random password is set: the user then chooses one with the password reset. */
  password?: string;
  /** URL of an image to download and use as the profile image */
  avatar?: string;
  external_id?: string;
  account_type?: 'individual' | 'company' | 'non_profit' | 'soletrader';
  first_name?: string;
  last_name?: string;
  username?: string;
  business_name?: string;
  address_line1?: string;
  address_line2?: string;
  address_city?: string;
  address_zipcode?: string;
  address_state?: string;
  /** Two-letter country code. Defaults to your marketplace's country on creation. */
  address_country?: string;
  /** Two-letter country code. Defaults to your marketplace's country on creation. */
  nationality?: string;
  phone_country_code?: string;
  phone_number?: string;
  lang?: string;
  /** Defaults to your marketplace's time zone on creation. */
  timezone?: string;
}

export interface UsersCreateResult {
  /** Identifier of the new user; null when it was not created */
  id?: number | null;
  success?: boolean;
  /** `User created`, or why the user was not created: `Error. This email already exists in our records.`, `This group is not found.`, or the invalid fields, each with its error messages */
  message?: string | Record<string, unknown>;
  /** Always empty */
  content?: unknown[];
}

export interface UsersDeleteResult {
  success?: boolean;
  /** `User deleted` or `No user deleted` */
  message?: string;
}

export interface UsersGetQuery {
  /** Comma-separated list of the fields to return, e.g. `id,email,group`. */
  fields?: string;
}

export interface UsersGetPaymentAccountResult {
  /** Name of the payment provider */
  psp?: string;
  /** Identifier of the payment gateway (see Payment Gateways) */
  config_ig?: number;
  /** Identifier of the user's account at the payment provider */
  account_id?: string;
  created?: string;
}

export interface UsersListQuery {
  /** Keep only the users of these groups: one identifier, a comma-separated list (`group_id=12,13`) or an array (`group_id[]=12&group_id[]=13`). */
  group_id?: string;
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of users per page, at most 100. */
  limit?: number;
  /** Comma-separated list of the fields to return for each user, e.g. `id,email,group`. */
  fields?: string;
}

export interface UsersUpdateBody {
  /** Must not be used by another user */
  email?: string;
  /** Identifier of an existing group */
  group_id?: number;
  /** If you leave it out on creation, a random password is set: the user then chooses one with the password reset. */
  password?: string;
  /** URL of an image to download and use as the profile image */
  avatar?: string;
  external_id?: string;
  account_type?: 'individual' | 'company' | 'non_profit' | 'soletrader';
  first_name?: string;
  last_name?: string;
  username?: string;
  business_name?: string;
  address_line1?: string;
  address_line2?: string;
  address_city?: string;
  address_zipcode?: string;
  address_state?: string;
  /** Two-letter country code. Defaults to your marketplace's country on creation. */
  address_country?: string;
  /** Two-letter country code. Defaults to your marketplace's country on creation. */
  nationality?: string;
  phone_country_code?: string;
  phone_number?: string;
  lang?: string;
  /** Defaults to your marketplace's time zone on creation. */
  timezone?: string;
  /** Enables (true) or disables (false) the account */
  active?: boolean;
}

export interface UsersUpdateResult {
  success?: boolean;
  /** `User has been updated`, or `Error. No update made.` when nothing was saved */
  message?: string;
}

export interface UsersUploadStoreCoverBody {
  /** Public URL of the image. It must answer with the HTTP status 200. */
  url: string;
}

export interface UsersUploadStoreCoverResult {
  success?: boolean;
  /** `Store cover has been updated.`, or why it was not: `Invalid URL. The URL does not return a valid response.`, `Error saving store cover.`, `Error. No creation.` when `url` is missing */
  message?: string;
}

export interface UsersUploadStoreMediaBody {
  /** Public URL of the image. It must answer with the HTTP status 200. */
  url: string;
  /** Position of the image in the gallery */
  position?: number;
}

export interface UsersUploadStoreMediaResult {
  success?: boolean;
  /** `Store media has been added.`, or why it was not: `Invalid URL. The URL does not return a valid response.`, `Error saving store media.`, `Error. No creation.` when `url` is missing */
  message?: string;
}

export interface VariantsDeleteResult {
  success?: boolean;
  message?: string;
}

export interface VariantsListQuery {
  /** Page number, starting at 1. */
  page?: number;
  /** Number of results per page (at most 100). */
  limit?: number;
  /** Comma-separated list of the fields to return for each variant. */
  fields?: string;
}
