// Generated from https://docs.bigcommerce.com/openapi/admin-payments-payment-access-token.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/payments/access_tokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Payment Access Token
         * @description Use this endpoint to create a payment access token. A payment access token is required to process payments with the BigCommerce API.
         *
         *     **Required Fields**
         *     * order_id
         */
        post: operations["tokens_createPaymentAccessToken"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/payments/stored-instruments/access-tokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Instrument Access Token
         * @description Creates a token.
         */
        post: operations["manageInstruments_create-token"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/payments/stored-instruments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Instruments
         * @description Lists all available stored instruments for a store. This list will include all types of stored instruments namely card, account, and bank_account instruments.
         */
        get: operations["manageInstruments_list-instruments-for-store"];
        /**
         * Update Instrument
         * @description Updates an instrument in store and can update billing address in the provider's vault.
         *     As of this writing, only the Braintree gateway supports updating customer billing addresses.
         *     If billing_address is included in the request, an attempt will be made to update the billing address at provider's vault.
         */
        put: operations["manageInstruments_update-instrument"];
        /**
         * Bulk Import Instruments
         * @description Imports instruments that were vaulted outside the store.
         */
        post: operations["manageInstruments_bulk-import-instruments"];
        /**
         * Bulk Delete Instruments
         * @description Deletes instruments from the store without triggering deletion on the provider side.
         */
        delete: operations["manageInstruments_bulk-delete-instruments"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/payments/stored-instruments/{instrument_token}": {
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
         * Remove Instrument from Store and Gateway
         * @description Deletes instrument from store and provider's vault.
         */
        delete: operations["manageInstruments_unvault-instrument"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/payments/stored-instruments/methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Available Payment Method Ids
         * @description Lists all available payment method IDs that support stored instruments. This list will include all types of stored instruments namely card, account, and bank_account instruments.
         */
        get: operations["manageInstruments_list-methods-for-store"];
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
        /** Order */
        Order: {
            /** @description Identifier for the order */
            id: number;
            /**
             * @description Whether this is a recurring order. If the order is recurring this field should be set to true in order to let the payment gateway know.
             * @default false
             */
            is_recurring?: boolean;
        };
        /** PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaData */
        PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaData: {
            /** @description Payment access token. This token is required in the subsequent request to the [Process a payment](/developer/api-reference/rest/admin/payments/processing/payments-post) endpoint. */
            id: string;
        };
        /**
         * PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Tokens_createPaymentAccessToken_Response_201 */
        Tokens_createPaymentAccessToken_Response_201: {
            data?: components["schemas"]["PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaData"];
            /** @description Response metadata. */
            meta?: components["schemas"]["PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaErrors */
        PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreatePaymentAccessTokenRequestBadRequestError */
        CreatePaymentAccessTokenRequestBadRequestError: {
            /** @description HTTP status code */
            status: number;
            /** @description Short summary describing the particular error */
            title: string;
            /** @description Detailed summary describing the particular error */
            detail?: string;
            /** @description Reference that identifies the particular error */
            type: string;
            /** @description Code representing the particular error */
            code?: number;
            errors?: components["schemas"]["PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaErrors"];
        };
        /** CreatePaymentAccessTokenRequestUnauthorizedError */
        CreatePaymentAccessTokenRequestUnauthorizedError: {
            /** @description HTTP status code */
            status: number;
            /** @description Short summary describing the particular error */
            title: string;
            /** @description Detailed summary describing the particular error */
            detail?: string;
            /** @description Reference that identifies the particular error */
            type: string;
            /** @description Code representing the particular error */
            code?: number;
            errors?: components["schemas"]["PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaErrors"];
        };
        /** CreatePaymentAccessTokenRequestNotFoundError */
        CreatePaymentAccessTokenRequestNotFoundError: {
            /** @description HTTP status code */
            status: number;
            /** @description Short summary describing the particular error */
            title: string;
            /** @description Detailed summary describing the particular error */
            detail?: string;
            /** @description Reference that identifies the particular error */
            type: string;
            /** @description Code representing the particular error */
            code?: number;
            errors?: components["schemas"]["PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaErrors"];
        };
        /** CreatePaymentAccessTokenRequestConflictError */
        CreatePaymentAccessTokenRequestConflictError: {
            /** @description HTTP status code */
            status: number;
            /** @description Short summary describing the particular error */
            title: string;
            /** @description Detailed summary describing the particular error */
            detail?: string;
            /** @description Reference that identifies the particular error */
            type: string;
            /** @description Code representing the particular error */
            code?: number;
            errors?: components["schemas"]["PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaErrors"];
        };
        /** CreatePaymentAccessTokenRequestUnprocessableEntityError */
        CreatePaymentAccessTokenRequestUnprocessableEntityError: {
            /** @description HTTP status code */
            status: number;
            /** @description Short summary describing the particular error */
            title: string;
            /** @description Detailed summary describing the particular error */
            detail?: string;
            /** @description Reference that identifies the particular error */
            type: string;
            /** @description Code representing the particular error */
            code?: number;
            errors?: components["schemas"]["PaymentsAccessTokensPostResponsesContentApplicationJsonSchemaErrors"];
        };
        /** create_token_data */
        create_token_data: {
            /** @description The Instruments Access Token (IAT) for the payments API. */
            access_token?: string;
            /** @description The expiration time as an integer number of seconds since the Epoch. */
            expires_at?: number;
        };
        /**
         * meta_empty
         * @description Response metadata.
         */
        meta_empty: Record<string, unknown>;
        /** create_token_response */
        create_token_response: {
            data?: components["schemas"]["create_token_data"];
            meta?: components["schemas"]["meta_empty"];
        };
        /** detailed_error */
        detailed_error: Record<string, unknown>;
        /**
         * base_error_response
         * @description Error payload for the BigCommerce API.
         */
        base_error_response: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["detailed_error"];
        };
        /** BillingAddress */
        BillingAddress: {
            /** @description The first name of the cardholder. */
            first_name?: string;
            /** @description The last name of the cardholder. */
            last_name?: string;
            email?: string;
            /** @description The company of the cardholder. */
            company?: string;
            address1?: string;
            address2?: string;
            city?: string;
            /** @description Represents the state or province. */
            state_or_province?: string;
            state_or_province_code?: string;
            /** @description The ISO-3166-1 2 letter country code. */
            country_code?: string;
            phone?: string;
            postal_code?: string;
        };
        /**
         * CardInstrument
         * @description Details about a stored card instrument which includes details around billing, last four digits, issuer, etc.
         */
        CardInstrument: {
            /** @description The ID of the customer. */
            customer_id?: number;
            /** @description An identifier representing this stored instrument. */
            token?: string;
            /** @description Type of instrument. */
            type?: string;
            /** @description Identifies whether this stored instrument is default for the customer. */
            is_default?: boolean;
            /** @description The card brand. */
            brand?: string;
            /** @description The expiry month for this card. */
            expiry_month?: number;
            /** @description The expiry year for this card. */
            expiry_year?: number;
            /** @description The issuer identification number. */
            iin?: string;
            /** @description The last four digits of this card. */
            last_4?: string;
            billing_address?: components["schemas"]["BillingAddress"];
        };
        /**
         * PayPalAccountInstrument
         * @description A PayPal account stored instrument
         */
        PayPalAccountInstrument: {
            /** @description The ID of the customer. */
            customer_id?: number;
            /** @description An identifier representing this stored instrument. */
            token?: string;
            /** @description Instrument type */
            type?: string;
            /** @description Identifies whether this stored instrument is default for the customer. */
            is_default?: boolean;
            /** @description The PayPal email address. */
            email?: string;
        };
        /**
         * BankAccountInstrument
         * @description A bank account stored instrument
         */
        BankAccountInstrument: {
            /** @description The ID of the customer. */
            customer_id?: number;
            /** @description An identifier representing this stored instrument. */
            token?: string;
            /** @description Instrument type */
            type?: string;
            /** @description Identifies whether this stored instrument is default for the customer. */
            is_default?: boolean;
            /** @description Account issuer number */
            issuer?: string;
            /** @description Masked account number */
            masked_account_number?: string;
        };
        /** GetStoredInstrumentsResponseDataItems */
        GetStoredInstrumentsResponseDataItems: components["schemas"]["CardInstrument"] | components["schemas"]["PayPalAccountInstrument"] | components["schemas"]["BankAccountInstrument"];
        /**
         * Links
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        Links: {
            /** @description The link to the previous page is returned in the response. */
            previous?: string;
            /** @description The link to the current page is returned in the response. */
            current?: string;
            /** @description The link to the next page is returned in the response. */
            next?: string;
        };
        /**
         * Pagination
         * @description Data about the response, including pagination and collection totals.
         */
        Pagination: {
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
            links?: components["schemas"]["Links"];
        };
        /**
         * CursorPagination
         * @description Data about cursor pagination.
         */
        CursorPagination: {
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description A string representing the cursor reference to the starting item of the current page in the collection. */
            start_cursor?: string;
            /** @description A string representing the cursor reference to the last item of the current page in the collection. */
            end_cursor?: string;
            links?: components["schemas"]["Links"];
        };
        /**
         * Meta
         * @description Data about the response, including pagination and collection totals. Both `pagination` and `cursor_pagination` would be returned on the first page. Only `pagination` will be returned when you provide the `page` parameter, which is greater than the first page. Only `cursor_pagination` would be returned when you provide the `before` or `after` parameters in the request that are greater than the first page.
         */
        Meta: {
            pagination?: components["schemas"]["Pagination"];
            cursor_pagination?: components["schemas"]["CursorPagination"];
        };
        /** get_stored_instruments_response */
        get_stored_instruments_response: {
            data?: components["schemas"]["GetStoredInstrumentsResponseDataItems"][];
            meta?: components["schemas"]["Meta"];
        };
        /** CreditCardInstrumentImportParam */
        CreditCardInstrumentImportParam: {
            /** @description The token from the provider's vault. */
            vault_token?: string;
            /** @description The customer ID in the provider's vault. */
            provider_customer_id?: string;
            /** @description The instrument type. */
            type?: string;
            /** @description Card brand. */
            brand?: string;
            /** @description Expiration year. */
            expiry_year?: number;
            /** @description Expiration month. */
            expiry_month?: number;
            /** @description Last four digits of card. */
            last_4?: string;
            /** @description Issuer identification number. */
            iin?: string;
        };
        /**
         * PaypalAccountInstrumentImportParam
         * @description The parameters for an already vaulted PayPal instrument.
         */
        PaypalAccountInstrumentImportParam: {
            /** @description The token from the provider's vault. */
            vault_token?: string;
            /** @description The customer ID in the provider's vault. */
            provider_customer_id?: string;
            /** @description The instrument type. */
            type?: string;
            /** @description account email */
            email?: string;
        };
        /**
         * BankAccountInstrumentImportParam
         * @description The parameters for an already vaulted Bank account instrument.
         */
        BankAccountInstrumentImportParam: {
            /** @description The token from the provider's vault. */
            vault_token?: string;
            /** @description The customer ID in the provider's vault. */
            provider_customer_id?: string;
            /** @description The instrument type. */
            type?: string;
            /** @description Account issuer number */
            issuer?: string;
            /** @description Masked account number */
            masked_account_number?: string;
        };
        /**
         * ImportRequestBodyInstrument
         * @description The instrument details.
         */
        ImportRequestBodyInstrument: components["schemas"]["CreditCardInstrumentImportParam"] | components["schemas"]["PaypalAccountInstrumentImportParam"] | components["schemas"]["BankAccountInstrumentImportParam"];
        /** BillingAddressCreateParams */
        BillingAddressCreateParams: {
            /** @description The first name of the cardholder. */
            first_name?: string;
            /** @description The last name of the cardholder. */
            last_name?: string;
            email?: string;
            /** @description The company of the cardholder. */
            company?: string;
            street_1?: string;
            street_2?: string;
            city?: string;
            /** @description The state or province code. */
            state_or_province_code?: string;
            /** @description The ISO-3166-1 2 letter country code. */
            country_code?: string;
            phone?: string;
            /** @description The postal code. */
            postal_code?: string;
        };
        /** import_request_body */
        import_request_body: {
            /** @description Identifier for the payment method that will be used for this instrument is obtained from the Payment Methods API. */
            payment_method_id: string;
            /** @description The instrument currency. */
            currency_code: string;
            /** @description The ID of the customer. */
            customer_id: number;
            /** @description The instrument details. */
            instrument: components["schemas"]["ImportRequestBodyInstrument"];
            billing_address: components["schemas"]["BillingAddressCreateParams"];
            /** @description The trusted shipping address for an instrument. */
            trusted_shipping_addresses?: components["schemas"]["BillingAddressCreateParams"][];
            /** @description Make instrument default. */
            default_instrument?: boolean;
        };
        /** PaymentsStoredInstrumentsPostResponsesContentApplicationJsonSchemaDataItems */
        PaymentsStoredInstrumentsPostResponsesContentApplicationJsonSchemaDataItems: components["schemas"]["CardInstrument"] | components["schemas"]["PayPalAccountInstrument"];
        /**
         * meta_bulk
         * @description Response metadata.
         */
        meta_bulk: {
            /** @description total number of processed items */
            total?: number;
            /** @description number of successfully processed items */
            success?: number;
            /** @description number of items we were unable to process */
            failed?: number;
        };
        /** Manage Instruments_bulk-import-instruments_Response_200 */
        "Manage_Instruments_bulk-import-instruments_Response_200": {
            /** @description Successfully imported instruments. */
            data?: components["schemas"]["PaymentsStoredInstrumentsPostResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description Errors with detailed errors indexed by input parameters. */
            errors?: components["schemas"]["base_error_response"][];
            meta?: components["schemas"]["meta_bulk"];
        };
        /** Bulk-import-instrumentsRequestUnprocessableEntityError */
        "Bulk-import-instrumentsRequestUnprocessableEntityError": {
            /** @description Successfully imported instruments. */
            data?: components["schemas"]["PaymentsStoredInstrumentsPostResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description Errors with detailed errors indexed by input parameters. */
            errors?: components["schemas"]["base_error_response"][];
            meta?: components["schemas"]["meta_bulk"];
        };
        /** update_request_body */
        update_request_body: {
            token: string;
            billing_address?: components["schemas"]["BillingAddressCreateParams"];
            trusted_shipping_addresses?: components["schemas"]["BillingAddressCreateParams"][];
            make_default?: boolean;
        };
        /** PaymentsStoredInstrumentsPutResponsesContentApplicationJsonSchemaData */
        PaymentsStoredInstrumentsPutResponsesContentApplicationJsonSchemaData: components["schemas"]["CardInstrument"] | components["schemas"]["PayPalAccountInstrument"];
        /** Manage Instruments_update-instrument_Response_200 */
        "Manage_Instruments_update-instrument_Response_200": {
            data?: components["schemas"]["PaymentsStoredInstrumentsPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["meta_empty"];
        };
        /** Bulk-delete-instrumentsRequestNotFoundError */
        "Bulk-delete-instrumentsRequestNotFoundError": {
            /** @description Errors with detailed errors indexed by input parameters. */
            errors?: components["schemas"]["base_error_response"][];
            meta?: components["schemas"]["meta_bulk"];
        };
        /**
         * AvailablePaymentMethodSupportedInstrumentsItems
         * @enum {string}
         */
        AvailablePaymentMethodSupportedInstrumentsItems: "raw_card" | "tokenized_card" | "tokenized_paypal_account";
        /**
         * AvailablePaymentMethod
         * @description Payment method details
         */
        AvailablePaymentMethod: {
            /** @description The payment method ID. */
            method_id?: string;
            /** @description Is the method in test mode(sandbox). */
            test_mode?: boolean;
            /** @description The instrument types that supported the method. */
            supported_instruments?: components["schemas"]["AvailablePaymentMethodSupportedInstrumentsItems"][];
        };
        /** get_available_methods_response */
        get_available_methods_response: {
            data?: components["schemas"]["AvailablePaymentMethod"][];
            meta?: components["schemas"]["meta_empty"];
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
    tokens_createPaymentAccessToken: {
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
                "application/json": {
                    order: components["schemas"]["Order"];
                };
            };
        };
        responses: {
            /** @description Payment access token has been successfully created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tokens_createPaymentAccessToken_Response_201"];
                };
            };
            /** @description Request has been rejected */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePaymentAccessTokenRequestBadRequestError"];
                };
            };
            /** @description Valid authentication required */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePaymentAccessTokenRequestUnauthorizedError"];
                };
            };
            /** @description Request has been rejected due to resource not being found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePaymentAccessTokenRequestNotFoundError"];
                };
            };
            /** @description Request has been rejected due to conflict with the current state of the target resource */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePaymentAccessTokenRequestConflictError"];
                };
            };
            /** @description Request has been rejected due to missing or invalid data */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePaymentAccessTokenRequestUnprocessableEntityError"];
                };
            };
        };
    };
    "manageInstruments_create-token": {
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
            /** @description Created token. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["create_token_response"];
                };
            };
            /** @description Invalid X-Auth-Token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
        };
    };
    "manageInstruments_list-instruments-for-store": {
        parameters: {
            query?: {
                /** @description The requested page. */
                page?: number;
                /** @description The maximum number of results. */
                limit?: number;
                /** @description The cursor reference of the last entry for the previous page. Use the `end_cursor` value from the last response to get the next page (`end_cursor` is only returned on the first page or when the request contains query parameter `before` or `after`). For example `after=ODc%3D`. */
                after?: string;
                /** @description The cursor reference of the first entry for the next page. Use the `start_cursor` value from the last response to get the previous page (`start_cursor` is only returned on the first page or when the request contains query parameter `before` or `after`). For example `before=ODg%3D`. */
                before?: string;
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
                    "application/json": components["schemas"]["get_stored_instruments_response"];
                };
            };
            /** @description Invalid X-Auth-Token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
        };
    };
    "manageInstruments_update-instrument": {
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
                "application/json": components["schemas"]["update_request_body"];
            };
        };
        responses: {
            /** @description Instrument successfully updated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Manage_Instruments_update-instrument_Response_200"];
                };
            };
            /** @description Invalid X-Auth-Token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
            /** @description Instrument not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
            /** @description Unprocessable entity examples. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
        };
    };
    "manageInstruments_bulk-import-instruments": {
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
                "application/json": components["schemas"]["import_request_body"][];
            };
        };
        responses: {
            /** @description All instruments were successfully imported. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Manage_Instruments_bulk-import-instruments_Response_200"];
                };
            };
            /** @description Invalid X-Auth-Token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
            /** @description Failed responses. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Bulk-import-instrumentsRequestUnprocessableEntityError"];
                };
            };
        };
    };
    "manageInstruments_bulk-delete-instruments": {
        parameters: {
            query: {
                /** @description Filter by a list of tokens. */
                "token:in": string;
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
            /** @description Invalid X-Auth-Token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
            /** @description Instrument not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Bulk-delete-instrumentsRequestNotFoundError"];
                };
            };
        };
    };
    "manageInstruments_unvault-instrument": {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The token that identifies the stored payment instrument. */
                instrument_token: string;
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
            /** @description Invalid X-Auth-Token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
            /** @description Instrument not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
            /** @description Failed to load configuration / Invalid configuration. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
        };
    };
    "manageInstruments_list-methods-for-store": {
        parameters: {
            query: {
                /** @description The store hash. */
                currency_code: string;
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
                    "application/json": components["schemas"]["get_available_methods_response"];
                };
            };
            /** @description Invalid X-Auth-Token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["base_error_response"];
                };
            };
        };
    };
}
