# Changelog

## Unreleased

Admin and Partners prices, amounts, weights and coordinates are typed as the strings the APIs send (`"129.90"`), no longer as numbers: `order.amount`, `listing.price`, `variant.quantity`, a shipping rate's `price` and the like. Convert them where you compute, for example `Number(order.amount)`, or with a decimal library to avoid rounding. A computed amount, such as an order's `net_supplier_amount`, stays a number. A request takes them as a string or a number alike: request bodies are typed by models of their own, such as `ListingInput` and `VariantInput`, so `admin.listings.create({ price: 480 })` keeps working.

The Partners API's `amount_with_currency` of an order and `fee_amount` of a fee are typed as strings.

The Partners API's `Listing` no longer types `category_id`, `order_type_id` and `supplier_id` as always present: the API never sent them when it returned a listing. Read `listing.category?.id` where you read `listing.category_id`. A partial update, such as `partners.listings.update(id, { price: 22.5 })`, now type-checks.

`partners.listings.get()` returns the listing: the API announced its answer as HTML, and the SDK read it as text.
