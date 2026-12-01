// Generated from https://docs.bigcommerce.com/openapi/admin-payments-payment-methods-v2.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/payments/methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Payment Methods
         * @deprecated
         * @description Gets the list of enabled payment methods. Default sorting is by payment method, alphabetically from A to Z.
         *
         *     > #### Note
         *     > Avoid using this API operation if possible. It is not supported; therefore, all enabled providers may not appear.
         */
        get: operations["methodsDeprecated_getAllPaymentMethods"];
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
        /** payment_Base */
        payment_Base: {
            /** @description Unique platform-wide code identifying the payment method. */
            code?: string;
            /** @description Descriptive name of the payment method. */
            name?: string;
            /** @description Determines whether the payment gateway is in test mode. Always false for offline payment methods. */
            test_mode?: boolean;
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
    methodsDeprecated_getAllPaymentMethods: {
        parameters: {
            query?: {
                /** @description Request a specific page of results. The value of the limit query parameter determines the number of responses per page. */
                page?: number;
                /** @description Set the number of responses per page. */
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
                    "application/json": components["schemas"]["payment_Base"][];
                };
            };
        };
    };
}
