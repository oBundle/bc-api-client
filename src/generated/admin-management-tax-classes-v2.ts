// Generated from https://docs.bigcommerce.com/openapi/admin-management-tax-classes-v2.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/tax_classes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Tax Classes
         * @description Returns a list of all *Tax Classes* in a store.
         *
         *     Default sorting is by tax-class id, from lowest to highest.
         */
        get: operations["taxClasses_getTaxClasses"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/tax_classes/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Tax Class
         * @description Returns a single *Tax Class*.
         */
        get: operations["taxClasses_getTaxClass"];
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
        /** taxClass_Full */
        taxClass_Full: {
            /** @description The unique numerical ID of the tax class. A read-only value which is automatically assigned and increments sequentially. */
            id?: string;
            /** @description The name of the tax class. */
            name?: string;
            /**
             * Format: date-time
             * @description Date and time of the tax class' creation. Read-Only.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description Date and time when the tax class was last updated. Read-Only.
             */
            updated_at?: string;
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
    taxClasses_getTaxClasses: {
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
                    "application/json": components["schemas"]["taxClass_Full"][];
                };
            };
        };
    };
    taxClasses_getTaxClass: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the tax class. */
                id: number;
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
                    "application/json": components["schemas"]["taxClass_Full"];
                };
            };
        };
    };
}
