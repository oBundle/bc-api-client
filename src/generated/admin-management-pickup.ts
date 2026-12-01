// Generated from https://docs.bigcommerce.com/openapi/admin-management-pickup.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/orders/pickups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Pickups
         * @description Retrieves a list of pickups.
         *
         *     ## Examples
         *
         *     You can filter the list to return pickup objects specific to a list of requested pickup or order IDs.
         *     This is achieved by appending the query string `?order_id:in=100,103,202` or `pickup_id:in=1,4` to the
         *     resource `/orders/pickups`.
         *
         *     ```http
         *     GET /orders/pickups?order_id:in=100,300,500
         *     ```
         *     or
         *     ```http
         *     GET /orders/pickups?pickup_id:in=7,13,17
         *     ```
         */
        get: operations["pickup_get-pickup"];
        /**
         * Update Pickups
         * @description Update pickups by providing `pickup_id`, `collected_at`, and `ready_at` in the input.
         */
        put: operations["pickup_put-pickup"];
        /**
         * Create Pickups
         * @description Creates one or many pickups.
         *
         *     This is a batch operation that can create up to 100 pickup objects in one request.
         *
         *     ## Limits
         *     * Limit of creating 100 pickup objects per `POST` request.
         */
        post: operations["pickup_post-pickup"];
        /**
         * Delete Pickups
         * @description Delete pickups by providing a list of `pickup_id`s.
         *
         *     ## Examples
         *     You can use the list of `pickup_ids` to delete the pickup items. This is achieved by appending the query string **?id:in=1,2,3** to the resource **\/pickup**.
         *
         *     ```http
         *     DELETE /pickup?id:in=1,2,3
         *     ```
         */
        delete: operations["pickup_delete-pickup"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pickup/methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Pickup Methods
         * @description Retrieves a list of pickup methods.
         *
         *     ## Examples
         *
         *     You can filter this list to return pickup method objects specific to a list of requested pickup method IDs. This is achieved by appending the query string `?id:in=1,3,5` to the resource `/pickup/methods`.
         *
         *     ```http
         *     GET /pickup/methods?id:in=1,3,5
         *     ```
         */
        get: operations["pickupMethods_get-pickup-methods"];
        /**
         * Update Pickup Methods
         * @description Update existing pickup methods.
         *
         *     This batch operation can update 10 pickup method objects in one request.
         *
         *     Only the `id` property of the pickup method object is required as part of the request. Pickup method properties that are not provided will maintain their existing values.
         *
         *     ## Limits
         *     * Limit of updating 10 pickup method objects per `PUT` request.
         */
        put: operations["pickupMethods_put-pickup-methods"];
        /**
         * Create Pickup Methods
         * @description Creates one or many pickup methods.
         *
         *     This is a batch operation that can create up to 100 pickup methods objects in one request.
         *
         *     ## Limits
         *     * Limit of creating 100 pickup method objects per `POST` request.
         */
        post: operations["pickupMethods_post-pickup-methods"];
        /**
         * Delete Pickup Methods
         * @description Delete existing pickup methods.
         */
        delete: operations["pickupMethods_delete-pickup-methods"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pickup/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Find Available Pickup Options
         * @description Returns up to 10 available pickup options for the requested items around a radius of the provided search coordinates.
         *
         *     The pickup options returned only include options where all requested items are available and can be picked up from a single location.
         */
        post: operations["pickupOptions_post-pickup-options"];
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
         * PickupItemStatus
         * @description The status of the pickup.
         * @enum {string}
         */
        PickupItemStatus: "AWAITING_COLLECTION" | "COLLECTED";
        /** PickupItem */
        PickupItem: {
            /** @description The ID of pickup. */
            id?: number;
            /** @description The ID of the product. */
            order_product_id?: number;
            /** @description The quantity of an item. */
            quantity?: number;
            /** @description The status of the pickup. */
            status?: components["schemas"]["PickupItemStatus"];
            /**
             * Format: date-time
             * @description Date and time when the pickup was collected.
             */
            collected_at?: string | null;
        };
        /** Pickup */
        Pickup: {
            /** @description The ID of pickup. */
            id?: number;
            /** @description ID of pickup method. */
            pickup_method_id?: number;
            /** @description ID of order. */
            order_id?: number;
            /**
             * Format: date-time
             * @description Datetime when pickup was ready for collection.
             */
            ready_at?: string;
            /**
             * Format: date-time
             * @description Datetime when pickup was created.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description Datetime when pickup was updated.
             */
            updated_at?: string;
            pickup_items?: components["schemas"]["PickupItem"][];
        };
        /** Pickup_get-pickup_Response_200 */
        "Pickup_get-pickup_Response_200": {
            data?: components["schemas"]["Pickup"][];
        };
        /** PostRequestPickupItem */
        PostRequestPickupItem: {
            /** @description The ID of the product. */
            order_product_id: number;
            /** @description The quantity of an item. */
            quantity: number;
        };
        /** PostRequestPickup */
        PostRequestPickup: {
            /** @description ID of pickup method. */
            pickup_method_id: number;
            /** @description ID of order. */
            order_id: number;
            /**
             * @description Can be provided as two inputs.
             *     Unix: Represents the time in seconds that has elapsed since Unix epoch (00:00:00 UTC on 1 January 1970)
             *     ISO-8601: Represents the time in ISO format.
             */
            ready_at: string;
            /**
             * @description Can be provided as two inputs.
             *     Unix: Represents the time in seconds that has elapsed since Unix epoch (00:00:00 UTC on 1 January 1970).
             *     ISO-8601: Represents the time in ISO format.
             *     If this value is not supplied, the pickup item collected_at property will be null.
             */
            collected_at?: string;
            pickup_items: components["schemas"]["PostRequestPickupItem"][];
        };
        /** OrdersPickupsPostResponsesContentApplicationJsonSchemaMeta */
        OrdersPickupsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Pickup_post-pickup_Response_200 */
        "Pickup_post-pickup_Response_200": {
            data?: components["schemas"]["Pickup"][];
            meta?: components["schemas"]["OrdersPickupsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * ErrorResponseErrors
         * @description Detailed summary describing the particular error.
         */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            /** @description The HTTP status code generated by the origin server for this occurrence of the problem. */
            status?: number;
            /** @description Human readable error message. */
            title?: string;
            /** @description URL identifying the error type. Dereferencing the URL leads to documentation about the error type. */
            type?: string;
            /** @description Detailed summary describing the particular error. */
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /** PutRequestPickup */
        PutRequestPickup: {
            /** @deprecated */
            id: number;
            /** @description The ID of pickup. */
            pickup_id: number;
            /**
             * @description Can be provided as two inputs.
             *     Unix: Represents the time in seconds that has elapsed since Unix epoch (00:00:00 UTC on 1 January 1970)
             *     ISO-8601: Represents the time in ISO format.
             */
            ready_at?: string;
            /**
             * @description Can be provided as two inputs.
             *     Unix: Represents the time in seconds that has elapsed since Unix epoch (00:00:00 UTC on 1 January 1970).
             *     ISO-8601: Represents the time in ISO format.
             *     If this value is not supplied, the pickup item collected_at property will be null.
             */
            collected_at?: string;
        };
        /** OrdersPickupsPutResponsesContentApplicationJsonSchemaMeta */
        OrdersPickupsPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Pickup_put-pickup_Response_200 */
        "Pickup_put-pickup_Response_200": {
            data?: components["schemas"]["Pickup"][];
            meta?: components["schemas"]["OrdersPickupsPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PickupMethodsGetParametersSort
         * @enum {string}
         */
        PickupMethodsGetParametersSort: "date_modified:asc" | "date_modified:desc" | "name:asc" | "name:desc";
        /** PickupMethodResponse */
        PickupMethodResponse: {
            /** @description The ID of the pickup method. */
            id?: number;
            /** @description The ID of the location. */
            location_id?: number;
            /** @description Title of the pickup method. */
            display_name?: string;
            /** @description Instructions for picking up items. */
            collection_instructions?: string;
            /** @description The description of collection time. */
            collection_time_description?: string;
            /** @deprecated */
            location_identity?: number;
            /**
             * Format: date-time
             * @description Filter pickup methods by time created.
             *
             *     Time is presented in ISO-8601 format.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Filter pickup methods by time modified.
             *
             *     Time is presented in ISO-8601 format.
             */
            date_modified?: string;
        };
        /**
         * MetaCollectionPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        MetaCollectionPaginationLinks: {
            /** @description A link to the previous page is returned in the response. */
            previous?: string;
            /** @description A link to the current page is returned in the response. */
            current?: string;
            /** @description A link to the next page is returned in the response. */
            next?: string;
        };
        /** MetaCollectionPagination */
        MetaCollectionPagination: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description The total number of items in the collection on the current page. */
            count?: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description The page you are currently on within the collection. */
            current_page?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["MetaCollectionPaginationLinks"];
        };
        /** MetaCollection */
        MetaCollection: {
            pagination?: components["schemas"]["MetaCollectionPagination"];
        };
        /** Pickup Methods_get-pickup-methods_Response_200 */
        "Pickup_Methods_get-pickup-methods_Response_200": {
            data?: components["schemas"]["PickupMethodResponse"][];
            meta?: components["schemas"]["MetaCollection"];
        };
        /** BasePickupMethod */
        BasePickupMethod: {
            /** @description The ID of the location. */
            location_id?: number;
            /** @description Title of the pickup method. */
            display_name?: string;
            /** @description Instructions for picking up items. */
            collection_instructions?: string;
            /** @description The description of collection time. */
            collection_time_description?: string;
            /** @deprecated */
            location_identity?: number;
        };
        /** PickupMethodsPostResponsesContentApplicationJsonSchemaMeta */
        PickupMethodsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Pickup Methods_post-pickup-methods_Response_200 */
        "Pickup_Methods_post-pickup-methods_Response_200": {
            data?: components["schemas"]["PickupMethodResponse"][];
            meta?: components["schemas"]["PickupMethodsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** PickupMethodsPutRequestBodyContentApplicationJsonSchemaItems */
        PickupMethodsPutRequestBodyContentApplicationJsonSchemaItems: {
            /** @description The ID of the pickup method. */
            id?: number;
            /** @description The ID of the location. */
            location_id?: number;
            /** @description Title of the pickup method. */
            display_name?: string;
            /** @description Instructions for picking up items. */
            collection_instructions?: string;
            /** @description The description of collection time. */
            collection_time_description?: string;
            /** @deprecated */
            location_identity?: number;
        };
        /** PickupMethodsPutResponsesContentApplicationJsonSchemaMeta */
        PickupMethodsPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Pickup Methods_put-pickup-methods_Response_200 */
        "Pickup_Methods_put-pickup-methods_Response_200": {
            data?: components["schemas"]["PickupMethodResponse"][];
            meta?: components["schemas"]["PickupMethodsPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * Coordinates
         * @description Coordinates where you are searching for pickup options.
         */
        Coordinates: {
            /** Format: double */
            latitude: number;
            /** Format: double */
            longitude: number;
        };
        /**
         * SearchAreaRadiusUnit
         * @enum {string}
         */
        SearchAreaRadiusUnit: "KM" | "MI";
        /**
         * SearchAreaRadius
         * @description Radius around the coordinates where you are searching for pickup options.
         */
        SearchAreaRadius: {
            value: number;
            unit: components["schemas"]["SearchAreaRadiusUnit"];
        };
        /**
         * SearchArea
         * @description Area where you are searching for pickup options.
         */
        SearchArea: {
            coordinates?: components["schemas"]["Coordinates"];
            /** @description Radius around the coordinates where you are searching for pickup options. */
            radius: components["schemas"]["SearchAreaRadius"];
        };
        /** Item */
        Item: {
            variant_id: number;
            quantity: number;
        };
        /** PickupRequestPayload */
        PickupRequestPayload: {
            search_area: components["schemas"]["SearchArea"];
            /** @description Items you include in your search for pickup options. */
            items: components["schemas"]["Item"][];
        };
        /**
         * PickupMethod
         * @description Pickup method that can be used with the available items.
         */
        PickupMethod: {
            id?: number;
            location_id?: number;
            display_name?: string;
            collection_instructions?: string;
            collection_time_description?: string;
        };
        /** AvailableItem */
        AvailableItem: {
            variant_id?: number;
            quantity?: number;
        };
        /** PickupOption */
        PickupOption: {
            pickup_method?: components["schemas"]["PickupMethod"];
            /** @description Items that are available using the pickup method. */
            available_items?: components["schemas"]["AvailableItem"][];
        };
        /** PickupOptionsResponseResultsItems */
        PickupOptionsResponseResultsItems: {
            /** @description Pickup options for the available items. */
            pickup_options?: components["schemas"]["PickupOption"][];
        };
        /** PickupOptionsResponse */
        PickupOptionsResponse: {
            results?: components["schemas"]["PickupOptionsResponseResultsItems"][];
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
    "pickup_get-pickup": {
        parameters: {
            query?: {
                /** @description Comma separated list of order IDs. */
                "order_id:in"?: number;
                /** @description Comma separated list of pickup IDs. */
                "pickup_id:in"?: number;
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
            /** @description The request has been processed and a list of pickups has been returned successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Pickup_get-pickup_Response_200"];
                };
            };
        };
    };
    "pickup_put-pickup": {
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
                "application/json": components["schemas"]["PutRequestPickup"][];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Pickup_put-pickup_Response_200"];
                };
            };
            /** @description Incorrect entity. Locations were not valid. This results from missing required fields, invalid data, or partial error. See the response for more details. */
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
    "pickup_post-pickup": {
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
                "application/json": components["schemas"]["PostRequestPickup"][];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Pickup_post-pickup_Response_200"];
                };
            };
            /** @description Incorrect entity. Locations were not valid. This results from missing required fields, invalid data, or partial error. See the response for more details. */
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
    "pickup_delete-pickup": {
        parameters: {
            query: {
                /** @description Comma separated list of pickup IDs. */
                "id:in": number;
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
    "pickupMethods_get-pickup-methods": {
        parameters: {
            query?: {
                /** @description Comma separated list of pickup method IDs. */
                "id:in"?: number;
                /** @description Maximum number of results per page. */
                limit?: number;
                /** @description The number of the page to be fetched. */
                page?: number;
                /**
                 * @description Filter pickup methods by the date created. Return methods created on the provided date.
                 *
                 *     For example, `date_created=2023-09-07T06:23:13Z`.
                 */
                date_created?: string;
                /**
                 * @description Filter pickup methods by minimum date created. Return methods created after the provided date.
                 *
                 *     For example, `date_created:min=2023-09-07T06:23:13Z`.
                 */
                "date_created:min"?: string;
                /**
                 * @description Filter pickup methods by maximum date created. Return methods created before the provided date.
                 *
                 *     For example, `date_created:max=2023-09-07T06:23:13Z`.
                 */
                "date_created:max"?: string;
                /**
                 * @description Filter pickup methods by date modified. Return methods modified on the provided date.
                 *
                 *     For example, `date_modified=2023-09-07T06:23:13Z`.
                 */
                date_modified?: string;
                /**
                 * @description Filter pickup methods by minimum date modified. Return methods modified after the provided date.
                 *
                 *     For example, `date_modified:min=2023-09-07T06:23:13Z`.
                 */
                "date_modified:min"?: string;
                /**
                 * @description Filter pickup methods by maximum date modified. Return methods modified before the provided date.
                 *
                 *     For example, `date_modified:max=2023-09-07T06:23:13Z`.
                 */
                "date_modified:max"?: string;
                /**
                 * @description Sort pickup methods by date_modified:* or name:* ; for example, `sort=name:asc`.
                 *
                 *     - `date_modified:asc` - sort by date modified in ascending order
                 *     - `date_modified:desc` - sort by date modified in descending order
                 *     - `name:asc` - sort by name in ascending order
                 *     - `name:desc` - sort by name in descending order
                 */
                sort?: components["schemas"]["PickupMethodsGetParametersSort"];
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
            /** @description The request has been processed and a list of pickup methods has been returned successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Pickup_Methods_get-pickup-methods_Response_200"];
                };
            };
        };
    };
    "pickupMethods_put-pickup-methods": {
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
                "application/json": components["schemas"]["PickupMethodsPutRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Pickup_Methods_put-pickup-methods_Response_200"];
                };
            };
        };
    };
    "pickupMethods_post-pickup-methods": {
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
                "application/json": components["schemas"]["BasePickupMethod"][];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Pickup_Methods_post-pickup-methods_Response_200"];
                };
            };
        };
    };
    "pickupMethods_delete-pickup-methods": {
        parameters: {
            query: {
                /** @description Comma separated list of pickup method IDs. */
                "id:in": number;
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
    "pickupOptions_post-pickup-options": {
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
                "application/json": components["schemas"]["PickupRequestPayload"];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PickupOptionsResponse"];
                };
            };
        };
    };
}
