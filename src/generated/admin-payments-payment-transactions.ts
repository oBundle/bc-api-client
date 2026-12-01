// Generated from https://docs.bigcommerce.com/openapi/admin-payments-payment-transactions.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/payments/transactions/purchases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Purchase Transaction
         * @description Creates a new purchase payment transaction.
         */
        post: operations["transactions_createPurchaseTransaction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/payments/transactions/authorizations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Authorization Transaction
         * @description Creates a new authorization payment transaction.
         */
        post: operations["transactions_createAuthorizationTransaction"];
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
         * CreatePurchaseTransactionRequestStatus
         * @description Operational state of the transaction record. Currently only `COMPLETE` is supported for creating transactions. Additional statuses will be supported in future releases.
         * @enum {string}
         */
        CreatePurchaseTransactionRequestStatus: "COMPLETE";
        /**
         * CardBrand
         * @description Card network brand as defined in CardTypeProto.
         * @enum {string}
         */
        CardBrand: "UNKNOWN" | "ALELO" | "ALIA" | "AMERICAN_EXPRESS" | "BANCONTACT" | "CARTA_SI" | "CARTE_BLEUE" | "CABAL" | "CARNET" | "CARTES_BANCAIRES" | "CONFIABLE" | "CREDITEL" | "DANKORT" | "DINERS_CLUB" | "DISCOVER" | "ELO" | "FORBRUGSFORENINGEN" | "JCB" | "LASER" | "MADA" | "MAESTRO" | "MASTERCARD" | "NARANJA" | "OLIMPICA" | "ROUTEX" | "SODEXO" | "SYNCHRONY" | "UNIONPAY" | "VISA" | "VR";
        /**
         * CardExpires
         * @description Card expiration information
         */
        CardExpires: {
            /** @description Expiration month */
            month: number;
            /** @description Expiration year (4-digit) */
            year: number;
        };
        /**
         * Card
         * @description Redacted card details as returned by your gateway. Full PAN/CVV are never accepted.
         */
        Card: {
            /** @description Instrument type identifier. Use `"CARD"` for card payments. */
            type: string;
            /** @description First 6 or 8 digits of the card (IIN/BIN). */
            issuer_identification_number: string;
            /** @description Last four digits of the card. */
            last4: string;
            /** @description Card network brand as defined in CardTypeProto. */
            brand: components["schemas"]["CardBrand"];
            /** @description Card expiration information */
            expires: components["schemas"]["CardExpires"];
        };
        /** PaymentInstrument0 */
        PaymentInstrument0: {
            card: components["schemas"]["Card"];
        };
        /**
         * PaymentInstrument
         * @description Details of the payment instrument used.
         */
        PaymentInstrument: components["schemas"]["PaymentInstrument0"];
        /**
         * AvsResult
         * @description Address Verification System (AVS) result returned by the payment provider.
         */
        AvsResult: {
            /**
             * @description AVS response code from the processor or issuer.
             *     Known values are documented but providers may return additional proprietary codes.
             *
             *     Common values:
             *       - A: Street address matches, but postal code does not
             *       - B: Street address matches, but postal code not verified
             *       - C: Street address and postal code do not match
             *       - D: Street address and postal code match
             *       - E: AVS data is invalid or AVS is not allowed for this card type
             *       - F: Card member's name does not match, but billing postal code matches
             *       - G: Non-U.S. issuing bank does not support AVS
             *       - H: Card member's name does not match; street address and postal code match
             *       - I: Address not verified
             *       - J: Card member's name, billing address, and postal code match; shipping information verified, and chargeback protection guaranteed
             *       - K: Card member's name matches, but billing address and billing postal code do not match
             *       - L: Card member's name and billing postal code match, but billing address does not match
             *       - M: Street address and postal code match
             *       - N: Street address and postal code do not match
             *       - O: Card member's name and billing address match, but billing postal code does not match
             *       - P: Postal code matches, but street address not verified
             *       - Q: Card member's name, billing address, and postal code match; shipping information verified, but chargeback protection not guaranteed
             *       - R: System unavailable
             *       - S: U.S. issuing bank does not support AVS
             *       - T: Card member's name does not match, but street address matches
             *       - U: Address information unavailable
             *       - V: Card member's name, billing address, and billing postal code match
             *       - W: Street address does not match, but 9-digit postal code matches
             *       - X: Street address and 9-digit postal code match
             *       - Y: Street address and 5-digit postal code match
             *       - Z: Street address does not match, but 5-digit postal code matches
             */
            code?: string;
            /** @description Human-readable explanation of the AVS verification result. */
            message?: string;
            /**
             * @description Street address match indicator.
             *     Known values are documented but providers may add other values.
             *
             *     Common values:
             *       - Y: Street address matches
             *       - N: Street address does not match
             *       - U: Street address match unavailable or not verified
             */
            street_match?: string;
            /**
             * @description Postal/ZIP code match indicator.
             *     Known values are documented but providers may add other values.
             *
             *     Common values:
             *       - Y: Postal code matches
             *       - N: Postal code does not match
             *       - U: Postal code match unavailable or not verified
             */
            postal_match?: string;
        };
        /**
         * CvvResult
         * @description Card Verification Value (CVV) result returned by the payment provider.
         */
        CvvResult: {
            /**
             * @description CVV result code returned by the payment provider.
             *
             *     Common values:
             *       - D: Suspicious
             *       - I: Invalid
             *       - M: Match
             *       - N: No match
             *       - P: Not processed
             *       - S: Missing
             *       - U: Unprocessable
             *       - X: Not supported
             *
             *     Additional values may be returned by the payment provider.
             */
            code?: string;
            /** @description Human-readable explanation of the CVV verification result. */
            message?: string;
        };
        /**
         * PurchaseResult
         * @description Outcome of the provider operation for a purchase transaction.
         * @enum {string}
         */
        PurchaseResult: "PAID" | "AUTHORIZED";
        /**
         * CreatePurchaseTransactionRequest
         * @description Request body for creating a new purchase transaction
         */
        CreatePurchaseTransactionRequest: {
            /** @description ID of the order for this transaction. Must be a numeric string representing a positive integer greater than 0. */
            order_id: string;
            /** @description Gateway and method key in format `{provider}.{method}`. */
            payment_method_id: string;
            /** @description Transaction ID from the payment provider */
            provider_transaction_id: string;
            /**
             * @description Whether this is a test transaction
             * @default false
             */
            is_test?: boolean;
            /** @description Operational state of the transaction record. Currently only `COMPLETE` is supported for creating transactions. Additional statuses will be supported in future releases. */
            status?: components["schemas"]["CreatePurchaseTransactionRequestStatus"];
            /** @description Additional data from the payment provider. Accepted keys vary by provider. */
            provider_data?: {
                [key: string]: string;
            };
            payment_instrument?: components["schemas"]["PaymentInstrument"];
            avs_result?: components["schemas"]["AvsResult"];
            cvv_result?: components["schemas"]["CvvResult"];
            result: components["schemas"]["PurchaseResult"];
        };
        /**
         * Transactions_createPurchaseTransaction_Response_201
         * @description Response after successfully creating a transaction
         */
        Transactions_createPurchaseTransaction_Response_201: {
            /**
             * Format: uuid
             * @description Unique identifier for the created transaction
             */
            id: string;
        };
        /**
         * ErrorResponse
         * @description Error response structure
         */
        ErrorResponse: {
            /** @description HTTP status code */
            status: number;
            /** @description Error title */
            title: string;
            /** @description Link to API documentation */
            type: string;
            /** @description Additional error details */
            errors?: {
                [key: string]: string;
            };
        };
        /**
         * CreateAuthorizationTransactionRequestStatus
         * @description Operational state of the transaction record. Currently only `COMPLETE` is supported for creating transactions. Additional statuses will be supported in future releases.
         * @enum {string}
         */
        CreateAuthorizationTransactionRequestStatus: "COMPLETE";
        /**
         * AuthorizationResult
         * @description Outcome of the provider operation for an authorization transaction.
         * @enum {string}
         */
        AuthorizationResult: "AUTHORIZED";
        /**
         * CreateAuthorizationTransactionRequest
         * @description Request body for creating a new authorization transaction
         */
        CreateAuthorizationTransactionRequest: {
            /** @description ID of the order for this transaction. Must be a numeric string representing a positive integer greater than 0. */
            order_id: string;
            /** @description Gateway and method key in format `{provider}.{method}`. */
            payment_method_id: string;
            /** @description Transaction ID from the payment provider */
            provider_transaction_id: string;
            /**
             * @description Whether this is a test transaction
             * @default false
             */
            is_test?: boolean;
            /** @description Operational state of the transaction record. Currently only `COMPLETE` is supported for creating transactions. Additional statuses will be supported in future releases. */
            status?: components["schemas"]["CreateAuthorizationTransactionRequestStatus"];
            /** @description Additional data from the payment provider. Accepted keys vary by provider. */
            provider_data?: {
                [key: string]: string;
            };
            payment_instrument?: components["schemas"]["PaymentInstrument"];
            avs_result?: components["schemas"]["AvsResult"];
            cvv_result?: components["schemas"]["CvvResult"];
            result: components["schemas"]["AuthorizationResult"];
        };
        /**
         * Transactions_createAuthorizationTransaction_Response_201
         * @description Response after successfully creating a transaction
         */
        Transactions_createAuthorizationTransaction_Response_201: {
            /**
             * Format: uuid
             * @description Unique identifier for the created transaction
             */
            id: string;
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
    transactions_createPurchaseTransaction: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CreatePurchaseTransactionRequest"];
            };
        };
        responses: {
            /** @description Purchase transaction created successfully */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Transactions_createPurchaseTransaction_Response_201"];
                };
            };
            /** @description Bad Request - Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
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
            /** @description Missing scope - the v3 Auth token is valid but does not have proper permissions to access this endpoint. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Precondition Failed - Transaction result is unsupported */
            412: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Unprocessable Entity - JSON data is missing or invalid */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Too Many Requests - Rate limit exceeded */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Internal Server Error - An unexpected error occurred */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    transactions_createAuthorizationTransaction: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CreateAuthorizationTransactionRequest"];
            };
        };
        responses: {
            /** @description Authorization transaction created successfully */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Transactions_createAuthorizationTransaction_Response_201"];
                };
            };
            /** @description Bad Request - Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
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
            /** @description Missing scope - the v3 Auth token is valid but does not have proper permissions to access this endpoint. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Precondition Failed - Transaction result is unsupported */
            412: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Unprocessable Entity - JSON data is missing or invalid */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Too Many Requests - Rate limit exceeded */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Internal Server Error - An unexpected error occurred */
            500: {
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
