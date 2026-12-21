// Generated from partners-api.yaml. Do not edit.

import {
  type Caller,
  field,
  iterate,
  page,
  type Page,
  type RequestOptions,
  segment,
} from '../../core/operation.ts';
import type {
  Listing,
  ListingCreateResult,
  ListingInput,
  Order,
  Pagination,
  ShippingRates,
  Store,
  StoreInput,
  StoreWriteResult,
} from './models.ts';
import type {
  ListingsDeleteResult,
  ListingsListAttributesItem,
  ListingsListCategoriesItem,
  ListingsListCategoriesQuery,
  ListingsListOrderTypesItem,
  ListingsListOrderTypesQuery,
  ListingsListQuery,
  ListingsUpdateResult,
  OrdersListQuery,
  OrdersUpdateBody,
  OrdersUpdateResult,
  ShippingRatesListQuery,
  StoresDeleteResult,
  StoresListQuery,
} from './types.ts';

/** Where the Partners API answers on a marketplace's address, and its version. */
export const partnersApi = { basePath: '/api/partners/v1', version: '1.0' } as const;

/** The operations of the Partners API, by group. The client adds the base address and the credentials. */
export class PartnersApi {
  readonly listings: PartnersListings;
  readonly orders: PartnersOrders;
  readonly shippingRates: PartnersShippingRates;
  readonly stores: PartnersStores;

  constructor(caller: Caller) {
    this.listings = new PartnersListings(caller);
    this.orders = new PartnersOrders(caller);
    this.shippingRates = new PartnersShippingRates(caller);
    this.stores = new PartnersStores(caller);
  }
}

export class PartnersListings {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create several listings
   *
   * Creates several listings in one call. Send a JSON array of listings: each one follows exactly the rules of `POST /listings` and is created, or refused, on its own. The response lists one outcome per listing, in the order they were sent, always with HTTP status 200; a listing refused for its attribute values carries them in `errors`.
   */
  async bulkCreate(body: ListingInput[], options?: RequestOptions): Promise<ListingCreateResult[]> {
    const response = await this.#caller.call(
      {
        operation: 'bulkCreateListings',
        method: 'POST',
        path: '/listings/bulk',
        auth: 'required',
        body,
      },
      options,
    );
    return field<ListingCreateResult[]>(response, 'responses');
  }

  /**
   * Create listing
   *
   * Creates a listing for your vendor account. `POST /listings/add` is an alias of this endpoint.
   *
   * `title`, `description`, `price` and `category_id` are required and must not be empty (a price of 0 is refused). Instead of `category_id` you can send `category` as an object holding either the category `id` or its exact `title`. Without `order_type_id` or `order_type_url_token`, the first order type that the category and the seller's group allow is used (see `GET /listings/order_types`). An order type sent that they do not allow is replaced by the only one they allow, or refused with HTTP 422 when they allow several.
   *
   * New listings are approved and published right away. To create a draft instead, send `is_online: 0` and no `status`.
   *
   * The response comes with HTTP status 200: check `success`, and read `message` for the reason of a refusal (a missing field, an unknown category, an invalid store reference, a validation error). The exception is an attribute value refused by its attribute: HTTP 422, nothing saved, the refused values in `errors`. An order type that the listing's category or its seller's group does not allow is refused the same way, with the allowed ones in `order_types`. When the marketplace has reached the number of listings it may hold, the listing is refused with HTTP 403 and `error` `listings_cap_reached`. When it has reached the number of sellers it may hold and your vendor account has no listing yet, it is refused the same way with `sellers_cap_reached`.
   */
  async create(body: ListingInput, options?: RequestOptions): Promise<ListingCreateResult> {
    const response = await this.#caller.call(
      {
        operation: 'addListing',
        method: 'POST',
        path: '/listings',
        auth: 'required',
        body,
      },
      options,
    );
    return response as ListingCreateResult;
  }

  /**
   * Delete listing
   *
   * Deletes one of your listings. When the deletion fails, the response still has HTTP status 200, with `success: false` and the message `Error. No listing deleted.`
   */
  async delete(id: number, options?: RequestOptions): Promise<ListingsDeleteResult> {
    const response = await this.#caller.call(
      {
        operation: 'deleteListing',
        method: 'DELETE',
        path: `/listings/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return response as ListingsDeleteResult;
  }

  /**
   * Retrieve listing
   *
   * Returns one of your listings, wrapped in a `product` key. Required yes/no attributes that have no value on the listing are filled in with their default value.
   */
  async get(id: number, options?: RequestOptions): Promise<Listing> {
    const response = await this.#caller.call(
      {
        operation: 'getListing',
        method: 'GET',
        path: `/listings/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return field<Listing>(response, 'product');
  }

  /**
   * Get listings
   *
   * Returns a paginated list of your listings, most recent first. Filter the results with the query parameters below; each filter takes a single value, a comma-separated list or an array (`status[]=draft&status[]=archived`). Reduce the payload by listing the fields you need in `fields` (for example `/listings?category_id=5,9&fields=id,title,price`): when it is omitted, every field is returned. Required yes/no attributes that have no value on a listing are filled in with their default value.
   */
  async list(query?: ListingsListQuery, options?: RequestOptions): Promise<Page<Listing, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getListings',
        method: 'GET',
        path: '/listings',
        auth: 'required',
        query,
      },
      options,
    );
    return page<Listing, Pagination>(response, 'listings');
  }

  /** Every item of listings.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<ListingsListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<Listing, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * List listing attributes
   *
   * Lists every custom attribute the marketplace defines for listings, with the options of multiple-choice attributes. Send attribute values under the attribute's `alias` when you create or update a listing. The list is not paginated.
   */
  async listAttributes(options?: RequestOptions): Promise<ListingsListAttributesItem[]> {
    const response = await this.#caller.call(
      {
        operation: 'listListingAttributes',
        method: 'GET',
        path: '/listings/attributes',
        auth: 'required',
      },
      options,
    );
    return field<ListingsListAttributesItem[]>(response, 'attributes');
  }

  /**
   * List categories
   *
   * Lists the marketplace's listing categories. Use a category's `id` as `category_id` when you create or update a listing.
   */
  async listCategories(query?: ListingsListCategoriesQuery, options?: RequestOptions): Promise<ListingsListCategoriesItem[]> {
    const response = await this.#caller.call(
      {
        operation: 'listListingCategories',
        method: 'GET',
        path: '/listings/categories',
        auth: 'required',
        query,
      },
      options,
    );
    return field<ListingsListCategoriesItem[]>(response, 'categories');
  }

  /**
   * List order types
   *
   * Lists the marketplace's order types, which define how a listing is ordered. Use an order type's `id` as `order_type_id`, or its `url_token` as `order_type_url_token`, when you create or update a listing.
   */
  async listOrderTypes(query?: ListingsListOrderTypesQuery, options?: RequestOptions): Promise<ListingsListOrderTypesItem[]> {
    const response = await this.#caller.call(
      {
        operation: 'listListingOrderTypes',
        method: 'GET',
        path: '/listings/order_types',
        auth: 'required',
        query,
      },
      options,
    );
    return field<ListingsListOrderTypesItem[]>(response, 'orderTypes');
  }

  /**
   * Update listing
   *
   * Updates one of your listings. Send only the fields you change. `PUT /listings/{id}` behaves the same. The listing always stays yours, and its homepage placement (decided by the marketplace) is kept. Sending `images` replaces all the current images; sending `order_type_url_token` moves the listing to that order type.
   *
   * Sending `attributes` changes the attributes sent and keeps the others: a required attribute already filled in need not be sent again.
   *
   * When the listing cannot be saved, the response still has HTTP status 200, with `success: false`. Two exceptions answer HTTP 422, with nothing saved: an attribute value refused by its attribute, the refused values in `errors`; a field the listing cannot be saved with (a required attribute left empty, for instance), each one in `errors` with its `field`, `code` and `message`. An order type that the listing's category or its seller's group does not allow is refused the same way, with the allowed ones in `order_types`.
   */
  async update(id: number, body: ListingInput, options?: RequestOptions): Promise<ListingsUpdateResult> {
    const response = await this.#caller.call(
      {
        operation: 'updateListing',
        method: 'PATCH',
        path: `/listings/${segment(id)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as ListingsUpdateResult;
  }
}

export class PartnersOrders {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Retrieve order
   *
   * Returns one of the orders received by your vendor account.
   */
  async get(id: number, options?: RequestOptions): Promise<Order> {
    const response = await this.#caller.call(
      {
        operation: 'getOrder',
        method: 'GET',
        path: `/orders/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return field<Order>(response, 'order');
  }

  /**
   * Get orders
   *
   * Returns the orders received by your vendor account, most recent checkout first. Draft orders (carts that were never checked out) are left out unless you ask for them with `status=draft`. Reduce the payload by listing the fields you need in `fields`.
   */
  async list(query?: OrdersListQuery, options?: RequestOptions): Promise<Page<Order, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getOrders',
        method: 'GET',
        path: '/orders',
        auth: 'required',
        query,
      },
      options,
    );
    return page<Order, Pagination>(response, 'orders');
  }

  /** Every item of orders.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<OrdersListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<Order, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * Update an order
   *
   * Updates one of the orders received by your vendor account, typically its `status` or `fulfillment_status`. `PUT /orders/{id}` behaves the same. Send the order fields to change, at the top level of the body or wrapped in an `order` object. The order always stays yours. To update order items, send them in `order_items` (or `items`), each with the `id` of an existing item of this order; every item of the list is updated.
   *
   * Only these order fields can be changed: `status`, `fulfillment_status`, `tracking_number`, `shipping_carrier`, `refusal_reason`, `external_id`, `note`, `note_attributes`, `tags`, `meta_data`; and on an order item: `status`, `refusal_reason`, `external_id`. Amounts (total, fees, payout, item prices) and every other field are read-only: a request carrying one is refused whole with HTTP status 403, and nothing is written.
   *
   * `status` must be one of: `draft`, `pending`, `new`, `accepted`, `shipped`, `service_provided`, `customer_confirmed`, `supplier_confirmed`, `declined`, `completed`, `failed`, `canceled`. `fulfillment_status` must be empty or one of: `started`, `scheduled`, `prepared`, `shipped`, `in_transit`, `available`, `delivered`, `executed`, `canceled`, `error`. Any other value is refused with HTTP status 404.
   *
   * When the order cannot be saved, the response still has HTTP status 200, with `success: false`. No notification is sent.
   */
  async update(id: number, body: OrdersUpdateBody, options?: RequestOptions): Promise<OrdersUpdateResult> {
    const response = await this.#caller.call(
      {
        operation: 'updateOrder',
        method: 'PATCH',
        path: `/orders/${segment(id)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as OrdersUpdateResult;
  }
}

export class PartnersShippingRates {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Retrieve a shipping rate
   *
   * Returns one shipping rate of the marketplace.
   */
  async get(id: number, options?: RequestOptions): Promise<ShippingRates> {
    const response = await this.#caller.call(
      {
        operation: 'getShippingRate',
        method: 'GET',
        path: `/shipping_rates/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return field<ShippingRates>(response, 'shipping_rate');
  }

  /**
   * Retrieve a list of shipping rates
   *
   * Lists the shipping rates of the marketplace, by display priority. Reduce the payload by listing the fields you need in `fields`.
   */
  async list(query?: ShippingRatesListQuery, options?: RequestOptions): Promise<Page<ShippingRates, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getShippingRates',
        method: 'GET',
        path: '/shipping_rates',
        auth: 'required',
        query,
      },
      options,
    );
    return page<ShippingRates, Pagination>(response, 'shipping_rates');
  }

  /** Every item of shippingRates.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<ShippingRatesListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<ShippingRates, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }
}

export class PartnersStores {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create a store, or update the one already carrying this code
   *
   * Posting a store whose `external_id` already exists UPDATES it. This is what lets you replay your whole store list on a schedule without creating duplicates. `POST /stores/add` is an alias of this endpoint. Only the documented store fields are saved; `opening_hours` and `pickup_hours` each replace that schedule when sent (an empty list clears it) and are left alone when omitted. The store and its hours are saved together or not at all. The response has HTTP status 200 whether the store was saved or refused: check `success`.
   */
  async create(body: StoreInput, options?: RequestOptions): Promise<StoreWriteResult> {
    const response = await this.#caller.call(
      {
        operation: 'addStore',
        method: 'POST',
        path: '/stores',
        auth: 'required',
        body,
      },
      options,
    );
    return response as StoreWriteResult;
  }

  /**
   * Delete a store
   *
   * Refused while the store still holds listings: move them to another store, or unpublish them, first. The response has HTTP status 200 whether the store was deleted or not: check `success`.
   */
  async delete(id: number, options?: RequestOptions): Promise<StoresDeleteResult> {
    const response = await this.#caller.call(
      {
        operation: 'deleteStore',
        method: 'DELETE',
        path: `/stores/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return response as StoresDeleteResult;
  }

  /**
   * Retrieve one store
   *
   * Returns one store of the vendor the credential belongs to, wrapped in a `store` key.
   */
  async get(id: number, options?: RequestOptions): Promise<Store> {
    const response = await this.#caller.call(
      {
        operation: 'getStore',
        method: 'GET',
        path: `/stores/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return field<Store>(response, 'store');
  }

  /**
   * List your vendor's stores
   *
   * Lists the stores of the vendor the credential belongs to, the default store first, then by name. 50 stores per page by default.
   */
  async list(query?: StoresListQuery, options?: RequestOptions): Promise<Page<Store, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getStores',
        method: 'GET',
        path: '/stores',
        auth: 'required',
        query,
      },
      options,
    );
    return page<Store, Pagination>(response, 'stores');
  }

  /** Every item of stores.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<StoresListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<Store, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * Update a store by its Kreezalid id
   *
   * Update a store by its `id`, as returned by GET /stores — this is how a store with no `external_id` is completed, including by giving it one. A store that has an `external_id` can also be updated by POSTing it to /stores. `PUT /stores/{id}` behaves the same. Send only the fields you change. The response has HTTP status 200 whether the store was saved or refused: check `success`.
   */
  async update(id: number, body: StoreInput, options?: RequestOptions): Promise<StoreWriteResult> {
    const response = await this.#caller.call(
      {
        operation: 'editStore',
        method: 'PATCH',
        path: `/stores/${segment(id)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as StoreWriteResult;
  }
}
