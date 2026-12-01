// Generated from https://docs.bigcommerce.com/openapi/admin-payments-payment-methods-v3.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/payments/methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Accepted Payment Methods
         * @description Returns a list of accepted payment methods based on the `order_id` or `checkout_id`.
         *
         *     **Notes**
         *     * Use the [Create an Order](/developer/api-reference/rest/admin/management/orders/create-order) endpoint to generate the `order_id`.
         *     * Orders created will be set to incomplete order status.
         *     * The cart ID and checkout ID are the same.
         *
         *     **Required Fields**
         *     * `order_id` or `checkout_id`
         */
        get: operations["methods_getPaymentMethods"];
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
        /** paymentMethodStoredInstrument */
        paymentMethodStoredInstrument: {
            /** @description Brand of this card such as VISA or Mastercard */
            brand: string;
            /** @description Expiry month of this card */
            expiry_month: number;
            /** @description Expiry year of this card */
            expiry_year: number;
            /** @description Issuer identification number of this card. This is extracted from the card when the order is paid for. */
            issuer_identification_number: string;
            /** @description Last four numbers of this card */
            last_4: string;
            /** @description A BigCommerce-generated identifier that represents the stored card. */
            token: string;
            /**
             * @description Whether this instrument is a default instrument
             * @default false
             */
            is_default: boolean;
            /**
             * @description Type to classify this stored card
             * @default stored_card
             */
            type: string;
        };
        /**
         * PaymentMethodFullSupportedInstrumentsItemsInstrumentType
         * @description Type of this instrument
         * @enum {string}
         */
        PaymentMethodFullSupportedInstrumentsItemsInstrumentType: "VISA" | "MASTERCARD" | "DISCOVER" | "AMEX" | "DINERS_CLUB" | "JCB" | "DANKORT" | "MAESTRO" | "STORED_CARD";
        /** PaymentMethodFullSupportedInstrumentsItems */
        PaymentMethodFullSupportedInstrumentsItems: {
            /** @description Type of this instrument */
            instrument_type: components["schemas"]["PaymentMethodFullSupportedInstrumentsItemsInstrumentType"];
            /** @description Whether verification value is required for payment */
            verification_value_required?: boolean;
        };
        /** paymentMethod_Full */
        paymentMethod_Full: {
            /** @description Identifier for this payment method */
            id: string;
            /** @description Name of this payment method */
            name: string;
            stored_instruments?: components["schemas"]["paymentMethodStoredInstrument"][];
            supported_instruments: components["schemas"]["PaymentMethodFullSupportedInstrumentsItems"][];
            /**
             * @description Whether this payment method is on test mode
             * @default false
             */
            test_mode: boolean;
            /**
             * @description Type to classify this payment method
             * @default card
             */
            type: string;
        };
        /**
         * PaymentsMethodsGetResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        PaymentsMethodsGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Methods_getPaymentMethods_Response_200 */
        Methods_getPaymentMethods_Response_200: {
            data?: components["schemas"]["paymentMethod_Full"][];
            /** @description Response metadata. */
            meta?: components["schemas"]["PaymentsMethodsGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** PaymentsMethodsGetResponsesContentApplicationJsonSchemaErrors */
        PaymentsMethodsGetResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** GetPaymentMethodsRequestBadRequestError */
        GetPaymentMethodsRequestBadRequestError: {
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
            errors?: components["schemas"]["PaymentsMethodsGetResponsesContentApplicationJsonSchemaErrors"];
        };
        /** GetPaymentMethodsRequestUnauthorizedError */
        GetPaymentMethodsRequestUnauthorizedError: {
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
            errors?: components["schemas"]["PaymentsMethodsGetResponsesContentApplicationJsonSchemaErrors"];
        };
        /** GetPaymentMethodsRequestNotFoundError */
        GetPaymentMethodsRequestNotFoundError: {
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
            errors?: components["schemas"]["PaymentsMethodsGetResponsesContentApplicationJsonSchemaErrors"];
        };
        /** GetPaymentMethodsRequestUnprocessableEntityError */
        GetPaymentMethodsRequestUnprocessableEntityError: {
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
            errors?: components["schemas"]["PaymentsMethodsGetResponsesContentApplicationJsonSchemaErrors"];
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
    methods_getPaymentMethods: {
        parameters: {
            query?: {
                /** @description The ID of the subject order. */
                order_id?: number;
                /** @description The ID of the subject checkout; identical to the cart ID. */
                checkout_id?: string;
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
            /** @description A list of accepted payment methods. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Methods_getPaymentMethods_Response_200"];
                };
            };
            /** @description Request has been rejected */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetPaymentMethodsRequestBadRequestError"];
                };
            };
            /** @description Valid authentication required */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetPaymentMethodsRequestUnauthorizedError"];
                };
            };
            /** @description Request has been rejected due to resource not being found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetPaymentMethodsRequestNotFoundError"];
                };
            };
            /** @description Request has been rejected due to missing or invalid data */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetPaymentMethodsRequestUnprocessableEntityError"];
                };
            };
        };
    };
}
