// Generated from partners-api.yaml. Do not edit.

import type {
  Listing,
  ListingCreateResult,
  Order,
  ShippingRates,
  Store,
  StoreWriteResult,
} from './models.ts';

export interface ListingsDeleteResult {
  success?: boolean;
  /** `Listing deleted`, or `Error. No listing deleted.` */
  message?: string;
}

export interface ListingsListQuery {
  /** Filter by moderation status: `approved`, `rejected`, `waiting` or `blocked`. A single value or a comma-separated list. */
  admin_status?: string;
  /** Filter by category ID(s). Can be a single ID or a comma-separated list. */
  category_id?: string;
  /** Comma-separated list of fields to include in the response (e.g. title,price,attributes). */
  fields?: string;
  /** Filter by order type ID(s), as returned by `GET /listings/order_types`. A single ID or a comma-separated list. */
  order_type_id?: string;
  /** Filter by listing status: `published`, `draft` or `archived`. A single value or a comma-separated list. */
  status?: string;
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of listings per page, at most 100. */
  limit?: number;
}

export interface ListingsListAttributesItem {
  id?: number;
  /** Key to send the attribute's value under. */
  alias?: string;
  title?: string;
  description?: string | null;
  /** How the value is entered, e.g. `select` or `checkbox` (multiple-choice, see `options`), `boolean`, `textarea`. */
  input_type?: string;
  value_type?: string | null;
  required?: boolean;
  /** For select and checkbox attributes: what is done with a value that matches none of the options. `create` adds it to the options, `refuse` rejects it. */
  unknown_option?: 'create' | 'refuse';
  /** Choices of a multiple-choice attribute (empty otherwise). */
  options?: {
    id?: number;
    alias?: string | null;
    title?: string;
    attribute_id?: number;
  }[];
}

export interface ListingsListCategoriesQuery {
  /** Page to return, starting at 1. Pages hold 25 results by default; keep requesting the next page until one comes back with fewer results than `limit`. */
  page?: number;
  /** Number of results per page, at most 100. */
  limit?: number;
}

export interface ListingsListCategoriesItem {
  id?: number;
  title?: string;
  /** Title of the category page. */
  page_title?: string | null;
  description?: string | null;
  slug?: string;
  /** Number of listings in the category. */
  listing_count?: number;
}

export interface ListingsListOrderTypesQuery {
  /** Page to return, starting at 1. Pages hold 25 results by default; keep requesting the next page until one comes back with fewer results than `limit`. */
  page?: number;
  /** Number of results per page, at most 100. */
  limit?: number;
}

export interface ListingsListOrderTypesItem {
  id?: number;
  /** Token to send as `order_type_url_token`. */
  url_token?: string;
  title?: string;
  /** Kind of transaction this order type handles. */
  transaction_type?: string;
}

export interface ListingsUpdateResult {
  success?: boolean;
  /** `Listing has been updated`, or `Error. No updates were made.` */
  message?: string;
}

export interface OrdersListQuery {
  /** Order ID(s) to filter by: a comma-separated list (`id=1,2`) or an array (`id[]=1&id[]=2`). */
  id?: string[];
  /** Status(es) to retrieve: a comma-separated list or an array. Without it, every status except `draft` is returned. */
  status?: string[];
  /** Cart ID(s): a comma-separated list or an array. */
  cart_id?: number;
  /** Customer ID(s): a comma-separated list or an array. */
  customer_id?: number;
  /** Order number(s), comma-separated. */
  order_number?: string;
  /** Only orders with an item starting on this date. */
  start_on_date?: string;
  /** Comma-separated list of the order fields to return. */
  fields?: string;
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of orders per page, at most 100. */
  limit?: number;
}

export interface OrdersUpdateBody {
  status?: string;
  fulfillment_status?: string | null;
  /** Order items to update, each identified by its `id`; only `status`, `refusal_reason` and `external_id` can be changed. */
  order_items?: {
    id: number;
  }[];
}

export interface OrdersUpdateResult {
  success?: boolean;
  /** `Order updated`, or `Error. No update.` */
  message?: string;
}

export interface ShippingRatesListQuery {
  /** Comma-separated list of the shipping rate fields to return. */
  fields?: string;
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of shipping rates per page, at most 100. */
  limit?: number;
}

export interface StoresDeleteResult {
  success?: boolean;
  /** `Store deleted`, or the reason of the refusal. */
  message?: string;
}

export interface StoresListQuery {
  /** Page to return, starting at 1. */
  page?: number;
  /** Number of stores per page, at most 100. */
  limit?: number;
}
