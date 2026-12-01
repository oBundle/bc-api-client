// Generated from https://docs.bigcommerce.com/openapi/admin-content-store-content-redirects.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/storefront/redirects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Redirects
         * @description Returns a collection of the store's 301 redirects across all sites.
         */
        get: operations["redirects_getRedirects"];
        /**
         * Upsert Redirects
         * @description Upserts new redirect data across all storefronts.
         */
        put: operations["redirects_upsertRedirects"];
        post?: never;
        /**
         * Delete Redirects
         * @description Deletes redirects.
         */
        delete: operations["redirects_deleteRedirects"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/redirects/imex/jobs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Redirect Import-Export Jobs
         * @description Returns a collection of the storeʼs 301 redirects across all sites.
         */
        get: operations["importExport_getRedirectImportExportJobs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/redirects/imex/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Redirects Export Job
         * @description Creates a new 301 Redirects export job.
         */
        post: operations["importExport_createRedirectExportJob"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/redirects/imex/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Redirects Import Job
         * @description Creates a new 301 Redirects import job.
         */
        post: operations["importExport_createRedirectImportJob"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/redirects/imex/export/{uuid}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Open Redirect Export Event Stream
         * @description Opens an event stream to receive live updates from an export job.
         */
        get: operations["importExport_getRedirectExportEvents"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/redirects/imex/import/{uuid}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Open Redirect Import Event Stream
         * @description Opens an event stream to receive live updates from an import job.
         */
        get: operations["importExport_getRedirectImportEvents"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/redirects/imex/export/{uuid}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Download Redirect Export
         * @description Downloads the CSV file containing the results of an export job.
         */
        get: operations["importExport_getRedirectExportDownload"];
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
        /**
         * StorefrontRedirectsGetParametersSort
         * @enum {string}
         */
        StorefrontRedirectsGetParametersSort: "from_path" | "type" | "site_id" | "id";
        /**
         * StorefrontRedirectsGetParametersDirection
         * @enum {string}
         */
        StorefrontRedirectsGetParametersDirection: "asc" | "desc";
        /**
         * StorefrontRedirectsGetParametersIncludeSchemaItems
         * @enum {string}
         */
        StorefrontRedirectsGetParametersIncludeSchemaItems: "to_url";
        /**
         * RedirectToType
         * @enum {string}
         */
        RedirectToType: "product" | "brand" | "category" | "page" | "post" | "url";
        /** RedirectTo */
        RedirectTo: {
            type?: components["schemas"]["RedirectToType"];
            entity_id?: number;
            url?: string;
        };
        /**
         * 301RedirectRead
         * @description Full detail of a Redirect, optionally including the full destination URL.
         */
        "301RedirectRead": {
            id?: number;
            site_id?: number;
            from_path?: string;
            to?: components["schemas"]["RedirectTo"];
            /**
             * Format: uri
             * @description Full destination URL for the redirect. Must be explicitly included via URL parameter.
             */
            to_url?: string;
        };
        /** MetaPaginationObjectPaginationLinks */
        MetaPaginationObjectPaginationLinks: {
            next?: string;
            current?: string;
        };
        /** MetaPaginationObjectPagination */
        MetaPaginationObjectPagination: {
            total?: number;
            count?: number;
            per_page?: number;
            current_page?: number;
            total_pages?: number;
            links?: components["schemas"]["MetaPaginationObjectPaginationLinks"];
        };
        /** MetaPaginationObject */
        MetaPaginationObject: {
            pagination?: components["schemas"]["MetaPaginationObjectPagination"];
        };
        /** Redirects_getRedirects_Response_200 */
        Redirects_getRedirects_Response_200: {
            data?: components["schemas"]["301RedirectRead"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /**
         * 301RedirectUpsert
         * @description Data necessary to create or update a redirect. If there’s a conflict on the from_path and site_id, the redirect will be overwritten with new data.
         */
        "301RedirectUpsert": {
            from_path: string;
            site_id: number;
            to?: components["schemas"]["RedirectTo"];
        };
        /** Redirects_upsertRedirects_Response_201 */
        Redirects_upsertRedirects_Response_201: {
            data?: components["schemas"]["301RedirectRead"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /** DetailedErrors */
        DetailedErrors: Record<string, unknown>;
        /**
         * ErrorResponse
         * @description Error payload for the BigCommerce API.
         */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["DetailedErrors"];
        };
        /**
         * ImportExportJobType
         * @enum {string}
         */
        ImportExportJobType: "import" | "export";
        /**
         * ImportExportJobStatus
         * @enum {string}
         */
        ImportExportJobStatus: "new" | "working" | "complete" | "aborted" | "failed";
        /**
         * ImportErrorsItems
         * @description Detail of an error that occurred during an import job.
         */
        ImportErrorsItems: {
            /** @description The row in the import CSV where the error occurred. */
            row?: number;
            message?: string;
        };
        /** ImportErrors */
        ImportErrors: components["schemas"]["ImportErrorsItems"][];
        /**
         * 301RedirectImportExportJobRead
         * @description Full detail of a Redirect Import-Export job.
         */
        "301RedirectImportExportJobRead": {
            /**
             * Format: uuid
             * @description The Import-Export job ID.
             */
            id?: string;
            type?: components["schemas"]["ImportExportJobType"];
            status?: components["schemas"]["ImportExportJobStatus"];
            /** @description The number of items that were successfully imported or exported. */
            completed_items?: number;
            /** @description The number of items that were not successfully imported or exported. */
            failed_items?: number;
            /** @description The number of items in the import or export job. */
            total_items?: number;
            errors?: components["schemas"]["ImportErrors"];
            /**
             * Format: date-time
             * @description The date-time that the import-export job was created, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description The date-time that the import-export job was completed, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string.
             */
            completed_at?: string;
        };
        /** Import-Export_getRedirectImportExportJobs_Response_200 */
        "Import-Export_getRedirectImportExportJobs_Response_200": {
            data?: components["schemas"]["301RedirectImportExportJobRead"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /** Import-Export_createRedirectExportJob_Response_201 */
        "Import-Export_createRedirectExportJob_Response_201": {
            id?: string;
        };
        /** Import-Export_createRedirectImportJob_Response_201 */
        "Import-Export_createRedirectImportJob_Response_201": {
            id?: string;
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
    redirects_getRedirects: {
        parameters: {
            query?: {
                /** @description Filters items by site ID. */
                site_id?: number;
                /** @description Filters items by redirect ID. Also accepts comma-separated values to filter for multiple redirects. */
                "id:in"?: number[];
                /** @description Filters items by minimum redirect ID. */
                "id:min"?: number;
                /** @description Filters items by maximum redirect ID. */
                "id:max"?: number;
                /** @description Controls the number of items to return per page. */
                limit?: number;
                /** @description Specifies the page number in a limited (paginated) list of items. Used to paginate large collections. */
                page?: number;
                /** @description Field name to sort by. Since redirect IDs increment when new redirects are added, you can sort by ID to return results in redirect create date order. */
                sort?: components["schemas"]["StorefrontRedirectsGetParametersSort"];
                /** @description Sort direction. Acceptable values are `asc`, `desc`. */
                direction?: components["schemas"]["StorefrontRedirectsGetParametersDirection"];
                /** @description Indicates whether to include redirect sub-resources. Only `to_url` is supported. */
                include?: components["schemas"]["StorefrontRedirectsGetParametersIncludeSchemaItems"][];
                /** @description Filters redirects by the specified keyword. Will only search from the beginning of a URL path. For example, `blue` will match `/blue` and `/blue-shirt` ,  **not** `/royal-blue-shirt`. */
                keyword?: string;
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
                    "application/json": components["schemas"]["Redirects_getRedirects_Response_200"];
                };
            };
        };
    };
    redirects_upsertRedirects: {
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
                "application/json": components["schemas"]["301RedirectUpsert"][];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Redirects_upsertRedirects_Response_201"];
                };
            };
            /** @description Error response for batch PUT of redirects. Includes the errors for each reference ID. */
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
    redirects_deleteRedirects: {
        parameters: {
            query: {
                /** @description A comma-separated list of redirect IDs to delete explicitly. */
                "id:in": number[];
                /** @description To delete all redirects for a given site, provide the site ID. */
                site_id?: number;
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
        };
    };
    importExport_getRedirectImportExportJobs: {
        parameters: {
            query?: {
                /** @description Filters results by redirect import-export job ID. */
                id?: string;
                /** @description Filters results by the type of the redirect import-export job. */
                type?: components["schemas"]["ImportExportJobType"];
                /** @description Filters results by the status of the Redirect Import-Export job. */
                status?: components["schemas"]["ImportExportJobStatus"];
                /** @description Determines the number of items returned per page. The default is 10 items per page. */
                limit?: number;
                /** @description Specifies the page number to return when the number of items returned exceeds the page limit. Used to paginate large collections. */
                page?: number;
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
                    "application/json": components["schemas"]["Import-Export_getRedirectImportExportJobs_Response_200"];
                };
            };
        };
    };
    importExport_createRedirectExportJob: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description Data necessary to create a new 301 Redirects export job. */
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description The site ID for which you wish to export redirects. If no site ID is provided, the request exports all redirects for all sites.
                     * @default null
                     */
                    site_id?: number | null;
                    /**
                     * @description A list of the redirect IDs you wish to export. If no redirect IDs are provided, the request exports all redirects for the given site selection.
                     * @default []
                     */
                    redirect_ids?: number[];
                    /**
                     * @description If true, the exported CSV will contain an additional read-only column containing the target URL for dynamic redirects.
                     * @default false
                     */
                    include_dynamic_target_urls?: boolean;
                };
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Import-Export_createRedirectExportJob_Response_201"];
                };
            };
            /** @description No Redirects in your store meet the criteria in your request. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Your store already has an active Redirects import or export job running. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    importExport_createRedirectImportJob: {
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
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description A CSV file containing a list of Redirects to be imported.
                     *
                     *     The headers must be defined as follows:
                     *
                     *     `Domain,Old Path,Manual URL/Path,Dynamic Target Type,Dynamic Target ID`
                     *
                     *     Not every line will have a value for every column.
                     */
                    import_file: Blob;
                };
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Import-Export_createRedirectImportJob_Response_201"];
                };
            };
            /** @description The provided form data was invalid or the file is not a CSV. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description The provided file is too large. The maximum file size is 20MB. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Your store already has an active Redirects import or export job running. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    importExport_getRedirectExportEvents: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The import-export job identifier. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Stream of export events. The `data` attribute is stringified JSON. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description The provided export job ID does not exist. */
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
    importExport_getRedirectImportEvents: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The import-export job identifier. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Stream of import events. The `data` attribute is stringified JSON. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": string;
                };
            };
            /** @description The provided import job ID does not exist. */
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
    importExport_getRedirectExportDownload: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The import-export job identifier. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The exported Redirects in CSV format */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": Blob;
                };
            };
            /** @description The requested export download does not exist. */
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
