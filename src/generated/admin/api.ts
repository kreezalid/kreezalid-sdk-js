// Generated from admin-api.yaml. Do not edit.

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
  AddOn,
  Category,
  CheckoutRedirect,
  Collection,
  CollectionInput,
  CollectionModel,
  CollectionModelInput,
  CollectionModelResult,
  Event,
  ExternalAccount,
  Listing,
  ListingInput,
  Metafield,
  Order,
  OrderMessage,
  Pagination,
  PaymentGateway,
  ShippingRates,
  User,
  Variant,
  VariantInput,
} from './models.ts';
import type {
  AddOnsListQuery,
  AddOnsUpdateBody,
  CategoriesCreateBody,
  CategoriesCreateResult,
  CategoriesListQuery,
  CategoriesSearchQuery,
  CheckoutConfirmPreauthorizationBody,
  CheckoutConfirmPreauthorizationResult,
  CheckoutRedirectsCreateBody,
  CollectionModelsCreateQuery,
  CollectionModelsDeleteQuery,
  CollectionModelsDeleteResult,
  CollectionModelsGetQuery,
  CollectionModelsListQuery,
  CollectionModelsUpdateQuery,
  CollectionsCreateBody,
  CollectionsCreateChildBody,
  CollectionsDeleteQuery,
  CollectionsDeleteResult,
  CollectionsDetachQuery,
  CollectionsListChildrenQuery,
  CollectionsListListingsQuery,
  CollectionsListQuery,
  CollectionsUpdateQuery,
  EventsGetQuery,
  EventsListQuery,
  ListingsAddMetafieldsResult,
  ListingsBulkCreateItem,
  ListingsCreateResult,
  ListingsDeleteResult,
  ListingsListAttributesItem,
  ListingsListCategoriesItem,
  ListingsListCategoriesQuery,
  ListingsListOrderTypesItem,
  ListingsListOrderTypesQuery,
  ListingsListQuery,
  ListingsListStatusesItem,
  ListingsReindexQuery,
  ListingsReindexResult,
  ListingsSearchQuery,
  ListingsUpdateResult,
  NotificationsSendBody,
  NotificationsSendResult,
  OrdersAddMetafieldsResult,
  OrdersCreateBody,
  OrdersDeleteResult,
  OrdersListQuery,
  OrdersListStatusesItem,
  OrdersUpdateBody,
  OrdersUpdateResult,
  PaymentGatewaysCreateExternalAccountBody,
  PaymentGatewaysUpdateExternalAccountBody,
  ShippingRatesCreateBody,
  ShippingRatesCreateResult,
  ShippingRatesListQuery,
  UsersAddMetafieldsResult,
  UsersCreateBody,
  UsersCreateResult,
  UsersDeleteResult,
  UsersGetPaymentAccountResult,
  UsersGetQuery,
  UsersListQuery,
  UsersUpdateBody,
  UsersUpdateResult,
  UsersUploadStoreCoverBody,
  UsersUploadStoreCoverResult,
  UsersUploadStoreMediaBody,
  UsersUploadStoreMediaResult,
  VariantsDeleteResult,
  VariantsListQuery,
} from './types.ts';

/** Where the Admin API answers on a marketplace's address, and its version. */
export const adminApi = { basePath: '/api/v1', version: '1.0' } as const;

/** The operations of the Admin API, by group. The client adds the base address and the credentials. */
export class AdminApi {
  readonly addOns: AdminAddOns;
  readonly categories: AdminCategories;
  readonly checkout: AdminCheckout;
  readonly checkoutRedirects: AdminCheckoutRedirects;
  readonly collectionModels: AdminCollectionModels;
  readonly collections: AdminCollections;
  readonly events: AdminEvents;
  readonly listings: AdminListings;
  readonly notifications: AdminNotifications;
  readonly orders: AdminOrders;
  readonly paymentGateways: AdminPaymentGateways;
  readonly shippingRates: AdminShippingRates;
  readonly users: AdminUsers;
  readonly variants: AdminVariants;

  constructor(caller: Caller) {
    this.addOns = new AdminAddOns(caller);
    this.categories = new AdminCategories(caller);
    this.checkout = new AdminCheckout(caller);
    this.checkoutRedirects = new AdminCheckoutRedirects(caller);
    this.collectionModels = new AdminCollectionModels(caller);
    this.collections = new AdminCollections(caller);
    this.events = new AdminEvents(caller);
    this.listings = new AdminListings(caller);
    this.notifications = new AdminNotifications(caller);
    this.orders = new AdminOrders(caller);
    this.paymentGateways = new AdminPaymentGateways(caller);
    this.shippingRates = new AdminShippingRates(caller);
    this.users = new AdminUsers(caller);
    this.variants = new AdminVariants(caller);
  }
}

export class AdminAddOns {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Retrieve add-on
   *
   * Returns one add-on.
   */
  async get(id: number, options?: RequestOptions): Promise<AddOn> {
    const response = await this.#caller.call(
      {
        operation: 'getAddOn',
        method: 'GET',
        path: `/add-ons/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return field<AddOn>(response, 'add_on');
  }

  /**
   * Get add-ons
   *
   * Returns the add-ons of a listing. The list is paginated with `page` and `limit`, without a pagination block in the response. Use `fields` to keep only some fields of each add-on.
   */
  async list(id: number, query?: AddOnsListQuery, options?: RequestOptions): Promise<AddOn[]> {
    const response = await this.#caller.call(
      {
        operation: 'getAddOns',
        method: 'GET',
        path: `/listings/${segment(id)}/add-ons`,
        auth: 'required',
        query,
      },
      options,
    );
    return field<AddOn[]>(response, 'add_ons');
  }

  /**
   * Update add-on
   *
   * Changes the fields you send (`title`, `description`, `price`, `listing_id`) and leaves the others untouched. Returns the updated add-on.
   */
  async update(id: number, body: AddOnsUpdateBody, options?: RequestOptions): Promise<AddOn> {
    const response = await this.#caller.call(
      {
        operation: 'updateAddOn',
        method: 'PATCH',
        path: `/add-ons/${segment(id)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<AddOn>(response, 'add_on');
  }
}

export class AdminCategories {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create a category
   *
   * Creates a listing category. `title` is required. The response always has the HTTP status 200: read `success` to know whether the category was created. On failure, `message` is either a sentence or an object listing the invalid fields.
   */
  async create(body: CategoriesCreateBody, options?: RequestOptions): Promise<CategoriesCreateResult> {
    const response = await this.#caller.call(
      {
        operation: 'addListingCategory',
        method: 'POST',
        path: '/categories/add',
        auth: 'required',
        body,
      },
      options,
    );
    return response as CategoriesCreateResult;
  }

  /**
   * List categories
   *
   * Same endpoint as Search categories, under the collection path: returns a paginated list of your listing categories, newest first. Any query parameter other than `page` and `limit` is an exact-match filter on the category field of the same name.
   */
  async list(query?: CategoriesListQuery, options?: RequestOptions): Promise<Page<Category, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'listCategories',
        method: 'GET',
        path: '/categories',
        auth: 'required',
        query,
      },
      options,
    );
    return page<Category, Pagination>(response, 'categories');
  }

  /** Every item of categories.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<CategoriesListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<Category, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * Search categories
   *
   * Returns a paginated list of your listing categories, newest first, filtered by the query parameters you send. Every query parameter other than `page` and `limit` is an exact-match filter on the category field of the same name, for example `?parent_id=4242` or `?title=Shoes`; a name that is not a category field (including `sort` or `fields`) makes the request fail. Each result carries `id`, `title`, `slug`, `url`, `image` and `order_types`; the counters, `image_alt` and `parent_id` are returned as null and `children` as an empty list.
   */
  async search(query?: CategoriesSearchQuery, options?: RequestOptions): Promise<Page<Category, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'searchCategories',
        method: 'GET',
        path: '/categories/search',
        auth: 'required',
        query,
      },
      options,
    );
    return page<Category, Pagination>(response, 'categories');
  }

  /** Every item of categories.search(), page after page. 100 items a page unless `limit` says otherwise. */
  iterateSearch(query?: Omit<CategoriesSearchQuery, 'page'>, options?: RequestOptions): AsyncGenerator<Category, void, undefined> {
    return iterate((page) => this.search({ limit: 100, ...query, page }, options));
  }
}

export class AdminCheckout {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Confirm a payment authorization
   *
   * Call it once your own checkout has authorized the customer's payment. The orders are placed as the marketplace's own checkout places them: marked as paid by authorization with your active payment gateway, their stock taken, the customer and the vendor notified. The cart is closed, and the checkout is recorded with your transaction identifier. Only a cart that is not closed yet, or an order still in `draft`, can be confirmed.
   */
  async confirmPreauthorization(body: CheckoutConfirmPreauthorizationBody, options?: RequestOptions): Promise<CheckoutConfirmPreauthorizationResult> {
    const response = await this.#caller.call(
      {
        operation: 'confirmCheckoutPreauthorization',
        method: 'POST',
        path: '/checkout/preauth-success',
        auth: 'required',
        body,
      },
      options,
    );
    return response as CheckoutConfirmPreauthorizationResult;
  }
}

export class AdminCheckoutRedirects {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create a checkout redirect
   *
   * Creates a checkout redirect.
   */
  async create(body: CheckoutRedirectsCreateBody, options?: RequestOptions): Promise<CheckoutRedirect> {
    const response = await this.#caller.call(
      {
        operation: 'createCheckoutRedirect',
        method: 'POST',
        path: '/checkout-redirects',
        auth: 'required',
        body,
      },
      options,
    );
    return response as CheckoutRedirect;
  }

  /**
   * Delete a checkout redirect
   *
   * Deletes a checkout redirect.
   */
  async delete(id: number, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'deleteCheckoutRedirect',
        method: 'DELETE',
        path: `/checkout-redirects/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
  }

  /**
   * Retrieve a checkout redirect
   *
   * Retrieves a checkout redirect from its unique identifier.
   */
  async get(id: number, options?: RequestOptions): Promise<CheckoutRedirect> {
    const response = await this.#caller.call(
      {
        operation: 'getCheckoutRedirect',
        method: 'GET',
        path: `/checkout-redirects/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return response as CheckoutRedirect;
  }

  /**
   * List checkout redirects
   *
   * Returns all your checkout redirects.
   */
  async list(options?: RequestOptions): Promise<CheckoutRedirect[]> {
    const response = await this.#caller.call(
      {
        operation: 'listCheckoutRedirects',
        method: 'GET',
        path: '/checkout-redirects',
        auth: 'required',
      },
      options,
    );
    return response as CheckoutRedirect[];
  }
}

export class AdminCollectionModels {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create a collection model
   *
   * Creates the model and one collection per value, at the address its handle_pattern gives. An address a page, a route or another collection holds is never taken: the collection gets the first free `-2`, `-3`…, and its change says what held it (`reason`, `wanted`). With dry_run=1, nothing is written: the answer is what would be done.
   */
  async create(body: CollectionModelInput, query?: CollectionModelsCreateQuery, options?: RequestOptions): Promise<CollectionModelResult> {
    const response = await this.#caller.call(
      {
        operation: 'createCollectionModel',
        method: 'POST',
        path: '/collection-models',
        auth: 'required',
        body,
        query,
      },
      options,
    );
    return response as CollectionModelResult;
  }

  /**
   * Delete a collection model
   *
   * Its collections stay where they are, online, on their own: each first takes what the model gave it (name, texts, SEO, indexing), so that it shows as before.
   */
  async delete(handle: string, query?: CollectionModelsDeleteQuery, options?: RequestOptions): Promise<CollectionModelsDeleteResult> {
    const response = await this.#caller.call(
      {
        operation: 'deleteCollectionModel',
        method: 'DELETE',
        path: `/collection-models/${segment(handle)}`,
        auth: 'required',
        query,
      },
      options,
    );
    return response as CollectionModelsDeleteResult;
  }

  /**
   * Get a collection model and its collections
   *
   * The model, and its collections in its order (sort_by), as they show: each field a collection leaves unset filled from the model's pattern. `replaced` lists the fields a collection sets itself, an empty one included; `count` how many items it presents.
   */
  async get(handle: string, query?: CollectionModelsGetQuery, options?: RequestOptions): Promise<CollectionModel> {
    const response = await this.#caller.call(
      {
        operation: 'getCollectionModel',
        method: 'GET',
        path: `/collection-models/${segment(handle)}`,
        auth: 'required',
        query,
      },
      options,
    );
    return response as CollectionModel;
  }

  /**
   * List collection models
   *
   * The models, 25 a page, each with its collections in short, in the model's order (sort_by).
   */
  async list(query?: CollectionModelsListQuery, options?: RequestOptions): Promise<Page<CollectionModel, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getCollectionModels',
        method: 'GET',
        path: '/collection-models',
        auth: 'required',
        query,
      },
      options,
    );
    return page<CollectionModel, Pagination>(response, 'collection_models');
  }

  /** Every item of collectionModels.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<CollectionModelsListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<CollectionModel, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * Update a collection model
   *
   * Changes the fields sent, then brings its collections in step: conditions rewritten, new values' collections created, those of values taken out put offline, those of values put back online. `pivot` is the whole criterion: sent, it replaces the previous one, values in their new order. A model keeps its handle, and once it has collections, its type. With dry_run=1, nothing is written.
   */
  async update(handle: string, body: CollectionModelInput, query?: CollectionModelsUpdateQuery, options?: RequestOptions): Promise<CollectionModelResult> {
    const response = await this.#caller.call(
      {
        operation: 'updateCollectionModel',
        method: 'PATCH',
        path: `/collection-models/${segment(handle)}`,
        auth: 'required',
        body,
        query,
      },
      options,
    );
    return response as CollectionModelResult;
  }
}

export class AdminCollections {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create or update collection
   *
   * Creates a top-level collection. To create a sub-collection, use `POST /collections/{parent_handle}`. If a collection with this handle already exists under the same parent, its title and metadata are updated instead (metadata only when sent; a storefront collection keeps a name, as with PATCH) and 200 is returned. A handle already used under another parent is refused with 400. A handle that is not lowercase letters, digits and dashes is kept as your own code and a URL-safe handle is derived from it; later calls may use either.
   */
  async create(body: CollectionsCreateBody, options?: RequestOptions): Promise<Collection> {
    const response = await this.#caller.call(
      {
        operation: 'createCollection',
        method: 'POST',
        path: '/collections',
        auth: 'required',
        body,
      },
      options,
    );
    return response as Collection;
  }

  /**
   * Create or update a sub-collection
   *
   * Creates a sub-collection under an existing collection. If a collection with this handle already exists under the same parent, its title and metadata are updated instead (metadata only when sent; a storefront collection keeps a name, as with PATCH) and 200 is returned. A handle already used under another parent is refused with 400. A handle that is not lowercase letters, digits and dashes is kept as your own code and a URL-safe handle is derived from it; later calls may use either.
   */
  async createChild(parentHandle: string, body: CollectionsCreateChildBody, options?: RequestOptions): Promise<Collection> {
    const response = await this.#caller.call(
      {
        operation: 'createSubCollection',
        method: 'POST',
        path: `/collections/${segment(parentHandle)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as Collection;
  }

  /**
   * Delete collection
   *
   * Delete a collection by its handle
   */
  async delete(handle: string, query?: CollectionsDeleteQuery, options?: RequestOptions): Promise<CollectionsDeleteResult> {
    const response = await this.#caller.call(
      {
        operation: 'deleteCollection',
        method: 'DELETE',
        path: `/collections/${segment(handle)}`,
        auth: 'required',
        query,
      },
      options,
    );
    return response as CollectionsDeleteResult;
  }

  /**
   * Detach a collection from its model
   *
   * Takes a collection made by a collection model out of it, for good: its value leaves the model's list of values, so that applying the model again does not make a new collection for it. It keeps the conditions it has and, written into it, every field it took from the model: it shows exactly as before, and from then on its fields and conditions are its own. The model's last value cannot leave it: delete the model instead, and its collections stay online, detached.
   */
  async detach(handle: string, query?: CollectionsDetachQuery, options?: RequestOptions): Promise<Collection> {
    const response = await this.#caller.call(
      {
        operation: 'detachCollection',
        method: 'POST',
        path: `/collections/${segment(handle)}/detach`,
        auth: 'required',
        query,
      },
      options,
    );
    return response as Collection;
  }

  /**
   * Get all collections
   *
   * Returns your top-level collections, the most recent first, 25 per page by default. Their sub-collections are listed with `GET /collections/{parent_handle}`.
   */
  async list(query?: CollectionsListQuery, options?: RequestOptions): Promise<Page<Collection, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getAllCollections',
        method: 'GET',
        path: '/collections',
        auth: 'required',
        query,
      },
      options,
    );
    return page<Collection, Pagination>(response, 'collections');
  }

  /** Every item of collections.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<CollectionsListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<Collection, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * List the sub-collections of a collection
   *
   * Returns the sub-collections of a collection, the most recent first, 25 per page by default.
   */
  async listChildren(parentHandle: string, query?: CollectionsListChildrenQuery, options?: RequestOptions): Promise<Page<Collection, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'listSubCollections',
        method: 'GET',
        path: `/collections/${segment(parentHandle)}`,
        auth: 'required',
        query,
      },
      options,
    );
    return page<Collection, Pagination>(response, 'collections');
  }

  /** Every item of collections.listChildren(), page after page. 100 items a page unless `limit` says otherwise. */
  iterateChildren(parentHandle: string, query?: Omit<CollectionsListChildrenQuery, 'page'>, options?: RequestOptions): AsyncGenerator<Collection, void, undefined> {
    return iterate((page) => this.listChildren(parentHandle, { limit: 100, ...query, page }, options));
  }

  /**
   * Get associated listings
   *
   * Get all listings associated with a specific collection or sub-collection
   */
  async listListings(handle: string, query?: CollectionsListListingsQuery, options?: RequestOptions): Promise<Record<string, unknown>[]> {
    const response = await this.#caller.call(
      {
        operation: 'getListingsByCollection',
        method: 'GET',
        path: `/collections/${segment(handle)}/listings`,
        auth: 'required',
        query,
      },
      options,
    );
    return response as Record<string, unknown>[];
  }

  /**
   * Update collection
   *
   * Updates the fields sent, and only those. Besides the integrator's fields (title, metadata, handle), a collection's page can be written: the storefront switch, texts, SEO, indexing and conditions, checked as the back office checks them. A storefront collection always has a name: sent without one, it takes its page_title, and is refused with neither; a collection without a page may have none. A storefront collection never takes an address a page, a route or another collection holds, and one that changes address redirects from the old one. On a collection made by a model, the conditions and the type are its model's and are refused here; every other inherited field takes null for the model's pattern, an empty string for nothing on purpose, or its own value (never an empty name). The image is uploaded through the back office only.
   */
  async update(handle: string, body: CollectionInput, query?: CollectionsUpdateQuery, options?: RequestOptions): Promise<Collection> {
    const response = await this.#caller.call(
      {
        operation: 'updateCollection',
        method: 'PATCH',
        path: `/collections/${segment(handle)}`,
        auth: 'required',
        body,
        query,
      },
      options,
    );
    return response as Collection;
  }
}

export class AdminEvents {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Retrieve an event
   *
   * Retrieves the details of an existing event from its unique identifier.
   */
  async get(id: number, query?: EventsGetQuery, options?: RequestOptions): Promise<Event> {
    const response = await this.#caller.call(
      {
        operation: 'getEvent',
        method: 'GET',
        path: `/events/${segment(id)}`,
        auth: 'required',
        query,
      },
      options,
    );
    return field<Event>(response, 'event');
  }

  /**
   * Retrieve a list of events
   *
   * Returns your events, most recent first, 25 per page by default. The query parameters `type`, `status`, `object` and `object_id` keep only the events whose field equals the value given. No other query parameter is supported, `page` included: only the first page can be read.
   */
  async list(query?: EventsListQuery, options?: RequestOptions): Promise<Event[]> {
    const response = await this.#caller.call(
      {
        operation: 'getEvents',
        method: 'GET',
        path: '/events',
        auth: 'required',
        query,
      },
      options,
    );
    return field<Event[]>(response, 'events');
  }
}

export class AdminListings {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Add or update listing metafields
   *
   * Attaches one metafield, or an array of metafields, to a listing. A metafield with the same `namespace` and `title` as an existing one replaces its value. You can also wrap the body in a `metafield` key. When you send one metafield the response key is `metafield`; when you send an array it is `metafields`. Both hold an array.
   */
  async addMetafields(id: number, body: Metafield | Metafield[], options?: RequestOptions): Promise<ListingsAddMetafieldsResult> {
    const response = await this.#caller.call(
      {
        operation: 'addMetafieldsToListing',
        method: 'POST',
        path: `/listings/${segment(id)}/metafields`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as ListingsAddMetafieldsResult;
  }

  /**
   * Create several listings
   *
   * Creates several listings in one call. Send a JSON array of listings; each one follows the rules of Create listing. Required fields: `user_id` (the vendor), `title`, `description`, `price` (not zero) and the category (`category_id`, or `category` with an `id` or the `title` of an existing category). Unless you send them, `status` is published and `admin_status` approved, or draft and blocked when `is_online` is 0; `visibility` defaults to both. When you send `status`, the listing is still created as published. Nested fields can be sent with dotted keys, for example `attributes.color`. Each listing is created on its own: one failure does not stop the others. `responses` holds one result per listing, in the order you sent them. The HTTP status is 200 even when some listings failed; a listing refused for its attribute values carries them in `errors`, as Create listing answers them.
   */
  async bulkCreate(body: ListingInput[], options?: RequestOptions): Promise<ListingsBulkCreateItem[]> {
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
    return field<ListingsBulkCreateItem[]>(response, 'responses');
  }

  /**
   * Create listing
   *
   * Creates a listing. Required fields: `user_id` (the vendor), `title`, `description`, `price` (not zero) and the category (`category_id`, or `category` with an `id` or the `title` of an existing category). Unless you send them, `status` is published and `admin_status` approved, or draft and blocked when `is_online` is 0; `visibility` defaults to both. When you send `status`, the listing is still created as published. Nested fields can be sent with dotted keys, for example `attributes.color`. `POST /listings/add` is accepted too. The response has the HTTP status 200 whether or not the listing was created: read `success`. The exception is an attribute value refused by its attribute: HTTP 422, nothing saved, the refused values in `errors`. An order type that the listing's category or its seller's group does not allow is refused the same way, with the allowed ones in `order_types`. When the marketplace has reached the number of listings its offer includes, the listing is refused with HTTP 403 and `error` `listings_cap_reached`, with the plan (`plan`), the cap (`limit`), the listings counted (`used`) and the help article (`help_url`). When it has reached the number of sellers its offer includes, a listing for a vendor who has none yet is refused the same way, with `error` `sellers_cap_reached` and the sellers counted.
   */
  async create(body: ListingInput, options?: RequestOptions): Promise<ListingsCreateResult> {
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
    return response as ListingsCreateResult;
  }

  /**
   * Delete listing
   *
   * Deletes a listing and removes it from your marketplace search. The response has the HTTP status 200 whether or not the deletion succeeded: read `success`.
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
   * Returns one listing, under the `product` key.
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
   * Returns a paginated list of your listings, newest first. Listings of deleted, inactive or banned users are left out. Filter the results with the query parameters below, and reduce the payload with `fields`.
   *
   * Examples:
   * - `/listings?user_id=123&status=published`
   * - `/listings?user_id=123&admin_status[]=waiting&admin_status[]=rejected`
   * - `/listings?category_id=5,9&fields=id,title,price`
   *
   * Without `fields`, every field is returned. With `fields`, only the fields you list are returned (plus `category` when you ask for `attributes`).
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
   * Returns every listing attribute of your marketplace with its options. Use an attribute `alias` as a key of the listing `attributes` field.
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
   * List categories for listings
   *
   * Returns the listing categories of your marketplace as a flat list, to pick a `category_id` before you create a listing. The list is paginated with `page` and `limit`, without a pagination block in the response.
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
   * List listing metafields
   *
   * Returns the metafields attached to a listing.
   */
  async listMetafields(id: number, options?: RequestOptions): Promise<Metafield[]> {
    const response = await this.#caller.call(
      {
        operation: 'getMetafieldsRelatedToListing',
        method: 'GET',
        path: `/listings/${segment(id)}/metafields`,
        auth: 'required',
      },
      options,
    );
    return field<Metafield[]>(response, 'metafields');
  }

  /**
   * List order types
   *
   * Returns the order types of your marketplace (how a listing is sold or booked). Use a `url_token` as `order_type_url_token` when you create or update a listing. The list is paginated with `page` and `limit`, without a pagination block in the response.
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
   * List stock statuses
   *
   * Returns the stock statuses a listing can have: on sale (1) and sold out (2).
   */
  async listStatuses(options?: RequestOptions): Promise<ListingsListStatusesItem[]> {
    const response = await this.#caller.call(
      {
        operation: 'listListingStatuses',
        method: 'GET',
        path: '/listings/statuses',
        auth: 'required',
      },
      options,
    );
    return field<ListingsListStatusesItem[]>(response, 'statuses');
  }

  /**
   * Refresh listings in search
   *
   * Your listings are refreshed in your marketplace search each time they are saved. Use this endpoint only to resynchronise the search with your listings when some of them are missing or outdated in the search results. It processes online listings (published and approved), the least recently refreshed first, at most `limit` per call: call it again until `listingsReindexedCount` reaches `totalListingsToReindex`.
   */
  async reindex(query?: ListingsReindexQuery, options?: RequestOptions): Promise<ListingsReindexResult> {
    const response = await this.#caller.call(
      {
        operation: 'reindexListings',
        method: 'GET',
        path: '/listings/reindex',
        auth: 'required',
        query,
      },
      options,
    );
    return field<ListingsReindexResult>(response, 'result');
  }

  /**
   * Search listings by criteria
   *
   * Returns a paginated list of your listings, newest first, filtered by the query parameters you send. Every query parameter other than `limit` is an exact-match filter on the listing field of the same name, for example `?user_id=4242&status=published`. A name that is not a listing field makes the request fail, and this includes `page`, `sort` and `fields`: to go through pages or select fields, use Get listings instead.
   */
  async search(query?: ListingsSearchQuery, options?: RequestOptions): Promise<Page<Listing, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'searchListings',
        method: 'GET',
        path: '/listings/search',
        auth: 'required',
        query,
      },
      options,
    );
    return page<Listing, Pagination>(response, 'listings');
  }

  /**
   * Update listing
   *
   * Changes the fields you send and leaves the others untouched. HTML in `description` is converted to plain text. Sending `images` (or `medias`) replaces all the images of the listing, in the order sent. An image sent back as it was read, as an object with its `id`, is kept as it is instead of being downloaded again, and its `alt` text is updated when the object carries one. Sending `variants` replaces the variants of the listing (see the `variants` field). You can change the order type with `order_type_url_token`. Sending `attributes` changes the attributes sent and keeps the others: a required attribute already filled in need not be sent again. The response has the HTTP status 200 whether or not the update succeeded: read `success`. Two exceptions answer HTTP 422, with nothing saved: an attribute value refused by its attribute, the refused values in `errors`; a field the listing cannot be saved with (a required attribute left empty, for instance), each one in `errors` with its `field`, `code` and `message`. An order type that the listing's category or its seller's group does not allow is refused the same way, with the allowed ones in `order_types`.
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

export class AdminNotifications {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Send a notification
   *
   * Sends one of the marketplace's e-mails about an order: `new_order_customer` (order confirmation to the customer), `new_order_supplier` (new order to the vendor), `order_accepted_customer`, `order_canceled_customer`, `order_canceled_supplier` (cancellation, to the vendor), `order_rejected_customer`, `order_shipping_fulfilment` (shipment to the customer) and `order_customer_confirmed` (reception confirmed, to the vendor). `object_id` is the order's identifier. Each call sends one e-mail: `type` takes a single value, so telling both the customer and the vendor takes one call per type, for instance `order_canceled_customer` then `order_canceled_supplier` for a cancellation.
   */
  async send(body: NotificationsSendBody, options?: RequestOptions): Promise<NotificationsSendResult> {
    const response = await this.#caller.call(
      {
        operation: 'sendNotification',
        method: 'POST',
        path: '/notifications/send',
        auth: 'required',
        body,
      },
      options,
    );
    return response as NotificationsSendResult;
  }
}

export class AdminOrders {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Add order's metafields
   *
   * Adds one metafield, or several when you send an array of them. A metafield with the same `namespace` and `title` as an existing one of this order replaces its value. The metafield may also be wrapped in a `metafield` key.
   */
  async addMetafields(id: number, body: Metafield | Metafield[], options?: RequestOptions): Promise<OrdersAddMetafieldsResult> {
    const response = await this.#caller.call(
      {
        operation: 'addOrderMetafields',
        method: 'POST',
        path: `/orders/${segment(id)}/metafields`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as OrdersAddMetafieldsResult;
  }

  /**
   * Create orders paid outside the marketplace
   *
   * For a checkout made somewhere else (your own shop, Shopify…) and paid with **the marketplace's Stripe account**. Send the buyer, what they bought and the Stripe payment: the orders are built as at checkout (prices, fees, stock, one order per seller), attached to the payment and sent the usual new-order e-mails. From then on they follow the usual workflow: the seller accepts the order and is paid from that payment. The payment is checked with Stripe: it must have succeeded, be captured, be in the listings' currency, cover the orders' total and not already pay another order. Needs Stripe Connect as the marketplace's payment provider.
   */
  async create(body: OrdersCreateBody, options?: RequestOptions): Promise<Order[]> {
    const response = await this.#caller.call(
      {
        operation: 'createOrders',
        method: 'POST',
        path: '/orders',
        auth: 'required',
        body,
      },
      options,
    );
    return field<Order[]>(response, 'orders');
  }

  /**
   * Delete an order
   *
   * Deletes an order. The answer has the HTTP status 200 even when no order has this identifier: check `success`.
   */
  async delete(id: number, options?: RequestOptions): Promise<OrdersDeleteResult> {
    const response = await this.#caller.call(
      {
        operation: 'deleteOrder',
        method: 'DELETE',
        path: `/orders/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return response as OrdersDeleteResult;
  }

  /**
   * Delete an order message
   *
   * Deletes one message of an order.
   */
  async deleteMessage(orderId: number, messageId: number, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'deleteOrderMessage',
        method: 'DELETE',
        path: `/orders/${segment(orderId)}/messages/${segment(messageId)}`,
        auth: 'required',
      },
      options,
    );
  }

  /**
   * Retrieve order
   *
   * Retrieves an order from its unique identifier, with its items, customer and vendor.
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
   * Retrieve an order message
   *
   * Retrieves one message of an order.
   */
  async getMessage(orderId: number, messageId: number, options?: RequestOptions): Promise<OrderMessage> {
    const response = await this.#caller.call(
      {
        operation: 'getOrderMessage',
        method: 'GET',
        path: `/orders/${segment(orderId)}/messages/${segment(messageId)}`,
        auth: 'required',
      },
      options,
    );
    return response as OrderMessage;
  }

  /**
   * Get orders
   *
   * Returns your orders, most recently checked out first, 25 per page by default. Draft orders (abandoned carts) are left out unless you ask for them with `status`.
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
   * Get order's metafields
   *
   * Lists the metafields attached to an order.
   */
  async listMetafields(id: number, options?: RequestOptions): Promise<Metafield[]> {
    const response = await this.#caller.call(
      {
        operation: 'getOrderMetafields',
        method: 'GET',
        path: `/orders/${segment(id)}/metafields`,
        auth: 'required',
      },
      options,
    );
    return field<Metafield[]>(response, 'metafields');
  }

  /**
   * List order statuses
   *
   * Lists the order statuses, so that you know which values `status` takes. Use `label` as the value of `status`.
   */
  async listStatuses(options?: RequestOptions): Promise<OrdersListStatusesItem[]> {
    const response = await this.#caller.call(
      {
        operation: 'listOrderStatuses',
        method: 'GET',
        path: '/orders/statuses',
        auth: 'required',
      },
      options,
    );
    return field<OrdersListStatusesItem[]>(response, 'statuses');
  }

  /**
   * Update an order
   *
   * Updates the fields you send and leaves the others unchanged. You may also send them wrapped in an `order` key. No notification is sent: see Notifications. Check `success` in the response.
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

export class AdminPaymentGateways {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create an external account for a user
   *
   * Links a user to their account at a payment gateway. Fields you do not list here are ignored.
   */
  async createExternalAccount(userId: number, body: PaymentGatewaysCreateExternalAccountBody, options?: RequestOptions): Promise<ExternalAccount> {
    const response = await this.#caller.call(
      {
        operation: 'getAllExternalAccountsForUser',
        method: 'POST',
        path: `/payment-gateways/external-accounts/${segment(userId)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as ExternalAccount;
  }

  /**
   * Delete an external account
   *
   * Deletes one external account of a user.
   */
  async deleteExternalAccount(userId: number, accountId: number, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'deleteExternalAccounts',
        method: 'DELETE',
        path: `/payment-gateways/external-accounts/${segment(userId)}/${segment(accountId)}`,
        auth: 'required',
      },
      options,
    );
  }

  /**
   * Get payment gateway
   *
   * Retrieves a payment gateway from its unique identifier.
   */
  async get(id: number, options?: RequestOptions): Promise<PaymentGateway> {
    const response = await this.#caller.call(
      {
        operation: 'getPaymentGateway',
        method: 'GET',
        path: `/payment-gateways/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return response as PaymentGateway;
  }

  /**
   * Get a list of payment gateways
   *
   * Returns all the payment gateways of your marketplace.
   */
  async list(options?: RequestOptions): Promise<PaymentGateway[]> {
    const response = await this.#caller.call(
      {
        operation: 'getPaymentGateways',
        method: 'GET',
        path: '/payment-gateways',
        auth: 'required',
      },
      options,
    );
    return response as PaymentGateway[];
  }

  /**
   * List the external accounts of a user
   *
   * Returns the user's accounts at your payment gateways; an empty list when the user has none.
   */
  async listExternalAccounts(userId: number, options?: RequestOptions): Promise<ExternalAccount[]> {
    const response = await this.#caller.call(
      {
        operation: 'getExternalAccounts',
        method: 'GET',
        path: `/payment-gateways/external-accounts/${segment(userId)}`,
        auth: 'required',
      },
      options,
    );
    return response as ExternalAccount[];
  }

  /**
   * Update an external account
   *
   * Updates the fields you send and leaves the others unchanged. Fields you do not list here are ignored.
   */
  async updateExternalAccount(userId: number, accountId: number, body: PaymentGatewaysUpdateExternalAccountBody, options?: RequestOptions): Promise<ExternalAccount> {
    const response = await this.#caller.call(
      {
        operation: 'updateExternalAccounts',
        method: 'PATCH',
        path: `/payment-gateways/external-accounts/${segment(userId)}/${segment(accountId)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as ExternalAccount;
  }
}

export class AdminShippingRates {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create a shipping rate
   *
   * Creates a shipping rate. The answer always has the HTTP status 200: check `success`.
   */
  async create(body: ShippingRatesCreateBody, options?: RequestOptions): Promise<ShippingRatesCreateResult> {
    const response = await this.#caller.call(
      {
        operation: 'createShippingRate',
        method: 'POST',
        path: '/shipping-rates/add',
        auth: 'required',
        body,
      },
      options,
    );
    return response as ShippingRatesCreateResult;
  }

  /**
   * Retrieve a shipping rate
   *
   * Retrieves a shipping rate from its unique identifier.
   */
  async get(id: number, options?: RequestOptions): Promise<ShippingRates> {
    const response = await this.#caller.call(
      {
        operation: 'getShippingRate',
        method: 'GET',
        path: `/shipping-rates/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return field<ShippingRates>(response, 'shipping_rate');
  }

  /**
   * Retrieve a list of shipping rates
   *
   * Returns your shipping rates in their display order. Pages hold a single rate unless you set `limit`.
   */
  async list(query?: ShippingRatesListQuery, options?: RequestOptions): Promise<Page<ShippingRates, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getShippingRates',
        method: 'GET',
        path: '/shipping-rates',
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

export class AdminUsers {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Add user's metafields
   *
   * Adds one metafield, or several when you send an array of them. A metafield with the same `namespace` and `title` as an existing one of this user replaces its value. The metafield may also be wrapped in a `metafield` key.
   */
  async addMetafields(id: number, body: Metafield | Metafield[], options?: RequestOptions): Promise<UsersAddMetafieldsResult> {
    const response = await this.#caller.call(
      {
        operation: 'Add user\'s metafields',
        method: 'POST',
        path: `/users/${segment(id)}/metafields`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as UsersAddMetafieldsResult;
  }

  /**
   * Add user
   *
   * Creates a user in an existing group. The answer always has the HTTP status 200: check `success`. When the user cannot be created, `message` says why: a sentence, or an object listing the invalid fields.
   */
  async create(body: UsersCreateBody, options?: RequestOptions): Promise<UsersCreateResult> {
    const response = await this.#caller.call(
      {
        operation: 'addUser',
        method: 'POST',
        path: '/users/add',
        auth: 'required',
        body,
      },
      options,
    );
    return response as UsersCreateResult;
  }

  /**
   * Delete user
   *
   * Deletes a user. Check `success` in the response.
   */
  async delete(id: number, options?: RequestOptions): Promise<UsersDeleteResult> {
    const response = await this.#caller.call(
      {
        operation: 'deleteUser',
        method: 'DELETE',
        path: `/users/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return response as UsersDeleteResult;
  }

  /**
   * Retrieve user
   *
   * Retrieves a user from its unique identifier.
   */
  async get(id: number, query?: UsersGetQuery, options?: RequestOptions): Promise<User> {
    const response = await this.#caller.call(
      {
        operation: 'getUser',
        method: 'GET',
        path: `/users/${segment(id)}`,
        auth: 'required',
        query,
      },
      options,
    );
    return field<User>(response, 'user');
  }

  /**
   * Get user payment account
   *
   * Returns the most recent account of the user at your active payment gateway, or null when the user has none.
   */
  async getPaymentAccount(id: number, options?: RequestOptions): Promise<UsersGetPaymentAccountResult | null> {
    const response = await this.#caller.call(
      {
        operation: 'getUserPaymentAccount',
        method: 'GET',
        path: `/users/${segment(id)}/psp_account`,
        auth: 'required',
      },
      options,
    );
    return field<UsersGetPaymentAccountResult | null>(response, 'psp_account');
  }

  /**
   * List all users
   *
   * Returns your users, most recent first, 25 per page by default.
   */
  async list(query?: UsersListQuery, options?: RequestOptions): Promise<Page<User, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'getUsers',
        method: 'GET',
        path: '/users',
        auth: 'required',
        query,
      },
      options,
    );
    return page<User, Pagination>(response, 'users');
  }

  /** Every item of users.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<UsersListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<User, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * Get user's metafields
   *
   * Lists the metafields attached to a user.
   */
  async listMetafields(id: number, options?: RequestOptions): Promise<Metafield[]> {
    const response = await this.#caller.call(
      {
        operation: 'getUserMetafields',
        method: 'GET',
        path: `/users/${segment(id)}/metafields`,
        auth: 'required',
      },
      options,
    );
    return field<Metafield[]>(response, 'metafields');
  }

  /**
   * Update user
   *
   * Updates the fields you send and leaves the others unchanged. The response says whether the update was saved: check `success`.
   */
  async update(id: number, body: UsersUpdateBody, options?: RequestOptions): Promise<UsersUpdateResult> {
    const response = await this.#caller.call(
      {
        operation: 'updateUser',
        method: 'PUT',
        path: `/users/${segment(id)}/update`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as UsersUpdateResult;
  }

  /**
   * Set a vendor's store cover
   *
   * Downloads the image at `url` and makes it the cover image of the user's store, creating the store if the user has none. Available when the advanced store feature is enabled on your marketplace. Check `success` in the response.
   */
  async uploadStoreCover(id: number, body: UsersUploadStoreCoverBody, options?: RequestOptions): Promise<UsersUploadStoreCoverResult> {
    const response = await this.#caller.call(
      {
        operation: 'uploadUserStoreCover',
        method: 'POST',
        path: `/users/${segment(id)}/store_cover`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as UsersUploadStoreCoverResult;
  }

  /**
   * Add an image to a vendor's store gallery
   *
   * Downloads the image at `url` and adds it to the gallery of the user's store, creating the store if the user has none. Available when the store gallery is enabled on your marketplace. Check `success` in the response.
   */
  async uploadStoreMedia(id: number, body: UsersUploadStoreMediaBody, options?: RequestOptions): Promise<UsersUploadStoreMediaResult> {
    const response = await this.#caller.call(
      {
        operation: 'uploadUserStoreMedia',
        method: 'POST',
        path: `/users/${segment(id)}/store_media`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as UsersUploadStoreMediaResult;
  }
}

export class AdminVariants {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Retrieves a count of listing variants
   *
   * Returns the number of variants of a listing (0 when the listing has none or does not exist).
   */
  async count(id: number, options?: RequestOptions): Promise<number> {
    const response = await this.#caller.call(
      {
        operation: 'countVariants',
        method: 'GET',
        path: `/listings/${segment(id)}/variants/count`,
        auth: 'required',
      },
      options,
    );
    return field<number>(response, 'count');
  }

  /**
   * Delete variant
   *
   * Deletes a variant of a listing. The response has the HTTP status 200 whether or not the deletion succeeded: read `success`.
   */
  async delete(id: number, variantId: number, options?: RequestOptions): Promise<VariantsDeleteResult> {
    const response = await this.#caller.call(
      {
        operation: 'deleteVariant',
        method: 'DELETE',
        path: `/listings/${segment(id)}/variants/${segment(variantId)}`,
        auth: 'required',
      },
      options,
    );
    return response as VariantsDeleteResult;
  }

  /**
   * Retrieve variant
   *
   * Returns one variant.
   */
  async get(id: number, options?: RequestOptions): Promise<Variant> {
    const response = await this.#caller.call(
      {
        operation: 'getVariant',
        method: 'GET',
        path: `/variants/${segment(id)}`,
        auth: 'required',
      },
      options,
    );
    return field<Variant>(response, 'variant');
  }

  /**
   * Get variants
   *
   * Returns the variants of a listing. The list is paginated with `page` and `limit`, without a pagination block in the response. Use `fields` to keep only some fields of each variant.
   */
  async list(id: number, query?: VariantsListQuery, options?: RequestOptions): Promise<Variant[]> {
    const response = await this.#caller.call(
      {
        operation: 'getVariants',
        method: 'GET',
        path: `/listings/${segment(id)}/variants`,
        auth: 'required',
        query,
      },
      options,
    );
    return field<Variant[]>(response, 'variants');
  }

  /**
   * Update variant
   *
   * Changes the fields you send and leaves the others untouched. Returns the updated variant.
   */
  async update(id: number, body: VariantInput, options?: RequestOptions): Promise<Variant> {
    const response = await this.#caller.call(
      {
        operation: 'updateVariant',
        method: 'PATCH',
        path: `/variants/${segment(id)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<Variant>(response, 'variant');
  }
}
