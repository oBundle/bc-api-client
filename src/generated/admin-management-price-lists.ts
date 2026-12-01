// Generated from https://docs.bigcommerce.com/openapi/admin-management-price-lists.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/pricelists": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Price Lists
         * @description Returns a list of *Price Lists*. Optional parameters can be passed in.
         */
        get: operations["priceLists_getPriceLists"];
        put?: never;
        /**
         * Create Price List
         * @description Creates a *Price List*.
         *
         *     **Required Fields**
         *     * name
         */
        post: operations["priceLists_createPriceList"];
        /**
         * Delete All Price Lists
         * @description Deletes a *Price List*. All associated price records are also removed. Optional parameters can be passed in.
         */
        delete: operations["priceLists_deletePriceLists"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pricelists/{price_list_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Price List
         * @description Returns a single *Price List*.
         */
        get: operations["priceLists_getPriceList"];
        /**
         * Update Price List
         * @description Updates a *Price List*.
         */
        put: operations["priceLists_updatePriceList"];
        post?: never;
        /**
         * Delete Price List
         * @description Deletes a *Price List*. All associated price records are also removed.
         *     **Limits**
         *     * Limit of 1 concurrent request.
         */
        delete: operations["priceLists_deletePriceList"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pricelists/assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Price List Assignments
         * @description Fetches an array of `Price List Assignments` matching a particular Customer Group and Price List and Channel.
         */
        get: operations["priceListsAssignments_getListOfPriceListAssignments"];
        put?: never;
        /**
         * Create Price List Assignments
         * @description Creates a batch of `Price List Assignments`.
         *     **Note:** The batch limit for `Price List Assignments` is 25.
         */
        post: operations["priceListsAssignments_createPriceListAssignments"];
        /**
         * Delete Price List Assignments
         * @description Deletes one or more `Price List Assignments` objects from BigCommerce using a query parameter. You must use at least one query parameter.
         *
         *     **Note:** Although each of the query parameters below is individually optional, you must provide at least one of them to identify which assignments to delete.
         */
        delete: operations["priceListsAssignments_deletePriceListAssignments"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pricelists/{price_list_id}/assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Upsert Price List Assignment
         * @description Upsert a single `Price List Assignment` for a `Price List`.
         *     **Note:**
         *     * Supports up to 25 simultaneous PUT requests. Running more than the allowed number of requests concurrently on the same store will result in a `429` status error and your additional requests will fail.
         */
        put: operations["priceListsAssignments_upsertPriceListAssignment"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pricelists/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Create or Update Batch of Price Lists Records
         * @description Creates or updates a batch of `Price Lists Records`; may include price list records from more than one price list. Concurrency limit of 1. It is advised to use POST to get better performance when creating price records.
         *
         *     <Note>
         *       Each request must include `price_list_id` and `currency`, plus either `variant_id` or `sku` to identify the variant.
         *     </Note>
         */
        put: operations["priceListsRecords_upsertPriceListsRecords"];
        /**
         * Create Batch of Price Lists Records
         * @description Creates a batch of `Price Lists Records`; may include price list records from more than one price list. Concurrency limit of 10, batch size of 100. Use `PUT` instead to update records that already exist.
         *
         *     Per-item validation failures — items referencing an unknown price list, unresolved `variant_id` or `sku`, items missing `price`, and items that duplicate another item in the same request — are rejected individually; the remaining valid items are saved, and `meta.saved_records` reflects the saved count.
         *
         *     If any otherwise-valid item collides with an existing price record (same `price_list_id` + variant + `currency`), the entire batch is rolled back. `meta.saved_records` returns `0`, and the response identifies both the conflicting items and the items that would have been saved so you can fix the conflicts and resend the rest. See the `422` response for details.
         */
        post: operations["priceListsRecords_createPriceListsRecords"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pricelists/{price_list_id}/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Price List Records
         * @description Returns a list of *Price List Records* associated with a *Price List*.
         *
         *     **Notes**
         *     * Supports up to 10 simultaneous GET requests. Running more than the allowed number of requests concurrently on the same store will result in a `429` status error and your additional requests will fail.
         *     * Store Pricelist Records data to reduce the number of calls and maximize performance.
         */
        get: operations["priceListsRecords_getPriceListRecords"];
        /**
         * Upsert Price List Records
         * @description Creates or updates *Price List Records*.
         *
         *     **Required Fields**
         *     * currency
         *
         *     **Notes**
         *     * Batch requests support up to 1,000 items per request.
         *     * Up to 2 concurrent batch upsert requests are supported with this API. Running more than the allowed concurrent requests in parallel on the **same store** will cause a `429` error, and your additional requests will fail. You are encouraged to run requests sequentially with as many records per request as possible to maximize performance.
         *     * When updating a product with variants, or multiple SKUs, don't include records for the parent product SKU.
         */
        put: operations["priceListsRecords_upsertPriceListRecords"];
        /**
         * Create Price List Records
         * @description Creates *Price List Records*.
         *
         *     **Required Fields**
         *     * currency
         *     * one of `variant_id` or `sku`
         *
         *     **Notes**
         *     * Batch requests support up to 100 items per request.
         *     * Up to 10 concurrent batch create requests are supported with this API. Running more than the allowed concurrent requests in parallel on the **same store** will cause a `429` error, and your additional requests will fail. You are encouraged to run requests sequentially with as many records per request as possible to maximize performance.
         *     * When creating a product with variants, or multiple SKUs, don't include records for the parent product SKU.
         */
        post: operations["priceListsRecords_createPriceListRecords"];
        /**
         * Delete Price List Record
         * @description Deletes a *Price List Record*. Deleting the records does not delete the Price List. Optional parameters can be passed in.
         */
        delete: operations["priceListsRecords_deletePriceListRecords"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pricelists/{price_list_id}/records/{variant_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Price Records by Variant
         * @description Returns *Price List Records* using the variant ID. Will also contain currency records.
         *
         *     **Notes**
         *     * Supports up to 40 simultaneous GET requests. Running more than the allowed number of requests concurrently on the same store will result in a `429` status error, and your additional requests will fail.
         *     * Store Pricelist Records data to reduce the number of calls and maximize performance.
         */
        get: operations["priceListsRecords_getPriceListRecordsByVariantId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/pricelists/{price_list_id}/records/{variant_id}/{currency_code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Price Record by Currency Code
         * @description Returns a *Price List Record* using the currency code. You can use optional parameters.
         *     **Notes**
         *     * Supports up to 50 simultaneous GET requests. Running more than the allowed number of requests concurrently on the same store will result in a `429` status error, and your additional requests will fail.
         */
        get: operations["priceListsRecords_getPriceListRecord"];
        /**
         * Set Price List Record by Currency Code
         * @description Creates or updates a *Price List Record* using the currency code.
         *     **Notes**
         *     * Supports up to 40 simultaneous PUT requests. Running more than the allowed number of requests concurrently on the same store will result in a `429` status error, and your additional requests will fail.
         */
        put: operations["priceListsRecords_setPriceListRecord"];
        post?: never;
        /**
         * Delete Price Record by Currency Code
         * @description Deletes a *Price List Record* using the currency code.
         *     **Note:**
         *     * Supports up to 25 simultaneous DELETE requests. Running more than the allowed number of requests concurrently on the same store will result in a `429` status error, and your additional requests will fail.
         */
        delete: operations["priceListsRecords_deletePriceListRecord"];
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
         * LayerItem
         * @description A fallback price list layer.
         */
        LayerItem: {
            /** @description The ID of the fallback price list. */
            price_list_id?: number;
        };
        /**
         * PricelistsGetResponsesContentApplicationJsonSchemaDataItems
         * @description Specifies the Common Price List properties.
         */
        PricelistsGetResponsesContentApplicationJsonSchemaDataItems: {
            /** @description The unique numeric ID of the `Price List`; this number increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_modified?: string;
            /** @description The unique name of the Price List. Required in a POST request. */
            name: string;
            /** @description Boolean value that specifies whether this `Price List` and its prices are active or not. Defaults to `true`. */
            active?: boolean;
            /** @description Fallback price lists evaluated in order when a price record is not found in this price list. Maximum five layers. Inactive layers are skipped during price resolution but remain assigned. */
            layers?: components["schemas"]["LayerItem"][];
        };
        /**
         * PricelistsGetResponsesContentApplicationJsonSchemaMetaPagination
         * @description Data related to the response, including pagination and collection totals.
         */
        PricelistsGetResponsesContentApplicationJsonSchemaMetaPagination: {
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
        };
        /**
         * PricelistsGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        PricelistsGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /** PricelistsGetResponsesContentApplicationJsonSchemaMetaCursorPagination */
        PricelistsGetResponsesContentApplicationJsonSchemaMetaCursorPagination: {
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The number of items that can be returned per page, determined by the limit parameter—whether explicitly set, defaulted, or capped at the maximum limit. */
            per_page?: number;
            /** @description A string representing the starting point of the current page in the collection. */
            start_cursor?: string;
            /** @description A string representing the ending point of the current page in the collection. */
            end_cursor?: string;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["PricelistsGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks"];
        };
        /**
         * PricelistsGetResponsesContentApplicationJsonSchemaMeta
         * @description 'Contains data about paginating the response via cursors. If no pagination details are specified or if you only provide a limit, then both properties will be present. When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.'
         */
        PricelistsGetResponsesContentApplicationJsonSchemaMeta: {
            /** @description Data related to the response, including pagination and collection totals. */
            pagination?: components["schemas"]["PricelistsGetResponsesContentApplicationJsonSchemaMetaPagination"];
            cursor_pagination?: components["schemas"]["PricelistsGetResponsesContentApplicationJsonSchemaMetaCursorPagination"];
        };
        /**
         * Price Lists_getPriceLists_Response_200
         * @description Get All PriceLists.
         */
        Price_Lists_getPriceLists_Response_200: {
            data?: components["schemas"]["PricelistsGetResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description 'Contains data about paginating the response via cursors. If no pagination details are specified or if you only provide a limit, then both properties will be present. When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.' */
            meta?: components["schemas"]["PricelistsGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PricelistsPostResponsesContentApplicationJsonSchemaData
         * @description Specifies the Common Price List properties.
         */
        PricelistsPostResponsesContentApplicationJsonSchemaData: {
            /** @description The unique numeric ID of the `Price List`; this number increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_modified?: string;
            /** @description The unique name of the Price List. Required in a POST request. */
            name: string;
            /** @description Boolean value that specifies whether this `Price List` and its prices are active or not. Defaults to `true`. */
            active?: boolean;
            /** @description Fallback price lists evaluated in order when a price record is not found in this price list. Maximum five layers. Inactive layers are skipped during price resolution but remain assigned. */
            layers?: components["schemas"]["LayerItem"][];
        };
        /**
         * Meta
         * @description Response metadata.
         */
        Meta: Record<string, unknown>;
        /**
         * Price Lists_createPriceList_Response_200
         * @description PriceList Response returns for:
         *
         *     * Create a PriceList
         *     * Get a PriceList
         *     * Update a PriceList
         */
        Price_Lists_createPriceList_Response_200: {
            /** @description Specifies the Common Price List properties. */
            data?: components["schemas"]["PricelistsPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["Meta"];
        };
        /** PricelistsPostResponsesContentApplicationJsonSchemaErrors */
        PricelistsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreatePriceListRequestConflictError */
        CreatePriceListRequestConflictError: {
            errors?: components["schemas"]["PricelistsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreatePriceListRequestUnprocessableEntityError */
        CreatePriceListRequestUnprocessableEntityError: {
            errors?: components["schemas"]["PricelistsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * ServiceUnavailableErrorError
         * @description Top-level error wrapper.
         */
        ServiceUnavailableErrorError: {
            /** @description Error code identifying the type of failure. */
            code?: string;
            /** @description Human-readable summary of the error. */
            message?: string;
            /** @description Additional information about the error. */
            details?: string;
            /** @description Number of seconds to wait before retrying the request. */
            retry_after_seconds?: number;
            /**
             * Format: date-time
             * @description ISO 8601 timestamp of when the error occurred.
             */
            timestamp?: string;
        };
        /**
         * ServiceUnavailableError
         * @description Returned when the service is temporarily unavailable.
         */
        ServiceUnavailableError: {
            /** @description Top-level error wrapper. */
            error?: components["schemas"]["ServiceUnavailableErrorError"];
        };
        /**
         * PricelistsPriceListIdGetResponsesContentApplicationJsonSchemaData
         * @description Specifies the Common Price List properties.
         */
        PricelistsPriceListIdGetResponsesContentApplicationJsonSchemaData: {
            /** @description The unique numeric ID of the `Price List`; this number increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_modified?: string;
            /** @description The unique name of the Price List. Required in a POST request. */
            name: string;
            /** @description Boolean value that specifies whether this `Price List` and its prices are active or not. Defaults to `true`. */
            active?: boolean;
            /** @description Fallback price lists evaluated in order when a price record is not found in this price list. Maximum five layers. Inactive layers are skipped during price resolution but remain assigned. */
            layers?: components["schemas"]["LayerItem"][];
        };
        /**
         * Price Lists_getPriceList_Response_200
         * @description PriceList Response returns for:
         *
         *     * Create a PriceList
         *     * Get a PriceList
         *     * Update a PriceList
         */
        Price_Lists_getPriceList_Response_200: {
            /** @description Specifies the Common Price List properties. */
            data?: components["schemas"]["PricelistsPriceListIdGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["Meta"];
        };
        /**
         * PricelistsPriceListIdPutResponsesContentApplicationJsonSchemaData
         * @description Common Price List properties.
         */
        PricelistsPriceListIdPutResponsesContentApplicationJsonSchemaData: {
            /** @description The unique numeric ID of the `Price List`; this number increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the `Price List` was created.
             */
            date_modified?: string;
            /** @description The unique name of the Price List. Required in /POST. */
            name: string;
            /** @description Whether or not this `Price List` and its prices are active.  Defaults to `true`. */
            active?: boolean;
            /** @description Fallback price lists evaluated in order when a price record is not found in this price list. Maximum five layers. Inactive layers are skipped during price resolution but remain assigned. */
            layers?: components["schemas"]["LayerItem"][];
        };
        /**
         * Price Lists_updatePriceList_Response_200
         * @description PriceList Response returns for:
         *
         *     * Create a PriceList
         *     * Get a PriceList
         *     * Update a PriceList
         */
        Price_Lists_updatePriceList_Response_200: {
            /** @description Common Price List properties. */
            data?: components["schemas"]["PricelistsPriceListIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["Meta"];
        };
        /**
         * UpdatePriceListRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdatePriceListRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** PricelistsPriceListIdPutResponsesContentApplicationJsonSchemaErrors */
        PricelistsPriceListIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdatePriceListRequestConflictError */
        UpdatePriceListRequestConflictError: {
            errors?: components["schemas"]["PricelistsPriceListIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdatePriceListRequestUnprocessableEntityError */
        UpdatePriceListRequestUnprocessableEntityError: {
            errors?: components["schemas"]["PricelistsPriceListIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** AssignmentForGetResponse */
        AssignmentForGetResponse: {
            /** @description Unique identifier for this price list assignment. */
            id?: number;
            /** @description Pricelist ID for assignment. */
            price_list_id?: number;
            /** @description Customer group ID for assignment. */
            customer_group_id?: number;
            /** @description Channel ID for assignment. */
            channel_id?: number;
        };
        /**
         * CollectionMetaPagination
         * @description Data related to the response, including pagination and collection totals.
         */
        CollectionMetaPagination: {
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
        };
        /**
         * CollectionMetaCursorPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        CollectionMetaCursorPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /** CollectionMetaCursorPagination */
        CollectionMetaCursorPagination: {
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The number of items that can be returned per page, determined by the limit parameter—whether explicitly set, defaulted, or capped at the maximum limit. */
            per_page?: number;
            /** @description A string representing the starting point of the current page in the collection. */
            start_cursor?: string;
            /** @description A string representing the ending point of the current page in the collection. */
            end_cursor?: string;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["CollectionMetaCursorPaginationLinks"];
        };
        /**
         * CollectionMeta
         * @description 'Contains data about paginating the response via cursors. If no pagination details are specified or if you only provide a limit, then both properties will be present. When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.'
         */
        CollectionMeta: {
            /** @description Data related to the response, including pagination and collection totals. */
            pagination?: components["schemas"]["CollectionMetaPagination"];
            cursor_pagination?: components["schemas"]["CollectionMetaCursorPagination"];
        };
        /**
         * AssignmentsForGetResponse
         * @description Array of the price list assignments matching the filter. The response is paginated.
         */
        AssignmentsForGetResponse: {
            data?: components["schemas"]["AssignmentForGetResponse"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /**
         * AssignmentsForRequest
         * @description `Price List Assignments` object used in a batch create request.
         */
        AssignmentsForRequest: {
            /** @description Price list ID for assignment. */
            price_list_id: number;
            /** @description Customer group ID for assignment. */
            customer_group_id?: number;
            /** @description Channel ID for assignment */
            channel_id?: number;
        };
        /**
         * CreateBatchPriceListAssignmentsRequest
         * @description Batch of price list assignments.
         */
        CreateBatchPriceListAssignmentsRequest: components["schemas"]["AssignmentsForRequest"][];
        /**
         * Price Lists Assignments_createPriceListAssignments_Response_200
         * @description Empty response body
         */
        Price_Lists_Assignments_createPriceListAssignments_Response_200: Record<string, unknown>;
        /** PriceListAssignmentsBatchErrorResponseErrors */
        PriceListAssignmentsBatchErrorResponseErrors: Record<string, unknown>;
        /** PriceListAssignmentsBatchErrorResponseMeta */
        PriceListAssignmentsBatchErrorResponseMeta: {
            saved_records?: number;
        };
        /** PriceListAssignmentsBatchErrorResponse */
        PriceListAssignmentsBatchErrorResponse: {
            status?: number;
            title?: string;
            type?: string;
            errors?: components["schemas"]["PriceListAssignmentsBatchErrorResponseErrors"];
            meta?: components["schemas"]["PriceListAssignmentsBatchErrorResponseMeta"];
        };
        /** AssignmentForPutRequest */
        AssignmentForPutRequest: {
            /** @description Customer group ID for assignment. */
            customer_group_id: number;
            /** @description Channel ID for assignment */
            channel_id: number;
        };
        /** AssignmentForPutResponseData */
        AssignmentForPutResponseData: {
            /** @description Unique identifier for this price list assignment. */
            id?: number;
            /** @description Price list ID for assignment. */
            price_list_id?: number;
            /** @description Customer group ID for assignment. */
            customer_group_id?: number;
            /** @description Channel ID for assignment. */
            channel_id?: number;
        };
        /** AssignmentForPutResponse */
        AssignmentForPutResponse: {
            data?: components["schemas"]["AssignmentForPutResponseData"];
            meta?: components["schemas"]["Meta"];
        };
        /**
         * BulkPricingTierType
         * @description The type of adjustment that is made.
         *     Acceptable values:
         *     * price – the adjustment amount per product
         *     * percent – the adjustment as a percentage of the original price
         *     * fixed – the adjusted absolute price of the product
         * @enum {string}
         */
        BulkPricingTierType: "fixed" | "price" | "percent";
        /** BulkPricingTier */
        BulkPricingTier: {
            /** @description The cart's minimum quantity of associated variants needed to qualify for this tier's pricing. */
            quantity_min?: number;
            /** @description The cart's maximum allowed quantity of associated variants to qualify for this tier's pricing. */
            quantity_max?: number;
            /**
             * @description The type of adjustment that is made.
             *     Acceptable values:
             *     * price – the adjustment amount per product
             *     * percent – the adjustment as a percentage of the original price
             *     * fixed – the adjusted absolute price of the product
             */
            type?: components["schemas"]["BulkPricingTierType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value and the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PriceRecordBatchItem
         * @description Common Price Record properties.
         */
        PriceRecordBatchItem: {
            /** @description The price list ID the price record is associated with. */
            price_list_id: number;
            /** @description The variant with which the price record is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The SKU for the variant with which this price record is associated. Either `sku` or `variant_id` is required. */
            sku?: string;
            /** @description The 3-letter country code with which this price record is associated. */
            currency: string;
            /**
             * Format: double
             * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            price?: number;
            /**
             * Format: double
             * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product.  If empty, the retail price will be treated as not being set on this variant.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the `map_ price` will be treated as not being set on this variant.
             */
            map_price?: number;
            bulk_pricing_tiers?: components["schemas"]["BulkPricingTier"][];
        };
        /** SuccessBatchResponseData */
        SuccessBatchResponseData: Record<string, unknown>;
        /** SuccessBatchResponseMeta */
        SuccessBatchResponseMeta: Record<string, unknown>;
        /**
         * SuccessBatchResponse
         * @description Empty object for Success case for Batch API.
         */
        SuccessBatchResponse: {
            data?: components["schemas"]["SuccessBatchResponseData"];
            meta?: components["schemas"]["SuccessBatchResponseMeta"];
        };
        /**
         * PriceRecordIdentifiers
         * @description The `Price Record` object used in batch create or update.
         */
        PriceRecordIdentifiers: {
            /** @description The Price List with which this price record is associated. */
            price_list_id?: number;
            /** @description The variant with which this price record is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The variant with which this price record is associated. Either `sku` or `variant_id` is required. */
            sku?: string;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
        };
        /** DetailedErrors */
        DetailedErrors: Record<string, unknown>;
        /**
         * PriceRecordBatchErrorResponse
         * @description Error during `Price Record` batch POST or PUT. Includes data sent in the request and errors.
         */
        PriceRecordBatchErrorResponse: {
            data?: components["schemas"]["PriceRecordIdentifiers"];
            field_errors?: components["schemas"]["DetailedErrors"];
        };
        /**
         * PricelistsPriceListIdRecordsGetParametersIncludeSchemaItems
         * @enum {string}
         */
        PricelistsPriceListIdRecordsGetParametersIncludeSchemaItems: "bulk_pricing_tiers" | "sku";
        /**
         * PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItemsType
         * @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product.
         * @enum {string}
         */
        PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItemsType: "fixed" | "price" | "percent";
        /** PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItems */
        PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItems: {
            /** @description The minimum quantity of associated variant in the cart needed to qualify for this tier's pricing. */
            quantity_min?: number;
            /** @description The maximum allowed quantity of associated variant in the cart to qualify for this tier's pricing. `null` indicates that there is no maximum allowed quantity for this tier. */
            quantity_max?: number | null;
            /** @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product. */
            type?: components["schemas"]["PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItemsType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value along with the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItems
         * @description The Price Record object.
         */
        PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItems: {
            /**
             * Format: double
             * @description The price of the variant as seen on the storefront if a price record is in effect. It will be equal to the `sale_price`, if set, and the `price` if there is not a `sale_price`. Read only.
             */
            calculated_price?: number;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_modified?: string;
            /** @description The ID of the `Product` this `Price Record`ʼs `variant_id` is associated with. Read only. */
            product_id?: number;
            /** @description The Price List with which this price set is associated. */
            price_list_id?: number;
            /** @description The variant with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The SKU code associated with this `Price Record` if requested and it exists. */
            sku?: string;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
            /**
             * Format: double
             * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product.
             */
            price?: number;
            /**
             * Format: double
             * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product. If empty, the retail price will be treated as not being set on this variant.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the MAP price will be treated as not being set on this variant.
             */
            map_price?: number;
            bulk_pricing_tiers?: components["schemas"]["PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItems"][];
        };
        /**
         * PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaPagination
         * @description Data about the response, including pagination and collection totals.
         */
        PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaPagination: {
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
        };
        /**
         * PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /** PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaCursorPagination */
        PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaCursorPagination: {
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The number of items that can be returned per page, determined by the limit parameter—whether explicitly set, defaulted, or capped at the maximum limit. */
            per_page?: number;
            /** @description A string representing the starting point of the current page in the collection. */
            start_cursor?: string;
            /** @description A string representing the ending point of the current page in the collection. */
            end_cursor?: string;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks"];
        };
        /**
         * PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMeta
         * @description 'Contains data about paginating the response via cursors. If no pagination details are specified or if you only provide a limit, then both properties will be present. When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.'
         */
        PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaPagination"];
            cursor_pagination?: components["schemas"]["PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMetaCursorPagination"];
        };
        /**
         * Price Lists Records_getPriceListRecords_Response_200
         * @description PriceRecord Collection Response returns for:
         *     * Get All PriceList Records
         *     * Get PriceList Records by Variant ID
         */
        Price_Lists_Records_getPriceListRecords_Response_200: {
            data?: components["schemas"]["PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description 'Contains data about paginating the response via cursors. If no pagination details are specified or if you only provide a limit, then both properties will be present. When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.' */
            meta?: components["schemas"]["PricelistsPriceListIdRecordsGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /**
         * PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItemsType
         * @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product.
         * @enum {string}
         */
        PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItemsType: "fixed" | "price" | "percent";
        /** PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItems */
        PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItems: {
            /** @description The minimum quantity of associated variant in the cart needed to qualify for the pricing of this tier. */
            quantity_min?: number;
            /** @description The maximum allowed quantity of associated variant in the cart to qualify for the pricing of this tier. */
            quantity_max?: number;
            /** @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product. */
            type?: components["schemas"]["PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItemsType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value along with the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Price Record object used in batch create or update.
         */
        PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItems: {
            /** @description The variant ID with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The SKU code associated with this `Price Record` if requested and it exists. */
            sku?: string;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
            /**
             * Format: double
             * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product.
             */
            price?: number;
            /**
             * Format: double
             * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product. If empty, the retail price will be treated as not being set on this variant.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the MAP price will be treated as not being set on this variant.
             */
            map_price?: number;
            bulk_pricing_tiers?: components["schemas"]["PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItems"][];
        };
        /** PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaData */
        PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaData: Record<string, unknown>;
        /** PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaMeta */
        PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Price Lists Records_createPriceListRecords_Response_200 */
        Price_Lists_Records_createPriceListRecords_Response_200: {
            data?: components["schemas"]["PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItemsData
         * @description Price Record object used in batch create or update.
         */
        PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItemsData: {
            /** @description The Price List with which this price set is associated. */
            price_list_id?: number;
            /** @description The variant ID with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The variant with which this price set is associated. Either `sku` or `variant_id` is required. */
            sku?: string;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
        };
        /** PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItemsFieldErrors */
        PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItemsFieldErrors: Record<string, unknown>;
        /**
         * PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItems
         * @description Error during Price Record batch POST request. Includes data sent in the request and errors.
         */
        PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItems: {
            /** @description Price Record object used in batch create or update. */
            data?: components["schemas"]["PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItemsData"];
            field_errors?: components["schemas"]["PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItemsFieldErrors"];
        };
        /**
         * CreatePriceListRecordsRequestUnprocessableEntityError
         * @description Errors during batch usage for the BigCommerce API.
         */
        CreatePriceListRecordsRequestUnprocessableEntityError: {
            batch_errors?: components["schemas"]["PricelistsPriceListIdRecordsPostResponsesContentApplicationJsonSchemaBatchErrorsItems"][];
        };
        /**
         * PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItemsType
         * @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product.
         * @enum {string}
         */
        PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItemsType: "fixed" | "price" | "percent";
        /** PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItems */
        PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItems: {
            /** @description The minimum quantity of associated variant in the cart needed to qualify for the pricing of this tier. */
            quantity_min?: number;
            /** @description The maximum allowed quantity of associated variant in the cart to qualify for the pricing of this tier. */
            quantity_max?: number;
            /** @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product. */
            type?: components["schemas"]["PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItemsType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value along with the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Price Record object used in batch create or update.
         */
        PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItems: {
            /** @description The variant ID with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The SKU code associated with this `Price Record` if requested and it exists. */
            sku?: string;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
            /**
             * Format: double
             * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product.
             */
            price?: number;
            /**
             * Format: double
             * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product. If empty, the retail price will be treated as not being set on this variant.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the MAP price will be treated as not being set on this variant.
             */
            map_price?: number;
            bulk_pricing_tiers?: components["schemas"]["PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItemsBulkPricingTiersItems"][];
        };
        /** PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaData */
        PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaData: Record<string, unknown>;
        /** PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaMeta */
        PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Price Lists Records_upsertPriceListRecords_Response_200 */
        Price_Lists_Records_upsertPriceListRecords_Response_200: {
            data?: components["schemas"]["PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsData
         * @description Price Record object used in batch create or update.
         */
        PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsData: {
            /** @description The Price List with which this price set is associated. */
            price_list_id?: number;
            /** @description The variant ID with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The variant with which this price set is associated. Either `sku` or `variant_id` is required. */
            sku?: string;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
        };
        /** PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsFieldErrors */
        PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsFieldErrors: Record<string, unknown>;
        /**
         * PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItems
         * @description Error during Price Record batch PUT request. Includes data sent in the request and errors.
         */
        PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItems: {
            /** @description Price Record object used in batch create or update. */
            data?: components["schemas"]["PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsData"];
            field_errors?: components["schemas"]["PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsFieldErrors"];
        };
        /**
         * UpsertPriceListRecordsRequestUnprocessableEntityError
         * @description Errors during batch usage for the BigCommerce API.
         */
        UpsertPriceListRecordsRequestUnprocessableEntityError: {
            batch_errors?: components["schemas"]["PricelistsPriceListIdRecordsPutResponsesContentApplicationJsonSchemaBatchErrorsItems"][];
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdGetParametersIncludeSchemaItems
         * @enum {string}
         */
        PricelistsPriceListIdRecordsVariantIdGetParametersIncludeSchemaItems: "bulk_pricing_tiers" | "sku";
        /**
         * PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItemsType
         * @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product.
         * @enum {string}
         */
        PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItemsType: "fixed" | "price" | "percent";
        /** PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItems */
        PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItems: {
            /** @description The minimum quantity of associated variant in the cart needed to qualify for this tiers pricing. */
            quantity_min?: number;
            /** @description The maximum allowed quantity of associated variant in the cart to qualify for this tiers pricing. */
            quantity_max?: number;
            /** @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product. */
            type?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItemsType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value along with the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItems
         * @description The Price Record object.
         */
        PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItems: {
            /**
             * Format: double
             * @description The price of the variant as seen on the storefront if a price record is in effect. It will be equal to the `sale_price`, if set, and the `price` if there is not a `sale_price`. Read only.
             */
            calculated_price?: number;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_modified?: string;
            /** @description The ID of the `Product` this `Price Record`ʼs `variant_id` is associated with. Read only. */
            product_id?: number;
            /** @description The Price List with which this price set is associated. */
            price_list_id?: number;
            /** @description The variant ID with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The SKU code associated with this `Price Record` if requested and it exists. */
            sku?: string;
            /** @description The 3-letter currency code with which this price set is associated. */
            currency?: string;
            /**
             * Format: double
             * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product.
             */
            price?: number;
            /**
             * Format: double
             * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product. If empty, the retail price will be treated as not being set on this variant.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the MAP price will be treated as not being set on this variant.
             */
            map_price?: number;
            bulk_pricing_tiers?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingTiersItems"][];
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaPagination
         * @description Data related to the response, including pagination and collection totals.
         */
        PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaPagination: {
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
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaCursorPagination
         * @description Data about cursor pagination.
         */
        PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaCursorPagination: {
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The number of items that can be returned per page, determined by the limit parameter—whether explicitly set, defaulted, or capped at the maximum limit. */
            per_page?: number;
            /** @description A string representing the starting point of the current page in the collection. */
            start_cursor?: string;
            /** @description A string representing the ending point of the current page in the collection. */
            end_cursor?: string;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaCursorPaginationLinks"];
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMeta
         * @description 'Contains data about paginating the response via cursors. If no pagination details are specified or if you only provide a limit, then both properties will be present. When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.'
         */
        PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMeta: {
            /** @description Data related to the response, including pagination and collection totals. */
            pagination?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaPagination"];
            /** @description Data about cursor pagination. */
            cursor_pagination?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMetaCursorPagination"];
        };
        /**
         * Price Lists Records_getPriceListRecordsByVariantId_Response_200
         * @description PriceRecord Collection Response returns for:
         *     * Get All PriceList Records
         *     * Get PriceList Records by Variant ID
         */
        Price_Lists_Records_getPriceListRecordsByVariantId_Response_200: {
            data?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description 'Contains data about paginating the response via cursors. If no pagination details are specified or if you only provide a limit, then both properties will be present. When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.' */
            meta?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetParametersIncludeSchemaItems
         * @enum {string}
         */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetParametersIncludeSchemaItems: "bulk_pricing_tiers" | "sku";
        /**
         * PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaDataBulkPricingTiersItemsType
         * @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product.
         * @enum {string}
         */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaDataBulkPricingTiersItemsType: "fixed" | "price" | "percent";
        /** PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaDataBulkPricingTiersItems */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaDataBulkPricingTiersItems: {
            /** @description The minimum quantity of associated variant in the cart needed to qualify for the pricing of this tier. */
            quantity_min?: number;
            /** @description The maximum allowed quantity of associated variant in the cart to qualify for the pricing of this tier. */
            quantity_max?: number;
            /** @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product. */
            type?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaDataBulkPricingTiersItemsType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value along with the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaData
         * @description The Price Record object.
         */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaData: {
            /**
             * Format: double
             * @description The price of the variant as seen on the storefront if a price record is in effect. It will be equal to the `sale_price`, if set, and the `price` if there is not a `sale_price`. Read only.
             */
            calculated_price?: number;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_modified?: string;
            /** @description The ID of the `Product` this `Price Record`ʼs `variant_id` is associated with. Read only. */
            product_id?: number;
            /** @description The Price List with which this price set is associated. */
            price_list_id?: number;
            /** @description The variant with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /** @description The SKU code associated with this `Price Record` if requested and it exists. */
            sku?: string;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
            /**
             * Format: double
             * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product.
             */
            price?: number;
            /**
             * Format: double
             * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product. If empty, the retail price will be treated as not being set on this variant.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the MAP price will be treated as not being set on this variant.
             */
            map_price?: number;
            bulk_pricing_tiers?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaDataBulkPricingTiersItems"][];
        };
        /**
         * Price Lists Records_getPriceListRecord_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Price_Lists_Records_getPriceListRecord_Response_200: {
            /** @description The Price Record object. */
            data?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["Meta"];
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdCurrencyCodePutRequestBodyContentApplicationJsonSchemaBulkPricingTiersItemsType
         * @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product.
         * @enum {string}
         */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodePutRequestBodyContentApplicationJsonSchemaBulkPricingTiersItemsType: "fixed" | "price" | "percent";
        /** PricelistsPriceListIdRecordsVariantIdCurrencyCodePutRequestBodyContentApplicationJsonSchemaBulkPricingTiersItems */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodePutRequestBodyContentApplicationJsonSchemaBulkPricingTiersItems: {
            /** @description The minimum quantity of associated variant in the cart needed to qualify for this tiers pricing. */
            quantity_min?: number;
            /** @description The maximum allowed quantity of associated variant in the cart to qualify for this tiers pricing. */
            quantity_max?: number;
            /** @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product. */
            type?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodePutRequestBodyContentApplicationJsonSchemaBulkPricingTiersItemsType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value along with the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaDataBulkPricingTiersItemsType
         * @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product.
         * @enum {string}
         */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaDataBulkPricingTiersItemsType: "fixed" | "price" | "percent";
        /** PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaDataBulkPricingTiersItems */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaDataBulkPricingTiersItems: {
            /** @description The minimum quantity of associated variant in the cart needed to qualify for the pricing of this tier. */
            quantity_min?: number;
            /** @description The maximum allowed quantity of associated variant in the cart to qualify for the pricing of this tier. */
            quantity_max?: number;
            /** @description The type of adjustment that is made. Acceptable values: price – the adjustment amount per product; percent – the adjustment as a percentage of the original price; fixed – the adjusted absolute price of the product. */
            type?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaDataBulkPricingTiersItemsType"];
            /**
             * Format: double
             * @description The price adjustment amount. This value along with the type will decide the price per variant for the pricing tier.
             */
            amount?: number;
        };
        /**
         * PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaData
         * @description The Price Record object.
         */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaData: {
            /**
             * Format: double
             * @description The price of the variant as seen on the storefront if a price record is in effect. It will be equal to the `sale_price`, if set, and the `price` if there is not a `sale_price`. Read only.
             */
            calculated_price?: number;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the Price entry was created.
             */
            date_modified?: string;
            /** @description The ID of the `Product` this `Price Record`ʼs `variant_id` is associated with. Read only. */
            product_id?: number;
            /** @description The Price List with which this price set is associated. */
            price_list_id?: number;
            /** @description The variant with which this price set is associated. Either `variant_id` or `sku` is required. */
            variant_id?: number;
            /**
             * Format: ISO-4217
             * @description The 3-letter currency code with which this price set is associated.
             */
            currency?: string;
            /**
             * Format: double
             * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product.
             */
            price?: number;
            /**
             * Format: double
             * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product.  If empty, the retail price will be treated as not being set on this variant.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the MAP price will be treated as not being set on this variant.
             */
            map_price?: number;
            bulk_pricing_tiers?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaDataBulkPricingTiersItems"][];
        };
        /**
         * Price Lists Records_setPriceListRecord_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Price_Lists_Records_setPriceListRecord_Response_200: {
            /** @description The Price Record object. */
            data?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["Meta"];
        };
        /**
         * SetPriceListRecordRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        SetPriceListRecordRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaErrors */
        PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** SetPriceListRecordRequestConflictError */
        SetPriceListRecordRequestConflictError: {
            errors?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** SetPriceListRecordRequestUnprocessableEntityError */
        SetPriceListRecordRequestUnprocessableEntityError: {
            errors?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodePutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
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
    priceLists_getPriceLists: {
        parameters: {
            query?: {
                /** @description Filter items by name. */
                name?: string;
                /** @description Filter items by date_created. */
                date_created?: string;
                /** @description Filter items by date_modified. For example `v3/catalog/products?date_last_imported:min=2018-06-15` */
                date_modified?: string;
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. If you provide only a limit, the API returns both paginations while applying that limit. */
                limit?: number;
                /** @description A cursor that can be used for backwards pagination. Will fetch results before the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'after' query parameter. */
                before?: string;
                /** @description A cursor that can be used for forwards pagination. Will fetch results after the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'before' query parameter. */
                after?: string;
                /** @description Filter results to those whose ID is in this list. */
                "id:in"?: number[];
                /** @description Filter results to those whose name contains this value. */
                "name:like"?: string;
                /** @description Filter results to those created on or before this date. */
                "date_created:max"?: string;
                /** @description Filter results to those created on or after this date. */
                "date_created:min"?: string;
                /** @description Filter results to those modified on or before this date. */
                "date_modified:max"?: string;
                /** @description Filter results to those modified on or after this date. */
                "date_modified:min"?: string;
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
                    "application/json": components["schemas"]["Price_Lists_getPriceLists_Response_200"];
                };
            };
        };
    };
    priceLists_createPriceList: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description Creates a Price List. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The unique name of the Price List. Required in a POST request. */
                    name: string;
                    /** @description Boolean value that specifies whether this `Price List` and its prices are active or not. Defaults to `true`. */
                    active?: boolean;
                    /** @description Fallback price lists to assign on creation. Maximum five items. */
                    layers?: components["schemas"]["LayerItem"][];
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
                    "application/json": components["schemas"]["Price_Lists_createPriceList_Response_200"];
                };
            };
            /** @description `Price List` conflicts with another Price List. This is the result of duplicate unique values, such as `name`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePriceListRequestConflictError"];
                };
            };
            /** @description `Price List` is not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePriceListRequestUnprocessableEntityError"];
                };
            };
        };
    };
    priceLists_deletePriceLists: {
        parameters: {
            query?: {
                /** @description Filter by ID. Accepts multiple comma-separated values. */
                "id:in"?: number[];
                /** @description Filter items by name. */
                name?: string;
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
            /** @description `204 No Content`. The action has been performed and no further information will be supplied. `null` is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Service temporarily unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceUnavailableError"];
                };
            };
        };
    };
    priceLists_getPriceList: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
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
                    "application/json": components["schemas"]["Price_Lists_getPriceList_Response_200"];
                };
            };
        };
    };
    priceLists_updatePriceList: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
            };
            cookie?: never;
        };
        /** @description Update a PriceList */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The unique name of the Price List. Required in a POST request. */
                    name: string;
                    /** @description Whether or not this `Price List` and its prices are active. Defaults to `true`. */
                    active?: boolean;
                    /**
                     * @description Controls the fallback price lists assigned to this price list. Behavior depends on the value provided:
                     *
                     *     - **Omitted**: no change to existing layers.
                     *     - **Empty array** (`[]`): removes all layers.
                     *     - **Array with items**: replaces the current layers with the provided list.
                     *
                     *     Maximum five items.
                     */
                    layers?: components["schemas"]["LayerItem"][];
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
                    "application/json": components["schemas"]["Price_Lists_updatePriceList_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdatePriceListRequestNotFoundError"];
                };
            };
            /** @description `Price List` was in conflict with another Price List. This is the result of duplicate unique values, such as `name`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdatePriceListRequestConflictError"];
                };
            };
            /** @description `Price List` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdatePriceListRequestUnprocessableEntityError"];
                };
            };
        };
    };
    priceLists_deletePriceList: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Action has been enacted and no further information is to be supplied. `null` is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Service temporarily unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceUnavailableError"];
                };
            };
        };
    };
    priceListsAssignments_getListOfPriceListAssignments: {
        parameters: {
            query?: {
                /** @description The ID of the `Price List Assignment`. */
                id?: number;
                /** @description The ID of the `Price List`. */
                price_list_id?: number;
                /** @description The ID of the `Customer Group`. */
                customer_group_id?: number;
                /** @description The ID of the `Channel`. */
                channel_id?: number;
                /** @description Filter items by a comma-separated list of IDs. */
                "id:in"?: number[];
                /** @description Filter items by a comma-separated list of customer group IDs. */
                "customer_group_id:in"?: number[];
                /** @description Filter items by a comma-separated list of price list IDs. */
                "price_list_id:in"?: number[];
                /** @description Filter items by a comma-separated list of channel IDs. */
                "channel_id:in"?: number[];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. If you provide only a limit, the API returns both paginations while applying that limit. */
                limit?: number;
                /** @description A cursor that can be used for backwards pagination. Will fetch results before the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'after' query parameter. */
                before?: string;
                /** @description A cursor that can be used for forwards pagination. Will fetch results after the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'before' query parameter. */
                after?: string;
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
            /** @description An array of price list assignments and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AssignmentsForGetResponse"];
                };
            };
        };
    };
    priceListsAssignments_createPriceListAssignments: {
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
                "application/json": components["schemas"]["CreateBatchPriceListAssignmentsRequest"];
            };
        };
        responses: {
            /** @description No content */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Price_Lists_Assignments_createPriceListAssignments_Response_200"];
                };
            };
            /** @description Error response. Includes the errors for each reference ID. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PriceListAssignmentsBatchErrorResponse"];
                };
            };
        };
    };
    priceListsAssignments_deletePriceListAssignments: {
        parameters: {
            query?: {
                /** @description The ID of the `Price List Assignment`. */
                id?: number;
                /** @description The ID of the `Price List`. */
                price_list_id?: number;
                /** @description The ID of the `Customer Group`. */
                customer_group_id?: number;
                /** @description The ID of the `Channel`. */
                channel_id?: number;
                /** @description Filter results by a comma-separated list of channel IDs. */
                "channel_id:in"?: number[];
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
            /** @description No Content. */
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
    priceListsAssignments_upsertPriceListAssignment: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AssignmentForPutRequest"];
            };
        };
        responses: {
            /** @description A price list assignment. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AssignmentForPutResponse"];
                };
            };
            /** @description A matching customer group or channel wasnʼt found, so no assignment is created or returned. */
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
    priceListsRecords_upsertPriceListsRecords: {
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
                "application/json": components["schemas"]["PriceRecordBatchItem"][];
            };
        };
        responses: {
            /** @description Success response for batch PUT of `Price List Records`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuccessBatchResponse"];
                };
            };
            /** @description Error response for batch PUT of `Price Records`.  May include errors during partial update in non-strict mode. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PriceRecordBatchErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_createPriceListsRecords: {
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
                "application/json": components["schemas"]["PriceRecordBatchItem"][];
            };
        };
        responses: {
            /** @description Success response for batch POST of `Price List Records`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuccessBatchResponse"];
                };
            };
            /**
             * @description Error response for batch POST of `Price List Records`. Returned in two cases:
             *
             *     * **Partial create** — one or more items failed per-item validation (unknown price list, unresolved variant or SKU, missing price, duplicate item in batch). The remaining valid items were saved; `meta.saved_records` reflects the saved count.
             *     * **Atomic rollback on conflict** — a database-level uniqueness conflict (an existing record with the same `price_list_id` + variant + `currency`) caused the entire batch to be rolled back. `meta.saved_records` returns `0`. Each conflicting item is reported with a `uid` error of `"A price record with the same price list, variant, and currency already exists."`; each item that would have been saved but was rolled back with the batch is reported with a `uid` error of `"Batch rejected, fix other errors and retry."` so you can identify the rows to resend after fixing the conflicts.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PriceRecordBatchErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_getPriceListRecords: {
        parameters: {
            query?: {
                /** @description A comma-separated list of IDs for one or more variants for which prices were requested. */
                "variant_id:in"?: number[];
                /** @description A comma-separated list of IDs for one or more products for which prices were requested. */
                "product_id:in"?: number[];
                /** @description Filter items by currency. */
                currency?: string;
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. If you provide only a limit, the API returns both paginations while applying that limit. */
                limit?: number;
                /** @description A cursor that can be used for backwards pagination. Will fetch results before the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'after' query parameter. */
                before?: string;
                /** @description A cursor that can be used for forwards pagination. Will fetch results after the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'before' query parameter. */
                after?: string;
                /** @description Sub-resources to include on a price record, in a comma-separated list. Valid expansions currently include `bulk_pricing_tiers` and `sku`. Other values will be ignored. */
                include?: components["schemas"]["PricelistsPriceListIdRecordsGetParametersIncludeSchemaItems"][];
                /** @description Filter items by price. */
                price?: number;
                /** @description Filter items by sale_price. */
                sale_price?: number;
                /** @description Filter items by retail_price. */
                retail_price?: number;
                /** @description Filter items by map_price. */
                map_price?: number;
                /** @description Filter items by calculated_price. */
                calculated_price?: number;
                /** @description Filter items by date_created. */
                date_created?: string;
                /** @description Filter items by date_modified. For example `v3/catalog/products?date_last_imported:min=2022-06-15` */
                date_modified?: string;
                /** @description Filter items by SKU. */
                sku?: string;
                /** @description Filter results to those whose SKU is in this list. */
                "sku:in"?: string[];
                /** @description Filter results to those whose currency is in this list. */
                "currency:in"?: string[];
                /** @description Filter results to those whose price is less than or equal to this value. */
                "price:max"?: number;
                /** @description Filter results to those whose price is greater than or equal to this value. */
                "price:min"?: number;
                /** @description Filter results to those whose sale price is less than or equal to this value. */
                "sale_price:max"?: number;
                /** @description Filter results to those whose sale price is greater than or equal to this value. */
                "sale_price:min"?: number;
                /** @description Filter results to those whose retail price is less than or equal to this value. */
                "retail_price:max"?: number;
                /** @description Filter results to those whose retail price is greater than or equal to this value. */
                "retail_price:min"?: number;
                /** @description Filter results to those whose MAP (minimum advertised price) is less than or equal to this value. */
                "map_price:max"?: number;
                /** @description Filter results to those whose MAP (minimum advertised price) is greater than or equal to this value. */
                "map_price:min"?: number;
                /** @description Filter results to those whose calculated price is less than or equal to this value. */
                "calculated_price:max"?: number;
                /** @description Filter results to those whose calculated price is greater than or equal to this value. */
                "calculated_price:min"?: number;
                /** @description Filter results to those created on or before this date. */
                "date_created:max"?: string;
                /** @description Filter results to those created on or after this date. */
                "date_created:min"?: string;
                /** @description Filter results to those modified on or before this date. */
                "date_modified:max"?: string;
                /** @description Filter results to those modified on or after this date. */
                "date_modified:min"?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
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
                    "application/json": components["schemas"]["Price_Lists_Records_getPriceListRecords_Response_200"];
                };
            };
            /** @description Allowed number of requests exceeded. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_upsertPriceListRecords: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["PricelistsPriceListIdRecordsPutRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description Success response for batch PUT requests of Price Records. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Price_Lists_Records_upsertPriceListRecords_Response_200"];
                };
            };
            /** @description Error response for batch PUT of `Price Records`. May include errors during partial update in non-strict mode. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpsertPriceListRecordsRequestUnprocessableEntityError"];
                };
            };
            /** @description Allowed number of requests exceeded. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_createPriceListRecords: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["PricelistsPriceListIdRecordsPostRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description Success response for batch POST of `Price List Records`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Price_Lists_Records_createPriceListRecords_Response_200"];
                };
            };
            /** @description Error response for batch POST of `Price List Records`. May include errors during partial create in non-strict mode. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreatePriceListRecordsRequestUnprocessableEntityError"];
                };
            };
            /** @description Allowed number of requests exceeded. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_deletePriceListRecords: {
        parameters: {
            query?: {
                /** @description The 3-letter currency code with which this set of prices is associated. */
                currency?: string;
                /** @description A comma-separated list of IDs for one or more variants for which prices exist. */
                "variant_id:in"?: number[];
                /** @description A comma-separated list of SKUs for one or more variants for which prices exist. */
                "sku:in"?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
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
            /** @description Service temporarily unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceUnavailableError"];
                };
            };
        };
    };
    priceListsRecords_getPriceListRecordsByVariantId: {
        parameters: {
            query?: {
                /** @description Sub-resources to include on a price record, in a comma-separated list. Valid expansions currently include `bulk_pricing_tiers` and `sku`. Other values will be ignored. */
                include?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdGetParametersIncludeSchemaItems"][];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. If you provide only a limit, the API returns both paginations while applying that limit. */
                limit?: number;
                /** @description A cursor that can be used for backwards pagination. Will fetch results before the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'after' query parameter. */
                before?: string;
                /** @description A cursor that can be used for forwards pagination. Will fetch results after the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'before' query parameter. */
                after?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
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
                    "application/json": components["schemas"]["Price_Lists_Records_getPriceListRecordsByVariantId_Response_200"];
                };
            };
            /** @description Allowed number of requests exceeded. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_getPriceListRecord: {
        parameters: {
            query?: {
                /** @description Sub-resources to include on a price record, in a comma-separated list. Valid expansions currently include `bulk_pricing_tiers` and `sku`. Other values will be ignored. */
                include?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodeGetParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
                /** @description The currency code associated with the price record being acted upon. */
                currency_code: string;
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
                    "application/json": components["schemas"]["Price_Lists_Records_getPriceListRecord_Response_200"];
                };
            };
            /** @description Allowed number of requests exceeded. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_setPriceListRecord: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
                /** @description The currency code associated with the price record being acted upon. */
                currency_code: string;
            };
            cookie?: never;
        };
        /** @description Common Price Record properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * Format: double
                     * @description The list price for the variant mapped in a Price List. Overrides any existing or Catalog list price for the variant/product.
                     */
                    price?: number;
                    /**
                     * Format: double
                     * @description The sale price for the variant mapped in a Price List. Overrides any existing or Catalog sale price for the variant/product. If empty, the sale price will be treated as not being set on this variant.
                     */
                    sale_price?: number;
                    /**
                     * Format: double
                     * @description The retail price for the variant mapped in a Price List. Overrides any existing or Catalog retail price for the variant/product.  If empty, the retail price will be treated as not being set on this variant.
                     */
                    retail_price?: number;
                    /**
                     * Format: double
                     * @description The MAP (Minimum Advertised Price) for the variant mapped in a Price List. Overrides any existing or Catalog MAP price for the variant/product. If empty, the MAP price will be treated as not being set on this variant.
                     */
                    map_price?: number;
                    bulk_pricing_tiers?: components["schemas"]["PricelistsPriceListIdRecordsVariantIdCurrencyCodePutRequestBodyContentApplicationJsonSchemaBulkPricingTiersItems"][];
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
                    "application/json": components["schemas"]["Price_Lists_Records_setPriceListRecord_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SetPriceListRecordRequestNotFoundError"];
                };
            };
            /** @description `Price Record` was in conflict with another price record. This is the result of duplicate unique values. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SetPriceListRecordRequestConflictError"];
                };
            };
            /** @description `Price Record` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SetPriceListRecordRequestUnprocessableEntityError"];
                };
            };
            /** @description Allowed number of requests exceeded. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    priceListsRecords_deletePriceListRecord: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Price List` requested. */
                price_list_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
                /** @description The currency code associated with the price record being acted upon. */
                currency_code: string;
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
            /** @description Service temporarily unavailable. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceUnavailableError"];
                };
            };
        };
    };
}
