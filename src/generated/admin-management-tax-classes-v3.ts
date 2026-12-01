// Generated from https://docs.bigcommerce.com/openapi/admin-management-tax-classes-v3.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/tax/classes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update tax classes
         * @description Updates multiple tax classes in a single request. Max **50** items per request.
         */
        put: operations["taxClasses_taxClassBatchPut"];
        /**
         * Create tax classes
         * @description Creates multiple tax classes in a single request. Max **50** items per request.
         */
        post: operations["taxClasses_taxClassBatchPost"];
        /**
         * Delete tax classes
         * @description Deletes multiple tax classes in a single request. Max **50** items per request.
         */
        delete: operations["taxClasses_taxClassBatchDelete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** TaxClassCreateBatchItems */
        TaxClassCreateBatchItems: {
            /** @description Tax class name. Must be 1–100 characters and cannot contain < > { } ` ( ) ; |. Must be unique case-insensitively across the store (both existing classes and the incoming batch). Conflicting names produce a 409. */
            name: string;
        };
        /** TaxClassCreateBatch */
        TaxClassCreateBatch: components["schemas"]["TaxClassCreateBatchItems"][];
        /** TaxClassResource */
        TaxClassResource: {
            id: number;
            name: string;
            /**
             * Format: date-time
             * @description ISO-8601 timestamp.
             */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        /**
         * TaxClassCollectionEnvelopeMeta
         * @description Response metadata (may be an empty object).
         */
        TaxClassCollectionEnvelopeMeta: Record<string, unknown>;
        /** TaxClassCollectionEnvelope */
        TaxClassCollectionEnvelope: {
            data: components["schemas"]["TaxClassResource"][];
            /** @description Response metadata (may be an empty object). */
            meta: components["schemas"]["TaxClassCollectionEnvelopeMeta"];
        };
        /**
         * Problem
         * @description RFC 7807-style problem object (optional fields omitted when empty).
         */
        Problem: {
            title?: string;
            status?: number;
            /** Format: uri */
            type?: string;
            detail?: string;
            code?: number;
            errors?: {
                [key: string]: unknown;
            };
        };
        /** ProblemResponseEnvelopeMeta */
        ProblemResponseEnvelopeMeta: Record<string, unknown>;
        /** ProblemResponseEnvelope */
        ProblemResponseEnvelope: {
            errors?: components["schemas"]["Problem"][];
            meta?: components["schemas"]["ProblemResponseEnvelopeMeta"];
        };
        /**
         * TaxClassUpdateBatchItems
         * @description Each item must include `id` and at least one other field.
         */
        TaxClassUpdateBatchItems: {
            id: number;
            name: string;
        };
        /** TaxClassUpdateBatch */
        TaxClassUpdateBatch: components["schemas"]["TaxClassUpdateBatchItems"][];
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    taxClasses_taxClassBatchPut: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["TaxClassUpdateBatch"];
            };
        };
        responses: {
            /** @description Updated classes returned. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TaxClassCollectionEnvelope"];
                };
            };
            /** @description One or more classes not found (update). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Authentication or permission denied. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Duplicate tax class names. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Batch exceeds 50 ids/items. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Validation error (format, duplicate `id` in batch, invalid ID values, ID-only update payload, etc.). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
        };
    };
    taxClasses_taxClassBatchPost: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["TaxClassCreateBatch"];
            };
        };
        responses: {
            /** @description Created classes returned as a collection. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TaxClassCollectionEnvelope"];
                };
            };
            /** @description Bad request (e.g., invalid input). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Authentication or `Manage_Tax` denied. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Duplicate tax class names (conflict). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Batch exceeds limit (50 items). */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Unprocessable entity — empty body, non-array batch shape, or duplicate `name` or `id` within the batch. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
        };
    };
    taxClasses_taxClassBatchDelete: {
        parameters: {
            query: {
                /** @description Comma-separated list of tax class IDs to delete (e.g., `1,2,3`). */
                "id:in": string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description All listed classes deleted successfully. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Delete failed (e.g., class not found). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Authentication or permission denied. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Missing or empty `id:in` filter. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description More than 50 IDs. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
            /** @description Invalid ID values in filter. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProblemResponseEnvelope"];
                };
            };
        };
    };
}
