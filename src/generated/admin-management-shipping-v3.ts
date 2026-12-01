// Generated from https://docs.bigcommerce.com/openapi/admin-management-shipping-v3.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/shipping/products/customs-information": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customs Information
         * @description Get customs information for products.
         *
         *     This list can be filtered to return customs information objects specific to a list of requested product_ids. This is achieved by appending the query string `?product_id:in=4,5,6` to the resource `/shipping/products/customs-information`.
         *
         *     ```http
         *     GET /shipping/products/customs-information?product_id:in=4,5,6
         *     ```
         */
        get: operations["customsInformation_getCustomsInformation"];
        /**
         * Upsert Customs Information
         * @description Creates and updates product customs information.
         *
         *     This is a batch operation where the creation of multiple customs information objects can be done with one `PUT` request.
         *
         *     **Limits**
         *     * Limit of 50 customs information objects per `PUT` request.
         */
        put: operations["customsInformation_updateCustomsInformation"];
        post?: never;
        /**
         * Delete Customs Information
         * @description Deletes customs information objects for a product.
         *
         *     ## Example
         *
         *     This is a batch operation. Pass the product IDs to delete in the `product_id:in` query parameter. `product_id:in` is the only filter this endpoint accepts; other operators return `400`. A request with no `product_id:in` filter returns `204` and deletes nothing.
         *
         *     ```http
         *     DELETE /shipping/products/customs-information?product_id:in=4,5,6
         *     ```
         */
        delete: operations["customsInformation_deleteCustomsInformation"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/shipping/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Shipping Settings
         * @description Returns the global-level shipping settings.
         */
        get: operations["shippingSettings_getShippingSettings"];
        /**
         * Update Shipping Settings
         * @description Updates the global-level shipping settings.
         */
        put: operations["shippingSettings_updateShippingSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/shipping/settings/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Shipping Settings per Channel
         * @description Returns shipping settings for a specific channel. A `channel_id` that does not exist returns `200` with the default channel settings.
         */
        get: operations["shippingSettings_getChannelShippingSettings"];
        /**
         * Update Shipping Settings per Channel
         * @description Updates shipping settings for a specific channel.
         */
        put: operations["shippingSettings_updateChannelShippingSettings"];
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
         * harmonizedSystemCodes
         * @description Key-value pairs that are commonly used in the following form:
         *
         *     `countryISO2: '/^[0-9A-Za-z]{6,14}$/'`
         *
         *     This key-value pair represents a country and the associated `hs_code` that applies to that country.
         *
         *     You can also use the `ALL` key in place of an ISO2 key to specify that the `hs_code` applies to all countries. The `ALL` key can be combined with other countries in the `hs_code` object.
         */
        harmonizedSystemCodes: Record<string, unknown>;
        /**
         * customsInformation
         * @description Data about the customs information object.
         */
        customsInformation: {
            /** @description The ID of the product which the customs information data will apply to. */
            product_id?: number;
            /** @description The country of manufacture, production, or growth represented in ISO 3166-1 alpha-2 format. */
            country_of_origin?: string;
            /** @description Description that provides information for customs to identify and verify shapes physical characteristics and packaging of each shipment. */
            commodity_description?: string;
            /** @description Flag to determine whether this product will be shipped internationally. */
            international_shipping?: boolean;
            hs_codes?: components["schemas"]["harmonizedSystemCodes"];
            /**
             * Format: date-time
             * @description Date and time when the customs information was created.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description Date and time when the customs information was last updated.
             */
            updated_at?: string;
        };
        /** MetaCollectionPaginationLinks */
        MetaCollectionPaginationLinks: {
            /** @description Query string appended to the resource to return to the previous page. */
            previous?: string;
            /** @description Query string appended to the resource to proceed to the next page. */
            next?: string;
            /** @description Query string appended to the resource to show the current page. */
            current?: string;
        };
        /** MetaCollectionPagination */
        MetaCollectionPagination: {
            /** @description Total number of items returned. */
            total?: number;
            /** @description Number of items returned on per page. */
            count?: number;
            /** @description Number of items to be displayed per page. */
            per_page?: number;
            /** @description Current page number. */
            current_page?: number;
            /** @description Total number of pages. */
            total_page?: number;
            links?: components["schemas"]["MetaCollectionPaginationLinks"];
        };
        /**
         * metaCollection
         * @description Meta data relating to pagination.
         */
        metaCollection: {
            pagination?: components["schemas"]["MetaCollectionPagination"];
        };
        /** Customs Information_getCustomsInformation_Response_200 */
        Customs_Information_getCustomsInformation_Response_200: {
            data?: components["schemas"]["customsInformation"][];
            meta?: components["schemas"]["metaCollection"];
        };
        /**
         * errorResponse
         * @description Standard error response body.
         */
        errorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description A short, human-readable summary of the problem. */
            title?: string;
            /** @description A URL that describes the status code. */
            type?: string;
            /** @description Field-level error messages, keyed by field name. Empty when the error is not field-specific. */
            errors?: {
                [key: string]: string;
            };
        };
        /**
         * customsInformation_request
         * @description Data about the customs information object.
         */
        customsInformation_request: {
            /** @description The product ID to which the customs information data applies. */
            product_id: number;
            /** @description The country of manufacture, production, or growth represented in ISO 3166-1 alpha-2 format. */
            country_of_origin: string;
            /** @description Description that provides information for customs to identify and verify the shapes, physical characteristics, and packaging of each shipment. */
            commodity_description: string;
            /** @description Flag to determine whether this product will be shipped internationally. */
            international_shipping: boolean;
            hs_codes: components["schemas"]["harmonizedSystemCodes"];
        };
        /** Customs Information_updateCustomsInformation_Response_200 */
        Customs_Information_updateCustomsInformation_Response_200: {
            data?: components["schemas"]["customsInformation"][];
        };
        /**
         * ShippingSettingsCheckoutCountryListStrategy
         * @description The approach for displaying the list of countries at checkout.
         * @enum {string}
         */
        ShippingSettingsCheckoutCountryListStrategy: "DISPLAY_ALL_COUNTRIES" | "DISPLAY_ONLY_SHIPPABLE_COUNTRIES";
        /** ShippingSettingsCheckout */
        ShippingSettingsCheckout: {
            /** @description The approach for displaying the list of countries at checkout. */
            country_list_strategy?: components["schemas"]["ShippingSettingsCheckoutCountryListStrategy"];
            /** @description Message shown to the shopper during checkout when their order does not meet the merchant's shipping criteria. */
            out_of_delivery_zone_message?: string;
        };
        /** shippingSettings */
        shippingSettings: {
            checkout?: components["schemas"]["ShippingSettingsCheckout"];
        };
        /** ShippingSettingsGetResponsesContentApplicationJsonSchemaMeta */
        ShippingSettingsGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Shipping Settings_getShippingSettings_Response_200 */
        Shipping_Settings_getShippingSettings_Response_200: {
            data?: components["schemas"]["shippingSettings"];
            meta?: components["schemas"]["ShippingSettingsGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** ShippingSettingsPutResponsesContentApplicationJsonSchemaMeta */
        ShippingSettingsPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Shipping Settings_updateShippingSettings_Response_200 */
        Shipping_Settings_updateShippingSettings_Response_200: {
            data?: components["schemas"]["shippingSettings"];
            meta?: components["schemas"]["ShippingSettingsPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /** UpdateShippingSettingsRequestBadRequestError */
        UpdateShippingSettingsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** UpdateShippingSettingsRequestUnprocessableEntityError */
        UpdateShippingSettingsRequestUnprocessableEntityError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
        };
        /** ChannelShippingSettingsCheckout */
        ChannelShippingSettingsCheckout: {
            /** @description Message shown to the shopper during checkout when their order does not meet the merchant's shipping criteria. */
            out_of_delivery_zone_message?: string;
        };
        /** channelShippingSettings */
        channelShippingSettings: {
            checkout?: components["schemas"]["ChannelShippingSettingsCheckout"];
        };
        /** ShippingSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaMeta */
        ShippingSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Shipping Settings_getChannelShippingSettings_Response_200 */
        Shipping_Settings_getChannelShippingSettings_Response_200: {
            data?: components["schemas"]["channelShippingSettings"];
            meta?: components["schemas"]["ShippingSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** ShippingSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaMeta */
        ShippingSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Shipping Settings_updateChannelShippingSettings_Response_200 */
        Shipping_Settings_updateChannelShippingSettings_Response_200: {
            data?: components["schemas"]["channelShippingSettings"];
            meta?: components["schemas"]["ShippingSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /** UpdateChannelShippingSettingsRequestBadRequestError */
        UpdateChannelShippingSettingsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** UpdateChannelShippingSettingsRequestUnprocessableEntityError */
        UpdateChannelShippingSettingsRequestUnprocessableEntityError: {
            /** Format: double */
            status?: number;
            title?: string;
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
    customsInformation_getCustomsInformation: {
        parameters: {
            query?: {
                /** @description A comma-separated list of product IDs. For more information, see [Filtering](/developer/api-reference/rest/overview#filtering). */
                "product_id:in"?: number[];
                /** @description The page number of the results to return, starting at 1. */
                page?: number;
                /** @description The number of results to return per page. */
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
                    "application/json": components["schemas"]["Customs_Information_getCustomsInformation_Response_200"];
                };
            };
            /** @description Bad Request. The filter uses an operator other than `:in`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse"];
                };
            };
        };
    };
    customsInformation_updateCustomsInformation: {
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
                "application/json": components["schemas"]["customsInformation_request"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customs_Information_updateCustomsInformation_Response_200"];
                };
            };
            /** @description Bad Request. One or more `product_id` values do not exist. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse"];
                };
            };
            /** @description Payload Too Large. The request body has more than 50 objects. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse"];
                };
            };
            /** @description Unprocessable Entity. A customs information object failed validation, for example a missing required field or an invalid HS code. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse"];
                };
            };
        };
    };
    customsInformation_deleteCustomsInformation: {
        parameters: {
            query: {
                /** @description Filter results to those whose product ID is in this list. */
                "product_id:in": number[];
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
            /** @description Bad Request. The filter uses an operator other than `:in`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse"];
                };
            };
        };
    };
    shippingSettings_getShippingSettings: {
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
                    "application/json": components["schemas"]["Shipping_Settings_getShippingSettings_Response_200"];
                };
            };
        };
    };
    shippingSettings_updateShippingSettings: {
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
                "application/json": components["schemas"]["shippingSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Shipping_Settings_updateShippingSettings_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateShippingSettingsRequestBadRequestError"];
                };
            };
            /** @description The request body does not meet the specification. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateShippingSettingsRequestUnprocessableEntityError"];
                };
            };
        };
    };
    shippingSettings_getChannelShippingSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Channel ID */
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
                    "application/json": components["schemas"]["Shipping_Settings_getChannelShippingSettings_Response_200"];
                };
            };
            /** @description Bad Request. The `channel_id` is not an integer. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse"];
                };
            };
        };
    };
    shippingSettings_updateChannelShippingSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Channel ID */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["channelShippingSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Shipping_Settings_updateChannelShippingSettings_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateChannelShippingSettingsRequestBadRequestError"];
                };
            };
            /** @description The request body does not meet the specification. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateChannelShippingSettingsRequestUnprocessableEntityError"];
                };
            };
        };
    };
}
