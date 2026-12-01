// Generated from https://docs.bigcommerce.com/openapi/admin-management-order-operations.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/orders/{order_id}/transactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Transactions
         * @description Returns an **orderʼs** transactions.
         *
         *     **Usage Notes**
         *     * Depending on the payment method, different information will be available (not all payment gateways return full card or fraud detail).
         *
         *
         *     Requires at least one of the following scopes:
         *     * `store_v2_transactions_read_only`
         *     * `store_v2_transactions`
         */
        get: operations["transactions_getOrderTransactions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Metafields
         * @description Get all order metafields.
         */
        get: operations["batchMetafields_getOrdersMetafields"];
        /**
         * Update Multiple Metafields
         * @description Update multiple metafields.
         */
        put: operations["batchMetafields_updateOrdersMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createOrdersMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all order metafields.
         */
        delete: operations["batchMetafields_deleteOrdersMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/{order_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Metafields
         * @description Gets a `Metafield` object list, by `order_id`.
         *
         *     The maximum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID.
         */
        get: operations["metafields_getOrderMetafields"];
        put?: never;
        /**
         * Create Metafields
         * @description Creates an order `Metafield`.
         *
         *     The maximum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID.
         */
        post: operations["metafields_createOrderMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/{order_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Metafield
         * @description Gets a `Metafield`, by `order_id`.
         */
        get: operations["metafields_getOrderMetafield"];
        /**
         * Update Metafield
         * @description Updates a `Metafield` object.
         *
         *     The maximum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID.
         */
        put: operations["metafields_updateOrderMetafield"];
        post?: never;
        /**
         * Delete Metafield
         * @description Deletes a `Metafield`.
         */
        delete: operations["metafields_deleteOrderMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Global Order Settings
         * @description Returns global order settings.
         */
        get: operations["orderSettings_getGlobalOrderSettings"];
        /**
         * Update Global Order Settings
         * @description Updates global order settings.
         */
        put: operations["orderSettings_updateGlobalOrderSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/settings/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel Order Settings
         * @description Returns order settings for a specific channel.
         */
        get: operations["orderSettings_getChannelOrderSettings"];
        /**
         * Update Channel Order Settings
         * @description Updates order settings for a specific channel.
         *
         *      **Note:** You must override both notifications `email_addresses` or neither, i.e. either both notification `email_addresses` are an array of valid email addresses, or both `email_addresses` must be null. You may not have one set to an array of addresses and the other set to `null`.
         */
        put: operations["orderSettings_updateChannelOrderSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/{order_id}/payment_actions/capture": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Capture Order Payment
         * @description Capture the payment for an order. When there are no payment method validation issues, the capture process is successful, the `payment_status` updates to `capture pending`, and the payment request is scheduled. The payment request itself occurs asynchronously.
         *     Requires at least one of the following scopes:
         *     * `store_v2_orders`
         *     * `store_v2_transactions`
         */
        post: operations["paymentActions_captureOrderPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/{order_id}/payment_actions/void": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Void
         * @description Void the payment for an order. When there are no payment method validation issues, the void process is successful, the `payment_status` updates to `void pending`, and the void payment request is scheduled. The payment request itself occurs asynchronously.
         *
         *     Requires at least one of the following scopes:
         *     * `store_v2_orders`
         *     * `store_v2_transactions`
         */
        post: operations["paymentActions_voidOrderPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/{order_id}/payment_actions/refund_quotes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Refund Quote
         * @description Calculate the tax amount, total refund amount and get available payment options for an order refund by providing items and costs or quantities to refund.
         *
         *     Requires at least one of the following scopes:
         *     * `store_v2_orders`
         *     * `store_v2_transactions`
         *
         *     **Notes:**
         *     * Create a refund quote before performing a refund request to best avoid a `422` error. Check the refund quote's response body for the `refund_methods` array. The `amount` given in the array must match the `amount` used in the refund request body.
         *     * Order refunds should be processed sequentially. Processing multiple concurrent refunds on the same order is not yet supported.
         */
        post: operations["paymentActions_createOrderRefundQuotes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/{order_id}/payment_actions/refunds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Refunds for Order
         * @description Returns a list of refunds ordered by refund ID in ascending order for the given order.
         *
         *     Requires at least one of the following scopes:
         *     * `store_v2_transactions_read_only`
         *     * `store_v2_transactions`
         *     * `store_v2_orders_read_only`
         *     * `store_v2_orders`
         */
        get: operations["paymentActions_getOrderRefunds"];
        put?: never;
        /**
         * Create Refund
         * @description Creates a refund. When there are no payment method validation issues, the refund process is successful and the refund payment request is scheduled. The payment request itself occurs asynchronously.
         *
         *     Requires at least one of the following scopes:
         *     * `store_v2_orders`
         *     * `store_v2_transactions`
         *
         *     **Note:**
         *     Order refunds should be processed sequentially. Processing multiple concurrent refunds on the same order are not yet supported.
         */
        post: operations["paymentActions_createOrderRefund"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/{order_id}/payment_actions/refunds/{refund_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Order Refund
         * @description Returns a single refund for the given order by refund ID. The response has the same shape as the [Get Refund](/developer/api-reference/rest/admin/management/order-operations/payment-actions/get-order-refund) endpoint.
         *
         *     Requires at least one of the following scopes:
         *     * `store_v2_transactions_read_only`
         *     * `store_v2_transactions`
         *
         *     **Note:** Use a refund ID that belongs to the order in the path. The refund ID is unique across the store, so a refund ID that belongs to a different order still resolves to that refund.
         */
        get: operations["paymentActions_getOrderRefundById"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/payment_actions/refunds/{refund_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Refund
         * @description Returns a refund by refund ID.
         */
        get: operations["paymentActions_getOrderRefund"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/orders/payment_actions/refunds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Refunds
         * @description Returns a list of refunds ordered by refund ID in ascending order.
         *
         *     Requires at least one of the following scopes:
         *     * `store_v2_transactions_read_only`
         *     * `store_v2_transactions`
         *     * `store_v2_orders_read_only`
         *     * `store_v2_orders`
         */
        get: operations["paymentActions_getOrdersRefunds"];
        put?: never;
        post?: never;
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
         * TransactionEvent
         * @description Store event that created the transaction.
         * @enum {string}
         */
        TransactionEvent: "purchase" | "authorization" | "capture" | "refund" | "void" | "pending" | "settled";
        /**
         * TransactionMethod
         * @description The payment method: `credit_card` - a credit card transaction; `electronic_wallet` - an online wallet; `store_credit` - a transaction using store credit; `gift_certificate` - a transaction using a gift certificate; `custom` - manual payment methods; `token` - payment token; `nonce` - temporary payment token; `offsite` - online payment off the site; `offline` - payment method that takes place offline.
         * @enum {string}
         */
        TransactionMethod: "credit_card" | "electronic_wallet" | "gift_certificate" | "store_credit" | "apple_pay_card" | "bigpay_token" | "apple_pay_token" | "token" | "custom" | "offsite" | "offline" | "nonce";
        /**
         * TransactionGateway
         * @description The payment gateway, where applicable.
         * @enum {string}
         */
        TransactionGateway: "2checkout" | "adyen" | "amazon" | "authorizenet" | "bankdeposit" | "braintree" | "cheque" | "cod" | "custom" | "firstdatagge4" | "giftcertificate" | "hps" | "instore" | "klarna" | "migs" | "moneyorder" | "nmi" | "paypalexpress" | "paypalpaymentsprous" | "plugnpay" | "qbmsv2" | "securenet" | "square" | "storecredit" | "stripe" | "testgateway" | "usaepay";
        /**
         * TransactionStatus
         * @description Status of the transaction. `additional_action_required` means the payment is waiting for the shopper to complete an extra step before it can proceed, such as 3-D Secure authentication, a redirect to the payment provider, or approving a BigCommerce Payments or PayPal Commerce Platform PayPal, Pay Later, Venmo or bank payment at PayPal.
         * @enum {string}
         */
        TransactionStatus: "ok" | "error" | "additional_action_required";
        /**
         * TransactionOffline
         * @description Offline payment (e.g., check or purchase order).
         */
        TransactionOffline: {
            /** @description Display name for the offline payment. */
            display_name?: string;
        };
        /**
         * TransactionCustom
         * @description Custom payment from manual order.
         */
        TransactionCustom: {
            /** @description Text entered for the payment method in the control panel. */
            payment_method?: string;
        };
        /**
         * TransactionAvsResult
         * @description Address Verification Service (AVS) result from the payment gateway.
         */
        TransactionAvsResult: {
            /** @description AVS code. */
            code?: string;
            /** @description AVS message. */
            message?: string;
            /** @description AVS Code for street matching result. */
            street_match?: string;
            /** @description AVS Code for postal matching result. */
            postal_match?: string;
        };
        /**
         * TransactionCvvResult
         * @description Card Verification Value result from the payment gateway.
         */
        TransactionCvvResult: {
            /** @description CVV code. */
            code?: string;
            /** @description CVV message. */
            message?: string;
        };
        /**
         * CreditCardCardType
         * @description **Allowed values**: alelo, alia, american_express, cabal, carnet, dankort, diners_club, discover, elo, forbrugsforeningen, jcb, maestro, master, naranja, sodexo, unionpay, visa, vr
         * @enum {string}
         */
        CreditCardCardType: "alelo" | "alia" | "american_express" | "cabal" | "carnet" | "dankort" | "diners_club" | "discover" | "elo" | "forbrugsforeningen" | "jcb" | "maestro" | "master" | "naranja" | "sodexo" | "unionpay" | "visa" | "vr";
        /**
         * CreditCard
         * @description A credit card model.
         */
        CreditCard: {
            /** @description **Allowed values**: alelo, alia, american_express, cabal, carnet, dankort, diners_club, discover, elo, forbrugsforeningen, jcb, maestro, master, naranja, sodexo, unionpay, visa, vr */
            card_type?: components["schemas"]["CreditCardCardType"];
            /** @description The IIN of a credit card number. */
            card_iin?: string;
            /** @description The last 4 digits of a credit card number. */
            card_last4?: string;
            /** @description The expiry month of a credit card. */
            card_expiry_month?: number;
            /** @description The expiry year of a credit card. */
            card_expiry_year?: number;
        };
        /**
         * TransactionGiftCertificateStatus
         * @description The status of a gift certificate: `active` - gift certificate is active; `pending` - gift certificate purchase is pending; `disabled` - gift certificate is disabled; `expired` - gift certificate is expired.
         * @enum {string}
         */
        TransactionGiftCertificateStatus: "active" | "pending" | "disabled" | "expired";
        /**
         * TransactionGiftCertificate
         * @description A gift-certificate model.
         */
        TransactionGiftCertificate: {
            /** @description The gift-certificate code. */
            code?: string;
            /** @description The balance on a gift certificate when it was purchased. */
            original_balance?: number;
            /** @description The balance on a gift certificate at the time of this purchase. */
            starting_balance?: number;
            /** @description The remaining balance on a gift certificate. */
            remaining_balance?: number;
            /** @description The status of a gift certificate: `active` - gift certificate is active; `pending` - gift certificate purchase is pending; `disabled` - gift certificate is disabled; `expired` - gift certificate is expired. */
            status?: components["schemas"]["TransactionGiftCertificateStatus"];
        };
        /**
         * TransactionStoreCredit
         * @description A store credit model.
         */
        TransactionStoreCredit: {
            /** @description Remaining balance of shopperʼs store credit. */
            remaining_balance?: number;
        };
        /**
         * TransactionCustomProviderFieldResult
         * @description Fields for custom payment providers.
         */
        TransactionCustomProviderFieldResult: {
            /** @description The receipt number associated with the transaction. */
            receipt_number?: string | null;
            /** @description Authorization code for the transaction. */
            authorization_code?: string | null;
            /** @description The fraud response associated with the transaction. */
            fraud_response?: string | null;
            /**
             * float
             * @description The amount received for the transaction, divided by 100 to convert to the correct currency format.
             */
            amount_received?: string | null;
        };
        /** Transaction */
        Transaction: {
            /** @description Store event that created the transaction. */
            event: components["schemas"]["TransactionEvent"];
            /** @description The payment method: `credit_card` - a credit card transaction; `electronic_wallet` - an online wallet; `store_credit` - a transaction using store credit; `gift_certificate` - a transaction using a gift certificate; `custom` - manual payment methods; `token` - payment token; `nonce` - temporary payment token; `offsite` - online payment off the site; `offline` - payment method that takes place offline. */
            method: components["schemas"]["TransactionMethod"];
            /** @description Amount of money in the transaction. */
            amount: number;
            /**
             * Format: ISO-4217
             * @description Currency used for the transaction.
             */
            currency: string;
            /** @description The payment gateway, where applicable. */
            gateway: components["schemas"]["TransactionGateway"];
            /** @description The transaction ID returned by the payment gateway for this transaction item. */
            gateway_transaction_id?: string;
            /** @description True if the transaction performed was a test, or if the gateway is in test mode. */
            test?: boolean;
            /** @description Status of the transaction. `additional_action_required` means the payment is waiting for the shopper to complete an extra step before it can proceed, such as 3-D Secure authentication, a redirect to the payment provider, or approving a BigCommerce Payments or PayPal Commerce Platform PayPal, Pay Later, Venmo or bank payment at PayPal. */
            status?: components["schemas"]["TransactionStatus"];
            /** @description Result of gateway fraud review, if any. Default is `false`. */
            fraud_review?: boolean;
            /** @description Identifier for an existing transaction upon which this transaction acts. */
            reference_transaction_id?: number;
            /** @description Offline payment (e.g., check or purchase order). */
            offline?: components["schemas"]["TransactionOffline"] | null;
            /** @description Custom payment from manual order. */
            custom?: components["schemas"]["TransactionCustom"] | null;
            /** @description The payment method ID used for this transaction. */
            payment_method_id?: string;
            /** @description Unique identifier for the transaction. */
            id?: number;
            /** @description Identifier for the BigCommerce Order with which this transaction is associated. */
            order_id?: string;
            /**
             * Format: date-time
             * @description The date/time of the transaction in ISO-8601 format.
             */
            date_created?: string;
            /** @description This field contains the internal BigPay token for the stored card, mapped to the third-party token. When the optional feature to expose provider tokens is enabled, the payment provider's instrument token and customer identifier are exposed via `provider_instrument_token` and `provider_customer_id`. These tokens are read-only and do not return any information about the payment. */
            payment_instrument_token?: string | null;
            /**
             * @description The payment provider's instrument token associated with the stored instrument used to process this transaction, if applicable.
             *
             *     **Note:** This field is connected to an optional feature and may not be returned when using this endpoint. If your implementation requires access to this field, please reach out to support or your account manager to enable the inclusion of a provider token here.
             */
            provider_instrument_token?: string | null;
            /**
             * @description The payment provider's customer identifier associated with the stored instrument used to process this transaction, if applicable.
             *
             *     **Note:** This field is connected to an optional feature and may not be returned when using this endpoint. If your implementation requires access to this field, please reach out to support or your account manager to enable the inclusion of a provider customer id here.
             */
            provider_customer_id?: string | null;
            /** @description Address Verification Service (AVS) result from the payment gateway. */
            avs_result?: components["schemas"]["TransactionAvsResult"];
            /** @description Card Verification Value result from the payment gateway. */
            cvv_result?: components["schemas"]["TransactionCvvResult"];
            credit_card?: components["schemas"]["CreditCard"];
            /** @description A gift-certificate model. */
            gift_certificate?: components["schemas"]["TransactionGiftCertificate"] | null;
            /** @description A store credit model. */
            store_credit?: components["schemas"]["TransactionStoreCredit"] | null;
            /** @description Fields for custom payment providers. */
            custom_provider_field_result?: components["schemas"]["TransactionCustomProviderFieldResult"] | null;
        };
        /** links_Full */
        links_Full: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /** pagination_Full */
        pagination_Full: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description The page you are currently on within the collection. */
            current_page?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            links?: components["schemas"]["links_Full"];
        };
        /** metaCollection_Full */
        metaCollection_Full: {
            pagination?: components["schemas"]["pagination_Full"];
        };
        /** Transactions_getOrderTransactions_Response_200 */
        Transactions_getOrderTransactions_Response_200: {
            data?: components["schemas"]["Transaction"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * GetOrderTransactionsRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetOrderTransactionsRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * GetOrderTransactionsRequestServiceUnavailableError
         * @description Error payload for the BigCommerce API.
         */
        GetOrderTransactionsRequestServiceUnavailableError: {
            /** @description 503 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * OrdersMetafieldsGetParametersDirection
         * @enum {string}
         */
        OrdersMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * OrdersMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        OrdersMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
        /**
         * MetafieldBasePermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     |Value|Description |
         *     |:-|:-|
         *     |`app_only`|Private to the app that owns the field|
         *     |`read`|Visible to other API consumers|
         *     |`write`|Open for reading and writing by other API consumers|
         *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
         *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
         * @enum {string}
         */
        MetafieldBasePermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldBaseResourceType
         * @description The type of resource with which the metafield is associated.
         * @enum {string}
         */
        MetafieldBaseResourceType: "order" | "brand" | "product" | "variant" | "category";
        /**
         * Metafield
         * @description Allows app partners to write custom data to various resources in the API.
         */
        Metafield: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description |
             *     |:-|:-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["MetafieldBasePermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldBaseResourceType"];
            /** @description The unique identifier for the resource with which the metafield is associated. */
            resource_id?: number;
            /** @description The unique identifier for the metafields. */
            id?: number;
            /**
             * Format: date-time
             * @description Date and time of the metafieldʼs creation.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date and time when the metafield was last updated.
             */
            date_modified?: string;
            /** @description Client ID for the metafieldʼs creator. */
            owner_client_id?: string;
        };
        /**
         * CollectionMetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        CollectionMetaPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * CollectionMetaPagination
         * @description Data about the response, including pagination and collection totals.
         */
        CollectionMetaPagination: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description The page you are currently on within the collection. */
            current_page?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["CollectionMetaPaginationLinks"];
        };
        /**
         * CollectionMeta
         * @description Data about the response, including pagination and collection totals.
         */
        CollectionMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["CollectionMetaPagination"];
        };
        /**
         * MetaFieldCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse: {
            data?: components["schemas"]["Metafield"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /**
         * OrdersMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     |Value|Description |
         *     |:-|:-|
         *     |`app_only`|Private to the app that owns the field|
         *     |`read`|Visible to other API consumers|
         *     |`write`|Open for reading and writing by other API consumers|
         *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
         *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
         * @enum {string}
         */
        OrdersMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * OrdersMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        OrdersMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description |
             *     |:-|:-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["OrdersMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the order with which the metafield is associated. */
            resource_id: number;
        };
        /** BatchOperationMeta */
        BatchOperationMeta: {
            /** @description The total number of operations in the batch. */
            total?: number;
            /** @description The number of failed operations in the batch. */
            success?: number;
            /** @description The number of failed operations in the batch. */
            failed?: number;
        };
        /**
         * MetaFieldCollectionResponse_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["BatchOperationMeta"];
        };
        /** CreateOrdersMetafieldsRequestBadRequestError */
        CreateOrdersMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * ErrorDetail
         * @description Error detail response payload for the BigCommerce API.
         */
        ErrorDetail: Record<string, unknown>;
        /**
         * Error
         * @description Error response payload for the BigCommerce API.
         */
        Error: {
            /** @description The HTTP status code for the error. */
            status?: number;
            /** @description The error title. */
            title?: string;
            /** @description The error type. */
            type?: string;
            errors?: components["schemas"]["ErrorDetail"];
        };
        /**
         * WriteCollectionPartialSuccessMeta
         * @description Additional data about the response.
         */
        WriteCollectionPartialSuccessMeta: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items that were successfully deleted. */
            success?: number;
            /** @description Total number of items that failed to be deleted. */
            failed?: number;
        };
        /**
         * MetaFieldCollectionResponsePartialSuccess_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponsePartialSuccess_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            errors?: components["schemas"]["Error"][];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /**
         * OrdersMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     |Value|Description |
         *     |:-|:-|
         *     |`app_only`|Private to the app that owns the field|
         *     |`read`|Visible to other API consumers|
         *     |`write`|Open for reading and writing by other API consumers|
         *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
         *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
         * @enum {string}
         */
        OrdersMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * OrdersMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        OrdersMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description |
             *     |:-|:-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["OrdersMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID of metafield to update. */
            id: number;
        };
        /** UpdateOrdersMetafieldsRequestBadRequestError */
        UpdateOrdersMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * WriteCollectionSuccessMeta
         * @description Additional data about the response.
         */
        WriteCollectionSuccessMeta: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items that were successfully deleted. */
            success?: number;
            /** @description Total number of items that failed to be deleted. */
            failed?: number;
        };
        /**
         * MetaFieldCollectionDeleteResponseSuccess
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionDeleteResponseSuccess: {
            data?: number[];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["WriteCollectionSuccessMeta"];
        };
        /** DeleteOrdersMetafieldsRequestBadRequestError */
        DeleteOrdersMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * MetaFieldCollectionResponsePartialSuccess_DELETE
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponsePartialSuccess_DELETE: {
            data?: number[];
            errors?: components["schemas"]["Error"][];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /**
         * OrdersOrderIdMetafieldsGetParametersDirection
         * @enum {string}
         */
        OrdersOrderIdMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * MetafieldBasePostPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     |Value|Description |
         *     |:-|:-|
         *     |`app_only`|Private to the app that owns the field|
         *     |`read`|Visible to other API consumers|
         *     |`write`|Open for reading and writing by other API consumers|
         *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
         *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
         * @enum {string}
         */
        MetafieldBasePostPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldBase_Post
         * @description Common Metafield properties.
         */
        MetafieldBase_Post: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description |
             *     |:-|:-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["MetafieldBasePostPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /**
         * MetafieldResponse
         * @description Response payload for the BigCommerce API.
         */
        MetafieldResponse: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateOrderMetafieldRequestBadRequestError */
        CreateOrderMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /**
         * NotFound
         * @description Error payload for the BigCommerce API.
         */
        NotFound: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The resource at that URL is not found. */
            title?: string;
            type?: string;
            /** @description Empty for 200 responses. */
            errors?: unknown[];
        };
        /**
         * MetafieldPut
         * @description The model for a PUT to update metafield.
         */
        MetafieldPut: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description |
             *     |:-|:-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["MetafieldBasePostPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
        };
        /** UpdateOrderMetafieldRequestBadRequestError */
        UpdateOrderMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * OrdersSettingsGetResponsesContentApplicationJsonSchemaNotificationsOrderPlaced
         * @description Global order notification settings.
         */
        OrdersSettingsGetResponsesContentApplicationJsonSchemaNotificationsOrderPlaced: {
            /** @description Email addresses order notifications will be sent to. Empty array disables order notifications. Not nullable. */
            email_addresses?: string[];
        };
        /**
         * OrdersSettingsGetResponsesContentApplicationJsonSchemaNotificationsForwardInvoice
         * @description Global order invoice forward settings.
         */
        OrdersSettingsGetResponsesContentApplicationJsonSchemaNotificationsForwardInvoice: {
            /** @description Email addresses order invoices will be forwarded to. Empty array disables forwarding order invoices. Not nullable. */
            email_addresses?: string[];
        };
        /**
         * OrdersSettingsGetResponsesContentApplicationJsonSchemaNotifications
         * @description Global notification settings.
         */
        OrdersSettingsGetResponsesContentApplicationJsonSchemaNotifications: {
            /** @description Global order notification settings. */
            order_placed?: components["schemas"]["OrdersSettingsGetResponsesContentApplicationJsonSchemaNotificationsOrderPlaced"];
            /** @description Global order invoice forward settings. */
            forward_invoice?: components["schemas"]["OrdersSettingsGetResponsesContentApplicationJsonSchemaNotificationsForwardInvoice"];
        };
        /** Order Settings_getGlobalOrderSettings_Response_200 */
        Order_Settings_getGlobalOrderSettings_Response_200: {
            /** @description Global notification settings. */
            notifications?: components["schemas"]["OrdersSettingsGetResponsesContentApplicationJsonSchemaNotifications"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** BetaErrorResponseErrors */
        BetaErrorResponseErrors: Record<string, unknown>;
        /**
         * betaErrorResponse
         * @description Error payload for the BigCommerce API.
         */
        betaErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["BetaErrorResponseErrors"];
        };
        /** ErrorResponse400 */
        ErrorResponse400: {
            schema?: components["schemas"]["betaErrorResponse"];
        };
        /**
         * GlobalOrderSettingsNotificationsOrderPlaced
         * @description Global order notification settings.
         */
        GlobalOrderSettingsNotificationsOrderPlaced: {
            /** @description Email addresses order notifications will be sent to. Empty array disables order notifications. Not nullable. */
            email_addresses?: string[];
        };
        /**
         * GlobalOrderSettingsNotificationsForwardInvoice
         * @description Global order invoice forward settings.
         */
        GlobalOrderSettingsNotificationsForwardInvoice: {
            /** @description Email addresses order invoices will be forwarded to. Empty array disables forwarding order invoices. Not nullable. */
            email_addresses?: string[];
        };
        /**
         * GlobalOrderSettingsNotifications
         * @description Global notification settings.
         */
        GlobalOrderSettingsNotifications: {
            /** @description Global order notification settings. */
            order_placed?: components["schemas"]["GlobalOrderSettingsNotificationsOrderPlaced"];
            /** @description Global order invoice forward settings. */
            forward_invoice?: components["schemas"]["GlobalOrderSettingsNotificationsForwardInvoice"];
        };
        /** GlobalOrderSettings */
        GlobalOrderSettings: {
            /** @description Global notification settings. */
            notifications?: components["schemas"]["GlobalOrderSettingsNotifications"];
        };
        /**
         * OrdersSettingsPutResponsesContentApplicationJsonSchemaNotificationsOrderPlaced
         * @description Global order notification settings.
         */
        OrdersSettingsPutResponsesContentApplicationJsonSchemaNotificationsOrderPlaced: {
            /** @description Email addresses order notifications will be sent to. Empty array disables order notifications. Not nullable. */
            email_addresses?: string[];
        };
        /**
         * OrdersSettingsPutResponsesContentApplicationJsonSchemaNotificationsForwardInvoice
         * @description Global order invoice forward settings.
         */
        OrdersSettingsPutResponsesContentApplicationJsonSchemaNotificationsForwardInvoice: {
            /** @description Email addresses order invoices will be forwarded to. Empty array disables forwarding order invoices. Not nullable. */
            email_addresses?: string[];
        };
        /**
         * OrdersSettingsPutResponsesContentApplicationJsonSchemaNotifications
         * @description Global notification settings.
         */
        OrdersSettingsPutResponsesContentApplicationJsonSchemaNotifications: {
            /** @description Global order notification settings. */
            order_placed?: components["schemas"]["OrdersSettingsPutResponsesContentApplicationJsonSchemaNotificationsOrderPlaced"];
            /** @description Global order invoice forward settings. */
            forward_invoice?: components["schemas"]["OrdersSettingsPutResponsesContentApplicationJsonSchemaNotificationsForwardInvoice"];
        };
        /** Order Settings_updateGlobalOrderSettings_Response_200 */
        Order_Settings_updateGlobalOrderSettings_Response_200: {
            /** @description Global notification settings. */
            notifications?: components["schemas"]["OrdersSettingsPutResponsesContentApplicationJsonSchemaNotifications"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** ErrorResponse422 */
        ErrorResponse422: {
            schema?: components["schemas"]["betaErrorResponse"];
        };
        /**
         * OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotificationsOrderPlaced
         * @description Channel order notification settings.
         */
        OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotificationsOrderPlaced: {
            /** @description Email addresses channel order notifications will be sent to. If null will fall back to global value. Empty array disables order notifications for channel. */
            email_addresses?: string[] | null;
        };
        /**
         * OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotificationsForwardInvoice
         * @description Channel order invoice forward settings.
         */
        OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotificationsForwardInvoice: {
            /** @description Email addresses channel order invoices will be forwarded to. If null will fall back to global value. Empty array disables forwarding order invoices for channel. */
            email_addresses?: string[] | null;
        };
        /**
         * OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotifications
         * @description Channel notification settings.
         */
        OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotifications: {
            /** @description Channel order notification settings. */
            order_placed?: components["schemas"]["OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotificationsOrderPlaced"];
            /** @description Channel order invoice forward settings. */
            forward_invoice?: components["schemas"]["OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotificationsForwardInvoice"];
        };
        /** Order Settings_getChannelOrderSettings_Response_200 */
        Order_Settings_getChannelOrderSettings_Response_200: {
            /** @description Channel notification settings. */
            notifications?: components["schemas"]["OrdersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaNotifications"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * ChannelOrderSettingsNotificationsOrderPlaced
         * @description Channel order notification settings.
         */
        ChannelOrderSettingsNotificationsOrderPlaced: {
            /** @description Email addresses channel order notifications will be sent to. If null will fall back to global value. Empty array disables order notifications for channel. */
            email_addresses?: string[] | null;
        };
        /**
         * ChannelOrderSettingsNotificationsForwardInvoice
         * @description Channel order invoice forward settings.
         */
        ChannelOrderSettingsNotificationsForwardInvoice: {
            /** @description Email addresses channel order invoices will be forwarded to. If null will fall back to global value. Empty array disables forwarding order invoices for channel. */
            email_addresses?: string[] | null;
        };
        /**
         * ChannelOrderSettingsNotifications
         * @description Channel notification settings.
         */
        ChannelOrderSettingsNotifications: {
            /** @description Channel order notification settings. */
            order_placed?: components["schemas"]["ChannelOrderSettingsNotificationsOrderPlaced"];
            /** @description Channel order invoice forward settings. */
            forward_invoice?: components["schemas"]["ChannelOrderSettingsNotificationsForwardInvoice"];
        };
        /** ChannelOrderSettings */
        ChannelOrderSettings: {
            /** @description Channel notification settings. */
            notifications?: components["schemas"]["ChannelOrderSettingsNotifications"];
        };
        /**
         * OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotificationsOrderPlaced
         * @description Channel order notification settings.
         */
        OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotificationsOrderPlaced: {
            /** @description Email addresses channel order notifications will be sent to. If null will fall back to global value. Empty array disables order notifications for channel. */
            email_addresses?: string[] | null;
        };
        /**
         * OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotificationsForwardInvoice
         * @description Channel order invoice forward settings.
         */
        OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotificationsForwardInvoice: {
            /** @description Email addresses channel order invoices will be forwarded to. If null will fall back to global value. Empty array disables forwarding order invoices for channel. */
            email_addresses?: string[] | null;
        };
        /**
         * OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotifications
         * @description Channel notification settings.
         */
        OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotifications: {
            /** @description Channel order notification settings. */
            order_placed?: components["schemas"]["OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotificationsOrderPlaced"];
            /** @description Channel order invoice forward settings. */
            forward_invoice?: components["schemas"]["OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotificationsForwardInvoice"];
        };
        /** Order Settings_updateChannelOrderSettings_Response_200 */
        Order_Settings_updateChannelOrderSettings_Response_200: {
            /** @description Channel notification settings. */
            notifications?: components["schemas"]["OrdersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaNotifications"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** Payment Actions_captureOrderPayment_Response_201 */
        Payment_Actions_captureOrderPayment_Response_201: Record<string, unknown>;
        /**
         * error_Base
         * @description Error payload for the BigCommerce API.
         */
        error_Base: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** ErrorDetailedFullErrors */
        ErrorDetailedFullErrors: Record<string, unknown>;
        /** errorDetailed_Full */
        errorDetailed_Full: {
            errors?: components["schemas"]["ErrorDetailedFullErrors"];
        };
        /** Payment Actions_voidOrderPayment_Response_201 */
        Payment_Actions_voidOrderPayment_Response_201: Record<string, unknown>;
        /**
         * QuantityBoundItemItemType
         * @description Type of refund.
         * @enum {string}
         */
        QuantityBoundItemItemType: "PRODUCT" | "GIFT_WRAPPING";
        /**
         * RefundItemAdjustment
         * @description Use to reduce the amount refunded for an item.
         */
        RefundItemAdjustment: {
            /** @description A negative 2 decimal place rounded value to deduct from the amount refunded. */
            amount?: number;
            /** @description Description of reason for the adjustment. */
            description?: string;
        };
        /**
         * QuantityBoundItem
         * @description Quantity Bound Item
         *
         *     Type of refund item that capture refunding of items in the order that are of type quantity.
         *     * `PRODUCT`
         *     * `GIFT_WRAPPING`
         */
        QuantityBoundItem: {
            /** @description Type of refund. */
            item_type: components["schemas"]["QuantityBoundItemItemType"];
            /** @description Order Product ID. */
            item_id: number;
            /** @description Array of product refund deductions */
            adjustments?: components["schemas"]["RefundItemAdjustment"][];
            quantity: number;
            /** @description Reason for refund. */
            reason?: string;
        };
        /**
         * AmountBoundItemItemType
         * @description Type of refund.
         * @enum {string}
         */
        AmountBoundItemItemType: "ORDER" | "SHIPPING" | "HANDLING" | "TAX" | "FEE";
        /**
         * Amount
         * @description A non-negative 2 decimal place rounded value that represents the amount that can be charged/refunded with payment providers. When creating refunds and refund quotes, this field becomes irrelevant when you select PRODUCT or GIFT_WRAPPING for `item_type`.
         */
        Amount: string;
        /**
         * AmountBoundItem
         * @description Amount Bound Item
         *
         *     Type of refund item that capture refunding of items in the order that are of type amount.
         *     * `ORDER`
         *     * `SHIPPING`
         *     * `HANDLING`
         *     * `TAX`
         *     * `FEE`
         */
        AmountBoundItem: {
            /** @description Type of refund. */
            item_type: components["schemas"]["AmountBoundItemItemType"];
            /** @description Order address ID. */
            item_id: number;
            amount: components["schemas"]["Amount"];
            /** @description Explanation of refund. */
            reason?: string;
        };
        /**
         * TaxExemptItemItemType
         * @description The type of refund. When `item_type` is set to `ORDER`, tax is not re-calculated.
         * @enum {string}
         */
        TaxExemptItemItemType: "ORDER";
        /**
         * TaxExemptItem
         * @description Use this to refund a custom value at the order level. When `item_type` is set to `ORDER`, tax is not re-calculated.
         */
        TaxExemptItem: {
            /** @description The type of refund. When `item_type` is set to `ORDER`, tax is not re-calculated. */
            item_type?: components["schemas"]["TaxExemptItemItemType"];
            /**
             * Format: double
             * @description Numeric ID of the product in the order.
             */
            item_id?: number;
            amount?: components["schemas"]["Amount"];
            /** @description Reason for the refund. */
            reason?: string;
        };
        /**
         * FeeItemItemType
         * @description The type of refund.
         * @enum {string}
         */
        FeeItemItemType: "FEE";
        /**
         * FeeItem
         * @description Use this field to refund a custom fee at the order level.
         */
        FeeItem: {
            /** @description The type of refund. */
            item_type?: components["schemas"]["FeeItemItemType"];
            /**
             * Format: double
             * @description Numeric ID of the fee in the order.
             */
            item_id?: number;
            amount?: components["schemas"]["Amount"];
            /** @description Reason for the refund. */
            reason?: string;
        };
        /** ItemsRefund */
        ItemsRefund: components["schemas"]["QuantityBoundItem"] | components["schemas"]["AmountBoundItem"] | components["schemas"]["TaxExemptItem"] | components["schemas"]["FeeItem"];
        /** RefundQuote_ItemsRefund */
        RefundQuote_ItemsRefund: {
            items: components["schemas"]["ItemsRefund"][];
        };
        /**
         * TaxAdjustmentAmount
         * @description Amount to be used when tax may have been overcharged for an order, such as when the value for a partial refund is overridden. This amount should be equal to the calculated overcharged value, or should be used with `merchant_calculated_override` to override the value. If not, this will result in a `422` error.
         */
        TaxAdjustmentAmount: string;
        /** RefundQuote_TaxAdjustmentAmount */
        RefundQuote_TaxAdjustmentAmount: {
            tax_adjustment_amount: components["schemas"]["TaxAdjustmentAmount"];
        };
        /**
         * RefundQuote_Post
         * @description Request body for refund quotes.
         */
        RefundQuote_Post: components["schemas"]["RefundQuote_ItemsRefund"] | components["schemas"]["RefundQuote_TaxAdjustmentAmount"];
        /**
         * AdjustmentAmount
         * @description A negative or positive 2 decimal place rounded value that represents the difference between the refund amount requested in the refund quote and the actual amount that is refundable on the order. This value is negative when the refund amount requested in the refund quote is more than the total refundable amount. This value is positive when the total refundable amount has increased, e.g. as a result of rounding.
         */
        AdjustmentAmount: string;
        /** PaymentOption */
        PaymentOption: {
            /** @description Name of the payment method. */
            provider_id?: string;
            /** @description Description for payment provider. */
            provider_description?: string;
            /**
             * Format: double
             * @description Amount to be refunded with this payment provider.
             */
            amount?: number;
            /** @description Indicates the payment must be done offline due to constraints of the payment provider, such as partial refunds not being supported, or it being offline only such as cash on delivery of bank deposit. */
            offline?: boolean;
            /** @description Indicates if the payment provider is a strictly offline provider, such as cash on delivery or bank deposit. */
            offline_provider?: boolean;
            /** @description Reason the payment option is offline only, if applicable. */
            offline_reason?: string;
        };
        /** RefundMethod */
        RefundMethod: components["schemas"]["PaymentOption"][];
        /** RefundQuote_Full */
        RefundQuote_Full: {
            /** @description ID of the order to be refunded. */
            order_id?: number;
            /** @description A non-negative 2 decimal place rounded value that represents the amount that can be charged/refunded with payment providers. When creating refunds and refund quotes, this field becomes irrelevant when you select PRODUCT or GIFT_WRAPPING for `item_type`. */
            total_refund_amount?: number;
            /** Format: double */
            total_refund_tax_amount?: number;
            /** Format: double */
            order_level_refund_amount?: number;
            /**
             * Format: double
             * @description Indicates rounding value to bring `refund_total` to an amount refundable with payment providers (in this case to 2 decimal places).
             */
            rounding?: number;
            /** @description A negative or positive 2 decimal place rounded value that represents the difference between the refund amount requested in the refund quote and the actual amount that is refundable on the order. This value is negative when the refund amount requested in the refund quote is more than the total refundable amount. This value is positive when the total refundable amount has increased, e.g. as a result of rounding. */
            adjustment?: number;
            /** @description Indicate if `total_refund_amount` includes tax amount. */
            tax_inclusive?: boolean;
            /**
             * @description An array of available refund methods.
             *
             *     Note that `refund_methods` is an array of refund methods, with each refund method being an array of payment options.
             *
             *     For example, if the order was placed by a combination of store credit and bank deposit the refund methods would be:
             *
             *     ```json
             *     {
             *       "refund_methods": [
             *         [
             *           {
             *             "provider_id": "storecredit",
             *             "provider_description": "Store Credit",
             *             "amount": 119.35,
             *             "offline": false,
             *             "offline_provider": false,
             *             "offline_reason": ""
             *           }
             *         ],
             *         [
             *           {
             *             "provider_id": "custom",
             *             "provider_description": "Custom",
             *             "amount": 119.35,
             *             "offline": true,
             *             "offline_provider": true,
             *             "offline_reason": "This is an offline payment provider."
             *           }
             *         ],
             *         [
             *           {
             *             "provider_id": "bankdeposit",
             *             "provider_description": "Bank Deposit",
             *             "amount": 80.35,
             *             "offline": true,
             *             "offline_provider": true,
             *             "offline_reason": "This is an offline payment provider."
             *           },
             *           {
             *             "provider_id": "storecredit",
             *             "provider_description": "Store Credit",
             *             "amount": 39,
             *             "offline": false,
             *             "offline_provider": false,
             *             "offline_reason": ""
             *           }
             *         ]
             *       ]
             *     }
             *     ```
             *
             *     In this case there are three refund methods available to the merchant:
             *     1. Refund up to the entire order amount to store credit.
             *     2. Mark an amount up to the full order amount as refunded externally, through a provider or means not represented directly in BC ("custom").
             *     3. Refund the amount paid by store credit to store credit, and the amount paid by bank deposit with a manual refund, which will be recorded as being refunded against the bank deposit.
             */
            refund_methods?: components["schemas"]["RefundMethod"][];
        };
        /** Payment Actions_createOrderRefundQuotes_Response_200 */
        Payment_Actions_createOrderRefundQuotes_Response_200: {
            data?: components["schemas"]["RefundQuote_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * RefundItemItemType
         * @description Type of item that was refunded.
         * @enum {string}
         */
        RefundItemItemType: "PRODUCT" | "GIFT_WRAPPING" | "SHIPPING" | "HANDLING" | "ORDER" | "FEE";
        /** RefundItem */
        RefundItem: {
            /** @description Type of item that was refunded. */
            item_type?: components["schemas"]["RefundItemItemType"];
            /** @description order_product.id corresponding to the item_types of PRODUCT, GIFT_WRAPPING. order_address.id corresponding to the item_types of SHIPPING, HANDLING. order.id corresponding to the item_type of ORDER. */
            item_id?: number;
            /** @description Reason for refunding an item. */
            reason?: string;
            /** @description Quantity of item refunded. Note: this will only be populated for item_type PRODUCT */
            quantity?: number;
            /** @description Adjustments to apply to the refunded amount for an item. Only supported for item_type PRODUCT */
            adjustments?: components["schemas"]["RefundItemAdjustment"][];
            requested_amount?: components["schemas"]["Amount"];
        };
        /** RefundPayment */
        RefundPayment: {
            /** @description Reference to refund payment ID. */
            id?: number;
            /** @description Reference to payment provider. */
            provider_id?: string;
            amount?: components["schemas"]["Amount"];
            /** @description Indicate whether payment was offline. */
            offline?: boolean;
            /** @description Indicate if this payment has been declined by payment provider. */
            is_declined?: boolean;
            /** @description Message indicate why payment was declined. */
            declined_message?: string;
            /** @description The BigCommerce `transaction_id`. */
            transaction_id?: string;
        };
        /** Refund */
        Refund: {
            /** @description Refund resource ID. */
            id?: number;
            /** @description Reference to order ID. */
            order_id?: number;
            /** @description Reference to the userʼs ID who create this refund. This is automatically populated by BigCommerce. */
            user_id?: number;
            /**
             * Format: date-time
             * @description Timestamp of when this refund was created.
             */
            created?: string;
            /** @description Reason for refund. */
            reason?: string;
            total_amount?: components["schemas"]["Amount"];
            /**
             * Format: double
             * @description Total tax amount refunded back to the shopper. Note: `order_level_amount` does not affect tax liability. This can be a negative amount indicating we have collected tax by refunding less to the customer.
             */
            total_tax?: number;
            /** @description Whether refund amount and tax are provided explicitly by merchant override. */
            uses_merchant_override_values?: boolean;
            /** @description Array of items refunded. In cases when `tax_refund_adjustment` was used to create the refund, this array will be empty. */
            items?: components["schemas"]["RefundItem"][];
            /** @description An array of refund payments made to payment providers. */
            payments?: components["schemas"]["RefundPayment"][];
        };
        /**
         * Payment Actions_getOrderRefunds_Response_200
         * @description Response payload for Refund resource.
         */
        Payment_Actions_getOrderRefunds_Response_200: {
            /** @description Collection of Refunds */
            data?: components["schemas"]["Refund"][];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** PaymentRequest */
        PaymentRequest: {
            /** @description Reference to payment provider. */
            provider_id?: string;
            /**
             * Format: double
             * @description Amount refunded with this provider.
             */
            amount?: number;
            /** @description Whether the payment was marked as offline or performed through an online payment service. */
            offline?: boolean;
        };
        /**
         * MerchantOverride
         * @description Merchant explicitly provided override based on their own calculation.
         *
         *     This override gives merchants the flexibility to
         *     - bypass any tax correction due to tax rate/providers changes between when a customer places an order and a merchant initiates a refund
         *     - use explicit values calculated by external systems (e.g., merchants' own Extended Producer Responsibility or Order Management System)
         *
         *     When using this when submitting refunds, please update the amount in payments section of the request payload to match the override value.
         *
         *     Note: when using the override, BC internal tax based refund calculation is skipped and therefore order/taxes records are not updated.
         */
        MerchantOverride: {
            /** @description A non-negative 2 decimal place rounded value that represents the amount that to be used as override for the refund. */
            total_amount: number;
            /**
             * Format: double
             * @description Total tax amount refunded back to the shopper. Use 0 value if there is no tax liability change for the refund or tax does not need to be recorded on the refund and would be handled externally.
             */
            total_tax: number;
        };
        /** RefundRequest_Post_Items */
        RefundRequest_Post_Items: {
            items: components["schemas"]["ItemsRefund"][];
            payments: components["schemas"]["PaymentRequest"][];
            merchant_calculated_override?: components["schemas"]["MerchantOverride"];
        };
        /** RefundRequest_Post_TaxAdjustmentAmount */
        RefundRequest_Post_TaxAdjustmentAmount: {
            tax_adjustment_amount: components["schemas"]["TaxAdjustmentAmount"];
            merchant_calculated_override?: components["schemas"]["MerchantOverride"];
        };
        /**
         * RefundRequest_Post
         * @description Request body for refund requests.
         */
        RefundRequest_Post: components["schemas"]["RefundRequest_Post_Items"] | components["schemas"]["RefundRequest_Post_TaxAdjustmentAmount"];
        /** Payment Actions_createOrderRefund_Response_200 */
        Payment_Actions_createOrderRefund_Response_200: {
            data?: components["schemas"]["Refund"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateOrderRefundRequestUnprocessableEntityError */
        CreateOrderRefundRequestUnprocessableEntityError: {
            data?: components["schemas"]["ErrorResponse"][];
        };
        /**
         * FailedQuoteError
         * @description Failed quote response.
         */
        FailedQuoteError: {
            order_id?: number;
            /** @description HTTP status code. */
            status?: number;
            /** @description Details why the request failed. */
            error?: string;
        };
        /**
         * MetaMetaLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        MetaMetaLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * MetaMeta
         * @description Data about the response, including pagination and collection totals.
         */
        MetaMeta: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description The page you are currently on within the collection. */
            current_page?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["MetaMetaLinks"];
        };
        /** Meta */
        Meta: {
            /** @description Data about the response, including pagination and collection totals. */
            meta?: components["schemas"]["MetaMeta"];
        };
        /** CreateOrderRefundRequestServiceUnavailableError */
        CreateOrderRefundRequestServiceUnavailableError: {
            data?: components["schemas"]["FailedQuoteError"][];
            meta?: components["schemas"]["Meta"];
        };
        /** RefundIdGetDataPaymentsItems */
        RefundIdGetDataPaymentsItems: {
            /** @description Reference to refund payment ID. */
            id?: number;
            /**
             * @description Reference to payment provider.
             *     example: storecredit
             */
            provider_id?: string;
            /**
             * Format: double
             * @description A non-negative two decimal place rounded value represents the amount that can be charged/refunded with payment providers.
             */
            amount?: number;
            /** @description Indicates whether the payment was offline. */
            offline?: boolean;
            /** @description Indicates if this payment has been declined by the payment provider. */
            is_declined?: boolean;
            /** @description Message indicates why the payment was declined. */
            declined_message?: string;
        };
        /**
         * RefundIdGetDataItemsItemsItemType
         * @description Type of item that was refunded.
         * @enum {string}
         */
        RefundIdGetDataItemsItemsItemType: "PRODUCT" | "GIFT_WRAPPING" | "SHIPPING" | "HANDLING" | "ORDER" | "FEE";
        /** RefundIdGetDataItemsItems */
        RefundIdGetDataItemsItems: {
            /** @description Type of item that was refunded. */
            item_type?: components["schemas"]["RefundIdGetDataItemsItemsItemType"];
            /** @description `order_product.id` corresponding to the item_types of PRODUCT, GIFT_WRAPPING. `order_address.id` corresponding to the item_types of SHIPPING, HANDLING. `order.id` corresponding to the item_type of ORDER, FEE. */
            item_id?: number;
            /** @description Quantity of item refunded. Note: this will only be populated for item_type PRODUCT. */
            quantity?: number;
            /** @description A non-negative two decimal place rounded value that represents the amount that can be refunded with the payment provider(s). */
            requested_amount?: string | null;
            /** @description Reason for refunding an item. */
            reason?: string;
        };
        /** RefundIdGetData */
        RefundIdGetData: {
            /** @description Refund ID for the returned refund. */
            id?: number;
            /** @description Order ID associated with the refund. */
            order_id?: number;
            /** @description Reference to the user ID who created the refund. This is automatically populated by BigCommerce. */
            user_id?: number;
            /**
             * Format: date-time
             * @description Timestamp of when the refund was created.
             */
            created?: string;
            /** @description Reason for refund. */
            reason?: string;
            /**
             * Format: double
             * @description A non-negative 2 decimal place rounded value that represents the amount that can be refunded with the correct payment provider(s).
             */
            total_amount?: number;
            /**
             * Format: double
             * @description Total tax amount refunded back to the shopper. This can be a negative amount indicating we have collected tax by refunding less to the customer.
             */
            total_tax?: number;
            /** @description Whether refund amount and tax are provided explicitly by merchant override. */
            uses_merchant_override_values?: boolean;
            payments?: components["schemas"]["RefundIdGetDataPaymentsItems"][];
            /** @description Array of items refunded. In cases when `tax_refund_adjustment` was used to create the refund, this array will be empty. */
            items?: components["schemas"]["RefundIdGetDataItemsItems"][];
        };
        /** RefundID_Get */
        RefundID_Get: {
            data?: components["schemas"]["RefundIdGetData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * Payment Actions_getOrdersRefunds_Response_200
         * @description Response payload for Refund resource.
         */
        Payment_Actions_getOrdersRefunds_Response_200: {
            /** @description Collection of Refunds */
            data?: components["schemas"]["Refund"][];
            meta?: components["schemas"]["metaEmpty_Full"];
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
    transactions_getOrderTransactions: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Response payload for the BigCommerce Order Transactions API. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Transactions_getOrderTransactions_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetOrderTransactionsRequestNotFoundError"];
                };
            };
            /** @description Service Unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetOrderTransactionsRequestServiceUnavailableError"];
                };
            };
        };
    };
    batchMetafields_getOrdersMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter using a comma-separated list of metafield keys. Could be used with vanilla `key` query parameter. */
                "key:in"?: string[];
                /** @description Filter based on a metafieldʼs key. */
                namespace?: string;
                /** @description Filter using a comma-separated list of metafield namespaces. Can be used with vanilla `namespace` query parameter. */
                "namespace:in"?: string[];
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["OrdersMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["OrdersMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description Filter items by date created. For example, `date_created=2019-09-04T00:00:00`. Returns metafields created on this date. */
                date_created?: string;
                /** @description Filter items by date modified. For example, `date_modified=2019-09-04T00:00:00`. Returns metafields modified on this date. */
                date_modified?: string;
                /** @description Filter items by minimum date created. For example, `date_created:min=2019-09-04T00:00:00` or `date_created:min=2019-09-04`. Returns metafields created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by maximum date created. For example, `date_created:max=2019-09-04T00:00:00` or `date_created:max=2019-09-04`. Returns metafields created before this date. */
                "date_created:max"?: string;
                /** @description Filter items by minimum date modified. For example, `date_modified:min=2019-09-04T00:00:00` or `date_modified:min=2019-09-04`. Returns metafields modified after this date. */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date modified. For example, `date_modified:max=2019-09-04T00:00:00` or `date_modified:max=2019-09-04`. Returns metafields modified before this date. */
                "date_modified:max"?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description List of `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse"];
                };
            };
        };
    };
    batchMetafields_updateOrdersMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["OrdersMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description List of updated `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_POST_PUT"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateOrdersMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields creation with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_POST_PUT"];
                };
            };
        };
    };
    batchMetafields_createOrdersMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["OrdersMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description List of created `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_POST_PUT"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateOrdersMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields creation with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_POST_PUT"];
                };
            };
        };
    };
    batchMetafields_deleteOrdersMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List of metafield IDs. */
        requestBody?: {
            content: {
                "application/json": number[];
            };
        };
        responses: {
            /** @description Response object for metafields deletion with success. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionDeleteResponseSuccess"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteOrdersMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields deletion with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_DELETE"];
                };
            };
        };
    };
    metafields_getOrderMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs key. */
                namespace?: string;
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["OrdersOrderIdMetafieldsGetParametersDirection"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An array of metafields and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse"];
                };
            };
        };
    };
    metafields_createOrderMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        /** @description A `Metafield` object. */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldBase_Post"];
            };
        };
        responses: {
            /** @description A `Metafield` object. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetafieldResponse"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateOrderMetafieldRequestBadRequestError"];
                };
            };
            /** @description The metafield conflicts with another metafield. This can result from duplicate unique key combinations of the appʼs client ID, namespace, key, resource type, and resource ID. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The `Metafield` is not valid. This is the result of missing required fields or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    metafields_getOrderMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
                /** @description The ID of the `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A `Metafield` object. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetafieldResponse"];
                };
            };
            /** @description A metafield was not found with this query. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    metafields_updateOrderMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
                /** @description The ID of the `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        /** @description A `Metafield` object. */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldPut"];
            };
        };
        responses: {
            /** @description A metafield and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetafieldResponse"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateOrderMetafieldRequestBadRequestError"];
                };
            };
            /** @description A metafield was not found with this query. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    metafields_deleteOrderMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
                /** @description The ID of the `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An empty response. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    orderSettings_getGlobalOrderSettings: {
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
                    "application/json": components["schemas"]["Order_Settings_getGlobalOrderSettings_Response_200"];
                };
            };
            /** @description Bad request. Authentication Required. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
        };
    };
    orderSettings_updateGlobalOrderSettings: {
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
                "application/json": components["schemas"]["GlobalOrderSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order_Settings_updateGlobalOrderSettings_Response_200"];
                };
            };
            /** @description Bad request. Authentication Required. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
            /** @description Order settings data is not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse422"];
                };
            };
        };
    };
    orderSettings_getChannelOrderSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Channel ID */
                channel_id: string;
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
                    "application/json": components["schemas"]["Order_Settings_getChannelOrderSettings_Response_200"];
                };
            };
            /** @description Bad request. Authentication Required. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
        };
    };
    orderSettings_updateChannelOrderSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Channel ID */
                channel_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ChannelOrderSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order_Settings_updateChannelOrderSettings_Response_200"];
                };
            };
            /** @description Bad request. Authentication Required. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
            /** @description Order settings data is not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse422"];
                };
            };
        };
    };
    paymentActions_captureOrderPayment: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Resource Created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Payment_Actions_captureOrderPayment_Response_201"];
                };
            };
            /**
             * @description Malformed request syntax. Typically need to fix the JSON.
             *     Body to resend successfully.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This occurs when missing or unacceptable data is passed for one or more fields. Please correct the values for the fields listed in the errors object. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description If something happens during the request that causes it to fail, a 502 response will be returned. A new request should be made; however, it could fail. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description If this occurs, you should retry the request. If you cannot successfully make a request, please check the BigCommerce system status [here](https://status.bigcommerce.com/). A service is likely down, and you will need to make the request again when it is back up (in several hours, usually). */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description If this occurs, you should retry the request. Typically retrying the request several times will result in a successful request; however, if you cannot successfully make a request, please check the BigCommerce system status [here](https://status.bigcommerce.com/). A service is likely down, and you will need to complete the request again when it is back up (in several hours, usually). */
            504: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorDetailed_Full"];
                };
            };
        };
    };
    paymentActions_voidOrderPayment: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Resource Created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Payment_Actions_voidOrderPayment_Response_201"];
                };
            };
            /**
             * @description Malformed request syntax. Typically need to fix the JSON.
             *     Body to resend successfully.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This occurs when missing or unacceptable data is passed for one or more fields. Please correct the values for the fields listed in the errors object. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description If something happens during the request that causes it to fail, a 502 response will be returned. A new request should be made; however, it could fail. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description If this occurs, you should retry the request. If you cannot successfully make a request, please check the BigCommerce system status [here](https://status.bigcommerce.com/). A service is likely down, and you will need to make the request again when it is back up (in several hours, usually). */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description If this occurs, you should retry the request. Typically retrying the request several times will result in a successful request; however, if you cannot successfully make a request, please check the BigCommerce system status [here](https://status.bigcommerce.com/). A service is likely down, and you will need to complete the request again when it is back up (in several hours, usually). */
            504: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorDetailed_Full"];
                };
            };
        };
    };
    paymentActions_createOrderRefundQuotes: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RefundQuote_Post"];
            };
        };
        responses: {
            /** @description The requested refund quote. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Payment_Actions_createOrderRefundQuotes_Response_200"];
                };
            };
            /** @description This occurs when missing or unacceptable data is passed for one or more fields. Please correct the values for the fields listed in the errors object. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    paymentActions_getOrderRefunds: {
        parameters: {
            query?: {
                /** @description Filters by refund payment using the BigCommerce `transaction_id`. */
                transaction_id?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of refunds. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Payment_Actions_getOrderRefunds_Response_200"];
                };
            };
        };
    };
    paymentActions_createOrderRefund: {
        parameters: {
            query?: {
                /** @description Filters by refund payment using the BigCommerce `transaction_id`. */
                transaction_id?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RefundRequest_Post"];
            };
        };
        responses: {
            /** @description The requested refund. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Payment_Actions_createOrderRefund_Response_200"];
                };
            };
            /** @description Unable to process a guest refund with store credit. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateOrderRefundRequestUnprocessableEntityError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateOrderRefundRequestServiceUnavailableError"];
                };
            };
        };
    };
    paymentActions_getOrderRefundById: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Order` to which the transactions belong. */
                order_id: number;
                /** @description Refund ID. */
                refund_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The ID of the created refund. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RefundID_Get"];
                };
            };
            /** @description No refund exists with the given ID. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    paymentActions_getOrderRefund: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Refund ID. */
                refund_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The ID of the created refund. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RefundID_Get"];
                };
            };
        };
    };
    paymentActions_getOrdersRefunds: {
        parameters: {
            query?: {
                /** @description Pass a comma-separated list of order IDs to filter the included orders. Accepts multiple values. */
                "order_id:in"?: number[];
                /** @description Pass a comma-separated list of refund IDs to filter the included refunds. Accepts multiple values. */
                "id:in"?: number[];
                /**
                 * @description Filter results so they are later than or equal to provided date.
                 *
                 *
                 *     Must be in url-encoded RFC 3339 format.
                 *     e.g. `2020-01-15T01:02:34-01:00` is RFC 3339 format.
                 *     Url-encoded this will be `2020-01-15T01%3A02%3A34%2B01%3A00`
                 */
                "created:min"?: string;
                /**
                 * @description Filter results so they are earlier than or equal to provided date.
                 *
                 *     Must be in url-encoded RFC 3339 format.
                 *     e.g. `2020-01-15T01:02:34-01:00` is RFC 3339 format.
                 *     Url-encoded this will be `2020-01-15T01%3A02%3A34%2B01%3A00`
                 */
                "created:max"?: string;
                /** @description Filters by refund payment using the BigCommerce `transaction_id`. */
                transaction_id?: string;
                /** @description Specifies the page number in a limited (paginated) list of items. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of items. */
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
            /** @description A list of refunds. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Payment_Actions_getOrdersRefunds_Response_200"];
                };
            };
        };
    };
}
