// Generated from https://docs.bigcommerce.com/openapi/beta-checkout-extensions.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/checkouts/extensions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Extensions
         * @description Returns a list of extensions.
         */
        get: operations["extensions_getExtensions"];
        put?: never;
        /**
         * Create Extension
         * @description Creates an extension.
         */
        post: operations["extensions_addExtension"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/checkouts/extensions/{extension_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Extension
         * @description Returns an extension.
         */
        get: operations["extensions_getExtension"];
        /**
         * Update Extension
         * @description Updates an extension.
         */
        put: operations["extensions_updateExtension"];
        post?: never;
        /**
         * Delete Extension
         * @description Deletes an Extension.
         */
        delete: operations["extensions_deleteExtension"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** Extension_Full */
        Extension_Full: {
            /**
             * Format: uuid
             * @description Extension ID
             */
            id?: string;
            name?: string;
            description?: string;
            region?: string;
            url?: string;
            enabled?: boolean;
            /** Format: date-time */
            created_at?: string;
            /** Format: date-time */
            updated_at?: string;
        };
        /**
         * metaCollection_open
         * @description Response metadata.
         */
        metaCollection_open: Record<string, unknown>;
        /** Extensions_getExtensions_Response_200 */
        Extensions_getExtensions_Response_200: {
            data?: components["schemas"]["Extension_Full"][];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            status?: number;
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /** ExtensionBase */
        ExtensionBase: {
            /** @description The name of the extension. */
            name?: string;
            /** @description Shipping region. */
            region?: string;
            /** @description Extension URL. */
            url?: string;
            /** @description Whether the extension is currently active at checkout. */
            enabled?: boolean;
        };
        /** Extensions_addExtension_Response_200 */
        Extensions_addExtension_Response_200: {
            data?: components["schemas"]["Extension_Full"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** Extensions_getExtension_Response_200 */
        Extensions_getExtension_Response_200: {
            data?: components["schemas"]["Extension_Full"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** Extensions_updateExtension_Response_200 */
        Extensions_updateExtension_Response_200: {
            data?: components["schemas"]["Extension_Full"];
            meta?: components["schemas"]["metaCollection_open"];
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
    extensions_getExtensions: {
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
            /** @description A list of checkout extensions. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Extensions_getExtensions_Response_200"];
                };
            };
            /** @description Failure due to an invalid query parameter. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    extensions_addExtension: {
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
                "application/json": components["schemas"]["ExtensionBase"];
            };
        };
        responses: {
            /** @description The requested checkout extension. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Extensions_addExtension_Response_200"];
                };
            };
            /** @description Failure due to an invalid query parameter. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    extensions_getExtension: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the specific extension. */
                extension_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested checkout extension. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Extensions_getExtension_Response_200"];
                };
            };
            /** @description The requested resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    extensions_updateExtension: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the specific extension. */
                extension_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ExtensionBase"];
            };
        };
        responses: {
            /** @description The requested checkout extension. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Extensions_updateExtension_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    extensions_deleteExtension: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the specific extension. */
                extension_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An empty response. */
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
