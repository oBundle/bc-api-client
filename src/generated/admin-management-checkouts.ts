// Generated from https://docs.bigcommerce.com/openapi/admin-management-checkouts.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/checkouts/{checkoutId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Checkout
         * @description Returns a *Checkout*.
         *
         *     By default, the response omits line item options, stock positions, available shipping options, and promotion banners. Use the `include` query parameter to add them. Pass a comma-separated list to request more than one:
         *
         *     ```http
         *     GET /stores/{store_hash}/v3/checkouts/{checkoutId}?include=consignments.available_shipping_options,cart.line_items.physical_items.stock_position
         *     ```
         *
         *     **Notes**
         *
         *     * The checkout ID is the same as the cart ID. Get it from the `id` returned by [Create a cart](/developer/api-reference/rest/admin/management/carts/carts-single/create-cart) or [Get a cart](/developer/api-reference/rest/admin/management/carts/carts-single/get-cart), or from the storefront checkout: the REST Storefront [Get checkout](/developer/api-reference/rest/storefront/checkouts/get-checkout) response or the Checkout SDK's `checkout.id`.
         */
        get: operations["checkout_getCheckout"];
        /**
         * Update Customer Messages
         * @description Change customer message pertaining to an existing *Checkout*.
         *
         *     **Limits:**
         *     * 2000 characters for customer message
         */
        put: operations["checkout_updateCheckout"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/billing-address": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add Checkout Billing Address
         * @description Adds a billing address to an existing checkout.
         *
         *     **Required Fields**
         *     * email
         *     * country_code
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        post: operations["billingAddress_addCheckoutBillingAddress"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/billing-address/{addressId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update Checkout Billing Address
         * @description Updates an existing billing address on a checkout.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        put: operations["billingAddress_updateCheckoutBillingAddress"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/consignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add Consignment to Checkout
         * @description Adds a new consignment to a checkout.
         *
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         *
         *     For more information about working with consignments, see [Checkout consignment](/developer/docs/admin/checkout-and-cart/custom-checkouts/consignments).
         *
         *     Though the only required `address` properties to create a consignment are `email` and `country_code`, to successfully [create an order](/developer/api-reference/rest/admin/management/checkouts/orders/create-order) the `address` requires the following properties:
         *     * `first_name`
         *     * `last_name`
         *     * `address1`
         *     * `city`
         *     * `country`
         *     * `email`
         *     * `country_code`
         *
         *     Depending on the country, the following `address` properties may also be required:
         *
         *     * `postal_code`
         *     * `state_or_province`
         */
        post: operations["consignments_addCheckoutConsignment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/consignments/{consignmentId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update Checkout Consignment
         * @description Updates an existing consignment. The address, line item IDs, and shipping option ID can be updated using this endpoint.
         *
         *     Use a separate `PUT` request to update the shipping option IDs if you also want to update the address and line item IDs.
         *
         *     To add new shipping options, complete the following steps:
         *     * Use the [Add Consignment to Checkout](/developer/api-reference/rest/admin/management/checkouts/consignments/add-checkout-consignment) endpoint to add a new [consignment] to a checkout.
         *     * Assign a shipping option to the new consignment by sending a `PUT` request to update the consignment's `shipping_option_id` with a returned value from `data.consignments[N].available_shipping_option[N].id` obtained in the [Add Consignment to Checkout](/developer/api-reference/rest/admin/management/checkouts/consignments/add-checkout-consignment) endpoint.
         *
         *     To update an existing address and line item IDs, assign a new address and line item IDs by sending a `PUT` request.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         *
         *
         *     2. Assign a shipping option to the new consignment by sending a `PUT` request to update the consignment's `shipping_option_id` with a returned value from `data.consignments[N].available_shipping_option[N].id` obtained in Step One.
         */
        put: operations["consignments_updateCheckoutConsignment"];
        post?: never;
        /**
         * Delete Checkout Consignment
         * @description Removes an existing consignment from a checkout.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        delete: operations["consignments_deleteCheckoutConsignment"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/coupons": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add Coupon to Checkout
         * @description Adds a coupon code to a checkout.
         *
         *     You can use multiple coupons by using this endpoint to apply one coupon at a time on your storefront. Ensure you enable the [Promotion Settings](https://support.bigcommerce.com/s/article/Store-Settings?language=en_US#promotion) in your control panel to allow for multiple coupons per order.
         *
         *     You cannot add a coupon when an item-level manual discount is already applied. The API returns a `422` response with the message "Coupon `{coupon_code}` cannot be applied in combination with item level manual discount."
         *
         *     **Required Fields**
         *     * coupon_code
         *
         *     **Limits**
         *     * Coupon codes have a 50-character limit.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        post: operations["coupons_addCheckoutCoupon"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/coupons/{couponCode}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete Checkout Coupon
         * @description Deletes a coupon code from a checkout.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        delete: operations["coupons_deleteCheckoutCoupon"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/discounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add Discount to Checkout
         * @description Adds or replaces manual discounts on an existing checkout.
         *
         *     Each request sets the checkout's complete manual-discount state. The request is not additive: manual discounts from an earlier request that you omit from the new payload are removed. This endpoint does not remove coupons or automatic promotions.
         *
         *     Use the request body to apply:
         *     * An order-level manual discount with `cart.discounts[].discounted_amount`. BigCommerce distributes the discount across line items based on each item's value.
         *     * An item-level manual discount with `cart.line_items[].id` and `cart.line_items[].discounted_amount`.
         *     * Order-level and item-level manual discounts together by including both arrays in the same request.
         *
         *     Manual discounts interact with coupons and automatic promotions as follows:
         *
         *     | Manual discount level | Coupon or automatic promotion level | Behavior |
         *     | --- | --- | --- |
         *     | Order | Order or item | The discounts stack. The result is fully additive and does not depend on which discount is applied first. |
         *     | Item | Order or item | The discounts are mutually exclusive, and the first-applied discount remains. A conflicting manual-discount request is rejected, a coupon request returns a `422` response, and an automatic promotion does not apply. |
         *
         *     If an item-level manual discount is already applied, adding a coupon returns a `422` response with the message "Coupon `{coupon_code}` cannot be applied in combination with item level manual discount." An eligible automatic promotion does not apply while an item-level manual discount exists.
         *
         *     The required field is `discounted_amount` at the order level, item level, or both.
         *
         *     To prevent lost updates from concurrent requests, include the optional `version` field in the request payload. If the provided version does not match the server's cart version, the API returns a conflict error.
         */
        post: operations["discounts_addCheckoutDiscount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/fees": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update Order Level Fees in Checkout
         * @description Updates order level fees in a checkout.
         *     > We do not support partial updates, so please send the total entity values for each fee to be updated.
         */
        put: operations["fees_CheckoutsFeesByCheckoutIdPut"];
        /**
         * Add Order Level Fees to Checkout
         * @description Adds order level fees to a checkout.
         *
         *     Limits:
         *       - Maximum of 5 fees per checkout.
         */
        post: operations["fees_CheckoutsFeesByCheckoutIdPost"];
        /**
         * Delete Order Level Fees from Checkout
         * @description Delete fees from a checkout.
         *
         *     > #### Note
         *     > * The `Try It` feature is not currently supported for this endpoint.
         */
        delete: operations["fees_CheckoutsFeesByCheckoutIdDelete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Order
         * @description Creates an order.
         *
         *     ## Usage notes
         *     * Orders created will be set to incomplete order status.
         *     * You can create as many orders from the same order (cart) as you want.
         *     * Order duplication copies the existing order, assigns a new order number, and sets the new order status to `incomplete`.
         *     * Once the order is paid, the cart is deleted.
         *     * Cart deletion occurs if you are using BigCommerce to accept payments on orders.
         */
        post: operations["orders_createOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Checkout Settings
         * @description Returns the store-level checkout settings, including checkout type, guest checkout rules, privacy policy consent, order terms and conditions, and custom checkout script and style overrides.
         *
         *     A channel can override most of these settings. See [Get Channel-Specific Checkout Settings](/developer/api-reference/rest/admin/management/checkouts/settings/get-channel-checkout-settings).
         */
        get: operations["settings_getCheckoutSettings"];
        /**
         * Update Checkout Settings
         * @description Updates the store-level checkout settings. Settings you omit remain unchanged.
         *
         *     To install a custom checkout, send `checkout_type: custom` with a non-empty `custom_checkout_script_url`. To return to Optimized One-Page Checkout, send an empty string for `custom_checkout_script_url` and `custom_order_confirmation_script_url`. Sending a non-empty script URL while `checkout_type` is `optimized` returns a 422.
         *
         *     When `is_order_terms_and_conditions_enabled` is `true`, include `order_terms_and_conditions_type` and the matching `order_terms_and_conditions_link` or `order_terms_and_conditions_textarea`.
         */
        put: operations["settings_updateCheckoutSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/settings/channels/{channelId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel-Specific Checkout Settings
         * @description Returns the checkout settings for a given channel (storefront) by channelId.
         *
         *     Each field is `null` when the channel has no override for it. In that case, the store-level value from [Get Checkout Settings](/developer/api-reference/rest/admin/management/checkouts/settings/get-checkout-settings) applies.
         */
        get: operations["settings_get-channel-checkout-settings"];
        /**
         * Update Channel-Specific Checkout Settings
         * @description Updates the checkout settings for a given channel (storefront) by channelId.
         *
         *     This endpoint updates every setting included in the request body. Settings you omit remain unchanged. Send `null` for a setting to remove the channel override so the channel uses the store-level value again.
         */
        put: operations["settings_put-channel-checkout-settings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/{checkoutId}/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Checkout Token
         * @description Use the checkout token to display a confirmation page for a guest shopper.
         *     **Usage Notes** * The response from performing this POST request is a checkout token. * The checkout token is a single-use token that is not order-dependent. You cannot create this token after finalizing an order. * After completing the order, you can redirect the shopper to /order-confirmation/{orderId}?t={checkoutToken}. * After token validation, the /order-confirmation/{orderId} page displays. * The `ORDER_TOKEN` should match the order or the logged-in customer can access the order.
         */
        post: operations["token_createCheckoutToken"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * CheckoutsCheckoutIdGetParametersIncludeSchemaItems
         * @enum {string}
         */
        CheckoutsCheckoutIdGetParametersIncludeSchemaItems: "cart.line_items.physical_items.options" | "cart.line_items.digital_items.options" | "cart.line_items.physical_items.stock_position" | "cart.line_items.digital_items.stock_position" | "consignments.available_shipping_options" | "promotions.banners";
        /** CheckoutCartCurrency */
        CheckoutCartCurrency: {
            /** @description ISO-4217 currency code. (See: https://www.iso.org/iso-4217-currency-codes.html.) */
            code?: string;
        };
        /** CheckoutCartCouponsItems */
        CheckoutCartCouponsItems: {
            /** @description The coupon code. */
            code: string;
            /** @description The coupon ID. */
            id?: number;
            /** @description Key name to identify the type of coupon. */
            coupon_type?: string;
            /** @description The discounted amount applied within a given context. */
            discounted_amount?: number;
            /** @description The display name of the coupon. */
            display_name?: string;
        };
        /** CheckoutCartDiscountsItems */
        CheckoutCartDiscountsItems: {
            /** @description ID of the applied discount. */
            id?: string;
            /**
             * Format: double
             * @description The discounted amount applied within a given context.
             */
            discounted_amount?: number;
        };
        /**
         * CheckoutCartLineItemsPhysicalItemsItemsDiscountsItemsId
         * @description The string value is always equal to "manual-discount" regardless of the input.
         */
        CheckoutCartLineItemsPhysicalItemsItemsDiscountsItemsId: string | number;
        /** CheckoutCartLineItemsPhysicalItemsItemsDiscountsItems */
        CheckoutCartLineItemsPhysicalItemsItemsDiscountsItems: {
            /** @description The string value is always equal to "manual-discount" regardless of the input. */
            id?: components["schemas"]["CheckoutCartLineItemsPhysicalItemsItemsDiscountsItemsId"];
            /**
             * Format: double
             * @description The discounted amount applied within a given context.
             */
            discounted_amount?: number;
        };
        /** CheckoutCartLineItemsPhysicalItemsItemsGiftWrapping */
        CheckoutCartLineItemsPhysicalItemsItemsGiftWrapping: {
            name?: string;
            message?: string;
            /** Format: double */
            amount?: number;
            /** Format: double */
            amount_as_integer?: number;
        };
        /**
         * CheckoutCartLineItemsPhysicalItemsItemsStockPosition
         * @description Backorder and stock availability details for this line item. Only returned when explicitly requested via `include=cart.line_items.physical_items.stock_position` (or the `digital_items` equivalent) — not included by default.
         */
        CheckoutCartLineItemsPhysicalItemsItemsStockPosition: {
            /** @description Number of units currently in stock and available to fulfill this line item without backordering. */
            quantity_on_hand?: number;
            /** @description Number of units from this line item that are fulfilled via backorder. */
            quantity_backordered?: number;
            /** @description Number of units from this line item that are out of stock and unavailable for backorder. */
            quantity_out_of_stock?: number;
            /** @description Backorder messaging shown to the customer for this line item. `null` if no backorder message applies. */
            backorder_message?: string | null;
        };
        /** CheckoutCartLineItemsPhysicalItemsItems */
        CheckoutCartLineItemsPhysicalItemsItems: {
            /** Format: double */
            quantity: number;
            /** @description The line-item ID. */
            id?: string;
            /** Format: double */
            variant_id?: number;
            /** Format: double */
            product_id?: number;
            sku?: string;
            /** @description The product name of the item. */
            name?: string;
            /** @description The product URL. */
            url?: string;
            is_taxable?: boolean;
            image_url?: string;
            discounts?: components["schemas"]["CheckoutCartLineItemsPhysicalItemsItemsDiscountsItems"][];
            /**
             * Format: double
             * @description The total value of all discounts applied to this item.
             */
            discount_amount?: number;
            /**
             * Format: double
             * @description The total value of all coupons applied to this item.
             */
            coupon_amount?: number;
            /**
             * Format: double
             * @description An item’s original price is the same as the default price of the product configured in the admin panel.
             */
            original_price?: number;
            /**
             * Format: double
             * @description The net item price before discounts and coupons are applied. BigCommerce derives an item’s list price from the product default price or, if applicable, the sale price configured in the admin panel.
             */
            list_price?: number;
            /**
             * Format: double
             * @description Price of the item after all discounts are applied. (The final price before tax calculation.)
             */
            sale_price?: number;
            /**
             * Format: double
             * @description List price of the item multiplied by the quantity.
             */
            extended_list_price?: number;
            /**
             * Format: double
             * @description Sale price of the item multiplied by the quantity.
             */
            extended_sale_price?: number;
            /**
             * Format: double
             * @description The price of a single product used for strike-through.
             */
            comparison_price?: number;
            /**
             * Format: double
             * @description The price of a line item (product * quantity) used for strike-through.
             */
            extended_comparison_price?: number;
            is_require_shipping?: boolean;
            is_mutable?: boolean;
            /** @description Whether or not a promotion added an additional item. */
            added_by_promotion?: boolean;
            /** Format: double */
            parent_id?: number | null;
            gift_wrapping?: components["schemas"]["CheckoutCartLineItemsPhysicalItemsItemsGiftWrapping"] | null;
            /** @description Backorder and stock availability details for this line item. Only returned when explicitly requested via `include=cart.line_items.physical_items.stock_position` (or the `digital_items` equivalent) — not included by default. */
            stock_position?: components["schemas"]["CheckoutCartLineItemsPhysicalItemsItemsStockPosition"];
        };
        /** CheckoutCartLineItemsDigitalItemsItemsDiscountsItems */
        CheckoutCartLineItemsDigitalItemsItemsDiscountsItems: {
            /**
             * Format: double
             * @description ID of the applied discount.
             */
            id?: string;
            /**
             * Format: double
             * @description The discounted amount applied within a given context.
             */
            discounted_amount?: number;
        };
        /** CheckoutCartLineItemsDigitalItemsItems */
        CheckoutCartLineItemsDigitalItemsItems: {
            /** Format: double */
            quantity: number;
            /** @description The line-item ID. */
            id?: string;
            /** Format: double */
            variant_id?: number;
            /** Format: double */
            parent_id?: number | null;
            /** Format: double */
            product_id?: number;
            sku?: string;
            /** @description The product name of the item. */
            name?: string;
            /** @description The product URL. */
            url?: string;
            is_mutable?: boolean;
            is_require_shipping?: boolean;
            /** @description Whether or not a promotion added an additional item. */
            added_by_promotion?: boolean;
            is_taxable?: boolean;
            image_url?: string;
            discounts?: components["schemas"]["CheckoutCartLineItemsDigitalItemsItemsDiscountsItems"][];
            /**
             * Format: double
             * @description The total value of all discounts applied to this item.
             */
            discount_amount?: number;
            /**
             * Format: double
             * @description The total value of all coupons applied to this item.
             */
            coupon_amount?: number;
            /**
             * Format: double
             * @description An item’s original price is the same as the product default price in the admin panel.
             */
            original_price?: number;
            /**
             * Format: double
             * @description The net item price before discounts and coupons are applied. BigCommerce derives an item’s list price from the product default price or, if applicable, the sale price configured in the admin panel.
             */
            list_price?: number;
            /**
             * Format: double
             * @description Price of the item after all discounts are applied. (The final price before tax calculation.)
             */
            sale_price?: number;
            /**
             * Format: double
             * @description List price of the item multiplied by the quantity.
             */
            extended_list_price?: number;
            /**
             * Format: double
             * @description Sale price of the item multiplied by the quantity.
             */
            extended_sale_price?: number;
            /**
             * Format: double
             * @description The price of a single product used for strike-through.
             */
            comparison_price?: number;
            /**
             * Format: double
             * @description The price of a line item (product * quantity) used for strike-through.
             */
            extended_comparison_price?: number;
        };
        /** CheckoutCartLineItemsGiftCertificatesItemsSender */
        CheckoutCartLineItemsGiftCertificatesItemsSender: {
            name?: string;
            email?: string;
        };
        /** CheckoutCartLineItemsGiftCertificatesItemsRecipient */
        CheckoutCartLineItemsGiftCertificatesItemsRecipient: {
            name?: string;
            email?: string;
        };
        /** CheckoutCartLineItemsGiftCertificatesItems */
        CheckoutCartLineItemsGiftCertificatesItems: {
            /** @description Currently supports `Birthday`, `Boy`, `Celebration`, `Christmas`, `General`, and `Girl`. */
            theme: string;
            /**
             * Format: double
             * @description Value must be between 1.00 and 1,000.00 in the store’s default currency.
             */
            amount: number;
            sender: components["schemas"]["CheckoutCartLineItemsGiftCertificatesItemsSender"];
            recipient: components["schemas"]["CheckoutCartLineItemsGiftCertificatesItemsRecipient"];
            id?: string;
            /** @description GiftCertificate-provided name that will appear in the control panel. */
            name?: string;
            taxable?: boolean;
            /** @description Limited to 200 characters. */
            message?: string;
        };
        /** CheckoutCartLineItemsCustomItemsItems */
        CheckoutCartLineItemsCustomItemsItems: {
            /** Format: double */
            quantity: number;
            id?: string;
            /** Format: double */
            extended_list_price?: number;
            /** Format: double */
            list_price?: number;
            sku?: string;
            name?: string;
            image_url?: string;
        };
        /** CheckoutCartLineItems */
        CheckoutCartLineItems: {
            physical_items: components["schemas"]["CheckoutCartLineItemsPhysicalItemsItems"][];
            digital_items: components["schemas"]["CheckoutCartLineItemsDigitalItemsItems"][];
            gift_certificates: components["schemas"]["CheckoutCartLineItemsGiftCertificatesItems"][];
            custom_items?: components["schemas"]["CheckoutCartLineItemsCustomItemsItems"][];
        };
        /** CheckoutCart */
        CheckoutCart: {
            /**
             * Format: uuid
             * @description Cart ID, provided after creating a cart with a POST request.
             */
            id?: string;
            /** @description ID of the customer to which the cart belongs. */
            customer_id?: number;
            /** @description The email address of the cart. This is the same email address that is used in the billing address. */
            email?: string;
            currency?: components["schemas"]["CheckoutCartCurrency"];
            /** @description Indicates whether product prices are shown inclusive of sales tax. */
            tax_included?: boolean;
            /**
             * Format: double
             * @description Sum of cart line-item amounts before cart-level discounts, coupons, or taxes are applied.
             */
            base_amount?: number;
            /**
             * Format: double
             * @description ID of channel
             */
            channel_id?: number;
            /**
             * Format: double
             * @description The amount includes order-level automatic promotions plus manual discounts and excludes coupon and product-based discounts.
             */
            discount_amount?: number;
            /**
             * Format: double
             * @description Sum of cart line-item amounts minus cart-level discounts and coupons including tax.
             */
            cart_amount_inc_tax?: number;
            /**
             * Format: double
             * @description Sum of cart line-item amounts minus cart-level discounts and coupons excluding tax.
             */
            cart_amount_ex_tax?: number;
            coupons?: components["schemas"]["CheckoutCartCouponsItems"][];
            discounts?: components["schemas"]["CheckoutCartDiscountsItems"][];
            line_items?: components["schemas"]["CheckoutCartLineItems"];
            /** @description Time when the cart was created. */
            created_time?: string;
            /** @description Time when the cart was last updated. */
            updated_time?: string;
        };
        /** CheckoutBillingAddressCustomFieldsItems */
        CheckoutBillingAddressCustomFieldsItems: {
            field_id?: string;
            /** @description This can also be an array for fields that need to support a list of values (e.g., a set of check boxes.) */
            field_value?: string;
        };
        /** CheckoutBillingAddress */
        CheckoutBillingAddress: {
            first_name?: string;
            last_name?: string;
            email?: string;
            company?: string;
            address1?: string;
            address2?: string;
            city?: string;
            /** @description Represents state or province. */
            state_or_province?: string;
            state_or_province_code?: string;
            country_code?: string;
            postal_code?: string;
            phone?: string;
            custom_fields?: components["schemas"]["CheckoutBillingAddressCustomFieldsItems"][];
            id?: string;
        };
        /** CheckoutConsignmentsItemsShippingAddress */
        CheckoutConsignmentsItemsShippingAddress: Record<string, unknown>;
        /** CheckoutConsignmentsItemsAddressCustomFieldsItems */
        CheckoutConsignmentsItemsAddressCustomFieldsItems: {
            field_id?: string;
            /** @description This can also be an array for fields that need to support a list of values (e.g., a set of check boxes.) */
            field_value?: string;
        };
        /** CheckoutConsignmentsItemsAddress */
        CheckoutConsignmentsItemsAddress: {
            first_name?: string;
            last_name?: string;
            email: string;
            company?: string;
            address1?: string;
            address2?: string;
            city?: string;
            /** @description Represents state or province. */
            state_or_province?: string;
            state_or_province_code?: string;
            country_code: string;
            postal_code?: string;
            phone?: string;
            custom_fields?: components["schemas"]["CheckoutConsignmentsItemsAddressCustomFieldsItems"][];
            id?: string;
        };
        /** CheckoutConsignmentsItemsAvailableShippingOptionsItems */
        CheckoutConsignmentsItemsAvailableShippingOptionsItems: {
            description?: string;
            id?: string;
            /** @description Specifies the type of shipping option, such as flat rate, UPS, etc. */
            type?: string;
            image_url?: string;
            /** Format: double */
            cost?: number;
            /** @description An estimate of the arrival time. */
            transit_time?: string;
            /** @description Read-only field that is used for the Shipping Provider API. */
            additional_description?: string;
        };
        /** CheckoutConsignmentsItemsSelectedShippingOption */
        CheckoutConsignmentsItemsSelectedShippingOption: {
            description?: string;
            id?: string;
            /** @description Specifies the type of shipping option, such as flat rate, UPS, etc. */
            type?: string;
            image_url?: string;
            /** Format: double */
            cost?: number;
            /** @description An estimate of the arrival time. */
            transit_time?: string;
            /** @description Read-only field that is used for the Shipping Provider API. */
            additional_description?: string;
        };
        /** CheckoutConsignmentsItemsCouponDiscountsItems */
        CheckoutConsignmentsItemsCouponDiscountsItems: {
            /** @description Coupon code through which this discount was applied. */
            code?: string;
            /** Format: double */
            amount?: number;
        };
        /** CheckoutConsignmentsItemsDiscountsItems */
        CheckoutConsignmentsItemsDiscountsItems: {
            /** @description Discount rule ID that applied this discount. */
            id?: number;
        };
        /** PickupOption */
        PickupOption: {
            pickup_method_id?: number;
        };
        /**
         * CheckoutConsignmentsItems
         * @description This allows the use of multiple addresses. When there is only one address, this array will contain only one value, with all the items.
         */
        CheckoutConsignmentsItems: {
            id?: string;
            shippingAddress?: components["schemas"]["CheckoutConsignmentsItemsShippingAddress"];
            address?: components["schemas"]["CheckoutConsignmentsItemsAddress"];
            /** @description This is available only when "include=consignments.available_shipping_options" is presented in the URL. */
            available_shipping_options?: components["schemas"]["CheckoutConsignmentsItemsAvailableShippingOptionsItems"][];
            selected_shipping_option?: components["schemas"]["CheckoutConsignmentsItemsSelectedShippingOption"];
            /** @description List of consignment discounts applied through coupons. */
            coupon_discounts?: components["schemas"]["CheckoutConsignmentsItemsCouponDiscountsItems"][];
            /** @description List of consignment discounts applied through cart-level discounts. */
            discounts?: components["schemas"]["CheckoutConsignmentsItemsDiscountsItems"][];
            /**
             * Format: double
             * @description The shipping cost for this consignment including tax.
             */
            shipping_cost_inc_tax?: number;
            /**
             * Format: double
             * @description The shipping cost for this consignment excluding tax.
             */
            shipping_cost_ex_tax?: number;
            /**
             * Format: double
             * @description The handling cost of shipping for this consignment including tax.
             */
            handling_cost_inc_tax?: number;
            /**
             * Format: double
             * @description The handling cost of shipping for this consignment excluding tax.
             */
            handling_cost_ex_tax?: number;
            /** @description Array lists only one line item. To display multiple `line_item_ids`, perform a `POST` request to add consignments to the checkout using the same address. */
            line_item_ids?: string[];
            selected_pickup_option?: components["schemas"]["PickupOption"];
        };
        /** CheckoutTaxesItems */
        CheckoutTaxesItems: {
            /** @description Name of the tax. */
            name?: string;
            /** Format: double */
            amount?: number;
        };
        /** AppliedCoupon */
        AppliedCoupon: {
            /** @description The coupon code. */
            code: string;
            /** @description The coupon ID. */
            id?: number;
            /** @description Key name to identify the type of coupon. */
            coupon_type?: string;
            /** @description The display name of the coupon. */
            display_name?: string;
            /** @description The discounted amount applied within a given context. */
            discounted_amount?: number;
        };
        /**
         * CheckoutFeeType
         * @description The type of the fee.
         * @enum {string}
         */
        CheckoutFeeType: "custom_fee";
        /** CheckoutFee */
        CheckoutFee: {
            /**
             * Format: uuid
             * @description The fee ID.
             */
            id?: string;
            /** @description The type of the fee. */
            type?: components["schemas"]["CheckoutFeeType"];
            /** @description Name of the fee. */
            name?: string;
            /** @description Display name of the fee targeting customers/shoppers. */
            display_name?: string;
            /**
             * Format: double
             * @description Cost of the fee including tax.
             */
            cost_inc_tax?: number;
            /**
             * Format: double
             * @description Cost of the fee excluding tax.
             */
            cost_ex_tax?: number;
            /** @description The source of the request. */
            source?: string;
            /** @description The tax class ID. */
            tax_class_id?: number | null;
        };
        /** CheckoutPromotionsItemsBannersItems */
        CheckoutPromotionsItemsBannersItems: {
            /** @description ID of the promotion. */
            id?: string;
            /** @description Type of the banner. */
            type?: string;
            /** @description An array of the locations where the banner will display. */
            page?: string[];
            /** @description Text of the banner. */
            text?: string;
        };
        /** CheckoutPromotionsItems */
        CheckoutPromotionsItems: {
            banners?: components["schemas"]["CheckoutPromotionsItemsBannersItems"][];
        };
        /** Checkout */
        Checkout: {
            /** Format: uuid */
            id?: string;
            cart?: components["schemas"]["CheckoutCart"];
            billing_address?: components["schemas"]["CheckoutBillingAddress"];
            consignments?: components["schemas"]["CheckoutConsignmentsItems"][];
            taxes?: components["schemas"]["CheckoutTaxesItems"][];
            /** @description Coupons applied at checkout level. */
            coupons?: components["schemas"]["AppliedCoupon"][];
            /** @description Fees applied at the checkout level. */
            fees?: components["schemas"]["CheckoutFee"][];
            order_id?: string | null;
            /**
             * Format: double
             * @description Shipping cost before any discounts are applied including tax.
             */
            shipping_cost_total_inc_tax?: number;
            /**
             * Format: double
             * @description Shipping cost before any discounts are applied excluding tax.
             */
            shipping_cost_total_ex_tax?: number;
            /**
             * Format: double
             * @description Handling cost for all consignments including tax.
             */
            handling_cost_total_inc_tax?: number;
            /**
             * Format: double
             * @description Handling cost for all consignments excluding tax.
             */
            handling_cost_total_ex_tax?: number;
            /** Format: double */
            tax_total?: number;
            /**
             * Format: double
             * @description Subtotal of the checkout before applying item-level discounts including tax.
             */
            subtotal_inc_tax?: number;
            /**
             * Format: double
             * @description Subtotal of the checkout before applying item-level discounts excluding tax.
             */
            subtotal_ex_tax?: number;
            /**
             * Format: double
             * @description The total payable amount, before applying any store credit or a gift certificate.
             */
            grand_total?: number;
            /** @description Time when the cart was created. */
            created_time?: string;
            /** @description Time when the cart was last updated. */
            updated_time?: string;
            /** @description Shopper's message provided as details for the order to be created from this checkout. */
            customer_message?: string;
            promotions?: components["schemas"]["CheckoutPromotionsItems"][];
            /** @description The current version of the checkout increments with each successful update. You can use it to enable optimistic concurrency control for subsequent updates. */
            version?: number;
        };
        /**
         * MetaOpen
         * @description Response metadata.
         */
        MetaOpen: Record<string, unknown>;
        /** Checkout_getCheckout_Response_200 */
        Checkout_getCheckout_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** CheckoutsCheckoutIdGetResponsesContentApplicationJsonSchemaErrorsItems */
        CheckoutsCheckoutIdGetResponsesContentApplicationJsonSchemaErrorsItems: {
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** GetCheckoutRequestNotFoundError */
        GetCheckoutRequestNotFoundError: {
            errors?: components["schemas"]["CheckoutsCheckoutIdGetResponsesContentApplicationJsonSchemaErrorsItems"][];
        };
        /** Checkout_Put */
        Checkout_Put: {
            customer_message: string;
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Checkout_updateCheckout_Response_200 */
        Checkout_updateCheckout_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** UpdateCheckoutRequestConflictError */
        UpdateCheckoutRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** AddressPropertiesCustomFieldsItems */
        AddressPropertiesCustomFieldsItems: {
            field_id?: string;
            /** @description This can also be an array for fields that need to support a list of values (e.g., a set of check boxes.) */
            field_value?: string;
        };
        /** AddressProperties */
        AddressProperties: {
            first_name?: string;
            last_name?: string;
            email: string;
            company?: string;
            address1?: string;
            address2?: string;
            city?: string;
            /** @description Represents state or province. */
            state_or_province?: string;
            state_or_province_code?: string;
            country_code: string;
            postal_code?: string;
            phone?: string;
            /** @description You can retrieve custom fields from the [Get Form Fields](/developer/api-reference/rest/storefront/form-fields/get-form-fields) endpoint. */
            custom_fields?: components["schemas"]["AddressPropertiesCustomFieldsItems"][];
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Billing Address_addCheckoutBillingAddress_Response_200 */
        Billing_Address_addCheckoutBillingAddress_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** AddCheckoutBillingAddressRequestConflictError */
        AddCheckoutBillingAddressRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** Billing Address_updateCheckoutBillingAddress_Response_200 */
        Billing_Address_updateCheckoutBillingAddress_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** UpdateCheckoutBillingAddressRequestConflictError */
        UpdateCheckoutBillingAddressRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /**
         * CheckoutsCheckoutIdConsignmentsPostParametersInclude
         * @enum {string}
         */
        CheckoutsCheckoutIdConsignmentsPostParametersInclude: "consignments.available_shipping_options";
        /** CreateConsignmentRequestItemsAddressCustomFieldsItems */
        CreateConsignmentRequestItemsAddressCustomFieldsItems: {
            /** @description You must provide the form field ID value as the `field_id`. */
            field_id: string;
            /** @description This can also be an array for fields that need to support a list of values (e.g., a set of check boxes.) */
            field_value?: string;
        };
        /** CreateConsignmentRequestItemsAddress */
        CreateConsignmentRequestItemsAddress: {
            first_name?: string;
            last_name?: string;
            email: string;
            company?: string;
            address1?: string;
            address2?: string;
            city?: string;
            /** @description Represents state or province. */
            state_or_province: string;
            state_or_province_code?: string;
            country_code: string;
            postal_code: string;
            phone?: string;
            /** @description You can retrieve custom fields from the [Get Form Fields](/developer/api-reference/rest/storefront/form-fields/get-form-fields) endpoint. */
            custom_fields?: components["schemas"]["CreateConsignmentRequestItemsAddressCustomFieldsItems"][];
        };
        /** CreateConsignmentRequestItemsLineItemsItems */
        CreateConsignmentRequestItemsLineItemsItems: {
            /** @description Corresponds to `line_items.physical_items[N].id` value from `GET`checkout response. */
            item_id: string;
            quantity: number;
        };
        /**
         * CreateConsignmentRequestItemsPickupOption
         * @description Assigns a pickup consignment. Note: You cannot assign a shipping method with a pickup consignment.
         */
        CreateConsignmentRequestItemsPickupOption: {
            pickup_method_id?: number;
        };
        /** CreateConsignmentRequestItems */
        CreateConsignmentRequestItems: {
            address?: components["schemas"]["CreateConsignmentRequestItemsAddress"];
            line_items?: components["schemas"]["CreateConsignmentRequestItemsLineItemsItems"][];
            /** @description Assigns a pickup consignment. Note: You cannot assign a shipping method with a pickup consignment. */
            pickup_option?: components["schemas"]["CreateConsignmentRequestItemsPickupOption"];
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** CreateConsignmentRequest */
        CreateConsignmentRequest: components["schemas"]["CreateConsignmentRequestItems"][];
        /** Consignments_addCheckoutConsignment_Response_200 */
        Consignments_addCheckoutConsignment_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** AddCheckoutConsignmentRequestConflictError */
        AddCheckoutConsignmentRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /**
         * CheckoutsCheckoutIdConsignmentsConsignmentIdPutParametersInclude
         * @enum {string}
         */
        CheckoutsCheckoutIdConsignmentsConsignmentIdPutParametersInclude: "consignments.available_shipping_options";
        /** UpdateConsignmentRequestAddressCustomFieldsItems */
        UpdateConsignmentRequestAddressCustomFieldsItems: {
            field_id?: string;
            /** @description This can also be an array for fields that need to support a list of values (e.g., a set of check boxes.) */
            field_value?: string;
        };
        /** UpdateConsignmentRequestAddress */
        UpdateConsignmentRequestAddress: {
            first_name?: string;
            last_name?: string;
            email: string;
            company?: string;
            address1?: string;
            address2?: string;
            city?: string;
            /** @description Represents state or province. */
            state_or_province?: string;
            state_or_province_code?: string;
            country_code: string;
            postal_code?: string;
            phone?: string;
            custom_fields?: components["schemas"]["UpdateConsignmentRequestAddressCustomFieldsItems"][];
        };
        /** UpdateConsignmentRequestLineItemsItems */
        UpdateConsignmentRequestLineItemsItems: {
            /** @description Corresponds to `line_items.physical_items[N].id` value from `GET`checkout response. */
            item_id: string;
            quantity: number;
        };
        /** UpdateConsignmentRequestPickupOption */
        UpdateConsignmentRequestPickupOption: {
            pickup_method_id?: number;
        };
        /** UpdateConsignmentRequestCustomShipping */
        UpdateConsignmentRequestCustomShipping: {
            /** Format: double */
            price?: number;
            description?: string;
        };
        /**
         * UpdateConsignmentRequest
         * @description One or more of these three fields are mandatory. `address` and `line_items` can be updated in one request. `shipping_option_id` has to be updated in a separate request because changing the address or line items can invalidate the previously available shipping options.
         */
        UpdateConsignmentRequest: {
            address?: components["schemas"]["UpdateConsignmentRequestAddress"];
            line_items?: components["schemas"]["UpdateConsignmentRequestLineItemsItems"][];
            shipping_option_id?: string;
            pickup_option?: components["schemas"]["UpdateConsignmentRequestPickupOption"];
            custom_shipping?: components["schemas"]["UpdateConsignmentRequestCustomShipping"];
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Consignments_updateCheckoutConsignment_Response_200 */
        Consignments_updateCheckoutConsignment_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** UpdateCheckoutConsignmentRequestConflictError */
        UpdateCheckoutConsignmentRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** DeleteConsignmentRequest */
        DeleteConsignmentRequest: {
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Consignments_deleteCheckoutConsignment_Response_200 */
        Consignments_deleteCheckoutConsignment_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** CouponCodeRequest */
        CouponCodeRequest: {
            /** @description Coupon codes have a 50-character limit. */
            coupon_code?: string;
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Coupons_addCheckoutCoupon_Response_200 */
        Coupons_addCheckoutCoupon_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** AddCheckoutCouponRequestConflictError */
        AddCheckoutCouponRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** DeleteCouponCodeRequest */
        DeleteCouponCodeRequest: {
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Coupons_deleteCheckoutCoupon_Response_200 */
        Coupons_deleteCheckoutCoupon_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** DeleteCheckoutCouponRequestConflictError */
        DeleteCheckoutCouponRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCartDiscountsItems */
        CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCartDiscountsItems: {
            /** Format: double */
            discounted_amount: number;
        };
        /** CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCartLineItemsItems */
        CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCartLineItemsItems: {
            id?: string;
            /** Format: double */
            discounted_amount?: number;
        };
        /**
         * CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCart
         * @description The complete manual-discount state to apply to the checkout.
         */
        CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCart: {
            /** @description Order-level manual discounts. Any previously applied manual discounts omitted from this request are removed. */
            discounts?: components["schemas"]["CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCartDiscountsItems"][];
            /** @description Item-level manual discounts. Any previously applied manual discounts omitted from this request are removed. */
            line_items?: components["schemas"]["CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCartLineItemsItems"][];
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Discounts_addCheckoutDiscount_Response_200 */
        Discounts_addCheckoutDiscount_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** AddCheckoutDiscountRequestConflictError */
        AddCheckoutDiscountRequestConflictError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /**
         * BaseFeeType
         * @description The type of the fee.
         * @enum {string}
         */
        BaseFeeType: "custom_fee";
        /** BaseFee */
        BaseFee: {
            /** @description The type of the fee. */
            type: components["schemas"]["BaseFeeType"];
            /** @description The name of the fee. */
            name: string;
            /** @description The display name of the fee targeting customers/shoppers. */
            display_name: string;
            /**
             * Format: double
             * @description The cost of the fee.
             */
            cost: number;
            /** @description The source of the request. */
            source: string;
            /** @description The tax class ID applied to this fee (you can retrieve the tax class ID from our management API - v2/tax_classes). If the tax class is not provided or is null, the tax class set in the control panel is applied. */
            tax_class_id?: number;
        };
        /** AddFeesRequest */
        AddFeesRequest: {
            /** @description The fees to be added to a checkout. */
            fees: components["schemas"]["BaseFee"][];
        };
        /** Fees_CheckoutsFeesByCheckoutIdPost_Response_200 */
        Fees_CheckoutsFeesByCheckoutIdPost_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * FeeWithIdType
         * @description The type of the fee.
         * @enum {string}
         */
        FeeWithIdType: "custom_fee";
        /** FeeWithId */
        FeeWithId: {
            /** @description The type of the fee. */
            type: components["schemas"]["FeeWithIdType"];
            /** @description The name of the fee. */
            name: string;
            /** @description The display name of the fee targeting customers/shoppers. */
            display_name: string;
            /**
             * Format: double
             * @description The cost of the fee.
             */
            cost: number;
            /** @description The source of the request. */
            source: string;
            /** @description The tax class ID applied to this fee (you can retrieve the tax class ID from our management API - v2/tax_classes). If the tax class is not provided or is null, the tax class set in the control panel is applied. */
            tax_class_id?: number;
            /** @description ID of the fee. */
            id: string;
        };
        /** UpdateFeesRequest */
        UpdateFeesRequest: {
            /** @description The fees to be updated in a checkout. */
            fees: components["schemas"]["FeeWithId"][];
        };
        /** Fees_CheckoutsFeesByCheckoutIdPut_Response_200 */
        Fees_CheckoutsFeesByCheckoutIdPut_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** DeleteFeesRequest */
        DeleteFeesRequest: {
            /** @description The IDs of the fees to be deleted from a checkout. */
            ids: string[];
        };
        /** Fees_CheckoutsFeesByCheckoutIdDelete_Response_200 */
        Fees_CheckoutsFeesByCheckoutIdDelete_Response_200: {
            data?: components["schemas"]["Checkout"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Order */
        Order: {
            /** @description The order ID. */
            id?: number;
        };
        /** Orders_createOrder_Response_200 */
        Orders_createOrder_Response_200: {
            data?: components["schemas"]["Order"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * CheckoutsSettingsCheckoutType
         * @description The checkout type. `optimized` uses Optimized One-Page Checkout. `custom` loads the script at `custom_checkout_script_url`, which must be set when the type is `custom`. Setting a non-empty `custom_checkout_script_url` while the type is `optimized` returns a 422.
         * @enum {string}
         */
        CheckoutsSettingsCheckoutType: "optimized" | "custom";
        /**
         * CheckoutsSettingsGuestCheckoutType
         * @description How guest shoppers can check out. `guest_checkout` allows guest checkout. `guest_checkout_account` allows guest checkout and creates a customer account when the order completes. `no_guest_checkout` requires shoppers to sign in.
         * @enum {string}
         */
        CheckoutsSettingsGuestCheckoutType: "guest_checkout" | "guest_checkout_account" | "no_guest_checkout";
        /**
         * CheckoutsSettingsGuestCheckoutForExistingAccounts
         * @description How checkout treats a guest whose email matches an existing customer account. `allow_guest` lets them continue as a guest. `require_login` makes them sign in. `encourage_login` prompts them to sign in but lets them continue as a guest. When `guest_checkout_type` is `no_guest_checkout`, the channel-level value is set to `require_login`.
         * @enum {string}
         */
        CheckoutsSettingsGuestCheckoutForExistingAccounts: "allow_guest" | "require_login" | "encourage_login";
        /**
         * CheckoutsSettingsPolicyConsent
         * @description How checkout collects privacy policy consent. `none` does not show a privacy policy. `standard` shows the privacy policy. `express` requires the shopper to actively consent before placing the order.
         * @enum {string}
         */
        CheckoutsSettingsPolicyConsent: "none" | "standard" | "express";
        /**
         * CheckoutsSettingsOrderTermsAndConditionsType
         * @description How the terms and conditions display at checkout. `link` links to the page at `order_terms_and_conditions_link`. `textarea` shows the text in `order_terms_and_conditions_textarea`. Returns an empty string when terms and conditions are not configured.
         * @enum {string}
         */
        CheckoutsSettingsOrderTermsAndConditionsType: "link" | "textarea" | "";
        /**
         * CheckoutsSettings
         * @description The store-level checkout settings.
         */
        CheckoutsSettings: {
            /** @description The checkout type. `optimized` uses Optimized One-Page Checkout. `custom` loads the script at `custom_checkout_script_url`, which must be set when the type is `custom`. Setting a non-empty `custom_checkout_script_url` while the type is `optimized` returns a 422. */
            checkout_type?: components["schemas"]["CheckoutsSettingsCheckoutType"];
            /** @description How guest shoppers can check out. `guest_checkout` allows guest checkout. `guest_checkout_account` allows guest checkout and creates a customer account when the order completes. `no_guest_checkout` requires shoppers to sign in. */
            guest_checkout_type?: components["schemas"]["CheckoutsSettingsGuestCheckoutType"];
            /** @description How checkout treats a guest whose email matches an existing customer account. `allow_guest` lets them continue as a guest. `require_login` makes them sign in. `encourage_login` prompts them to sign in but lets them continue as a guest. When `guest_checkout_type` is `no_guest_checkout`, the channel-level value is set to `require_login`. */
            guest_checkout_for_existing_accounts?: components["schemas"]["CheckoutsSettingsGuestCheckoutForExistingAccounts"];
            /** @description Custom checkout script URL to replace the default checkout. Accepts an `https` URL or a `webdav:` path to a file uploaded with WebDAV. To reset a store to Optimized One-Page Checkout, pass an empty string for `custom_checkout_script_url` and `custom_order_confirmation_script_url`. */
            custom_checkout_script_url?: string;
            /** @description How checkout collects privacy policy consent. `none` does not show a privacy policy. `standard` shows the privacy policy. `express` requires the shopper to actively consent before placing the order. */
            policy_consent?: components["schemas"]["CheckoutsSettingsPolicyConsent"];
            /**
             * Format: email
             * @description The contact email address shown on the order confirmation page.
             */
            order_confirmation_contact_email?: string;
            /** @description Whether the order confirmation page loads the same script as the custom checkout. When `true`, `custom_order_confirmation_script_url` defaults to an empty string. */
            order_confirmation_use_custom_checkout_script?: boolean;
            /** @description Custom order confirmation script URL to replace the default order confirmation page. Accepts an `https` URL or a `webdav:` path. To reset a store to Optimized One-Page Checkout, pass an empty string for `custom_checkout_script_url` and `custom_order_confirmation_script_url`. */
            custom_order_confirmation_script_url?: string;
            /** @description Whether shoppers must accept order terms and conditions before placing an order. When `true`, `order_terms_and_conditions_type` is required, and the matching `order_terms_and_conditions_link` or `order_terms_and_conditions_textarea` must not be empty. */
            is_order_terms_and_conditions_enabled?: boolean;
            /** @description How the terms and conditions display at checkout. `link` links to the page at `order_terms_and_conditions_link`. `textarea` shows the text in `order_terms_and_conditions_textarea`. Returns an empty string when terms and conditions are not configured. */
            order_terms_and_conditions_type?: components["schemas"]["CheckoutsSettingsOrderTermsAndConditionsType"];
            /** @description The URL of the terms and conditions page. Used when `order_terms_and_conditions_type` is `link`. */
            order_terms_and_conditions_link?: string;
            /** @description The terms and conditions text shown at checkout. Used when `order_terms_and_conditions_type` is `textarea`. */
            order_terms_and_conditions_textarea?: string;
            /** @description Whether the custom checkout supports Optimized One-Page Checkout settings from the control panel. */
            custom_checkout_supports_uco_settings?: boolean | null;
            /** @description Whether the custom checkout receives the checkout's initial state when it loads, instead of fetching it after load. Takes effect only when initial-state hydration for custom checkouts is enabled for the store. */
            custom_checkout_supports_data_hydration?: boolean;
            /** @description Whether checkout redirects shoppers to the storefront to sign in, so a headless storefront keeps the customer session in sync. Set to `true` for Catalyst and other headless storefronts that manage customer authentication. */
            should_redirect_to_storefront_for_auth?: boolean;
            /** @description Whether checkout applies B2B Edition settings, such as company account rules. Returned only for stores where B2B checkout settings are enabled. */
            support_b2b_settings?: boolean;
            /** @description The Subresource Integrity (SRI) hash for the custom checkout script. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string to remove the hash. */
            custom_checkout_sri_hash?: string;
            /** @description The Subresource Integrity (SRI) hash for the custom order confirmation script. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string to remove the hash. */
            custom_order_confirmation_sri_hash?: string;
            /** @description URL of a CSS file that overrides the Optimized One-Page Checkout styles. Accepts an `https` URL or a `webdav:` path that ends in `.css`. Pass an empty string to remove the override. */
            checkout_style_override?: string | null;
            /** @description The Subresource Integrity (SRI) hash for the stylesheet at `checkout_style_override`. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string when no hash is set. */
            checkout_style_override_sri_hash?: string;
            /** @description Whether the Enhanced Checkout experience is enabled in the control panel. Read-only. Change it under **Settings > Checkout** in the control panel. */
            enhanced_checkout_experience?: boolean;
        };
        /** Settings_getCheckoutSettings_Response_200 */
        Settings_getCheckoutSettings_Response_200: {
            data?: components["schemas"]["CheckoutsSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * CheckoutsSettingsRequestCheckoutType
         * @description The checkout type. `optimized` uses Optimized One-Page Checkout. `custom` loads the script at `custom_checkout_script_url`, which must be set when the type is `custom`. Setting a non-empty `custom_checkout_script_url` while the type is `optimized` returns a 422.
         * @enum {string}
         */
        CheckoutsSettingsRequestCheckoutType: "optimized" | "custom";
        /**
         * CheckoutsSettingsRequestGuestCheckoutType
         * @description How guest shoppers can check out. `guest_checkout` allows guest checkout. `guest_checkout_account` allows guest checkout and creates a customer account when the order completes. `no_guest_checkout` requires shoppers to sign in.
         * @enum {string}
         */
        CheckoutsSettingsRequestGuestCheckoutType: "guest_checkout" | "guest_checkout_account" | "no_guest_checkout";
        /**
         * CheckoutsSettingsRequestGuestCheckoutForExistingAccounts
         * @description How checkout treats a guest whose email matches an existing customer account. `allow_guest` lets them continue as a guest. `require_login` makes them sign in. `encourage_login` prompts them to sign in but lets them continue as a guest. When `guest_checkout_type` is `no_guest_checkout`, the channel-level value is set to `require_login`.
         * @enum {string}
         */
        CheckoutsSettingsRequestGuestCheckoutForExistingAccounts: "allow_guest" | "require_login" | "encourage_login";
        /**
         * CheckoutsSettingsRequestPolicyConsent
         * @description How checkout collects privacy policy consent. `none` does not show a privacy policy. `standard` shows the privacy policy. `express` requires the shopper to actively consent before placing the order.
         * @enum {string}
         */
        CheckoutsSettingsRequestPolicyConsent: "none" | "standard" | "express";
        /**
         * CheckoutsSettingsRequestOrderTermsAndConditionsType
         * @description How the terms and conditions display at checkout. `link` links to the page at `order_terms_and_conditions_link`. `textarea` shows the text in `order_terms_and_conditions_textarea`. Returns an empty string when terms and conditions are not configured.
         * @enum {string}
         */
        CheckoutsSettingsRequestOrderTermsAndConditionsType: "link" | "textarea" | "";
        /**
         * CheckoutsSettingsRequest
         * @description Fields to update on the store-level checkout settings. Fields you omit keep their current values. `enhanced_checkout_experience` is read-only and is ignored if sent.
         */
        CheckoutsSettingsRequest: {
            /** @description The checkout type. `optimized` uses Optimized One-Page Checkout. `custom` loads the script at `custom_checkout_script_url`, which must be set when the type is `custom`. Setting a non-empty `custom_checkout_script_url` while the type is `optimized` returns a 422. */
            checkout_type?: components["schemas"]["CheckoutsSettingsRequestCheckoutType"];
            /** @description How guest shoppers can check out. `guest_checkout` allows guest checkout. `guest_checkout_account` allows guest checkout and creates a customer account when the order completes. `no_guest_checkout` requires shoppers to sign in. */
            guest_checkout_type?: components["schemas"]["CheckoutsSettingsRequestGuestCheckoutType"];
            /** @description How checkout treats a guest whose email matches an existing customer account. `allow_guest` lets them continue as a guest. `require_login` makes them sign in. `encourage_login` prompts them to sign in but lets them continue as a guest. When `guest_checkout_type` is `no_guest_checkout`, the channel-level value is set to `require_login`. */
            guest_checkout_for_existing_accounts?: components["schemas"]["CheckoutsSettingsRequestGuestCheckoutForExistingAccounts"];
            /** @description Custom checkout script URL to replace the default checkout. Accepts an `https` URL or a `webdav:` path to a file uploaded with WebDAV. To reset a store to Optimized One-Page Checkout, pass an empty string for `custom_checkout_script_url` and `custom_order_confirmation_script_url`. */
            custom_checkout_script_url?: string;
            /** @description How checkout collects privacy policy consent. `none` does not show a privacy policy. `standard` shows the privacy policy. `express` requires the shopper to actively consent before placing the order. */
            policy_consent?: components["schemas"]["CheckoutsSettingsRequestPolicyConsent"];
            /**
             * Format: email
             * @description The contact email address shown on the order confirmation page.
             */
            order_confirmation_contact_email?: string;
            /** @description Whether the order confirmation page loads the same script as the custom checkout. When `true`, `custom_order_confirmation_script_url` defaults to an empty string. */
            order_confirmation_use_custom_checkout_script?: boolean;
            /** @description Custom order confirmation script URL to replace the default order confirmation page. Accepts an `https` URL or a `webdav:` path. To reset a store to Optimized One-Page Checkout, pass an empty string for `custom_checkout_script_url` and `custom_order_confirmation_script_url`. */
            custom_order_confirmation_script_url?: string;
            /** @description Whether shoppers must accept order terms and conditions before placing an order. When `true`, `order_terms_and_conditions_type` is required, and the matching `order_terms_and_conditions_link` or `order_terms_and_conditions_textarea` must not be empty. */
            is_order_terms_and_conditions_enabled?: boolean;
            /** @description How the terms and conditions display at checkout. `link` links to the page at `order_terms_and_conditions_link`. `textarea` shows the text in `order_terms_and_conditions_textarea`. Returns an empty string when terms and conditions are not configured. */
            order_terms_and_conditions_type?: components["schemas"]["CheckoutsSettingsRequestOrderTermsAndConditionsType"];
            /** @description The URL of the terms and conditions page. Used when `order_terms_and_conditions_type` is `link`. */
            order_terms_and_conditions_link?: string;
            /** @description The terms and conditions text shown at checkout. Used when `order_terms_and_conditions_type` is `textarea`. */
            order_terms_and_conditions_textarea?: string;
            /** @description Whether the custom checkout supports Optimized One-Page Checkout settings from the control panel. */
            custom_checkout_supports_uco_settings?: boolean | null;
            /** @description Whether the custom checkout receives the checkout's initial state when it loads, instead of fetching it after load. Takes effect only when initial-state hydration for custom checkouts is enabled for the store. */
            custom_checkout_supports_data_hydration?: boolean;
            /** @description Whether checkout redirects shoppers to the storefront to sign in, so a headless storefront keeps the customer session in sync. Set to `true` for Catalyst and other headless storefronts that manage customer authentication. */
            should_redirect_to_storefront_for_auth?: boolean;
            /** @description Whether checkout applies B2B Edition settings, such as company account rules. Returned only for stores where B2B checkout settings are enabled. */
            support_b2b_settings?: boolean;
            /** @description The Subresource Integrity (SRI) hash for the custom checkout script. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string to remove the hash. */
            custom_checkout_sri_hash?: string;
            /** @description The Subresource Integrity (SRI) hash for the custom order confirmation script. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string to remove the hash. */
            custom_order_confirmation_sri_hash?: string;
            /** @description URL of a CSS file that overrides the Optimized One-Page Checkout styles. Accepts an `https` URL or a `webdav:` path that ends in `.css`. Pass an empty string to remove the override. */
            checkout_style_override?: string | null;
            /** @description The Subresource Integrity (SRI) hash for the stylesheet at `checkout_style_override`. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string when no hash is set. */
            checkout_style_override_sri_hash?: string;
        };
        /** Settings_updateCheckoutSettings_Response_200 */
        Settings_updateCheckoutSettings_Response_200: {
            data?: components["schemas"]["CheckoutsSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * ChannelCheckoutsSettingsCheckoutType
         * @description The checkout type. `optimized` uses Optimized One-Page Checkout. `custom` loads the script at `custom_checkout_script_url`, which must be set when the type is `custom`. Setting a non-empty `custom_checkout_script_url` while the type is `optimized` returns a 422.
         * @enum {string}
         */
        ChannelCheckoutsSettingsCheckoutType: "optimized" | "custom";
        /**
         * ChannelCheckoutsSettingsGuestCheckoutType
         * @description How guest shoppers can check out. `guest_checkout` allows guest checkout. `guest_checkout_account` allows guest checkout and creates a customer account when the order completes. `no_guest_checkout` requires shoppers to sign in.
         * @enum {string}
         */
        ChannelCheckoutsSettingsGuestCheckoutType: "guest_checkout" | "guest_checkout_account" | "no_guest_checkout";
        /**
         * ChannelCheckoutsSettingsGuestCheckoutForExistingAccounts
         * @description How checkout treats a guest whose email matches an existing customer account. `allow_guest` lets them continue as a guest. `require_login` makes them sign in. `encourage_login` prompts them to sign in but lets them continue as a guest. When `guest_checkout_type` is `no_guest_checkout`, the channel-level value is set to `require_login`.
         * @enum {string}
         */
        ChannelCheckoutsSettingsGuestCheckoutForExistingAccounts: "allow_guest" | "require_login" | "encourage_login";
        /**
         * ChannelCheckoutsSettingsPolicyConsent
         * @description How checkout collects privacy policy consent. `none` does not show a privacy policy. `standard` shows the privacy policy. `express` requires the shopper to actively consent before placing the order.
         * @enum {string}
         */
        ChannelCheckoutsSettingsPolicyConsent: "none" | "standard" | "express";
        /**
         * ChannelCheckoutsSettingsOrderTermsAndConditionsType
         * @description How the terms and conditions display at checkout. `link` links to the page at `order_terms_and_conditions_link`. `textarea` shows the text in `order_terms_and_conditions_textarea`. Returns an empty string when terms and conditions are not configured.
         * @enum {string}
         */
        ChannelCheckoutsSettingsOrderTermsAndConditionsType: "link" | "textarea" | "";
        /**
         * ChannelCheckoutsSettings
         * @description Checkout settings that override the store-level settings for one channel. Every field is nullable. A `null` value means the channel has no override and uses the store-level value. Channel settings do not include `checkout_style_override`, `checkout_style_override_sri_hash`, or `enhanced_checkout_experience`.
         */
        ChannelCheckoutsSettings: {
            /** @description The checkout type. `optimized` uses Optimized One-Page Checkout. `custom` loads the script at `custom_checkout_script_url`, which must be set when the type is `custom`. Setting a non-empty `custom_checkout_script_url` while the type is `optimized` returns a 422. */
            checkout_type?: components["schemas"]["ChannelCheckoutsSettingsCheckoutType"] | null;
            /** @description How guest shoppers can check out. `guest_checkout` allows guest checkout. `guest_checkout_account` allows guest checkout and creates a customer account when the order completes. `no_guest_checkout` requires shoppers to sign in. */
            guest_checkout_type?: components["schemas"]["ChannelCheckoutsSettingsGuestCheckoutType"] | null;
            /** @description How checkout treats a guest whose email matches an existing customer account. `allow_guest` lets them continue as a guest. `require_login` makes them sign in. `encourage_login` prompts them to sign in but lets them continue as a guest. When `guest_checkout_type` is `no_guest_checkout`, the channel-level value is set to `require_login`. */
            guest_checkout_for_existing_accounts?: components["schemas"]["ChannelCheckoutsSettingsGuestCheckoutForExistingAccounts"] | null;
            /** @description Custom checkout script URL to replace the default checkout. Accepts an `https` URL or a `webdav:` path to a file uploaded with WebDAV. To reset a store to Optimized One-Page Checkout, pass an empty string for `custom_checkout_script_url` and `custom_order_confirmation_script_url`. */
            custom_checkout_script_url?: string | null;
            /** @description How checkout collects privacy policy consent. `none` does not show a privacy policy. `standard` shows the privacy policy. `express` requires the shopper to actively consent before placing the order. */
            policy_consent?: components["schemas"]["ChannelCheckoutsSettingsPolicyConsent"] | null;
            /**
             * Format: email
             * @description The contact email address shown on the order confirmation page.
             */
            order_confirmation_contact_email?: string | null;
            /** @description Whether the order confirmation page loads the same script as the custom checkout. When `true`, `custom_order_confirmation_script_url` defaults to an empty string. */
            order_confirmation_use_custom_checkout_script?: boolean | null;
            /** @description Custom order confirmation script URL to replace the default order confirmation page. Accepts an `https` URL or a `webdav:` path. To reset a store to Optimized One-Page Checkout, pass an empty string for `custom_checkout_script_url` and `custom_order_confirmation_script_url`. */
            custom_order_confirmation_script_url?: string | null;
            /** @description Whether shoppers must accept order terms and conditions before placing an order. When `true`, `order_terms_and_conditions_type` is required, and the matching `order_terms_and_conditions_link` or `order_terms_and_conditions_textarea` must not be empty. */
            is_order_terms_and_conditions_enabled?: boolean | null;
            /** @description How the terms and conditions display at checkout. `link` links to the page at `order_terms_and_conditions_link`. `textarea` shows the text in `order_terms_and_conditions_textarea`. Returns an empty string when terms and conditions are not configured. */
            order_terms_and_conditions_type?: components["schemas"]["ChannelCheckoutsSettingsOrderTermsAndConditionsType"] | null;
            /** @description The URL of the terms and conditions page. Used when `order_terms_and_conditions_type` is `link`. */
            order_terms_and_conditions_link?: string | null;
            /** @description The terms and conditions text shown at checkout. Used when `order_terms_and_conditions_type` is `textarea`. */
            order_terms_and_conditions_textarea?: string | null;
            /** @description Whether the custom checkout supports Optimized One-Page Checkout settings from the control panel. */
            custom_checkout_supports_uco_settings?: boolean | null;
            /** @description Whether the custom checkout receives the checkout's initial state when it loads, instead of fetching it after load. Takes effect only when initial-state hydration for custom checkouts is enabled for the store. */
            custom_checkout_supports_data_hydration?: boolean | null;
            /** @description Whether checkout redirects shoppers to the storefront to sign in, so a headless storefront keeps the customer session in sync. Set to `true` for Catalyst and other headless storefronts that manage customer authentication. */
            should_redirect_to_storefront_for_auth?: boolean | null;
            /** @description Whether checkout applies B2B Edition settings, such as company account rules. Returned only for stores where B2B checkout settings are enabled. */
            support_b2b_settings?: boolean | null;
            /** @description The Subresource Integrity (SRI) hash for the custom checkout script. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string to remove the hash. */
            custom_checkout_sri_hash?: string | null;
            /** @description The Subresource Integrity (SRI) hash for the custom order confirmation script. Accepts a `sha256-`, `sha384-`, or `sha512-` hash, or an empty string to remove the hash. */
            custom_order_confirmation_sri_hash?: string | null;
        };
        /** Settings_get-channel-checkout-settings_Response_200 */
        "Settings_get-channel-checkout-settings_Response_200": {
            data?: components["schemas"]["ChannelCheckoutsSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Settings_put-channel-checkout-settings_Response_200 */
        "Settings_put-channel-checkout-settings_Response_200": {
            data?: components["schemas"]["ChannelCheckoutsSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Token_createCheckoutToken_Response_200 */
        Token_createCheckoutToken_Response_200: {
            checkoutToken?: string;
            meta?: components["schemas"]["MetaOpen"];
        };
        /** CheckoutsCheckoutIdTokenPostResponsesContentApplicationJsonSchemaErrors */
        CheckoutsCheckoutIdTokenPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateCheckoutTokenRequestUnauthorizedError */
        CreateCheckoutTokenRequestUnauthorizedError: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description A link to a list of BigCommerce API status codes. */
            type?: string;
            errors?: components["schemas"]["CheckoutsCheckoutIdTokenPostResponsesContentApplicationJsonSchemaErrors"];
        };
        /** CreateCheckoutTokenRequestUnprocessableEntityError */
        CreateCheckoutTokenRequestUnprocessableEntityError: {
            /**
             * Format: int32
             * @description The HTTP status code.
             */
            status?: string;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description A link to a list of BigCommerce API status codes. */
            type?: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    checkout_getCheckout: {
        parameters: {
            query?: {
                /**
                 * @description Comma-separated list of sub-resources to add to the response. The default response omits all of them.
                 *
                 *     * `cart.line_items.physical_items.options` - product options on physical line items
                 *     * `cart.line_items.digital_items.options` - product options on digital line items
                 *     * `cart.line_items.physical_items.stock_position` - backorder and stock availability for physical items
                 *     * `cart.line_items.digital_items.stock_position` - backorder and stock availability for digital items (backorder values are always zero because digital products cannot be backordered)
                 *     * `consignments.available_shipping_options` - shipping options available to each consignment
                 *     * `promotions.banners` - eligible promotion banners
                 *
                 *     Example: `include=consignments.available_shipping_options,promotions.banners`
                 */
                include?: components["schemas"]["CheckoutsCheckoutIdGetParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Checkout_getCheckout_Response_200"];
                };
            };
            /** @description Error code that is displayed when a given checkout ID is not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetCheckoutRequestNotFoundError"];
                };
            };
        };
    };
    checkout_updateCheckout: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        /** @description `customer_message` is required (maximum length is 2000). */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Checkout_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Checkout_updateCheckout_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCheckoutRequestConflictError"];
                };
            };
        };
    };
    billingAddress_addCheckoutBillingAddress: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AddressProperties"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Billing_Address_addCheckoutBillingAddress_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AddCheckoutBillingAddressRequestConflictError"];
                };
            };
        };
    };
    billingAddress_updateCheckoutBillingAddress: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
                /** @description The ID of the address. */
                addressId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AddressProperties"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Billing_Address_updateCheckoutBillingAddress_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCheckoutBillingAddressRequestConflictError"];
                };
            };
        };
    };
    consignments_addCheckoutConsignment: {
        parameters: {
            query?: {
                /** @description Include the shipping options available to this checkout. */
                include?: components["schemas"]["CheckoutsCheckoutIdConsignmentsPostParametersInclude"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CreateConsignmentRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Consignments_addCheckoutConsignment_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AddCheckoutConsignmentRequestConflictError"];
                };
            };
        };
    };
    consignments_updateCheckoutConsignment: {
        parameters: {
            query?: {
                /** @description Include the shipping options available to this checkout. */
                include?: components["schemas"]["CheckoutsCheckoutIdConsignmentsConsignmentIdPutParametersInclude"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
                /** @description The ID of the consignment. */
                consignmentId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateConsignmentRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Consignments_updateCheckoutConsignment_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCheckoutConsignmentRequestConflictError"];
                };
            };
        };
    };
    consignments_deleteCheckoutConsignment: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
                /** @description The ID of the consignment. */
                consignmentId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["DeleteConsignmentRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Consignments_deleteCheckoutConsignment_Response_200"];
                };
            };
        };
    };
    coupons_addCheckoutCoupon: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CouponCodeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Coupons_addCheckoutCoupon_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AddCheckoutCouponRequestConflictError"];
                };
            };
            /** @description The coupon cannot be combined with an existing item-level manual discount. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    coupons_deleteCheckoutCoupon: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
                /** @description The actual coupon code value, not the coupon ID. */
                couponCode: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["DeleteCouponCodeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Coupons_deleteCheckoutCoupon_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteCheckoutCouponRequestConflictError"];
                };
            };
        };
    };
    discounts_addCheckoutDiscount: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The complete manual-discount state to apply to the checkout. */
                    cart?: components["schemas"]["CheckoutsCheckoutIdDiscountsPostRequestBodyContentApplicationJsonSchemaCart"];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Discounts_addCheckoutDiscount_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AddCheckoutDiscountRequestConflictError"];
                };
            };
        };
    };
    fees_CheckoutsFeesByCheckoutIdPut: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateFeesRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Fees_CheckoutsFeesByCheckoutIdPut_Response_200"];
                };
            };
        };
    };
    fees_CheckoutsFeesByCheckoutIdPost: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AddFeesRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Fees_CheckoutsFeesByCheckoutIdPost_Response_200"];
                };
            };
        };
    };
    fees_CheckoutsFeesByCheckoutIdDelete: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["DeleteFeesRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Fees_CheckoutsFeesByCheckoutIdDelete_Response_200"];
                };
            };
        };
    };
    orders_createOrder: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Orders_createOrder_Response_200"];
                };
            };
        };
    };
    settings_getCheckoutSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Settings_getCheckoutSettings_Response_200"];
                };
            };
        };
    };
    settings_updateCheckoutSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CheckoutsSettingsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Settings_updateCheckoutSettings_Response_200"];
                };
            };
        };
    };
    "settings_get-channel-checkout-settings": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the channel. */
                channelId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Channel checkout settings retrieved successfully */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Settings_get-channel-checkout-settings_Response_200"];
                };
            };
            /** @description Invalid channelId or invalid request */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    "settings_put-channel-checkout-settings": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the channel. */
                channelId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ChannelCheckoutsSettings"];
            };
        };
        responses: {
            /** @description Channel checkout settings updated successfully */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Settings_put-channel-checkout-settings_Response_200"];
                };
            };
            /** @description Invalid channelId or invalid request */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    token_createCheckoutToken: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the checkout; the same as the cart ID. */
                checkoutId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** Format: double */
                    maxUses?: number;
                    /**
                     * Format: double
                     * @description Time-to-live (TTL) is the number of seconds the token is set to exist before being discarded.
                     */
                    ttl?: number;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Token_createCheckoutToken_Response_200"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCheckoutTokenRequestUnauthorizedError"];
                };
            };
            /** @description Invalid JSON request body - missing or invalid data. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCheckoutTokenRequestUnprocessableEntityError"];
                };
            };
        };
    };
}
