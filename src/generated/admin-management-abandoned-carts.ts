// Generated from https://docs.bigcommerce.com/openapi/admin-management-abandoned-carts.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/abandoned-carts/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Abandoned Cart
         * @description Return the `cart_id` corresponding to the abandoned cart `{token}` passed in.
         *
         *     **Usage Notes**:
         *     * `{token}` is the token in the query string of the abandoned cart link found in abandoned cart email notifications to shoppers
         */
        get: operations["abandonedCarts_getAbandonedCart"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/abandoned-carts/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Global Abandoned Cart Settings
         * @description Return the global abandoned cart settings of a store.
         */
        get: operations["abandonedCartsSettings_getGlobalAbandonedCartSettings"];
        /**
         * Update Global Abandoned Cart Settings
         * @description Update the global abandoned cart settings of a store.
         */
        put: operations["abandonedCartsSettings_updateGlobalAbandonedCartSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/abandoned-carts/settings/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel Abandoned Cart Settings
         * @description Return the per-channel overrides for the abandoned cart settings of a store.
         */
        get: operations["abandonedCartsSettings_getChannelAbandonedCartSettings"];
        /**
         * Update Channel Abandoned Cart Settings
         * @description Updates the per-channel overrides for the abandoned cart settings of a store.
         *
         *     #### OAuth Scopes
         *     | UI Name                                      | Permission | Parameter                                     |
         *     |----------------------------------------------|------------|-----------------------------------------------|
         *     | Information & Settings                       | modify     | `store_v2_information`                        |
         */
        put: operations["abandonedCartsSettings_updateChannelAbandonedCartSettings"];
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
        /** abandonedCartInfo_Full */
        abandonedCartInfo_Full: {
            /** @description The `cart_id` of the abandoned cart. Can be used to display the abandoned cart to the customer using storefront cart or server-to-server cart APIs */
            cart_id?: string;
        };
        /**
         * metaEmpty_Full
         * @description Response metadata
         */
        metaEmpty_Full: Record<string, unknown>;
        /** Abandoned Carts_getAbandonedCart_Response_200 */
        Abandoned_Carts_getAbandonedCart_Response_200: {
            data?: components["schemas"]["abandonedCartInfo_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** error_Full */
        error_Full: {
            /** @description The HTTP status code */
            status?: number;
            /** @description The error title describing the particular error */
            title?: string;
            type?: string;
        };
        /** ErrorDetailedFullErrors */
        ErrorDetailedFullErrors: Record<string, unknown>;
        /** errorDetailed_Full */
        errorDetailed_Full: {
            errors?: components["schemas"]["ErrorDetailedFullErrors"];
        };
        /**
         * AbandonedCartSettingsMerchantAbandonedCartEmailFrequencyType
         * @description Indicates whether to send an email for every abandoned cart, or to send a digest email after X number of abandoned carts
         * @enum {string}
         */
        AbandonedCartSettingsMerchantAbandonedCartEmailFrequencyType: "digest" | "individual";
        /**
         * AbandonedCartSettings
         * @description Represents all settings related to the abandoned cart functionality of a store
         */
        AbandonedCartSettings: {
            /** @description Indicates whether or not abandoned cart notification is on */
            enable_notification?: boolean;
            /** @description Indicates whether or not a customer should continue to receive abandoned cart emails until their cart is recovered */
            email_customer_until_cart_is_recovered?: boolean;
            /** @description Indicates whether or not a customer should receive abandoned cart emails based on their consent. By default customers will not receive emails */
            marketing_emails_require_customer_consent?: boolean;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is converted into an order */
            email_merchant_when_cart_is_converted?: boolean;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is abandoned */
            email_merchant_when_cart_is_abandoned?: boolean;
            /**
             * Format: email
             * @description The email address for receiving merchant notifications
             */
            merchant_email_address?: string;
            /** @description Indicates whether to send an email for every abandoned cart, or to send a digest email after X number of abandoned carts */
            merchant_abandoned_cart_email_frequency_type?: components["schemas"]["AbandonedCartSettingsMerchantAbandonedCartEmailFrequencyType"];
            /** @description The number of abandoned carts to accumulate before a digest email is sent to a merchant */
            merchant_abandoned_cart_digest_email_frequency?: number;
        };
        /**
         * GlobalAbandonedCartSettingsResponse
         * @description The response object of abandoned cart settings at the global level
         */
        GlobalAbandonedCartSettingsResponse: {
            data?: components["schemas"]["AbandonedCartSettings"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /**
         * ErrorResponse
         * @description The response object containing details of an error
         */
        ErrorResponse: {
            status?: number;
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /**
         * GlobalAbandonedCartSettingsRequestMerchantAbandonedCartEmailFrequencyType
         * @description Indicates whether to send an email for every abandoned cart, or to send a digest email after X number of abandoned carts
         * @enum {string}
         */
        GlobalAbandonedCartSettingsRequestMerchantAbandonedCartEmailFrequencyType: "digest" | "individual";
        /**
         * GlobalAbandonedCartSettingsRequest
         * @description The request object for updating the abandoned cart settings of a store at the global level
         */
        GlobalAbandonedCartSettingsRequest: {
            /** @description Indicates whether or not abandoned cart notification is on */
            enable_notification?: boolean;
            /** @description Indicates whether or not a customer should continue to receive abandoned cart emails until their cart is recovered */
            email_customer_until_cart_is_recovered: boolean;
            /** @description Indicates whether or not a customer should receive abandoned cart emails based on their consent. By default customers will not receive emails */
            marketing_emails_require_customer_consent: boolean;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is converted into an order */
            email_merchant_when_cart_is_converted: boolean;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is abandoned */
            email_merchant_when_cart_is_abandoned: boolean;
            /**
             * Format: email
             * @description The email address for receiving merchant notifications
             */
            merchant_email_address: string;
            /** @description Indicates whether to send an email for every abandoned cart, or to send a digest email after X number of abandoned carts */
            merchant_abandoned_cart_email_frequency_type: components["schemas"]["GlobalAbandonedCartSettingsRequestMerchantAbandonedCartEmailFrequencyType"];
            /** @description The number of abandoned carts to accumulate before a digest email is sent to a merchant */
            merchant_abandoned_cart_digest_email_frequency: number;
        };
        /**
         * ChannelAbandonedCartSettingsMerchantAbandonedCartEmailFrequencyType
         * @description Indicates whether to send an email for every abandoned cart or to send a digest email after X number of abandoned carts. If it is null, it means there is no override for the specified channel.
         * @enum {string}
         */
        ChannelAbandonedCartSettingsMerchantAbandonedCartEmailFrequencyType: "digest" | "individual";
        /**
         * ChannelAbandonedCartSettings
         * @description Represents all settings overrides related to the abandoned cart functionality of a store for a channel
         */
        ChannelAbandonedCartSettings: {
            /** @description Indicates whether or not abandoned cart notification is on. If it is null, it means there is no override for the specified channel. */
            enable_notification?: boolean | null;
            /** @description Indicates whether or not a customer should continue to receive abandoned cart emails until their cart is recovered. If it is null, it means there is no override for the specified channel. */
            email_customer_until_cart_is_recovered?: boolean | null;
            /** @description Indicates whether or not a customer should receive abandoned cart emails based on their consent. If it is null, it means there is no override for the specified channel. By default customers will not receive emails. */
            marketing_emails_require_customer_consent?: boolean | null;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is converted into an order. If it is null, it means there is no override for the specified channel. */
            email_merchant_when_cart_is_converted?: boolean | null;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is abandoned. If it is null, it means there is no override for the specified channel. */
            email_merchant_when_cart_is_abandoned?: boolean | null;
            /**
             * Format: email
             * @description The email address for receiving merchant notifications. If it is null, it means there is no override for the specified channel.
             */
            merchant_email_address?: string | null;
            /** @description Indicates whether to send an email for every abandoned cart or to send a digest email after X number of abandoned carts. If it is null, it means there is no override for the specified channel. */
            merchant_abandoned_cart_email_frequency_type?: components["schemas"]["ChannelAbandonedCartSettingsMerchantAbandonedCartEmailFrequencyType"] | null;
            /** @description The number of abandoned carts to accumulate before a digest email is sent to a merchant. If it is null, it means there is no override for the specified channel. */
            merchant_abandoned_cart_digest_email_frequency?: number | null;
        };
        /**
         * ChannelAbandonedCartSettingsResponse
         * @description The response object of abandoned cart settings overrides for a channel
         */
        ChannelAbandonedCartSettingsResponse: {
            data?: components["schemas"]["ChannelAbandonedCartSettings"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * ChannelAbandonedCartSettingsRequestMerchantAbandonedCartEmailFrequencyType
         * @description Indicates whether to send an email for every abandoned cart or to send a digest email after X number of abandoned carts. If it is null, it means there is no override for the specified channel.
         * @enum {string}
         */
        ChannelAbandonedCartSettingsRequestMerchantAbandonedCartEmailFrequencyType: "digest" | "individual";
        /**
         * ChannelAbandonedCartSettingsRequest
         * @description The request object for updating the abandoned cart settings overrides of a store for a channel
         */
        ChannelAbandonedCartSettingsRequest: {
            /** @description Indicates whether or not abandoned cart notification is on. If it is null, it means there is no override for the specified channel. */
            enable_notification?: boolean | null;
            /** @description Indicates whether or not a customer should continue to receive abandoned cart emails until their cart is recovered. If it is null, it means there is no override for the specified channel. */
            email_customer_until_cart_is_recovered?: boolean | null;
            /** @description Indicates whether or not a customer should receive abandoned cart emails based on their consent. If it is null, it means there is no override for the specified channel. By default customers will not receive emails. */
            marketing_emails_require_customer_consent?: boolean | null;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is converted into an order. If it is null, it means there is no override for the specified channel. */
            email_merchant_when_cart_is_converted?: boolean | null;
            /** @description Indicates whether or not a merchant should receive a notification email when a cart is abandoned. If it is null, it means there is no override for the specified channel. */
            email_merchant_when_cart_is_abandoned?: boolean | null;
            /**
             * Format: email
             * @description The email address for receiving merchant notifications. If it is null, it means there is no override for the specified channel.
             */
            merchant_email_address?: string | null;
            /** @description Indicates whether to send an email for every abandoned cart or to send a digest email after X number of abandoned carts. If it is null, it means there is no override for the specified channel. */
            merchant_abandoned_cart_email_frequency_type?: components["schemas"]["ChannelAbandonedCartSettingsRequestMerchantAbandonedCartEmailFrequencyType"] | null;
            /** @description The number of abandoned carts to accumulate before a digest email is sent to a merchant. If it is null, it means there is no override for the specified channel. */
            merchant_abandoned_cart_digest_email_frequency?: number | null;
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
    abandonedCarts_getAbandonedCart: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /**
                 * @description Unique cart `UUID`.
                 *
                 *     Unique cart `UUID` token that is generated for abandoned cart emails.
                 */
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Returned on `GET` requests to `/abandoned-carts/{token}`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Abandoned_Carts_getAbandonedCart_Response_200"];
                };
            };
            /**
             * @description Malformed request syntax. Typically need to fix the JSON
             *     Body to resend successfully.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description If the requested account resource is not found for the franchise, return a 404 Not Found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description This occurs when missing or unacceptable data is passed for one or more fields. Please correct the values for the fields listed in the errors object. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorDetailed_Full"];
                };
            };
            /** @description If something happens during the request that causes it to fail, a 502 response will be returned. A new request should be made; however, it could fail. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description If this occurs, you should retry the request. If you are unable to successfully make a request, please check the BigCommerce system status [here](https://status.bigcommerce.com/). A service is likely down and the request will need to be made again when it is back up (in several hours usually) */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description If this occurs, you should retry the request. Typically retrying the request several times will result in a successful request; However, if you are unable to successfully make a request, please check the BigCommerce system status [here](https://status.bigcommerce.com/). A service is likely down and the request will need to be made again when it is back up (in several hours usually) */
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
    abandonedCartsSettings_getGlobalAbandonedCartSettings: {
        parameters: {
            query?: never;
            header?: never;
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
                    "application/json": components["schemas"]["GlobalAbandonedCartSettingsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    abandonedCartsSettings_updateGlobalAbandonedCartSettings: {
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
                "application/json": components["schemas"]["GlobalAbandonedCartSettingsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GlobalAbandonedCartSettingsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Unprocessable entity */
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
    abandonedCartsSettings_getChannelAbandonedCartSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The channel ID of the settings overrides */
                channel_id: number;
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
                    "application/json": components["schemas"]["ChannelAbandonedCartSettingsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    abandonedCartsSettings_updateChannelAbandonedCartSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The channel ID of the settings overrides */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ChannelAbandonedCartSettingsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChannelAbandonedCartSettingsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Unprocessable entity */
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
}
