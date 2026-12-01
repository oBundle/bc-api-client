// Generated from https://docs.bigcommerce.com/openapi/admin-content-marketing.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/banners": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Banners
         * @description Returns a list of *Banners*. Default sorting is by banner id, from lowest to highest.
         */
        get: operations["banners_getBanners"];
        put?: never;
        /**
         * Create Banner
         * @description Creates a *Banner*.
         *
         *     **Required Fields**
         *     * name
         *     * content
         *     * page
         *     * location
         *     * date_type
         *
         *     **Read Only Fields**
         *     * date_created
         *     * id
         */
        post: operations["banners_createBanner"];
        /**
         * Delete All Banners
         * @description By default, it deletes all *Banners*.
         */
        delete: operations["banners_deleteBanners"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/banners/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Banner
         * @description Returns a single *Banner*
         */
        get: operations["banners_getBanner"];
        /**
         * Update Banner
         * @description Updates a *Banner*.
         *
         *     **Read Only Fields**
         *     * date_created
         *     * id
         */
        put: operations["banners_updateBanner"];
        post?: never;
        /**
         * Delete Banner
         * @description Deletes a *Banner*.
         */
        delete: operations["banners_deleteBanner"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/banners/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Store Banners
         * @description Returns a count of *Banners*.
         */
        get: operations["banners_getBannersCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/coupons": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Coupons
         * @description Returns a list of *Coupons*. Default sorting is by coupon/discount id, from lowest to highest. You can pass in optional filter parameters. We recommended using `?min_id=x&limit=y` to paginate through a large set of data because it offers better performance.
         *
         *     ## Usage Notes
         *
         *     Available types for `type` and `exclude_type` filters:
         *
         *     |Type|
         *     |-|
         *     |`per_item_discount`|
         *     |`percentage_discount`|
         *     |`per_total_discount`|
         *     |`shipping_discount`|
         *     |`free_shipping`|
         *     |`promotion`|
         *
         *     Coupons with `type=promotion` will not populate usable data for the following fields but instead be set to the following default values:
         *
         *     ```json
         *     ...
         *     amount : 0.0000
         *     min_purchase: 0.0000
         *     applies_to
         *     restricted_to: []
         *     shipping_methods : null
         *     ...
         *     ```
         */
        get: operations["coupons_getCoupons"];
        put?: never;
        /**
         * Create Coupon
         * @description Creates a *Coupon*.
         *
         *     **Required Fields**
         *     *   `name`
         *     *   `code`
         *     *   `type`
         *     *   `amount`
         *     *   `applies_to`
         *
         *     **Read Only Fields**
         *     *   `id`
         *     *   `num_uses`
         *
         *     **Notes**
         *
         *     The coupon type can be one of the following:
         *
         *     *   `per_item_discount`
         *     *   `per_total_discount`
         *     *   `shipping_discount`
         *     *   `free_shipping`
         *     *   `percentage_discount`
         *
         *     Legacy coupon codes only work with the store's default currency. Applying a coupon with any other currency other than the store's default will result in the error: "Coupons only apply to default currency."
         */
        post: operations["coupons_createCoupon"];
        /**
         * Delete All Coupons
         * @description ## Usage Notes
         *     * Deleting a coupon via this endpoint will delete the coupon but not the promotion it is attached to
         */
        delete: operations["coupons_deleteCoupons"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/coupons/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Coupons
         * @description Returns a count of all *Coupons* in the store.
         */
        get: operations["coupons_getCouponsCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/coupons/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a Coupon */
        get: {
            parameters: {
                query?: never;
                header: {
                    /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                    Accept: string;
                };
                path: {
                    /** @description ID of the coupon. */
                    id: number;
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
                        "application/json": components["schemas"]["coupon_Full"];
                    };
                };
            };
        };
        /**
         * Update Coupon
         * @description Updates a *Coupon*.
         *
         *
         *     **Read Only Fields**
         *
         *     * `id`
         *     * `num_uses`
         *     * `date_created`
         *
         *     **Notes**
         *
         *     If the `applies_to` value is cleared, you can restore it to the coupon by reapplying the `applies_to` value in a new `PUT` request.
         */
        put: operations["coupons_updateCoupon"];
        post?: never;
        /**
         * Delete Coupon
         * @description Deletes a *Coupon*.
         */
        delete: operations["coupons_deleteCoupon"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/gift_certificates/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Gift Certificate
         * @description Returns a single *Gift Certificate*.
         */
        get: operations["giftCertificates_getGiftCertificate"];
        /**
         * Update Gift Certificate
         * @description Updates a *Gift Certificate*.
         *
         *     **Read Only Fields**
         *     * id
         *     * order_id
         */
        put: operations["giftCertificates_updateGiftCertificate"];
        post?: never;
        /**
         * Delete Gift Certificate
         * @description Deletes a *Gift Certificate*.
         */
        delete: operations["giftCertificates_deleteGiftCertificate"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/gift_certificates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Gift Certificates
         * @description Returns a list of *Gift Certificates*. Optional filter parameters can be passed in.
         *
         *     Default sorting is by gift-certificate id, from lowest to highest.
         *
         *     The maximum limit is 250. If a limit isn’t provided, up to 50 gift_certificates are returned by default.
         */
        get: operations["giftCertificates_getGiftCertificates"];
        put?: never;
        /**
         * Create Gift Certificate
         * @description Creates a *Gift Certificate*.
         *
         *
         *     **Required Fields**
         *     * to_name
         *     * to_email
         *     * from_name
         *     * from_email
         *     * amount
         *
         *     **Read Only Fields**
         *     * id
         *     * order_id
         *
         *     **Notes**
         *
         *     When a gift certificate is created through the API, no email notification is triggered to the specified recipient.
         */
        post: operations["giftCertificates_createGiftCertificate"];
        /**
         * Delete All Gift Certificates
         * @description By default, it deletes all *Gift Certificates*.
         */
        delete: operations["giftCertificates_deleteGiftCertificates"];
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
         * BannerBasePage
         * @description Page the Banner is located on.
         * @enum {string}
         */
        BannerBasePage: "home_page" | "category_page" | "brand_page" | "search_page";
        /**
         * BannerBaseLocation
         * @description Location on the page.
         * @enum {string}
         */
        BannerBaseLocation: "top" | "bottom";
        /**
         * BannerBaseDateType
         * @description This specifies whether the banner should be visible during a specific date range.
         * @enum {string}
         */
        BannerBaseDateType: "always" | "custom";
        /** banner_Full */
        banner_Full: {
            /** @description Name of the banner. */
            name: string;
            /** @description Contains the banner content. Returned as a string and includes HTML formatting. */
            content: string;
            /** @description Page the Banner is located on. */
            page: components["schemas"]["BannerBasePage"];
            /** @description Location on the page. */
            location: components["schemas"]["BannerBaseLocation"];
            /** @description This specifies whether the banner should be visible during a specific date range. */
            date_type: components["schemas"]["BannerBaseDateType"];
            /** @description If the datetype is set as 'custom’, this field specifies the date when the banner should become visible on the storefront. */
            date_from?: string;
            /** @description If the datetype is set as 'custom’, this field specifies the date when the banner should stop being visible on the storefront. */
            date_to?: string;
            /** @description Integer value denoting whether or not the banner is visible on the storefront: 1 = visible; 0 = not visible */
            visible?: string;
            /** @description If the banner is on a specific category or brand page, then the item_id will correspond the category or brand ID. */
            item_id?: string;
            /**
             * @description Id of the banner.
             *     This is a READ-ONLY field; do not set or modify its value in a POST or PUT request.
             */
            id?: number;
            /** @description Date the banner is created. */
            date_created?: string;
        };
        /** banner_Base */
        banner_Base: {
            /** @description Name of the banner. */
            name: string;
            /** @description Contains the banner content. Returned as a string and includes HTML formatting. */
            content: string;
            /** @description Page the Banner is located on. */
            page: components["schemas"]["BannerBasePage"];
            /** @description Location on the page. */
            location: components["schemas"]["BannerBaseLocation"];
            /** @description This specifies whether the banner should be visible during a specific date range. */
            date_type: components["schemas"]["BannerBaseDateType"];
            /** @description If the datetype is set as 'custom’, this field specifies the date when the banner should become visible on the storefront. */
            date_from?: string;
            /** @description If the datetype is set as 'custom’, this field specifies the date when the banner should stop being visible on the storefront. */
            date_to?: string;
            /** @description Integer value denoting whether or not the banner is visible on the storefront: 1 = visible; 0 = not visible */
            visible?: string;
            /** @description If the banner is on a specific category or brand page, then the item_id will correspond the category or brand ID. */
            item_id?: string;
        };
        /** banner_Put */
        banner_Put: {
            /** @description Name of the banner. */
            name: string;
            /** @description Contains the banner content. Returned as a string and includes HTML formatting. */
            content: string;
            /** @description Page the Banner is located on. */
            page: components["schemas"]["BannerBasePage"];
            /** @description Location on the page. */
            location: components["schemas"]["BannerBaseLocation"];
            /** @description This specifies whether the banner should be visible during a specific date range. */
            date_type: components["schemas"]["BannerBaseDateType"];
            /** @description If the datetype is set as 'custom’, this field specifies the date when the banner should become visible on the storefront. */
            date_from?: string;
            /** @description If the datetype is set as 'custom’, this field specifies the date when the banner should stop being visible on the storefront. */
            date_to?: string;
            /** @description Integer value denoting whether or not the banner is visible on the storefront: 1 = visible; 0 = not visible */
            visible?: string;
            /** @description If the banner is on a specific category or brand page, then the item_id will correspond the category or brand ID. */
            item_id?: string;
        };
        /** Banners_getBannersCount_Response_200 */
        Banners_getBannersCount_Response_200: {
            count?: number;
        };
        /**
         * CouponsGetParametersType
         * @enum {string}
         */
        CouponsGetParametersType: "per_item_discount" | "percentage_discount" | "per_total_discount" | "shipping_discount" | "free_shipping" | "promotion";
        /**
         * CouponsGetParametersExcludeType
         * @enum {string}
         */
        CouponsGetParametersExcludeType: "per_item_discount" | "percentage_discount" | "per_total_discount" | "shipping_discount" | "free_shipping" | "promotion";
        /**
         * CouponBaseType
         * @enum {string}
         */
        CouponBaseType: "per_item_discount" | "per_total_discount" | "shipping_discount" | "free_shipping" | "percentage_discount" | "promotion";
        /**
         * CouponBaseAppliesTo
         * @description If it is not included in the PUT request, its existing value on the coupon will be cleared. Also required to be set on the POST request
         */
        CouponBaseAppliesTo: {
            /** @description ID of either the products or categories */
            ids?: number[] | null;
            /** @description What the discount applies to. Can be products or categories. */
            entity?: string;
        };
        /** CouponBaseRestrictedTo */
        CouponBaseRestrictedTo: {
            countries?: string;
        };
        /** coupon_Full */
        coupon_Full: {
            /** @description The name of the coupon. The value must be unique. */
            name: string;
            type: components["schemas"]["CouponBaseType"];
            /** @description The discount to apply to an order, as either an amount or a percentage. This field’s usage is determined by the coupon `type`. For example, a `type` of + `percentage_discount` would determine a percentage here. */
            amount: string;
            /** @description Specifies a minimum value that an order must have before the coupon can be applied to it. */
            min_purchase?: string;
            /** @description Specifies when a coupon expires. Coupons need not have an expiry date – you can also control expiry via + `max_uses` or `max_uses_per_customer`. If you do use this date field, the value must be in <a href="http://tools.ietf.org/html/rfc2822#section-3.3" target="_blank">RFC 2822</a> format. */
            expires?: string;
            /** @description If the coupon is enabled, this field’s value is `true`; otherwise, `false`. */
            enabled?: boolean;
            /** @description The coupon code that customers will use to receive their discounts. Value must be unique. Only letters, numbers, white space, underscores, and hyphens are allowed. */
            code: string;
            /** @description If it is not included in the PUT request, its existing value on the coupon will be cleared. Also required to be set on the POST request */
            applies_to: components["schemas"]["CouponBaseAppliesTo"];
            /** @description Maximum number of times this coupon can be used. */
            max_uses?: number;
            /** @description Maximum number of times each customer can use this coupon. */
            max_uses_per_customer?: number;
            restricted_to?: components["schemas"]["CouponBaseRestrictedTo"] | unknown[];
            /** @description This is a list of shipping-method names. A shipping method must be enabled on the store to use it with a coupon. To check which shipping methods are enabled, please use the [List Shipping Methods](/developer/docs/archive/store-operations/v2-catalog-products/v2-products#list-shipping-methods) endpoint. */
            shipping_methods?: string[] | null;
            /** @description The coupon's ID. This is a read-only field; do not set or modify its value in a POST or PUT request. */
            id: number;
            /** @description Date Created */
            date_created?: string;
            /** @description Number of times this coupon has been used. This is a read-only field; do not set or modify its value in a POST or PUT request. */
            num_uses?: number;
        };
        /** coupon_Base */
        coupon_Base: {
            /** @description The name of the coupon. The value must be unique. */
            name?: string;
            type?: components["schemas"]["CouponBaseType"];
            /** @description The discount to apply to an order, as either an amount or a percentage. This field’s usage is determined by the coupon `type`. For example, a `type` of + `percentage_discount` would determine a percentage here. */
            amount?: string;
            /** @description Specifies a minimum value that an order must have before the coupon can be applied to it. */
            min_purchase?: string;
            /** @description Specifies when a coupon expires. Coupons need not have an expiry date – you can also control expiry via + `max_uses` or `max_uses_per_customer`. If you do use this date field, the value must be in <a href="http://tools.ietf.org/html/rfc2822#section-3.3" target="_blank">RFC 2822</a> format. */
            expires?: string;
            /** @description If the coupon is enabled, this field’s value is `true`; otherwise, `false`. */
            enabled?: boolean;
            /** @description The coupon code that customers will use to receive their discounts. Value must be unique. Only letters, numbers, white space, underscores, and hyphens are allowed. */
            code?: string;
            /** @description If it is not included in the PUT request, its existing value on the coupon will be cleared. Also required to be set on the POST request */
            applies_to?: components["schemas"]["CouponBaseAppliesTo"];
            /** @description Maximum number of times this coupon can be used. */
            max_uses?: number;
            /** @description Maximum number of times each customer can use this coupon. */
            max_uses_per_customer?: number;
            restricted_to?: components["schemas"]["CouponBaseRestrictedTo"];
            /** @description This is a list of shipping-method names. A shipping method must be enabled on the store to use it with a coupon. To check which shipping methods are enabled, please use the [List Shipping Methods](/developer/docs/archive/store-operations/v2-catalog-products/v2-products#list-shipping-methods) endpoint. */
            shipping_methods?: string[];
        };
        /** Coupons_getCouponsCount_Response_200 */
        Coupons_getCouponsCount_Response_200: {
            count?: number;
        };
        /**
         * GiftCertificateFullTemplate
         * @description The email theme to use in the message sent to the recipient.
         * @enum {string}
         */
        GiftCertificateFullTemplate: "birthday.html" | "girl.html" | "boy.html" | "celebration.html" | "christmas.html" | "general.html";
        /**
         * GiftCertificateFullStatus
         * @enum {string}
         */
        GiftCertificateFullStatus: "active" | "pending" | "disabled" | "expired" | "0";
        /** giftCertificate_Full */
        giftCertificate_Full: {
            /** @description Name of the recipient. */
            to_name: string;
            /** @description Email of the recipient. */
            to_email: string;
            /** @description Name of the customer who purchased the gift certificate. */
            from_name: string;
            /** @description Email of the customer who purchased the gift certificate. */
            from_email: string;
            /** @description Value of the gift certificate. */
            amount: string;
            /** @description The ID of the gift certificate. This is a READ-ONLY field; do not set or modify its value in a POST or PUT request. */
            id?: number;
            /** @description The ID of the customer placing the order. */
            customer_id?: string;
            /** @description The ID of the order. */
            order_id?: string;
            /** @description Remaining value of the gift certificate. If not set, will default to the amount. */
            balance?: string;
            /** @description Date the gift certificate was purchased. If not assigned, this will be set to today’s date. Date displays in the Unix timestamp format. */
            purchase_date?: string;
            /** @description Date on which the gift certificate is set to expire. Date displays in the Unix timestamp format. */
            expiry_date?: string;
            /** @description The email theme to use in the message sent to the recipient. */
            template?: string;
            /** @description Text that will be sent to the recipient, such as “Congratulations.” */
            message?: string;
            /**
             * @description A unique string that a customer enters to redeem the gift certificate. Gift certificate codes are limited to 20 characters. The API accepts values up to 255 characters without returning an error, but it saves only the first 20 characters and discards the rest. The response returns the saved, truncated code.
             *
             *     If you don't set this field, BigCommerce generates a code automatically.
             */
            code?: string;
            status?: components["schemas"]["GiftCertificateFullStatus"];
            /**
             * @description A currency code, following the ISO 4217 standard. The currency has to exist in the store first.
             *
             *     Gift Certificates can only be used if the transactional currency of the cart is the same as the one defined in the gift certificate. If this value is not provided, the gift certificate is created using the store's default transactional currency.
             */
            currency_code?: string;
        };
        /**
         * GiftCertificatePutTemplate
         * @description The email theme to use in the message sent to the recipient.
         * @enum {string}
         */
        GiftCertificatePutTemplate: "birthday.html" | "boy.html" | "girl.html" | "celebration.html" | "christmas.html" | "general.html";
        /**
         * GiftCertificatePutStatus
         * @enum {string}
         */
        GiftCertificatePutStatus: "active" | "pending" | "expired" | "disabled";
        /** giftCertificate_Put */
        giftCertificate_Put: {
            /** @description Name of the recipient. */
            to_name: string;
            /** @description Email of the recipient. */
            to_email: string;
            /** @description Name of the customer who purchased the gift certificate. */
            from_name: string;
            /** @description Email of the customer who purchased the gift certificate. */
            from_email: string;
            /** @description Value of the gift certificate. */
            amount: string;
            /** @description The remaining value of the gift certificate. If not set, will default to the amount. */
            balance?: string;
            /** @description Date the gift certificate was purchased. If not assigned, this will be set to today’s date. Enter date in RFC-2822 format. */
            purchase_date?: string;
            /** @description Date on which the gift certificate is set to expire. */
            expiry_date?: string;
            /** @description The ID of the customer placing the order. */
            customer_id?: number;
            /** @description The email theme to use in the message sent to the recipient. */
            template?: components["schemas"]["GiftCertificatePutTemplate"];
            /** @description Text that will be sent to the recipient, such as “Congratulations.” */
            message?: string;
            /**
             * @description A unique string that a customer enters to redeem the gift certificate. Gift certificate codes are limited to 20 characters. The API accepts values up to 255 characters without returning an error, but it saves only the first 20 characters and discards the rest. The response returns the saved, truncated code.
             *
             *     If you don't set this field, BigCommerce generates a code automatically.
             */
            code?: string;
            status?: components["schemas"]["GiftCertificatePutStatus"];
            /**
             * @description A currency code, following the ISO 4217 standard. The currency has to exist in the store first.
             *
             *     Gift Certificates can only be used if the transactional currency of the cart is the same as the one defined in the gift certificate. If this value is not provided, the gift certificate is created using the store's default transactional currency.
             */
            currency_code?: string;
        };
        /**
         * GiftCertificatesGetParametersSort
         * @enum {string}
         */
        GiftCertificatesGetParametersSort: "id";
        /**
         * GiftCertificatesGetParametersDirection
         * @default asc
         * @enum {string}
         */
        GiftCertificatesGetParametersDirection: "asc" | "desc";
        /**
         * GiftCertificatePostTemplate
         * @description The email theme to use in the message sent to the recipient.
         * @enum {string}
         */
        GiftCertificatePostTemplate: "birthday.html" | "boy.html" | "girl.html" | "celebration.html" | "christmas.html" | "general.html";
        /**
         * GiftCertificatePostStatus
         * @enum {string}
         */
        GiftCertificatePostStatus: "active" | "pending" | "expired" | "disabled";
        /** giftCertificate_Post */
        giftCertificate_Post: {
            /** @description Name of the recipient. */
            to_name: string;
            /** @description Email of the recipient. */
            to_email: string;
            /** @description Name of the customer who purchased the gift certificate. */
            from_name: string;
            /** @description Email of the customer who purchased the gift certificate. */
            from_email: string;
            /** @description Value of the gift certificate. */
            amount: string;
            /** @description Remaining value of the gift certificate. If not set, will default to the amount. */
            balance?: string;
            /** @description Date the gift certificate was purchased. If not assigned, this will be set to today’s date. Enter date in RFC-2822 format. */
            purchase_date?: string;
            /** @description Date on which the gift certificate is set to expire. The date must be in [RFC 2822](https://www.rfc-editor.org/rfc/rfc2822#section-3.3) format. */
            expiry_date?: string;
            /** @description The ID of the customer placing the order. */
            customer_id?: number;
            /** @description The email theme to use in the message sent to the recipient. */
            template?: components["schemas"]["GiftCertificatePostTemplate"];
            /** @description Text that will be sent to the recipient, such as “Congratulations.” */
            message?: string;
            /**
             * @description A unique string that a customer enters to redeem the gift certificate. Gift certificate codes are limited to 20 characters. The API accepts values up to 255 characters without returning an error, but it saves only the first 20 characters and discards the rest. The response returns the saved, truncated code.
             *
             *     If you don't set this field, BigCommerce generates a code automatically.
             */
            code?: string;
            status?: components["schemas"]["GiftCertificatePostStatus"];
            /**
             * @description A currency code, following the ISO 4217 standard. The currency has to exist in the store first.
             *
             *     Gift Certificates can only be used if the transactional currency of the cart is the same as the one defined in the gift certificate. If this value is not provided, the gift certificate is created using the store's default transactional currency.
             */
            currency_code?: string;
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
    banners_getBanners: {
        parameters: {
            query?: {
                /** @description Optional filter param `/api/v2/banners?min_id={value}` */
                min_id?: number;
                /** @description Optional filter param `/api/v2/banners?max_id={value}` */
                max_id?: number;
                /** @description Optional filter param `/api/v2/banners?page={number}` */
                page?: number;
                /** @description Optional filter param `/api/v2/banners?limit={count}` */
                limit?: number;
            };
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
                    "application/json": components["schemas"]["banner_Full"][];
                };
            };
        };
    };
    banners_createBanner: {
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
                "application/json": components["schemas"]["banner_Base"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["banner_Full"];
                };
            };
        };
    };
    banners_deleteBanners: {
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
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
        };
    };
    banners_getBanner: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the banner. */
                id: number;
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
                    "application/json": components["schemas"]["banner_Full"];
                };
            };
        };
    };
    banners_updateBanner: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the banner. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["banner_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["banner_Full"];
                };
            };
        };
    };
    banners_deleteBanner: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the banner. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
        };
    };
    banners_getBannersCount: {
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
                    "application/json": components["schemas"]["Banners_getBannersCount_Response_200"];
                };
            };
        };
    };
    coupons_getCoupons: {
        parameters: {
            query?: {
                /** @description Optional filter param `/api/v2/coupons?code={value}` */
                code?: string;
                /** @description Optional filter param `/api/v2/coupons?name={value}` */
                name?: string;
                /** @description The type of discount. */
                type?: components["schemas"]["CouponsGetParametersType"];
                /** @description Optional filter param `/api/v2/coupons?min_id={value}` */
                min_id?: number;
                /** @description Optional filter param`/api/v2/coupons?max_id={value}` */
                max_id?: number;
                /** @description Number of pages `/api/v2/coupons?page={number}` */
                page?: number;
                /** @description Count per page `/api/v2/coupons?limit={count}` */
                limit?: number;
                /** @description Exclude a type of coupon. */
                exclude_type?: components["schemas"]["CouponsGetParametersExcludeType"];
            };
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
                    "application/json": components["schemas"]["coupon_Full"][];
                };
            };
        };
    };
    coupons_createCoupon: {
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
                "application/json": components["schemas"]["coupon_Base"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["coupon_Full"];
                };
            };
        };
    };
    coupons_deleteCoupons: {
        parameters: {
            query?: {
                /** @description Optional param to identify a comma-separated list of IDs for coupons to delete in a batch. `/api/v2/coupons?id:in=1,2,3` */
                "id:in"?: number[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
        };
    };
    coupons_getCouponsCount: {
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
                    "application/json": components["schemas"]["Coupons_getCouponsCount_Response_200"];
                };
            };
        };
    };
    coupons_updateCoupon: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the coupon. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["coupon_Base"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["coupon_Full"];
                };
            };
        };
    };
    coupons_deleteCoupon: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the coupon. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
        };
    };
    giftCertificates_getGiftCertificate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the gift certificate. */
                id: number;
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
                    "application/json": components["schemas"]["giftCertificate_Full"];
                };
            };
        };
    };
    giftCertificates_updateGiftCertificate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the gift certificate. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["giftCertificate_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["giftCertificate_Full"];
                };
            };
        };
    };
    giftCertificates_deleteGiftCertificate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the gift certificate. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
        };
    };
    giftCertificates_getGiftCertificates: {
        parameters: {
            query?: {
                /** @description Filter results to those with an ID greater than or equal to this value. */
                min_id?: number;
                /** @description Filter results to those with an ID less than or equal to this value. */
                max_id?: number;
                /** @description Filter gift certificates by code. */
                code?: string;
                /** @description Filter gift certificates by the associated order ID. */
                order_id?: number;
                /** @description Filter gift certificates by recipient name. */
                to_name?: string;
                /** @description Filter gift certificates by recipient email address. */
                to_email?: string;
                /** @description Filter gift certificates by sender name. */
                from_name?: string;
                /** @description Filter gift certificates by sender email address. */
                from_email?: string;
                /** @description The page number of the results to return, starting at 1. */
                page?: number;
                /** @description The number of results to return per page. */
                limit?: number;
                /** @description Field to sort results by. */
                sort?: components["schemas"]["GiftCertificatesGetParametersSort"];
                /** @description Sort direction. Defaults to asc. */
                direction?: components["schemas"]["GiftCertificatesGetParametersDirection"];
            };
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
                    "application/json": components["schemas"]["giftCertificate_Full"][];
                };
            };
        };
    };
    giftCertificates_createGiftCertificate: {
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
                "application/json": components["schemas"]["giftCertificate_Post"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["giftCertificate_Full"];
                };
            };
        };
    };
    giftCertificates_deleteGiftCertificates: {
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
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
        };
    };
}
