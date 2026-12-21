# Changelog

## Unreleased

Front API order lines are typed as the API sends them: the `qty`, `unit_weight`, `total_weight`, `unit_price` and `amount` of an item's `variants`, and the `qty` and `unit_price` of its `add_ons` and `admin_add_ons` (`OrderItemAddOn`), are strings (`"24.95"`), no longer numbers, as in the Admin and Partners APIs. Convert them where you compute, for example `Number(variant.amount)`. An add-on's `amount`, computed, stays a number. An order line's `base_amount` is always a string with two decimals in the three APIs: it was a number when a coupon applied.

Admin and Partners responses are typed field by field as the APIs send them. Fields the APIs send as `null` are now typed as nullable: an order line's `listing`, `listing_id`, `listing_title`, `amount`, `options` and `add_ons`, an order's `fulfillment_status`, `customer_url` and `supplier_url`, a shipping's `id`, `title`, `carrier` and `tracking_number`, a member's `group_id`, `created_at` and the `id`, `name` and `alias` of their `group`, a collection's dates, and more. Check them before use, for example `item.listing?.title`. An order's `customer` and `supplier` are a `User`, or the member's id alone once the account is deleted: test `typeof order.customer === 'object'`. `metafields` of an order and of a member are an object grouped by namespace (`order.metafields?.erp?.reference`), no longer an array. An order line's `properties` is an object.

The Partners API's types are those of the Admin API: a listing's `variants` is an array, its `medias` an array of images, its `category` an object with `id`, `title` and `slug`, its `price_unit` a string; an order's `checkout_at` and a payout's dates are Unix timestamps; a member's `account_type` is `non_profit`, not `non-profit`. Fields it never sent are gone: a member's `note`, `created`, `phone_country_number` and `store_id`, a payout's `currency_code`, an order line's `configurable_options` (read `options`), a shipping rate's `tracking_number`.

New fields: a member's `key`; a listing's `options`, `price_from`, `has_variants`, `media_videos`, `audience`, `owner_hidden`, `cancellation_policy`, `properties`, `public_price`; an order's `cancellation`; an order line's `variants`, `admin_add_ons`, `base_amount`, `coupon_type` and booking dates; a variant's `barcode` and `inventory_policy`. `User`, `Variant`, `AddOn`, `Payout`, `Shippings` and `ShippingRates` are the same types in the Admin and Partners APIs, still exported under their names by both.

Admin and Partners prices, amounts, weights and coordinates are typed as the strings the APIs send (`"129.90"`), no longer as numbers: `order.amount`, `listing.price`, `variant.quantity`, a shipping rate's `price` and the like. Convert them where you compute, for example `Number(order.amount)`, or with a decimal library to avoid rounding. A computed amount, such as an order's `net_supplier_amount`, stays a number. A request takes them as a string or a number alike: request bodies are typed by models of their own, such as `ListingInput` and `VariantInput`, so `admin.listings.create({ price: 480 })` keeps working.

The Partners API's `amount_with_currency` of an order and `fee_amount` of a fee are typed as strings.

The Partners API's `Listing` no longer types `category_id`, `order_type_id` and `supplier_id` as always present: the API never sent them when it returned a listing. Read `listing.category?.id` where you read `listing.category_id`. A partial update, such as `partners.listings.update(id, { price: 22.5 })`, now type-checks.

`partners.listings.get()` returns the listing: the API announced its answer as HTML, and the SDK read it as text.
