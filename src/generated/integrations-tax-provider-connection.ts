// Generated from https://docs.bigcommerce.com/openapi/integrations-tax-provider-connection.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/tax/providers/{provider_id}/connection": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Connection Status
         * @description Retrieve the connection status of the specified tax provider in the context of a store.
         *
         *     > #### Note
         *     > * Requires **read** permissions on the **Information and Settings** scope.
         */
        get: operations["taxProviderConnection_getTaxProviderConnection"];
        /**
         * Update Connection
         * @description Set authentication information associated with a merchant's account on the tax provider's infrastructure:
         *     - [HTTP Basic Authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication) (developer.mozilla.org) credentials
         *     - (optional) Tax provider profile used in customized endpoint urls for tax provider calls. This is only available for tax providers that support this feature.
         *
         *     The configured `username`, `password`, and `profile` (if available) are used to authenticate each API request to the Tax Provider from the associated store.
         *     The tax provider's `profile` will be included in the URL for [Tax Provider API](/developer/api-reference/rest/integrations/tax-provider) endpoints.
         *
         *     > #### Note
         *     > * This operation will be logged in [Store Logs](https://support.bigcommerce.com/s/article/Using-Store-Logs) under **Staff Actions**.
         *     > * Requires **write** permissions on the **Information and Settings** [scope](/developer/docs/overview/api-fundamentals/api-accounts#oauth-scopes).
         */
        put: operations["taxProviderConnection_updateTaxProviderConnection"];
        post?: never;
        /**
         * Delete Connection
         * @description Remove any previously set basic connection credentials for the specified provider. If the specified provider is the active tax provider on the store, the store's active tax provider will be reset to BigCommerce Manual Tax. It is suggested to call this endpoint during a single-click app [uninstall callback](/developer/docs/integrations/apps/guide/handling-callbacks#uninstall-callback).
         *
         *     > #### Note
         *     > * This operation will be logged in [Store Logs](https://support.bigcommerce.com/s/article/Using-Store-Logs) under **Staff Actions**.
         *     > * Requires **write** permissions on the **Information and Settings** [scope](/developer/docs/overview/api-fundamentals/api-accounts#oauth-scopes).
         */
        delete: operations["taxProviderConnection_deleteTaxProviderConnection"];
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
         * ResponseConnectionDataTarget
         * @description The countries and subdivisions in which this tax provider connection is active.
         */
        ResponseConnectionDataTarget: {
            /** @description The list of country codes where the tax provider connection is active. ISO 3166-1 alpha-2. */
            country_codes?: string[];
            /** @description The list of subdivision codes where the tax provider connection is active. ISO 3166-2. */
            subdivision_codes?: string[];
        };
        /** ResponseConnectionData */
        ResponseConnectionData: {
            /** @description Identifies a unique account on the external tax provider infrastructure. May be used to reconcile the two platforms. */
            username?: string;
            /**
             * @description Describes whether the stored credentials are considered complete and configured, ready to be used for Tax Provider API requests.
             *
             *     Merchants may enable any **configured** tax provider for storefront tax quotation.
             */
            configured?: boolean;
            /**
             * @description When supported by the tax provider configuration, the profile value is used to generate a unique Tax Provider API request URL for this connection.
             *
             *     If not set, this value will be blank. Please ensure merchants set this value if using dynamic request URLs, blank values cannot generate valid URLs.
             */
            profile?: string;
            /** @description The countries and subdivisions in which this tax provider connection is active. */
            target?: components["schemas"]["ResponseConnectionDataTarget"];
        };
        /** response-connection */
        "response-connection": {
            data?: components["schemas"]["ResponseConnectionData"];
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
    taxProviderConnection_getTaxProviderConnection: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The Tax Providerʼs `provider_id` provided by BigCommerce after the provider [shares their provider details](/developer/docs/integrations/tax-providers#sharing-provider-details-with-bigcommerce). */
                provider_id: string;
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
                    "application/json": components["schemas"]["response-connection"];
                };
            };
            /** @description Provider does not exist */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxProviderConnection_updateTaxProviderConnection: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The Tax Providerʼs `provider_id` provided by BigCommerce after the provider [shares their provider details](/developer/docs/integrations/tax-providers#sharing-provider-details-with-bigcommerce). */
                provider_id: string;
            };
            cookie?: never;
        };
        /** @description Basic authentication information, associated with a merchant account on the third-party tax providerʼs infrastructure. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Public identifying information representing a unique account on the tax provider's infrastructure. Should not contain any personal identifying information (e.g. a personal email address). */
                    username?: string;
                    password?: string;
                    /** @description Optional field that allows merchants to customize Tax Provider API endpoint URLs. Only available for supporting providers. */
                    profile?: string;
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
                    "application/json": components["schemas"]["response-connection"];
                };
            };
            /** @description Provider does not exist */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unprocessable Entity, will include a specific error message referencing the issue. */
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
    taxProviderConnection_deleteTaxProviderConnection: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The Tax Providerʼs `provider_id` provided by BigCommerce after the provider [shares their provider details](/developer/docs/integrations/tax-providers#sharing-provider-details-with-bigcommerce). */
                provider_id: string;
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
                    "application/json": components["schemas"]["response-connection"];
                };
            };
            /** @description Provider or provider connection does not exist */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
}
