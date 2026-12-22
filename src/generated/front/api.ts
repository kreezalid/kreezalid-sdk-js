// Generated from front-api.yaml. Do not edit.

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
  AuthTokens,
  Cart,
  CartShippingRate,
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
  RelatedListing,
  Review,
  User,
  WishlistItem,
} from './models.ts';
import type {
  AccountActivateBody,
  AccountChangePasswordBody,
  AccountCreateBody,
  AccountCreateQuery,
  AccountEmailExistsBody,
  AccountRequestPasswordResetBody,
  AccountResetPasswordBody,
  AccountUpdateBody,
  AuthLoginBody,
  AuthMeResult,
  AuthRefreshBody,
  CartsAddItemBody,
  CartsListItem,
  CartsSetShippingMethodBody,
  CartsUpdateItemBody,
  CatalogGetQuery,
  CatalogSearchQuery,
  CatalogSearchResult,
  CategoriesGetQuery,
  CategoriesListQuery,
  CheckoutAddressesCreateBody,
  CheckoutAddressesUpdateBody,
  CheckoutConfirmBody,
  CheckoutStartBody,
  DirectoriesGetResult,
  ListingsCreateBody,
  ListingsCreateResult,
  ListingsListAttachmentsQuery,
  ListingsListAttributesQuery,
  ListingsListQuery,
  ListingsListRelatedQuery,
  ListingsUpdateBody,
  ListingsUpdateResult,
  OrdersAddAttachmentBody,
  OrdersListAttachmentsQuery,
  OrdersListQuery,
  OrdersSendMessageBody,
  OrdersUpdateBody,
  ReviewsListForUserQuery,
  WishlistAddBody,
  WishlistHasQuery,
  WishlistListQuery,
  WishlistRemoveQuery,
} from './types.ts';

/** Where the Front API answers on a marketplace's address, and its version. */
export const frontApi = { basePath: '/front_api/v1', version: '1.0' } as const;

/** The operations of the Front API, by group. The client adds the base address and the credentials. */
export class FrontApi {
  readonly account: FrontAccount;
  readonly auth: FrontAuth;
  readonly carts: FrontCarts;
  readonly catalog: FrontCatalog;
  readonly categories: FrontCategories;
  readonly checkout: FrontCheckout;
  readonly checkoutAddresses: FrontCheckoutAddresses;
  readonly directories: FrontDirectories;
  readonly listings: FrontListings;
  readonly orders: FrontOrders;
  readonly reviews: FrontReviews;
  readonly wishlist: FrontWishlist;

  constructor(caller: Caller) {
    this.account = new FrontAccount(caller);
    this.auth = new FrontAuth(caller);
    this.carts = new FrontCarts(caller);
    this.catalog = new FrontCatalog(caller);
    this.categories = new FrontCategories(caller);
    this.checkout = new FrontCheckout(caller);
    this.checkoutAddresses = new FrontCheckoutAddresses(caller);
    this.directories = new FrontDirectories(caller);
    this.listings = new FrontListings(caller);
    this.orders = new FrontOrders(caller);
    this.reviews = new FrontReviews(caller);
    this.wishlist = new FrontWishlist(caller);
  }
}

export class FrontAccount {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Activate an account
   *
   * Activates a member account with the token of the confirmation link emailed by `POST /account/create`, on a marketplace that requires email confirmation. A token works once and is valid for 7 days. The member is not signed in: sign in afterwards with `POST /auth/login`. A welcome email is sent, as on the marketplace's own page.
   */
  async activate(body: AccountActivateBody, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'activateAccount',
        method: 'POST',
        path: '/account/activate',
        auth: 'none',
        body,
      },
      options,
    );
  }

  /**
   * Change the signed-in member's password
   *
   * Replaces the signed-in member's password with the one you send, once `current_password` matches the password in force. The access tokens issued before are revoked, and the member is signed out of the storefront.
   */
  async changePassword(body: AccountChangePasswordBody, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'changePassword',
        method: 'POST',
        path: '/account/change-password',
        auth: 'required',
        body,
      },
      options,
    );
  }

  /**
   * Create a member account
   *
   * Registers a new member with an email address and a password, then sends a welcome email. When the marketplace requires email confirmation, the account stays inactive (and cannot sign in) until the member opens the confirmation link sent by email. When the request carries a storefront key whose site address the marketplace set (Settings › API › Front API), that link leads to `<site>/activate-account?token=…` on your site, which sends the token to `POST /account/activate`; otherwise to the marketplace's own page. Accounts registered with an email domain the marketplace refuses are created blocked. Send `group_id` to choose the member group; without `account_type`, it is derived from the group (`individual` by default). Only the fields below are written: any other field is ignored. Sign in afterwards with `POST /auth/login`: this endpoint does not return a token. It only works for a visitor who is not signed in: a request that already carries a valid token or session is refused with `403` (`signed_in`).
   */
  async create(body: AccountCreateBody, query?: AccountCreateQuery, options?: RequestOptions): Promise<User> {
    const response = await this.#caller.call(
      {
        operation: 'createAccount',
        method: 'POST',
        path: '/account/create',
        auth: 'none',
        body,
        query,
      },
      options,
    );
    return field<User>(response, 'user');
  }

  /**
   * Check whether an email address is registered
   *
   * Tells whether an account already uses this email address, for instance before showing a sign-in or a sign-up form. It only works for a visitor who is not signed in: a request that already carries a valid token or session is refused with `403` (`signed_in`).
   */
  async emailExists(body: AccountEmailExistsBody, options?: RequestOptions): Promise<boolean> {
    const response = await this.#caller.call(
      {
        operation: 'checkEmailExists',
        method: 'POST',
        path: '/account/email-exist',
        auth: 'none',
        body,
      },
      options,
    );
    return field<boolean>(response, 'exists');
  }

  /**
   * Request a password reset
   *
   * Emails the member a link to choose a new password. The link carries a single-use token, valid for one hour, to send to `POST /account/reset-password`. When the request carries a storefront key whose site address the marketplace set (Settings › API › Front API), the link leads to `<site>/reset-password?token=…&email=…` on your site; otherwise to the marketplace's own page. It only works for a visitor who is not signed in: a request that already carries a valid token or session is refused with `403` (`signed_in`).
   */
  async requestPasswordReset(body: AccountRequestPasswordResetBody, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'requestPasswordReset',
        method: 'POST',
        path: '/account/forgot-password',
        auth: 'none',
        body,
      },
      options,
    );
  }

  /**
   * Reset a forgotten password
   *
   * Sets a new password with the token from the reset link emailed by `POST /account/forgot-password`. A token works once. It only works for a visitor who is not signed in: a request that already carries a valid token or session is refused with `403` (`signed_in`).
   */
  async resetPassword(body: AccountResetPasswordBody, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'resetPassword',
        method: 'POST',
        path: '/account/reset-password',
        auth: 'none',
        body,
      },
      options,
    );
  }

  /**
   * Update the signed-in member's profile
   *
   * Updates the fields you send on the signed-in member's profile; the others are left unchanged. Only the fields listed below are accepted: any other field (including `password`, see `POST /account/change-password`) rejects the whole request with `400`. The response is the profile as saved.
   */
  async update(body: AccountUpdateBody, options?: RequestOptions): Promise<User> {
    const response = await this.#caller.call(
      {
        operation: 'updateAccount',
        method: 'PATCH',
        path: '/account/update',
        auth: 'required',
        body,
      },
      options,
    );
    return field<User>(response, 'user');
  }
}

export class FrontAuth {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Sign in
   *
   * Checks a member's email address and password and returns an access token and a refresh token. Send the access token as `Authorization: Bearer <token>` on the following requests: it is valid for one hour (`expires_in`, in seconds). Before it expires, or when a request answers `401` (`invalid_token`), get a new pair from `POST /auth/refresh` with the refresh token. Signing out and changing the password revoke both. Only active, non-blocked accounts can sign in; any other account is answered like an unknown email address. This endpoint only works for a visitor who is not signed in: a request that already carries a valid token or session is refused with `403` (`signed_in`).
   */
  async login(body: AuthLoginBody, options?: RequestOptions): Promise<AuthTokens> {
    const response = await this.#caller.call(
      {
        operation: 'login',
        method: 'POST',
        path: '/auth/login',
        auth: 'none',
        body,
      },
      options,
    );
    return response as AuthTokens;
  }

  /**
   * Sign out
   *
   * Ends the member's server-side session and revokes every access token and every refresh token of the member issued until now, on all their devices. Delete the tokens from your app as well.
   */
  async logout(options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'logout',
        method: 'DELETE',
        path: '/auth/logout',
        auth: 'required',
      },
      options,
    );
  }

  /**
   * Get the signed-in member
   *
   * Returns the profile of the member the access token (or the session) belongs to.
   */
  async me(options?: RequestOptions): Promise<AuthMeResult> {
    const response = await this.#caller.call(
      {
        operation: 'getMe',
        method: 'GET',
        path: '/auth/me',
        auth: 'required',
      },
      options,
    );
    return response as AuthMeResult;
  }

  /**
   * Refresh the access token
   *
   * Exchanges a refresh token for a new access token and a new refresh token, so the member stays signed in without typing their password again. A refresh token serves once: keep the new one. A refresh token presented again more than 30 seconds after it served ends the sign-in it belongs to, on every copy of it, and the member signs in again. Within those 30 seconds it is answered with another pair of the same sign-in: the requests a server-rendered front sends at the same time can all renew the token. It is valid for 30 days from the moment it is issued; signing out and changing the password revoke it. The access token that just expired may be sent along or not: it is ignored.
   */
  async refresh(body: AuthRefreshBody, options?: RequestOptions): Promise<AuthTokens> {
    const response = await this.#caller.call(
      {
        operation: 'refreshToken',
        method: 'POST',
        path: '/auth/refresh',
        auth: 'none',
        body,
      },
      options,
    );
    return response as AuthTokens;
  }
}

export class FrontCarts {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Add a listing to a cart
   *
   * Adds a published, approved listing to the cart, in the order of its vendor in this cart (the order is created when needed). Adding the same listing again with the same options, properties, variants and offer adds to the quantity of the existing item; any difference creates a separate item. The listing's available quantity is not checked. Works without a token for a guest cart; a member's cart only accepts that member's token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async addItem(urlKey: string, body: CartsAddItemBody, options?: RequestOptions): Promise<Cart> {
    const response = await this.#caller.call(
      {
        operation: 'addCartItem',
        method: 'POST',
        path: `/carts/${segment(urlKey)}`,
        auth: 'optional',
        body,
      },
      options,
    );
    return field<Cart>(response, 'cart');
  }

  /**
   * Create a cart
   *
   * Creates an empty, open cart in the marketplace's currency and returns its `url_key`, which addresses the cart in every other cart endpoint. With a token, the cart belongs to the signed-in member. Without one, it is a guest cart: anyone holding its `url_key` can use it, so keep the key private to the visitor. Send no request body: any field is refused.
   */
  async create(options?: RequestOptions): Promise<Cart> {
    const response = await this.#caller.call(
      {
        operation: 'createCart',
        method: 'POST',
        path: '/carts',
        auth: 'optional',
      },
      options,
    );
    return field<Cart>(response, 'cart');
  }

  /**
   * Retrieve a cart and its content
   *
   * Returns the cart with its orders, their items and the cart's amounts. Works without a token for a guest cart. A cart that belongs to a member can only be read with that member's token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async get(urlKey: string, options?: RequestOptions): Promise<Cart> {
    const response = await this.#caller.call(
      {
        operation: 'getCart',
        method: 'GET',
        path: `/carts/${segment(urlKey)}`,
        auth: 'optional',
      },
      options,
    );
    return field<Cart>(response, 'cart');
  }

  /**
   * List the signed-in member's carts
   *
   * Returns every cart the signed-in member owns, whatever its state (closed carts included), without its content. A cart that has no key yet, which no route can open, is left out. To get a cart's orders, items and amounts, call GET /carts/{url_key}. The list is not paginated.
   */
  async list(options?: RequestOptions): Promise<CartsListItem[]> {
    const response = await this.#caller.call(
      {
        operation: 'listCarts',
        method: 'GET',
        path: '/carts',
        auth: 'required',
      },
      options,
    );
    return field<CartsListItem[]>(response, 'carts');
  }

  /**
   * List the shipping options of a cart's order
   *
   * Returns the shipping options the buyer can choose for one order of the cart that is not checked out yet, with the amount each would cost for that order. When the order's items belong to a logistic category, the options are the rates set for that category. Requires a token; a member's cart only accepts that member's token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async listShippingMethods(urlKey: string, orderId: number, options?: RequestOptions): Promise<CartShippingRate[]> {
    const response = await this.#caller.call(
      {
        operation: 'listCartShippingMethods',
        method: 'GET',
        path: `/carts/${segment(urlKey)}/orders/${segment(orderId)}/available-shipping-methods`,
        auth: 'required',
      },
      options,
    );
    return field<CartShippingRate[]>(response, 'shipping_rates');
  }

  /**
   * Get how many units of a listing a cart holds
   *
   * Returns the total quantity of a listing across all the cart's items (every option and variant combined). Works without a token for a guest cart; a member's cart only accepts that member's token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async listingQuantity(urlKey: string, listingId: number, options?: RequestOptions): Promise<number> {
    const response = await this.#caller.call(
      {
        operation: 'getCartListingQuantity',
        method: 'GET',
        path: `/carts/${segment(urlKey)}/listings/${segment(listingId)}/quantity`,
        auth: 'optional',
      },
      options,
    );
    return field<number>(response, 'quantity');
  }

  /**
   * Remove an item from a cart
   *
   * Removes one item of the cart, whatever its quantity, with its add-ons. Works without a token for a guest cart; a member's cart only accepts that member's token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async removeItem(urlKey: string, orderItemId: number, options?: RequestOptions): Promise<Cart> {
    const response = await this.#caller.call(
      {
        operation: 'removeCartItem',
        method: 'DELETE',
        path: `/carts/${segment(urlKey)}/order_items/${segment(orderItemId)}`,
        auth: 'optional',
      },
      options,
    );
    return field<Cart>(response, 'cart');
  }

  /**
   * Set the checkout address of a cart
   *
   * Uses one of the signed-in member's checkout addresses as both the billing and the shipping address of the cart and of every order in it still to be paid; a placed order keeps its address. `PATCH` on the same path does the same. Requires a token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async setCheckoutAddress(urlKey: string, checkoutAddressId: number, options?: RequestOptions): Promise<Cart> {
    const response = await this.#caller.call(
      {
        operation: 'setCartCheckoutAddress',
        method: 'PUT',
        path: `/carts/${segment(urlKey)}/checkout-addresses/${segment(checkoutAddressId)}`,
        auth: 'required',
      },
      options,
    );
    return field<Cart>(response, 'cart');
  }

  /**
   * Choose the shipping method of a cart's order
   *
   * Sets the shipping method of one order of the cart and updates its shipping price. The method must be one every listing of the order offers, online, with a rate for the order's logistic category when it has one; any other is refused with `422`. When a custom shipping amount was forced on the order, any shipping method is accepted and only its name changes; the forced amount stays. Works without a token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async setShippingMethod(urlKey: string, orderId: number, body: CartsSetShippingMethodBody, options?: RequestOptions): Promise<Cart> {
    const response = await this.#caller.call(
      {
        operation: 'updateCartShippingMethod',
        method: 'PATCH',
        path: `/carts/${segment(urlKey)}/orders/${segment(orderId)}/shipping-method`,
        auth: 'optional',
        body,
      },
      options,
    );
    return field<Cart>(response, 'cart');
  }

  /**
   * Change the quantity of a cart item
   *
   * Sets the quantity of one item of the cart (it replaces the quantity, it does not add to it) and recomputes the item's amount from the price recorded when the item was added. When the listing's order type lets the buyer choose a quantity with the stock followed, the quantity must lie between the listing's minimum quantity and what is left in stock, as in the marketplace's own cart. Works without a token for a guest cart; a member's cart only accepts that member's token. When you send a token and the cart is a guest cart, the cart (and the guest's other carts and orders) is attached to the signed-in member first.
   */
  async updateItem(urlKey: string, orderItemId: number, body: CartsUpdateItemBody, options?: RequestOptions): Promise<Cart> {
    const response = await this.#caller.call(
      {
        operation: 'updateCartItem',
        method: 'PUT',
        path: `/carts/${segment(urlKey)}/order_items/${segment(orderItemId)}`,
        auth: 'optional',
        body,
      },
      options,
    );
    return field<Cart>(response, 'cart');
  }
}

export class FrontCatalog {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Get a listing of the catalogue
   *
   * Returns a listing the marketplace shows to everyone, with its images, attributes, variants, vendor and order type: what its page on the storefront shows. A listing that is not in the catalogue (a draft, one waiting for approval or refused, one of a vendor who is disabled, banned or hidden, one kept off the catalogue) is answered 404, as one that does not exist. Works without an access token; a token changes nothing.
   */
  async get(listingId: number, query?: CatalogGetQuery, options?: RequestOptions): Promise<CatalogListing> {
    const response = await this.#caller.call(
      {
        operation: 'getCatalogListing',
        method: 'GET',
        path: `/catalog/listings/${segment(listingId)}`,
        auth: 'optional',
        query,
      },
      options,
    );
    return field<CatalogListing>(response, 'listing');
  }

  /**
   * Search the catalogue
   *
   * Returns the listings the marketplace shows to everyone, a page at a time, searched as on its storefront: the same criteria give the same listings, in the same order, with the same total as its search and category pages. The facets say what the listings found offer to filter on. Works without an access token; a token changes nothing.
   */
  async search(query?: CatalogSearchQuery, options?: RequestOptions): Promise<CatalogSearchResult> {
    const response = await this.#caller.call(
      {
        operation: 'searchCatalog',
        method: 'GET',
        path: '/catalog/listings',
        auth: 'optional',
        query,
      },
      options,
    );
    return response as CatalogSearchResult;
  }
}

export class FrontCategories {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Get a category
   *
   * Returns one category with its descriptions and its whole tree of sub-categories. Works without an access token.
   */
  async get(categoryId: number, query?: CategoriesGetQuery, options?: RequestOptions): Promise<Category> {
    const response = await this.#caller.call(
      {
        operation: 'getCategory',
        method: 'GET',
        path: `/categories/${segment(categoryId)}`,
        auth: 'optional',
        query,
      },
      options,
    );
    return field<Category>(response, 'category');
  }

  /**
   * List categories
   *
   * Returns the listing categories as a tree: top-level categories, each with its sub-categories nested in `children`. Filters apply to every category; a category whose parent is filtered out is returned at the top level. The list is not paginated. Works without an access token.
   */
  async list(query?: CategoriesListQuery, options?: RequestOptions): Promise<Category[]> {
    const response = await this.#caller.call(
      {
        operation: 'listCategories',
        method: 'GET',
        path: '/categories',
        auth: 'optional',
        query,
      },
      options,
    );
    return field<Category[]>(response, 'categories');
  }
}

export class FrontCheckout {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Pay a cart with the card collected by Stripe.js
   *
   * Holds each order's amount on the card, as the storefront does (one hold per seller's order), and places the orders whose hold succeeded. The amounts are read from the orders by the server. The answer is `placed` once every order is placed (the cart is then closed), or `requires_action` when the bank asks for 3-D Secure: run `stripe.handleNextAction({clientSecret})` for each of `payments`, then call this route again without `payment_method`. Calling it again is safe: an order already held is read again at Stripe, never held twice, and an order already placed stays as it is; on a closed cart, the answer is `placed`. After a refused card or an abandoned 3-D Secure, nothing is placed for that order and the cart stays open: send another `payment_method`.
   */
  async confirm(urlKey: string, body?: CheckoutConfirmBody, options?: RequestOptions): Promise<Checkout> {
    const response = await this.#caller.call(
      {
        operation: 'confirmCartCheckout',
        method: 'POST',
        path: `/carts/${segment(urlKey)}/checkout/confirm`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<Checkout>(response, 'checkout');
  }

  /**
   * Read what a cart's payment needs
   *
   * Returns the amount to pay, read from the orders, the terms the buyer must accept, the Stripe publishable key, and what stops the payment (`blockers`), each with the order or line it is about. Nothing is changed. Requires the token of the member who owns the cart; a guest cart is attached to that member first.
   */
  async get(urlKey: string, options?: RequestOptions): Promise<Checkout> {
    const response = await this.#caller.call(
      {
        operation: 'getCartCheckout',
        method: 'GET',
        path: `/carts/${segment(urlKey)}/checkout`,
        auth: 'required',
      },
      options,
    );
    return field<Checkout>(response, 'checkout');
  }

  /**
   * Start paying a cart
   *
   * Runs the storefront's checks, records the buyer's acceptance of the terms and starts the payment. An order with nothing to pay is placed at once; when nothing is left to pay, the answer is `placed` and the cart is closed. Otherwise the answer is `requires_payment_method`, with a SetupIntent secret: collect the card with `stripe.confirmCardSetup()`, then send its `payment_method` to POST /carts/{url_key}/checkout/confirm. Calling it again starts again, with a new SetupIntent.
   */
  async start(urlKey: string, body?: CheckoutStartBody, options?: RequestOptions): Promise<Checkout> {
    const response = await this.#caller.call(
      {
        operation: 'startCartCheckout',
        method: 'POST',
        path: `/carts/${segment(urlKey)}/checkout`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<Checkout>(response, 'checkout');
  }
}

export class FrontCheckoutAddresses {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Add an address
   *
   * Saves a new shipping address in the signed-in member's address book.
   */
  async create(body: CheckoutAddressesCreateBody, options?: RequestOptions): Promise<CheckoutAddress> {
    const response = await this.#caller.call(
      {
        operation: 'createCheckoutAddress',
        method: 'POST',
        path: '/account/checkout-addresses',
        auth: 'required',
        body,
      },
      options,
    );
    return field<CheckoutAddress>(response, 'checkout_address');
  }

  /**
   * Delete an address
   *
   * Removes one address from the signed-in member's address book.
   */
  async delete(checkoutAddressId: number, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'deleteCheckoutAddress',
        method: 'DELETE',
        path: `/account/checkout-addresses/${segment(checkoutAddressId)}`,
        auth: 'required',
      },
      options,
    );
  }

  /**
   * Get an address
   *
   * Returns one address of the signed-in member's address book, as a bare object.
   */
  async get(checkoutAddressId: number, options?: RequestOptions): Promise<CheckoutAddress> {
    const response = await this.#caller.call(
      {
        operation: 'getCheckoutAddress',
        method: 'GET',
        path: `/account/checkout-addresses/${segment(checkoutAddressId)}`,
        auth: 'required',
      },
      options,
    );
    return field<CheckoutAddress>(response, 'checkout_address');
  }

  /**
   * List the signed-in member's addresses
   *
   * Returns every address saved in the signed-in member's address book, in `checkout_addresses` (empty when there is none).
   */
  async list(options?: RequestOptions): Promise<CheckoutAddress[]> {
    const response = await this.#caller.call(
      {
        operation: 'listCheckoutAddresses',
        method: 'GET',
        path: '/account/checkout-addresses',
        auth: 'required',
      },
      options,
    );
    return field<CheckoutAddress[]>(response, 'checkout_addresses');
  }

  /**
   * Update an address
   *
   * Updates the fields you send on one of the signed-in member's addresses; fields you leave out keep their value. An empty value for `description`, `gender`, `first_name`, `last_name`, `address_line1`, `address_zipcode`, `address_city`, `address_country` or `mobile` also keeps the current value, whereas an empty `business_name`, `address_line2`, `address_state` or `phone` clears it.
   */
  async update(checkoutAddressId: number, body: CheckoutAddressesUpdateBody, options?: RequestOptions): Promise<CheckoutAddress> {
    const response = await this.#caller.call(
      {
        operation: 'updateCheckoutAddress',
        method: 'PUT',
        path: `/account/checkout-addresses/${segment(checkoutAddressId)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<CheckoutAddress>(response, 'checkout_address');
  }
}

export class FrontDirectories {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Get a member's public profile
   *
   * Returns the public profile of a member: name, picture, member group and store presentation. Works without an access token.
   */
  async get(userKey: string, options?: RequestOptions): Promise<DirectoriesGetResult> {
    const response = await this.#caller.call(
      {
        operation: 'getDirectoryUser',
        method: 'GET',
        path: `/directories/${segment(userKey)}`,
        auth: 'optional',
      },
      options,
    );
    return field<DirectoriesGetResult>(response, 'user');
  }
}

export class FrontListings {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Create a listing
   *
   * Creates a listing owned by the signed-in member. Any `user_id` you send is ignored. The listing gets the order type you name with `order_type_id` or `order_type_url_token`, or else the first one that the category and your group allow. One they do not allow is replaced by the only one they allow, or refused with status 422 when they allow several. Its currency and whether it requires shipping come from that order type. Unless you send `status`, it is published; its moderation status is `waiting` when the order type requires approval and `approved` otherwise. A listing refused is answered `422`, nothing saved, each field refused in `errors`: a missing title, a required attribute left empty, an attribute value refused by its attribute, an order type the listing's category or its seller's group does not allow (with the allowed ones in `order_types`). When the marketplace has reached the number of listings its offer includes, the listing is refused with status 403 (`listings_cap_reached`). When it has reached the number of sellers its offer includes, a member who has no listing yet is refused the same way (`sellers_cap_reached`). `can_create_listing` on `GET /auth/me` says so ahead.
   */
  async create(body: ListingsCreateBody, options?: RequestOptions): Promise<ListingsCreateResult> {
    const response = await this.#caller.call(
      {
        operation: 'createListing',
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
   * Get one of your listings
   *
   * Returns a listing of the signed-in member, whatever its state, with what only its vendor sees (the attribute values kept for the vendor and the administrators). A listing of another member is answered 404, as one that does not exist: read it from the catalogue (`GET /catalog/listings/{listing_id}`).
   */
  async get(listingId: number, options?: RequestOptions): Promise<Listing> {
    const response = await this.#caller.call(
      {
        operation: 'getListing',
        method: 'GET',
        path: `/listings/${segment(listingId)}`,
        auth: 'required',
      },
      options,
    );
    return field<Listing>(response, 'listing');
  }

  /**
   * Get a document of a listing
   *
   * Returns one document attached to a listing, in `attachment`. The same document is also in `attachement`, the misspelt key of the first versions, deprecated: it will be removed. Works without an access token for a listing of the catalogue (see `GET /catalog/listings/{listing_id}`); the signed-in member also reads those of their own listings.
   */
  async getAttachment(listingId: number, attachmentId: number, options?: RequestOptions): Promise<ListingAttachment> {
    const response = await this.#caller.call(
      {
        operation: 'getListingAttachment',
        method: 'GET',
        path: `/listings/${segment(listingId)}/attachments/${segment(attachmentId)}`,
        auth: 'optional',
      },
      options,
    );
    return field<ListingAttachment>(response, 'attachment');
  }

  /**
   * List your listings
   *
   * Returns the listings of the signed-in member, whatever their state (drafts, waiting for approval, refused, archived), newest first, 25 per page: what a vendor manages. To browse the listings the marketplace shows to everyone, search the catalogue (`GET /catalog/listings`).
   */
  async list(query?: ListingsListQuery, options?: RequestOptions): Promise<Page<Listing, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'listListings',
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
   * List the digital files of one of your listings
   *
   * Returns the downloadable files delivered to buyers of a listing of the signed-in member.
   */
  async listAssets(listingId: number, options?: RequestOptions): Promise<ListingAsset[]> {
    const response = await this.#caller.call(
      {
        operation: 'listListingAssets',
        method: 'GET',
        path: `/listings/${segment(listingId)}/assets`,
        auth: 'required',
      },
      options,
    );
    return field<ListingAsset[]>(response, 'assets');
  }

  /**
   * List the documents of a listing
   *
   * Returns the documents attached to a listing, 25 per page. The response carries no paging information. Works without an access token for a listing of the catalogue (see `GET /catalog/listings/{listing_id}`); the signed-in member also reads those of their own listings.
   */
  async listAttachments(listingId: number, query?: ListingsListAttachmentsQuery, options?: RequestOptions): Promise<ListingAttachment[]> {
    const response = await this.#caller.call(
      {
        operation: 'listListingAttachments',
        method: 'GET',
        path: `/listings/${segment(listingId)}/attachments`,
        auth: 'optional',
        query,
      },
      options,
    );
    return field<ListingAttachment[]>(response, 'attachments');
  }

  /**
   * List the listing attributes
   *
   * Returns the custom fields the marketplace defines for its listings, sorted by `sort_priority`, 75 per page, except those it keeps for its admins. Works without an access token; a token changes nothing.
   */
  async listAttributes(query?: ListingsListAttributesQuery, options?: RequestOptions): Promise<Page<ListingAttribute, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'listListingAttributes',
        method: 'GET',
        path: '/listings/attributes',
        auth: 'optional',
        query,
      },
      options,
    );
    return page<ListingAttribute, Pagination>(response, 'attributes');
  }

  /** Every item of listings.listAttributes(), page after page. 100 items a page unless `limit` says otherwise. */
  iterateAttributes(query?: Omit<ListingsListAttributesQuery, 'page'>, options?: RequestOptions): AsyncGenerator<ListingAttribute, void, undefined> {
    return iterate((page) => this.listAttributes({ limit: 100, ...query, page }, options));
  }

  /**
   * List the relationships of a listing
   *
   * Returns the relationships from a parent listing, sorted by `sort_priority`. Only the relationships are returned, not the related listings themselves. Works without an access token for a listing of the catalogue (see `GET /catalog/listings/{listing_id}`); the signed-in member also reads those of their own listings.
   */
  async listRelated(listingId: number, query?: ListingsListRelatedQuery, options?: RequestOptions): Promise<RelatedListing[]> {
    const response = await this.#caller.call(
      {
        operation: 'listRelatedListings',
        method: 'GET',
        path: `/listings/${segment(listingId)}/related`,
        auth: 'optional',
        query,
      },
      options,
    );
    return field<RelatedListing[]>(response, 'relationships');
  }

  /**
   * Update one of your listings
   *
   * Updates a listing of the signed-in member. Only the fields you send change. `id` and `user_id` are ignored. Sending `attributes` changes the attributes sent and keeps the others: a required attribute already filled in need not be sent again. An update refused is answered `422`, nothing saved, each field refused in `errors`: a required attribute left empty, an attribute value refused by its attribute, a price under the minimum, an order type the listing's category or its seller's group does not allow (with the allowed ones in `order_types`).
   */
  async update(listingId: number, body: ListingsUpdateBody, options?: RequestOptions): Promise<ListingsUpdateResult> {
    const response = await this.#caller.call(
      {
        operation: 'updateListing',
        method: 'PATCH',
        path: `/listings/${segment(listingId)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return response as ListingsUpdateResult;
  }
}

export class FrontOrders {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Attach a file to an order
   *
   * Attaches a file to an order. The signed-in member must be the customer or the vendor of the order. Send the file either as a public link in `url` (the file is downloaded and stored) or inline in `file` as a base64 data URI, not both. Accepted types: PDF, JPEG, PNG and GIF; any other answers `422`. The stored file gets a public link, returned in `url`.
   */
  async addAttachment(orderId: number, body: OrdersAddAttachmentBody, options?: RequestOptions): Promise<OrderAttachment> {
    const response = await this.#caller.call(
      {
        operation: 'addOrderAttachment',
        method: 'POST',
        path: `/orders/${segment(orderId)}/attachments`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<OrderAttachment>(response, 'attachment');
  }

  /**
   * Delete an attachment of an order
   *
   * Deletes one file attached to an order. The signed-in member must be the customer or the vendor of the order; either of them can delete any attachment of the order.
   */
  async deleteAttachment(orderId: number, attachmentId: number, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'deleteOrderAttachment',
        method: 'DELETE',
        path: `/orders/${segment(orderId)}/attachments/${segment(attachmentId)}`,
        auth: 'required',
      },
      options,
    );
  }

  /**
   * Get one of your orders
   *
   * Returns one order of the signed-in member, who must be its customer or its vendor.
   */
  async get(orderId: number, options?: RequestOptions): Promise<Order> {
    const response = await this.#caller.call(
      {
        operation: 'getOrder',
        method: 'GET',
        path: `/orders/${segment(orderId)}`,
        auth: 'required',
      },
      options,
    );
    return field<Order>(response, 'order');
  }

  /**
   * Get an attachment of an order
   *
   * Returns one file attached to an order. The signed-in member must be the customer or the vendor of the order. The file is in `attachment`; it is also in `attachement`, the misspelt key of the first versions, deprecated: it will be removed.
   */
  async getAttachment(orderId: number, attachmentId: number, options?: RequestOptions): Promise<OrderAttachment> {
    const response = await this.#caller.call(
      {
        operation: 'getOrderAttachment',
        method: 'GET',
        path: `/orders/${segment(orderId)}/attachments/${segment(attachmentId)}`,
        auth: 'required',
      },
      options,
    );
    return field<OrderAttachment>(response, 'attachment');
  }

  /**
   * Get a message of an order
   *
   * Returns one message of the conversation of an order. The signed-in member must be the customer or the vendor of the order.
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
    return field<OrderMessage>(response, 'message');
  }

  /**
   * Get a payment record of an order
   *
   * Returns one payment record of an order. The signed-in member must be the customer or the vendor of the order.
   */
  async getTransaction(orderId: number, transactionId: number, options?: RequestOptions): Promise<OrderTransaction> {
    const response = await this.#caller.call(
      {
        operation: 'getOrderTransaction',
        method: 'GET',
        path: `/orders/${segment(orderId)}/transactions/${segment(transactionId)}`,
        auth: 'required',
      },
      options,
    );
    return field<OrderTransaction>(response, 'transaction');
  }

  /**
   * List your orders
   *
   * Returns the orders of the signed-in member: the orders they placed as a customer and the orders they received as a vendor, most recent checkout first. Draft orders are left out unless you ask for them with `status`; a vendor never gets the orders not placed yet (`draft`, `pending`), which are the buyer's cart and payment in progress. The filters combine with AND.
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
   * List the attachments of an order
   *
   * Returns the files attached to an order. The signed-in member must be the customer or the vendor of the order. Results are paged, 25 per page by default; the response carries no paging information.
   */
  async listAttachments(orderId: number, query?: OrdersListAttachmentsQuery, options?: RequestOptions): Promise<OrderAttachment[]> {
    const response = await this.#caller.call(
      {
        operation: 'listOrderAttachments',
        method: 'GET',
        path: `/orders/${segment(orderId)}/attachments`,
        auth: 'required',
        query,
      },
      options,
    );
    return field<OrderAttachment[]>(response, 'attachments');
  }

  /**
   * List the messages of an order
   *
   * Returns every message of the conversation of an order, in `messages` (empty when there is none). The signed-in member must be the customer or the vendor of the order.
   */
  async listMessages(orderId: number, options?: RequestOptions): Promise<OrderMessage[]> {
    const response = await this.#caller.call(
      {
        operation: 'listOrderMessages',
        method: 'GET',
        path: `/orders/${segment(orderId)}/messages`,
        auth: 'required',
      },
      options,
    );
    return field<OrderMessage[]>(response, 'messages');
  }

  /**
   * List the payment records of an order
   *
   * Returns the payment records of an order, in `transactions`. The signed-in member must be the customer or the vendor of the order. An order without any record answers an empty list.
   */
  async listTransactions(orderId: number, options?: RequestOptions): Promise<OrderTransaction[]> {
    const response = await this.#caller.call(
      {
        operation: 'listOrderTransactions',
        method: 'GET',
        path: `/orders/${segment(orderId)}/transactions`,
        auth: 'required',
      },
      options,
    );
    return field<OrderTransaction[]>(response, 'transactions');
  }

  /**
   * Post a message on an order
   *
   * Adds a message to the conversation of an order, written by the signed-in member, who must be the customer or the vendor of the order. The author's `role` is set from the order: a member writes as the customer or as the vendor they are, never as the marketplace.
   */
  async sendMessage(orderId: number, body: OrdersSendMessageBody, options?: RequestOptions): Promise<OrderMessage> {
    const response = await this.#caller.call(
      {
        operation: 'sendOrderMessage',
        method: 'POST',
        path: `/orders/${segment(orderId)}/messages`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<OrderMessage>(response, 'message');
  }

  /**
   * Update one of your orders
   *
   * Updates an order of the signed-in member, who must be its customer or its vendor. Send the fields to change, at the top level or wrapped in an `order` object. The customer may only set `status` to `customer_confirmed`. The vendor may set `status` to `accepted`, `declined`, `shipped`, `service_provided` or `canceled`, each from the statuses their order page allows it from, and change `fulfillment_status`, `tracking_number`, `shipping_carrier`, `refusal_reason`, `external_id`, `note`, `note_attributes`, `tags` and `meta_data`; on items, `status`, `refusal_reason` and `external_id`. No amount can be changed. Any other field or status answers `403`; an unknown status `422`. Each status has the effects it has on the order pages. Accepting (a new order, nothing else sent) captures the payment and tells the buyer; when the payment cannot be taken, nothing changes and the `422` says why in `reason`. Declining (a new order, `refusal_reason` required) and cancelling (an accepted order, `refusal_reason` optional) refund the buyer and tell them by e-mail; no other field may be sent with them. Shipping records the date and tells the buyer, with the `tracking_number` and `shipping_carrier` sent. The buyer confirming a shipped order tells the vendor. To accept some items of a new order and decline the others, send every item with its `status`, `accepted` or `declined`, a `refusal_reason` for each declined one, and the order `status` as `accepted` or not at all: the declined items are refunded, the rest captured, the buyer told. This needs Stripe Connect Standard and an order of several items (`403` `feature_unavailable` otherwise). An item's status cannot change once the order is answered. An item sent that is not one of the order's answers `422`, nothing saved.
   */
  async update(orderId: number, body: OrdersUpdateBody, options?: RequestOptions): Promise<Order> {
    const response = await this.#caller.call(
      {
        operation: 'updateOrder',
        method: 'PATCH',
        path: `/orders/${segment(orderId)}`,
        auth: 'required',
        body,
      },
      options,
    );
    return field<Order>(response, 'order');
  }
}

export class FrontReviews {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * List the reviews a member received
   *
   * Returns the public reviews about a member, newest first: by default the reviews the member received as a vendor, or with `as=customer` the reviews of the orders the member placed. Reviews written by the member are left out. Each party of a review comes as their public profile. The list is not paginated: `limit` caps its length. Works without an access token. An unknown member, or one hidden from visitors, has no reviews; so has a numeric `id`, which is not accepted.
   */
  async listForUser(userKey: string, query?: ReviewsListForUserQuery, options?: RequestOptions): Promise<Review[]> {
    const response = await this.#caller.call(
      {
        operation: 'listUserReviews',
        method: 'GET',
        path: `/reviews/user/${segment(userKey)}`,
        auth: 'optional',
        query,
      },
      options,
    );
    return field<Review[]>(response, 'reviews');
  }
}

export class FrontWishlist {
  readonly #caller: Caller;

  constructor(caller: Caller) {
    this.#caller = caller;
  }

  /**
   * Add to the wishlist
   *
   * Saves a listing (by default) or a vendor (`type=vendor`) in the signed-in member's wishlist. An item already in the wishlist is a success too. An item that does not exist answers `404`.
   */
  async add(body: WishlistAddBody, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'addWishlistItem',
        method: 'POST',
        path: '/wishlists',
        auth: 'required',
        body,
      },
      options,
    );
  }

  /**
   * Check whether an item is in the wishlist
   *
   * Tells whether a listing (by default) or a vendor (`type=vendor`) is in the signed-in member's wishlist. The answer is `{"exists": true}` or `false`.
   */
  async has(itemId: number, query?: WishlistHasQuery, options?: RequestOptions): Promise<boolean> {
    const response = await this.#caller.call(
      {
        operation: 'checkWishlistItem',
        method: 'GET',
        path: `/wishlists/${segment(itemId)}/check`,
        auth: 'required',
        query,
      },
      options,
    );
    return field<boolean>(response, 'exists');
  }

  /**
   * List the signed-in member's wishlist
   *
   * Returns the listings (by default) or the vendors (`type=vendor`) saved in the signed-in member's wishlist, one page at a time. Listings that are no longer online and vendors that are no longer active are left out.
   */
  async list(query?: WishlistListQuery, options?: RequestOptions): Promise<Page<WishlistItem, Pagination>> {
    const response = await this.#caller.call(
      {
        operation: 'listWishlistItems',
        method: 'GET',
        path: '/wishlists',
        auth: 'required',
        query,
      },
      options,
    );
    return page<WishlistItem, Pagination>(response, 'wishlists');
  }

  /** Every item of wishlist.list(), page after page. 100 items a page unless `limit` says otherwise. */
  iterate(query?: Omit<WishlistListQuery, 'page'>, options?: RequestOptions): AsyncGenerator<WishlistItem, void, undefined> {
    return iterate((page) => this.list({ limit: 100, ...query, page }, options));
  }

  /**
   * Remove from the wishlist
   *
   * Removes a listing (by default) or a vendor (`type=vendor`) from the signed-in member's wishlist. An item that is not in the wishlist answers `404`.
   */
  async remove(itemId: number, query?: WishlistRemoveQuery, options?: RequestOptions): Promise<void> {
    await this.#caller.call(
      {
        operation: 'removeWishlistItem',
        method: 'DELETE',
        path: `/wishlists/${segment(itemId)}`,
        auth: 'required',
        query,
      },
      options,
    );
  }
}
