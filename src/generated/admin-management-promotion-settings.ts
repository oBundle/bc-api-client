// Generated from https://docs.bigcommerce.com/openapi/admin-management-promotion-settings.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/promotions/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Global Promotion Settings
         * @description Returns global promotion settings.
         */
        get: operations["promotionSettings_getGlobalPromotionSettings"];
        /**
         * Update Global Promotion Settings
         * @description - Updates global promotion settings.
         *     - Note: *promotions_apply_on_products_with_custom_product_price*, *number_of_coupons_allowed_at_checkout* and *promotions_triggered_by_products_with_zero_product_price* can only be modified by enterprise accounts.
         */
        put: operations["promotionSettings_updateGlobalPromotionSettings"];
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
        /** GlobalPromotionSettings */
        GlobalPromotionSettings: {
            /**
             * @description - When the property is set to "true", promotions will apply for products with custom pricing.
             *     - When the property is set to "false", promotions will not apply for products with custom pricing.
             *     - Note: This field can only be edited for Enterprise Accounts.
             * @default false
             */
            promotions_apply_on_products_with_custom_product_price: boolean;
            /**
             * @description - When the property is set to "true", promotions will be triggered by zero price products.
             *     - When the property is set to "false", promotions will not be triggered by zero price products.
             *     - Note: This field can only be edited for Enterprise Accounts.
             * @default false
             */
            promotions_triggered_by_products_with_zero_product_price: boolean;
            /**
             * @description Specifies the number of coupons allowed at checkout on a single order.
             *     - Note: This field can only be edited for Enterprise Accounts.
             * @default 1
             */
            number_of_coupons_allowed_at_checkout: number;
            /**
             * @description - When the property is set to "true", promotions in a cart are calculated independently, each applied to the original price of the included products.
             *     - When the property is set to "false", promotions in a cart are calculated cumulatively, applied to the order sub-total based on your promotion order.
             * @default true
             */
            promotions_applied_on_original_product_price: boolean;
        };
        /** BetaErrorResponse400Error */
        BetaErrorResponse400Error: {
            message?: string;
        };
        /**
         * betaErrorResponse400
         * @description Error payload for the BigCommerce API.
         */
        betaErrorResponse400: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            error?: components["schemas"]["BetaErrorResponse400Error"];
        };
        /** ErrorResponse400 */
        ErrorResponse400: {
            schema?: components["schemas"]["betaErrorResponse400"];
        };
        /** BetaErrorResponse422ErrorsItems */
        BetaErrorResponse422ErrorsItems: {
            /** @description The field that caused the validation error. */
            field?: string;
            /** @description A specific error message describing the issue. */
            message?: string;
        };
        /**
         * betaErrorResponse422
         * @description Error payload for the BigCommerce API.
         */
        betaErrorResponse422: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            errors?: components["schemas"]["BetaErrorResponse422ErrorsItems"][];
        };
        /** ErrorResponse422 */
        ErrorResponse422: {
            schema?: components["schemas"]["betaErrorResponse422"];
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
    promotionSettings_getGlobalPromotionSettings: {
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
                    "application/json": {
                        data?: components["schemas"]["GlobalPromotionSettings"];
                        meta?: Record<string, unknown>;
                    };
                };
            };
            /** @description Bad request. */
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
    promotionSettings_updateGlobalPromotionSettings: {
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
                "application/json": components["schemas"]["GlobalPromotionSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GlobalPromotionSettings"];
                };
            };
            /** @description Bad request. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
            /** @description Promotion settings data is not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
}
