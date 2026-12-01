// Generated from https://docs.bigcommerce.com/openapi/admin-management-currencies.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/currencies/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Currency
         * @description Returns a single *Currency*.
         */
        get: operations["currenciesSingle_getCurrency"];
        /**
         * Update Currency
         * @description Updates a *Currency*.
         *
         *     **Read-Only Fields**
         *
         *     * id
         *     * last_updated
         *     * currency_code
         *
         *
         *     The `is_default` property can only be set to true. The value of `is_default` cannot be unset, only overridden.
         */
        put: operations["currenciesSingle_updateCurrency"];
        post?: never;
        /**
         * Delete Currency
         * @description Deletes a *Currency*.
         *
         *     If a currencyʼs `is_default` property is set to true, this currency cannot be deleted.
         */
        delete: operations["currenciesSingle_deleteCurrency"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/currencies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Currencies
         * @description Returns a list of all store *Currency*.
         */
        get: operations["currenciesBulk_getCurrencies"];
        put?: never;
        /**
         * Create Currency
         * @description Creates *Currency*.
         *
         *     **Required Fields**
         *     * name
         *     * currency_code
         *     * currency_exchange_rate
         *     * token_location
         *     * token
         *     * decimal_token
         *     * thousands_token
         *     * decimal_places
         *
         *     **Read-Only Fields**
         *     * id
         *     * last_updated
         *
         *
         *     The `is_default` property can only be set to true. The value of `is_default` cannot be unset, only overridden. To change the storeʼs default currency in the BigCommerce control panel, please see [Managing Currencies (Help Center)](https://support.bigcommerce.com/s/article/Managing-Currencies-Beta).
         */
        post: operations["currenciesBulk_createCurrency"];
        /**
         * Delete All Currencies
         * @description Deletes all non-default store currencies.
         */
        delete: operations["currenciesBulk_deleteCurrencies"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** currency_Full */
        currency_Full: {
            /** @description Specifies the store’s default currency display format. For write operations, only true value is accepted. When set to true, it cannot be unset, only overridden. */
            is_default?: boolean;
            /** @description 2-letter ISO Alpha-2 code for this currency’s country. */
            country_iso2?: string | null;
            /** @description Default 3-letter ISO 4217 code for this currency. */
            default_for_country_codes?: string[];
            /** @description 3-letter ISO 4217 code for this currency. */
            currency_code?: string;
            /** @description Amount of this currency that is equivalent to one U.S. dollar.(Float, Float as String, Integer) */
            currency_exchange_rate?: string;
            /** @description Specifies whether to use the Open Exchange Rates service to update the currency conversion. A value of false specifies a static conversion value. auto_update only applies to non-transactional currencies. */
            auto_update?: boolean;
            /** @description Specifies whether this currency’s symbol appears to the “left” or “right” of the numeric amount. */
            token_location?: string;
            /** @description Symbol for this currency. */
            token?: string;
            /** @description Symbol used as the decimal separator in this currency. */
            decimal_token?: string;
            /** @description Symbol used as the thousands separator in this currency. */
            thousands_token?: string;
            /** @description Number of decimal places to show for this currency. */
            decimal_places?: number;
            /** @description Name of the currency. */
            name?: string;
            /** @description If the currency is active on the store. */
            enabled?: boolean;
            /** @description Indicates if the currency is set as transactional or not. False means display only currency */
            is_transactional?: boolean;
            /** @description Default currency name */
            use_default_name?: boolean;
            /** @description ID of the currency. Read only. */
            id?: number;
            /**
             * Format: date-time
             * @description Date the currency was last updated, created or modified.
             */
            last_updated?: string;
        };
        /**
         * currency_Put
         * @description Currency Object
         */
        currency_Put: {
            /** @description Specifies the store’s default currency display format. For write operations, only true value is accepted. When set to true, it cannot be unset, only overridden. */
            is_default?: boolean;
            /** @description 2-letter ISO Alpha-2 code for this currency’s country. */
            country_iso2?: string;
            /** @description Amount of this currency that is equivalent to one U.S. dollar.(Float, Float as String, Integer) */
            currency_exchange_rate?: string;
            /** @description Specifies whether to use the Open Exchange Rates service to update the currency conversion. A value of false specifies a static conversion value. auto_update only applies to non-transactional currencies. */
            auto_update?: boolean;
            /** @description Specifies whether this currency’s symbol appears to the “left” or “right” of the numeric amount. */
            token_location?: string;
            /** @description Symbol for this currency. */
            token?: string;
            /** @description Symbol used as the decimal separator in this currency. */
            decimal_token?: string;
            /** @description Symbol used as the thousands separator in this currency. */
            thousands_token?: string;
            /** @description Number of decimal places to show for this currency. */
            decimal_places?: number;
            /** @description Name of the currency. */
            name?: string;
            /** @description If the currency is active on the store. */
            enabled?: boolean;
            /** @description Indicates if the currency is set as transactional or not. False means display only currency */
            is_transactional?: boolean;
        };
        /**
         * currency_Post
         * @description Currency Object
         */
        currency_Post: {
            /** @description Specifies the store’s default currency display format. For write operations, only true value is accepted. When set to true, it cannot be unset, only overridden. */
            is_default?: boolean;
            /** @description 2-letter ISO Alpha-2 code for this currency’s country. */
            country_iso2?: string;
            /** @description 3-letter ISO 4217 code for this currency. */
            currency_code: string;
            /** @description Amount of this currency that is equivalent to one U.S. dollar.(Float, Float as String, Integer) */
            currency_exchange_rate: string;
            /** @description Specifies whether to use the Open Exchange Rates service to update the currency conversion. A value of false specifies a static conversion value. auto_update only applies to non-transactional currencies. */
            auto_update?: boolean;
            /** @description Specifies whether this currency’s symbol appears to the “left” or “right” of the numeric amount. */
            token_location: string;
            /** @description Symbol for this currency. */
            token: string;
            /** @description Symbol used as the decimal separator in this currency. */
            decimal_token: string;
            /** @description Symbol used as the thousands separator in this currency. */
            thousands_token: string;
            /** @description Number of decimal places to show for this currency. */
            decimal_places: number;
            /** @description Name of the currency. */
            name: string;
            /** @description If the currency is active on the store. */
            enabled?: boolean;
            /** @description Indicates if the currency is set as transactional or not. False means display only currency */
            is_transactional?: boolean;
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
    currenciesSingle_getCurrency: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description The ID of the subject currency. */
                id: string;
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
                    "application/json": components["schemas"]["currency_Full"];
                };
            };
        };
    };
    currenciesSingle_updateCurrency: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description The ID of the subject currency. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["currency_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["currency_Full"];
                };
            };
        };
    };
    currenciesSingle_deleteCurrency: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description The ID of the subject currency. */
                id: string;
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
    currenciesBulk_getCurrencies: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of currencies. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of currencies. */
                limit?: number;
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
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
                    "application/json": components["schemas"]["currency_Full"][];
                };
            };
        };
    };
    currenciesBulk_createCurrency: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["currency_Post"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["currency_Full"];
                };
            };
        };
    };
    currenciesBulk_deleteCurrencies: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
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
