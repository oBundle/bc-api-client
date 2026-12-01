// Generated from https://docs.bigcommerce.com/openapi/admin-management-promotions.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/promotions/{promotion_id}/codes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Coupon Codes
         * @description Get codes for a particular promotion.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 10 concurrent requests.
         */
        get: operations["couponCodesBulk_getPromotionCodes"];
        put?: never;
        /**
         * Create Coupon Code
         * @description Create a new code for the promotion.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        post: operations["couponCodesSingle_createPromotionCode"];
        /**
         * Delete Multiple Coupon Codes
         * @description Deletes multiple coupon codes relating to the given promotion. Currently, batches are limited to 50 coupon codes.
         *
         *     **Notes**
         *     * "id:in" query param is required to delete coupon codes. If not provided, or provided with the wrong data format, a 422 error code is returned.
         *     * The default rate limit for this endpoint is 40 concurrent requests.
         */
        delete: operations["couponCodesBulk_deleteCouponCodes"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/{promotion_id}/codegen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Generate Multiple Coupon Codes
         * @description Generate a batch of coupon codes for a particular bulk coupon promotion.
         *
         *     **Note:**
         *     * batch_size (number of codes generated per request) is limited to 250. If batch_size is not an integer or larger than 250, it will return a 422 error code.
         *     * The default rate limit for this endpoint is 10 concurrent requests.
         */
        post: operations["couponCodesBulk_generatePromotionCodesBatch"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/{promotion_id}/import-codes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import Coupon Codes
         * @description Uploads a CSV file of coupon codes to import into a bulk coupon promotion.
         *
         *     The request validates the whole file before it creates any codes. If the file passes, the import is queued, the codes are created in the background, and the response returns the task that tracks the import. To follow its progress, poll [Get Latest Promotion Task](/developer/api-reference/rest/admin/management/promotions/promotion-tasks/get-latest-promotion-task).
         *
         *     **CSV format**
         *
         *     The first line must be this header: `code,max_uses,max_uses_per_customer,valid_from,valid_until`. Every row after it must have all five columns. Blank lines are skipped.
         *
         *     | Column | Required | Description |
         *     |:-------|:---------|:------------|
         *     | `code` | Yes | The coupon code. 1 to 50 characters, using only letters, numbers, spaces, underscores, and hyphens. Cannot be `0`. |
         *     | `max_uses` | No | The maximum number of times the code can be used, as a whole number from 0 to 2147483647. `0` means unlimited. When blank, the code uses the promotion's `max_uses`, or `0` if the promotion has none. |
         *     | `max_uses_per_customer` | No | The maximum number of times one customer can use the code, as a whole number from 0 to 2147483647. `0` means unlimited. When blank, the value is `0`. |
         *     | `valid_from` | No | The start of the code's redemption window, as an RFC 3339 date-time with a time zone, for example `2026-08-12T04:00:00+00:00`. Required when `valid_until` is set. When `valid_from` and `valid_until` are both blank, the code follows the promotion's schedule. |
         *     | `valid_until` | No | The end of the code's redemption window, as an RFC 3339 date-time. Must be after `valid_from`. Required when `valid_from` is set and the promotion has an end date. |
         *
         *     A custom redemption window must fall within the promotion's start and end dates. Dates must be after `1970-01-01T00:00:00+00:00` and no later than `2038-01-19T03:14:07+00:00`.
         *
         *     **How rows are imported**
         *     * If any row is invalid, the request returns a 422 that lists the invalid rows, and no codes are created. At most 20 rows are reported. `errors_truncated` is `true` when more rows are invalid.
         *     * A code that already exists in the store, or that appears earlier in the same file, is skipped and reported in the task's `failure_details`. Codes are compared case-insensitively.
         *
         *     **Notes**
         *     * Only bulk coupon promotions (`coupon_type` of `BULK`) accept imported codes.
         *     * Send the file as `multipart/form-data` in the `importfile` field. The file name must end in `.csv`.
         *     * The whole request body, including multipart encoding, must be no larger than 20 MB (20,971,520 bytes).
         *     * A store can run one import at a time. While an import is `queued` or `processing`, another upload returns a 429 before its contents are validated. An import that is still `queued` or `processing` more than 24 hours after it was created is treated as abandoned, and a new upload can start.
         *     * Uploading the same file as the store's latest import returns a 422, unless that import failed or was abandoned. Files are compared by content, so this applies even when the promotion differs.
         *     * The default rate limit for this endpoint is 3 concurrent requests.
         */
        post: operations["couponCodesBulk_importPromotionCodes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/{promotion_id}/reschedulecodes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Reschedule Multiple Coupon Codes
         * @description Sets or clears the custom validity window on up to 250 coupon codes of a bulk coupon promotion in a single atomic operation.
         *
         *     **Notes**
         *     * Only supported for bulk coupon promotions (`coupon_type` of `BULK`); a 422 is returned otherwise.
         *     * `schedule: null` resets the selected codes to inherit the promotion's schedule.
         *     * Batches are limited to 250 coupon code ids; larger batches return a 422.
         *     * The operation is atomic — any invalid id (including ids that do not exist or belong to another promotion) fails the whole request with a 422.
         *     * Dates must be within the promotion's schedule, and `valid_until` must be after `valid_from`.
         *     * You cannot reschedule the codes of an archived promotion.
         */
        put: operations["couponCodesBulk_reschedulePromotionCodes"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/codes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Coupon Code
         * @description Get a coupon with a given coupon code.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        get: operations["couponCodesSingle_getCouponCodeByCode"];
        put?: never;
        post?: never;
        /**
         * Delete Coupon Code
         * @description Deletes a coupon with a given coupon code.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        delete: operations["couponCodesSingle_deleteCouponCodeByCode"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/{promotion_id}/codes/{code_id}": {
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
         * Delete Coupon Code by ID
         * @description Deletes a coupon code.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        delete: operations["couponCodesSingle_deleteCouponCode"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Promotions
         * @description Returns a list of *promotions*.
         *
         *     The response includes the display name and other details about each promotion, and lists the promotions ordered by ID by default.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        get: operations["promotionsBulk_getPromotions"];
        put?: never;
        /**
         * Create Promotion
         * @description Creates a *promotion*.
         *     To learn more about how to create a *promotion*, read the [Promotions Overview](/developer/docs/admin/catalog-and-inventory/promotions).
         *     For examples grouped by use case, see the [promotions examples](/developer/docs/admin/catalog-and-inventory/promotions/examples/brand).
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        post: operations["promotionsSingle_createPromotion"];
        /**
         * Delete Multiple Promotions
         * @description Deletes multiple promotions. Currently, batches are limited to 50 promotions.
         *
         *     **Notes**
         *     * "id:in" query param is required to delete promotions. If this parameter is not provided, or provided with the wrong data format, a 422 error code is returned.
         *     * You cannot delete promotions that still have coupon codes attached.
         *     * The default rate limit for this endpoint is 40 concurrent requests.
         */
        delete: operations["promotionsBulk_deletePromotions"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Archive Multiple Promotions
         * @description Archives multiple promotions. Accepts an array of promotion IDs to archive.
         *
         *     Archiving a coupon-based promotion deletes all coupon codes created for that promotion before the time of archiving. Because a promotion can have a large number of codes, the deletion runs asynchronously and can take a few minutes to complete.
         *
         *     Archiving a promotion also removes it from the featured list, freeing up a seat for another active promotion. Its priority is ignored by priority management operations on active promotions. If the promotion is later unarchived, it's placed at the bottom of the priority list.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        post: operations["promotionsBulk_archivePromotions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/unarchive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Unarchive Multiple Promotions
         * @description Unarchives multiple promotions. Accepts an array of promotion IDs to unarchive.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        post: operations["promotionsBulk_unarchivePromotions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Promotion
         * @description Returns a single *promotion*.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests
         */
        get: operations["promotionsSingle_getPromotion"];
        /**
         * Update Promotion
         * @description Update a promotion.
         *
         *     **Note:**
         *     The default rate limit for this request is 40 concurrent requests.
         */
        put: operations["promotionsSingle_updatePromotion"];
        post?: never;
        /**
         * Delete Promotion
         * @description Deletes a promotion.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        delete: operations["promotionsSingle_deletePromotion"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/promotions/latest-task": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Latest Promotion Task
         * @description Returns the store's latest promotion task. A task tracks a long-running operation, such as a coupon code import started with [Import Coupon Codes](/developer/api-reference/rest/admin/management/promotions/coupon-codes-bulk/import-promotion-codes). Poll this endpoint to follow an import's progress.
         *
         *     **Notes**
         *     * A store has one task record at a time. Starting a new task, such as a coupon code import, replaces the previous one.
         *     * A task expires 7 days after it was created. After that, this endpoint returns a 204 until a new task starts.
         *     * The default rate limit for this endpoint is 40 concurrent requests.
         */
        get: operations["promotionTasks_getLatestPromotionTask"];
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
         * CouponCodeSchedule
         * @description A custom validity window for a coupon code, independent of (but fully contained within) the parent promotion's schedule.
         */
        CouponCodeSchedule: {
            /**
             * Format: date-time
             * @description The date and time from which the code can be redeemed (RFC3339 UTC).
             *     Must be within the promotion's schedule.
             */
            valid_from: string;
            /**
             * Format: date-time
             * @description The date and time until which the code can be redeemed (RFC3339 UTC).
             *     Must be after `valid_from` and within the promotion's schedule.
             *     `null` means no end, and is only allowed if the parent promotion does not have an end date.
             *     Must not be `null` if the parent promotion has an end date.
             */
            valid_until: string | null;
        };
        /**
         * CouponCode
         * @description A `CouponCode` object encapsulates attributes of a coupon code.
         */
        CouponCode: {
            /** @description An auto-generated unique identifier for the coupon code. */
            id: number;
            /** @description A unique code that can be used to manually apply a discount. Only letters, numbers, white spaces, underscores and hyphens are allowed. */
            code: string;
            /** @description A read-only count of the times this coupon code has been used. */
            current_uses: number;
            /** @description The maximum number of times you can use this coupon code. The default value is 0, which represents unlimited uses. */
            max_uses?: number;
            /** @description The maximum number of times a specific customer can use this coupon code. The default value is 0, which represents unlimited uses. */
            max_uses_per_customer?: number;
            /**
             * Format: date-time
             * @description The date and time when this coupon code was created.
             */
            created: string;
            /**
             * @description The custom validity window of this coupon code.
             *     `null` when the code inherits the promotion's schedule.
             *     A code is custom-scheduled if and only if `schedule` is non-null.
             *
             *     Note: the promotion object also has a field named `schedule`. That field controls on which days of the week the promotion is available, and has no relation to this field.
             */
            schedule?: components["schemas"]["CouponCodeSchedule"] | null;
        };
        /**
         * DeprecatedPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        DeprecatedPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * DeprecatedPagination
         * @deprecated
         * @description Data about the response, including pagination and collection totals. This property has been deprecated and cursor_pagination should be used instead.
         */
        DeprecatedPagination: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit of items per page parameter. */
            per_page?: number;
            /** @description The page you are currently on within the collection. */
            current_page?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["DeprecatedPaginationLinks"];
        };
        /** CursorPaginationLinks */
        CursorPaginationLinks: {
            /** @description Link to the previous page returned in the response. This property is omitted when the result set is empty or on the first page. */
            previous?: string;
            /** @description Link to the next page returned in the response. This property is omitted when the result set is empty. */
            next?: string;
        };
        /**
         * CursorPagination
         * @description Contains data about paginating the response via cursors.
         */
        CursorPagination: {
            /** @description Total number of items in the result set. */
            count: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit of items per page parameter. */
            per_page: number;
            /** @description The cursor to the first item in the result set. Can be used with the "before" query parameter to paginate backwards. This property is omitted when the result set is empty. */
            start_cursor?: string;
            /** @description The cursor to the last item in the result set. Can be used with the "after" query parameter to paginate forwards. This property is omitted when the result set is empty. */
            end_cursor?: string;
            links: components["schemas"]["CursorPaginationLinks"];
        };
        /**
         * OptionalCursorCollectionMeta
         * @description Contains data about paginating the response via cursors. If no pagination details are specified, then both properties will be present.  When a 'before' or 'after' cursor is provided, only the 'cursor_pagination' property will be present. When a 'page' parameter is provided, only the offset based 'pagination' property will be present.
         */
        OptionalCursorCollectionMeta: {
            /** @deprecated */
            pagination?: components["schemas"]["DeprecatedPagination"];
            cursor_pagination?: components["schemas"]["CursorPagination"];
        };
        /** Coupon Codes (Bulk)_getPromotionCodes_Response_200 */
        Coupon_Codes__Bulk__getPromotionCodes_Response_200: {
            data?: components["schemas"]["CouponCode"][];
            meta?: components["schemas"]["OptionalCursorCollectionMeta"];
        };
        /**
         * BulkActionResponseErrorErrors
         * @description List all per-item errors. Use an index of an item on a request to reference an error. The example shows the first and second item on a request that has caused an error.
         */
        BulkActionResponseErrorErrors: Record<string, unknown>;
        /**
         * BulkActionResponseError
         * @description Contains data about the error of the bulk action.
         */
        BulkActionResponseError: {
            /** @description HTTP Response status. */
            status?: number;
            /** @description Title of the status */
            title?: string;
            /** @description Explanation of the error type. */
            type?: string;
            /** @description List all per-item errors. Use an index of an item on a request to reference an error. The example shows the first and second item on a request that has caused an error. */
            errors?: components["schemas"]["BulkActionResponseErrorErrors"];
        };
        /**
         * BulkActionResponseMeta
         * @description Contains data about the bulk action response including the number of total, failed and success.
         */
        BulkActionResponseMeta: {
            /** @description Total number of items in the bulk action. */
            total?: number;
            /** @description Number of items that processed successfully. */
            success?: number;
            /** @description Number of items that failed to process. */
            failed?: number;
        };
        /** DeleteCouponCodesRequestUnprocessableEntityError */
        DeleteCouponCodesRequestUnprocessableEntityError: {
            errors?: components["schemas"]["BulkActionResponseError"][];
            meta?: components["schemas"]["BulkActionResponseMeta"];
        };
        /** BulkCouponCode */
        BulkCouponCode: {
            /** @description A unique, 16-character code that can be used to manually apply a discount. The code consists of randomly generated capital letters and numbers. */
            code?: string;
        };
        /** PromotionsPromotionIdCodegenPostResponsesContentApplicationJsonSchemaData */
        PromotionsPromotionIdCodegenPostResponsesContentApplicationJsonSchemaData: {
            /**
             * Format: date-time
             * @description The date and time when the codes were created.
             */
            created?: string;
            /** @description The maximum number of times each code can be used. */
            max_uses?: number;
            /** @description The maximum number of times each customer can use a code. */
            max_uses_per_customer?: number;
            /** @description The number of codes generated in the batch. */
            batch_size?: number;
            codes?: components["schemas"]["BulkCouponCode"][];
            /** @description The custom schedule applied to every code in the batch, or `null` when the codes inherit the promotion's schedule. */
            schedule?: components["schemas"]["CouponCodeSchedule"] | null;
        };
        /**
         * PromotionsPromotionIdCodegenPostResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object, which may be used at a later time.
         */
        PromotionsPromotionIdCodegenPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Coupon Codes (Bulk)_generatePromotionCodesBatch_Response_201 */
        Coupon_Codes__Bulk__generatePromotionCodesBatch_Response_201: {
            data: components["schemas"]["PromotionsPromotionIdCodegenPostResponsesContentApplicationJsonSchemaData"];
            /** @description Empty meta object, which may be used at a later time. */
            meta?: components["schemas"]["PromotionsPromotionIdCodegenPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * ErrorResponse400
         * @description The server cannot process the request because the syntax or data is invalid.
         */
        ErrorResponse400: {
            /** @description Bad request. */
            status?: string;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description Error payload for the BigCommerce API. */
            type?: string;
            /** @description Detailed summary describing the particular error. */
            detail?: string;
        };
        /**
         * ErrorResponse403
         * @description The client is authenticated but does not have the necessary permissions to perform the requested action.
         */
        ErrorResponse403: {
            /** @description Forbidden. */
            status?: string;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description Error payload for the BigCommerce API. */
            error?: string;
        };
        /**
         * ErrorResponse405
         * @description The requested method is not allowed for the specified resource.
         */
        ErrorResponse405: {
            /** @description Method not allowed. */
            status?: string;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description Error payload for the BigCommerce API. */
            error?: string;
        };
        /** Error */
        Error: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** ErrorResponse */
        ErrorResponse: {
            errors?: components["schemas"]["Error"][];
        };
        /**
         * PromotionTaskStatus
         * @description The current status of the task.
         *     * `queued`: The task is waiting to start.
         *     * `processing`: The task is running.
         *     * `completed`: The task finished.
         *     * `failed`: The task failed. `failure_reason` explains why.
         * @enum {string}
         */
        PromotionTaskStatus: "queued" | "processing" | "completed" | "failed";
        /**
         * PromotionTaskImportDuplicateFailureDetailMessage
         * @description A description of the failure.
         * @enum {string}
         */
        PromotionTaskImportDuplicateFailureDetailMessage: "Duplicate codes found";
        /**
         * PromotionTaskImportDuplicateFailureDetail
         * @description Codes that were skipped because they already exist in the store or appear earlier in the same file. Codes are compared case-insensitively.
         */
        PromotionTaskImportDuplicateFailureDetail: {
            /** @description A description of the failure. */
            message: components["schemas"]["PromotionTaskImportDuplicateFailureDetailMessage"];
            /** @description The skipped codes, as written in the file. At most 100 codes are listed. `codes_failed` includes every skipped code. */
            codes: string[];
        };
        /**
         * PromotionTaskImportRowFailureDetailMessage
         * @description A description of the failure.
         * @enum {string}
         */
        PromotionTaskImportRowFailureDetailMessage: "Some codes could not be imported after repeated failures";
        /**
         * PromotionTaskImportRowFailureDetail
         * @description Rows that were never processed because the import stopped after repeated failures.
         */
        PromotionTaskImportRowFailureDetail: {
            /** @description A description of the failure. */
            message: components["schemas"]["PromotionTaskImportRowFailureDetailMessage"];
            /** @description The line number in the imported file of the first row that could not be imported. The header is line 1. */
            first_occurrence_row: number;
            /** @description The number of rows that could not be imported. */
            count: number;
        };
        /** PromotionTaskImportFailureDetailsItems */
        PromotionTaskImportFailureDetailsItems: components["schemas"]["PromotionTaskImportDuplicateFailureDetail"] | components["schemas"]["PromotionTaskImportRowFailureDetail"];
        /**
         * PromotionTaskImport
         * @description The progress and failure details of a coupon code import.
         */
        PromotionTaskImport: {
            /** @description The number of rows of codes in the imported file, not counting the header or blank lines. */
            codes_total: number;
            /** @description The number of codes created so far. */
            codes_created: number;
            /** @description The number of codes that were not created, including skipped duplicates. */
            codes_failed: number;
            /** @description Why codes were not created. Contains at most one entry of each kind. */
            failure_details: components["schemas"]["PromotionTaskImportFailureDetailsItems"][];
        };
        /**
         * PromotionTask
         * @description A long-running operation performed on a promotion, such as a coupon code import.
         */
        PromotionTask: {
            /** @description The ID of the promotion the task belongs to. */
            promotion_id: number;
            /**
             * @description The current status of the task.
             *     * `queued`: The task is waiting to start.
             *     * `processing`: The task is running.
             *     * `completed`: The task finished.
             *     * `failed`: The task failed. `failure_reason` explains why.
             */
            status: components["schemas"]["PromotionTaskStatus"];
            /** @description The progress of a coupon code import. */
            import: components["schemas"]["PromotionTaskImport"];
            /**
             * Format: date-time
             * @description The date and time the task was created, in RFC 3339 format.
             */
            created_at: string;
            /**
             * Format: date-time
             * @description The date and time the task completed or failed, in RFC 3339 format. `null` while the task is queued or processing.
             */
            finished_at: string | null;
            /**
             * @description Why the task failed. `null` unless `status` is `failed`. Possible values:
             *     * `No codes were created from the uploaded file`: The import read the whole file but created no codes, for example because every code already exists or the file has no rows.
             *     * `The promotion no longer exists`: The promotion was deleted before any codes were created.
             *     * `The promotion was archived during the import`: The promotion was archived before any codes were created.
             *     * `Codes can only be imported into a bulk coupon promotion`: The promotion stopped being a bulk coupon promotion before any codes were created.
             *     * `The import file could not be read`
             *     * `The import stopped after repeated failures`
             *     * `The import could not be started due to invalid parameters`
             */
            failure_reason: string | null;
        };
        /**
         * PromotionsPromotionIdImportCodesPostResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object, which may be used at a later time.
         */
        PromotionsPromotionIdImportCodesPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Coupon Codes (Bulk)_importPromotionCodes_Response_200 */
        Coupon_Codes__Bulk__importPromotionCodes_Response_200: {
            data?: components["schemas"]["PromotionTask"];
            /** @description Empty meta object, which may be used at a later time. */
            meta?: components["schemas"]["PromotionsPromotionIdImportCodesPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PromotionImportRowError
         * @description Every validation failure found on one row of the uploaded file.
         */
        PromotionImportRowError: {
            /** @description The line number of the row in the uploaded file. The header is line 1, and blank lines are counted. */
            row: number;
            /** @description The validation failures found on this row. */
            messages: string[];
        };
        /**
         * PromotionImportErrorResponseErrors
         * @description The rows that failed validation. Only present on a 422 when one or more rows of the uploaded file fail validation.
         */
        PromotionImportErrorResponseErrors: {
            /** @description The rows that failed validation, in the order they appear in the file. At most 20 rows are reported. */
            rows?: components["schemas"]["PromotionImportRowError"][];
            /** @description Whether more than 20 rows failed validation. */
            errors_truncated?: boolean;
        };
        /**
         * PromotionImportErrorResponse
         * @description An error returned when a coupon code import or task request fails.
         */
        PromotionImportErrorResponse: {
            /** @description The HTTP status code. */
            status: number;
            /** @description A description of the error. */
            title: string;
            /** @description A link to the list of BigCommerce API status codes. */
            type: string;
            /** @description The rows that failed validation. Only present on a 422 when one or more rows of the uploaded file fail validation. */
            errors?: components["schemas"]["PromotionImportErrorResponseErrors"];
        };
        /**
         * PromotionsPromotionIdCodesPostResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object, which may be used at a later time.
         */
        PromotionsPromotionIdCodesPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Coupon Codes (Single)_createPromotionCode_Response_201 */
        Coupon_Codes__Single__createPromotionCode_Response_201: {
            data?: components["schemas"]["CouponCode"];
            /** @description Empty meta object, which may be used at a later time. */
            meta?: components["schemas"]["PromotionsPromotionIdCodesPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** Coupon Codes (Single)_getCouponCodeByCode_Response_200 */
        Coupon_Codes__Single__getCouponCodeByCode_Response_200: {
            data?: components["schemas"]["CouponCode"][];
            meta?: components["schemas"]["OptionalCursorCollectionMeta"];
        };
        /**
         * PromotionsGetParametersRedemptionType
         * @enum {string}
         */
        PromotionsGetParametersRedemptionType: "automatic" | "coupon";
        /**
         * PromotionsGetParametersSort
         * @enum {string}
         */
        PromotionsGetParametersSort: "id" | "name" | "priority" | "start_date";
        /**
         * PromotionsGetParametersDirection
         * @enum {string}
         */
        PromotionsGetParametersDirection: "asc" | "desc";
        /**
         * SavedAutomaticPromotionRedemptionType
         * @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`.
         * @enum {string}
         */
        SavedAutomaticPromotionRedemptionType: "AUTOMATIC";
        /** Channel */
        Channel: {
            id: number;
        };
        /** CustomerSegmentIdLimitation */
        CustomerSegmentIdLimitation: {
            /** @description An array of segment IDs. */
            id: string[];
        };
        /** NotCustomerSegmentLimitation3 */
        NotCustomerSegmentLimitation3: {
            not: components["schemas"]["CustomerSegmentIdLimitation"];
        };
        /** AndCustomerSegmentLimitation3 */
        AndCustomerSegmentLimitation3: {
            and: components["schemas"]["CustomerSegmentIdLimitation"][];
        };
        /** OrCustomerSegmentLimitation3 */
        OrCustomerSegmentLimitation3: {
            or: components["schemas"]["CustomerSegmentIdLimitation"][];
        };
        /** CustomerSegmentLimitation3 */
        CustomerSegmentLimitation3: components["schemas"]["CustomerSegmentIdLimitation"] | components["schemas"]["NotCustomerSegmentLimitation3"] | components["schemas"]["AndCustomerSegmentLimitation3"] | components["schemas"]["OrCustomerSegmentLimitation3"];
        /** NotCustomerSegmentLimitation2 */
        NotCustomerSegmentLimitation2: {
            not: components["schemas"]["CustomerSegmentLimitation3"];
        };
        /** AndCustomerSegmentLimitation2 */
        AndCustomerSegmentLimitation2: {
            and: components["schemas"]["CustomerSegmentLimitation3"][];
        };
        /** OrCustomerSegmentLimitation2 */
        OrCustomerSegmentLimitation2: {
            or: components["schemas"]["CustomerSegmentLimitation3"][];
        };
        /** CustomerSegmentLimitation2 */
        CustomerSegmentLimitation2: components["schemas"]["CustomerSegmentIdLimitation"] | components["schemas"]["NotCustomerSegmentLimitation2"] | components["schemas"]["AndCustomerSegmentLimitation2"] | components["schemas"]["OrCustomerSegmentLimitation2"];
        /** NotCustomerSegmentLimitation */
        NotCustomerSegmentLimitation: {
            not: components["schemas"]["CustomerSegmentLimitation2"];
        };
        /** AndCustomerSegmentLimitation */
        AndCustomerSegmentLimitation: {
            and: components["schemas"]["CustomerSegmentLimitation2"][];
        };
        /** OrCustomerSegmentLimitation */
        OrCustomerSegmentLimitation: {
            or: components["schemas"]["CustomerSegmentLimitation2"][];
        };
        /** CustomerSegmentLimitation */
        CustomerSegmentLimitation: components["schemas"]["CustomerSegmentIdLimitation"] | components["schemas"]["NotCustomerSegmentLimitation"] | components["schemas"]["AndCustomerSegmentLimitation"] | components["schemas"]["OrCustomerSegmentLimitation"];
        /** CustomerSegments */
        CustomerSegments: components["schemas"]["CustomerSegmentLimitation"];
        /**
         * Customer
         * @description Specifies the requirements which make the customer eligible for the promotion.
         *
         *     Note:
         *     - Only "group_ids" or "excluded_group_ids" should be specified (have non-empty array data), but not both.
         *     - group_id zero (0) signifies guest customers or registered customers who are not assigned to any groups.
         *     - The "group_ids" array has a hard limit of 100000 group ids.
         */
        Customer: {
            /** @description A list of customer group IDs that the promotion targets. Only customers in those groups are eligible for this promotion. When unspecified, or set to an empty array, this requirement is not effective, and all customers who satisfy the other requirements (minimum_order_count, excluded_group_ids) are eligible for the promotion. This has a maximum supported length of 100000 IDs. */
            group_ids?: number[];
            /** @description The minimum number of completed orders required of the customer. */
            minimum_order_count?: number;
            /** @description A list of customer group IDs that the promotion will exclude. Only customers who are NOT in those groups are eligible for this promotion. When unspecified, or set to an empty array, this requirement will not have any effects, and all customers who satisfy the other requirements (group_ids, minimum_order_count) are eligible for the promotion. */
            excluded_group_ids?: number[];
            segments?: components["schemas"]["CustomerSegments"] | null;
        };
        /**
         * Money
         * @description **Money**
         *     Represents a monetary value in the store’s default currency.
         */
        Money: string;
        /**
         * FixedDiscount
         * @description **Fixed Discount**
         */
        FixedDiscount: {
            fixed_amount: components["schemas"]["Money"];
        };
        /**
         * PercentageDiscount
         * @description **Percentage Discount**
         */
        PercentageDiscount: {
            /** @description The amount of discount (percentage off) to apply. */
            percentage_amount: string;
        };
        /**
         * Discount
         * @description **Discount**
         */
        Discount: components["schemas"]["FixedDiscount"] | components["schemas"]["PercentageDiscount"];
        /**
         * MaximumAllowedDiscountAmount
         * @description The maximum monetary value that can be applied as a discount. It can take any value greater than 0, up to 10000000.
         *     The application of this maximum depends on the discount type:
         *       - Discount on shipping:
         *           - Percent Discount: Maximum discount total applies to ALL shipping destinations combined.
         *           - Fixed Amount Discount: Maximum total is divided evenly amongst all shipping destinations.
         *       - Discount on products:
         *           - Percent Discount: Maximum discount total applies to ALL products combined.
         *           - Fixed Amount Discount + Each Product's price: Maximum total is divided based on existing weighting logic amongst all products. Applicable only when `as_total` is set to `false`.
         *       - Discount on order subtotal:
         *           - Maximum discount total applies to entire order total. Applicable for both Percent and Fixed Amount discounts.
         */
        MaximumAllowedDiscountAmount: string;
        /** CartValueActionCartValue */
        CartValueActionCartValue: {
            discount: components["schemas"]["Discount"];
            maximum_allowed_discount_amount?: components["schemas"]["MaximumAllowedDiscountAmount"];
        };
        /**
         * CartValueAction
         * @description **Cart Value Action**
         *     Applies discount on the entire cart.
         */
        CartValueAction: {
            cart_value?: components["schemas"]["CartValueActionCartValue"];
        };
        /**
         * BrandsItemMatcher
         * @description **BrandsItemMatcher**
         *     Brands to which the items should belong.
         */
        BrandsItemMatcher: {
            /** @description List of brand IDs. */
            brands: number[];
        };
        /**
         * CategoriesItemMatcher
         * @description **CategoriesItemMatcher**
         *     Categories to which the items should belong.
         */
        CategoriesItemMatcher: {
            /** @description List of category IDs. */
            categories: number[];
        };
        /**
         * ProductsItemMatcher
         * @description **Products Item Matcher**
         *     Specific products which items should be from.
         */
        ProductsItemMatcher: {
            /** @description List of product IDs. */
            products: number[];
        };
        /**
         * VariantsItemMatcher
         * @description **Variants Item Matcher**
         *     Product variants which items should be from.
         */
        VariantsItemMatcher: {
            /** @description List of variant IDs. */
            variants: number[];
        };
        /** ProductOptionsItemMatcherProductOption */
        ProductOptionsItemMatcherProductOption: {
            type: string;
            name: string;
            values: string[];
        };
        /**
         * ProductOptionsItemMatcher
         * @description Match a product by product options.
         *
         *     Currently the only supported type is `string_match` which performs a string comparison on the name and values.
         */
        ProductOptionsItemMatcher: {
            product_option: components["schemas"]["ProductOptionsItemMatcherProductOption"];
        };
        /** ProductCustomFieldMatcherProductCustomField */
        ProductCustomFieldMatcherProductCustomField: {
            name: string;
            values: string[];
        };
        /**
         * ProductCustomFieldMatcher
         * @description Match a product with a custom field.
         *
         *     You can define a maximum of 10 Product Custom Field Item Matchers within an Item Matcher.
         */
        ProductCustomFieldMatcher: {
            product_custom_field: components["schemas"]["ProductCustomFieldMatcherProductCustomField"];
        };
        /**
         * SimpleItemMatcher
         * @description **Simple Item Matcher**
         */
        SimpleItemMatcher: components["schemas"]["BrandsItemMatcher"] | components["schemas"]["CategoriesItemMatcher"] | components["schemas"]["ProductsItemMatcher"] | components["schemas"]["VariantsItemMatcher"] | components["schemas"]["ProductOptionsItemMatcher"] | components["schemas"]["ProductCustomFieldMatcher"];
        /**
         * NotItemMatcher3
         * @description **NotItemMatcher**
         *     Evaluates to true when the child is evaluated to false.
         */
        NotItemMatcher3: {
            not: components["schemas"]["SimpleItemMatcher"];
        };
        /**
         * AndItemMatcher3
         * @description **AndItemMatcher**
         *     Evaluates to true when all children are evaluated to true.
         */
        AndItemMatcher3: {
            /** @description Array of Item Matcher. */
            and: components["schemas"]["SimpleItemMatcher"][];
        };
        /**
         * OrItemMatcher3
         * @description **OrItemMatcher**
         *     Evaluates to true when one of its children are evaluated to true.
         */
        OrItemMatcher3: {
            /** @description Array of Item Matcher. */
            or: components["schemas"]["SimpleItemMatcher"][];
        };
        /**
         * ItemMatcher3
         * @description **ItemMatcher**
         *     Lists which items to consider in the condition or action. If this is specified, you will need to also specify at least one of minimum_quantity or minimum_spend.
         */
        ItemMatcher3: components["schemas"]["SimpleItemMatcher"] | components["schemas"]["NotItemMatcher3"] | components["schemas"]["AndItemMatcher3"] | components["schemas"]["OrItemMatcher3"];
        /**
         * NotItemMatcher2
         * @description **NotItemMatcher**
         *     Evaluates to true when the child is evaluated to false.
         */
        NotItemMatcher2: {
            not: components["schemas"]["ItemMatcher3"];
        };
        /**
         * AndItemMatcher2
         * @description **AndItemMatcher**
         *     Evaluates to true when all children are evaluated to true.
         */
        AndItemMatcher2: {
            /** @description Array of Item Matcher. */
            and: components["schemas"]["ItemMatcher3"][];
        };
        /**
         * OrItemMatcher2
         * @description **OrItemMatcher**
         *     Evaluates to true when one of its children are evaluated to true.
         */
        OrItemMatcher2: {
            /** @description Array of Item Matcher. */
            or: components["schemas"]["ItemMatcher3"][];
        };
        /**
         * ItemMatcher2
         * @description **ItemMatcher**
         *     Lists which items to consider in the condition or action. If this is specified, you will need to also specify at least one of minimum_quantity or minimum_spend.
         */
        ItemMatcher2: components["schemas"]["SimpleItemMatcher"] | components["schemas"]["NotItemMatcher2"] | components["schemas"]["AndItemMatcher2"] | components["schemas"]["OrItemMatcher2"];
        /**
         * NotItemMatcher
         * @description **NotItemMatcher**
         *     Evaluates to true when the child is evaluated to false.
         */
        NotItemMatcher: {
            not: components["schemas"]["ItemMatcher2"];
        };
        /**
         * AndItemMatcher
         * @description **AndItemMatcher**
         *     Evaluates to true when all children are evaluated to true.
         */
        AndItemMatcher: {
            /** @description Array of Item Matcher. */
            and: components["schemas"]["ItemMatcher2"][];
        };
        /**
         * OrItemMatcher
         * @description **OrItemMatcher**
         *     Evaluates to true when one of its children are evaluated to true.
         */
        OrItemMatcher: {
            /** @description Array of Item Matcher. */
            or: components["schemas"]["ItemMatcher2"][];
        };
        /**
         * ItemMatcher
         * @description **ItemMatcher**
         *     Lists which items to consider in the condition or action. If this is specified, you will need to also specify at least one of minimum_quantity or minimum_spend.
         */
        ItemMatcher: components["schemas"]["SimpleItemMatcher"] | components["schemas"]["NotItemMatcher"] | components["schemas"]["AndItemMatcher"] | components["schemas"]["OrItemMatcher"];
        /**
         * CartItemsActionCartItemsStrategy
         * @description If the shopper has multiple items in their cart that could be discounted by this action, strategy will determine which items are discounted, for example LEAST_EXPENSIVE will sort items by their price in ascending order and discount the cheapest item first.
         * @enum {string}
         */
        CartItemsActionCartItemsStrategy: "LEAST_EXPENSIVE" | "LEAST_EXPENSIVE_ONLY" | "MOST_EXPENSIVE" | "MOST_EXPENSIVE_ONLY";
        /** CartItemsActionCartItems */
        CartItemsActionCartItems: {
            discount: components["schemas"]["Discount"];
            maximum_allowed_discount_amount?: components["schemas"]["MaximumAllowedDiscountAmount"];
            /**
             * @description Set this value to true to distribute the discount as a total among matching items. By default, the discount applies to each item.
             *     Example: If set to false, the discount is $10 and you have 2 eligible items for this discount in the cart, both items will be discounted by $10, with a total of $20 off the order.
             *     If set to true, $10 will be distributed among the 2 items, weighted by their respective price. In a case where there are 2 of the same items, each item will be discounted by $5.
             */
            as_total?: boolean;
            items?: components["schemas"]["ItemMatcher"];
            /** @description Setting this value to true enables you to discount items that are used to satisfy the condition. By default items that are used to satisfy the condition are excluded from receiving the discount. For example, "Buy 1 Get 1 20% off." When the cart only contains 1 item, the discount won’t apply. */
            include_items_considered_by_condition?: boolean;
            /** @description Setting this value to true enables the option to prevent items already on sale from being further discounted. */
            exclude_items_on_sale?: boolean;
            /** @description If the shopper has multiple items in their cart that could be discounted by this action, strategy will determine which items are discounted, for example LEAST_EXPENSIVE will sort items by their price in ascending order and discount the cheapest item first. */
            strategy?: components["schemas"]["CartItemsActionCartItemsStrategy"];
            /** @description Specifies a quantity of matching items to discount. If no quantity is specified, an infinite number of items can be discounted. */
            quantity?: number;
            /** @description The promotion will try to add a free item to the cart automatically, but if it cannot, it will discount a matching existing cart item by 100%. */
            add_free_item?: boolean;
        };
        /**
         * CartItemsAction
         * @description **Cart Items Action**
         *     Applies discount on matching products in the cart.
         */
        CartItemsAction: {
            cart_items?: components["schemas"]["CartItemsActionCartItems"];
        };
        /** GiftItemActionGiftItem */
        GiftItemActionGiftItem: {
            /** @description Quantity of gift item to give. */
            quantity: number;
            /** @description Product ID of the gift item. */
            product_id?: number;
            /** @description Variant ID of the gift item. */
            variant_id?: number;
        };
        /**
         * GiftItemAction
         * @description **Gift Item Action**
         *     Give a gift item for free.
         */
        GiftItemAction: {
            gift_item?: components["schemas"]["GiftItemActionGiftItem"];
        };
        /**
         * FixedPriceSetActionFixedPriceSetStrategy
         * @description If the shopper has multiple items in their cart that could be discounted by this action, strategy will determine which items are discounted, for example LEAST_EXPENSIVE will sort items in price ascending order and discount the cheapest item first.
         * @enum {string}
         */
        FixedPriceSetActionFixedPriceSetStrategy: "LEAST_EXPENSIVE" | "LEAST_EXPENSIVE_ONLY" | "MOST_EXPENSIVE" | "MOST_EXPENSIVE_ONLY";
        /** FixedPriceSetActionFixedPriceSet */
        FixedPriceSetActionFixedPriceSet: {
            /** @description Quantity of items in the set that would receive the discount. */
            quantity: number;
            fixed_price: components["schemas"]["Money"];
            items?: components["schemas"]["ItemMatcher"];
            /** @description If the shopper has multiple items in their cart that could be discounted by this action, strategy will determine which items are discounted, for example LEAST_EXPENSIVE will sort items in price ascending order and discount the cheapest item first. */
            strategy?: components["schemas"]["FixedPriceSetActionFixedPriceSetStrategy"];
            /** @description Enable this option to prevent items already on sale from being further discounted. */
            exclude_items_on_sale?: boolean;
            /**
             * @description Setting this value to false enables you to exclude items used to satisfy the condition to be discounted. By default, items that are used to satisfy the condition are eligible to receive the discount.
             * @default true
             */
            include_items_considered_by_condition?: boolean;
        };
        /**
         * FixedPriceSetAction
         * @description **Fixed Price Set Action**
         *     Sets a fixed price for a list of items.
         */
        FixedPriceSetAction: {
            fixed_price_set?: components["schemas"]["FixedPriceSetActionFixedPriceSet"];
        };
        /**
         * ShippingActionShippingZoneIds0
         * @description All configured shipping zones.
         * @enum {string}
         */
        ShippingActionShippingZoneIds0: "*";
        /** ShippingActionShippingZoneIds */
        ShippingActionShippingZoneIds: components["schemas"]["ShippingActionShippingZoneIds0"] | number[];
        /** ShippingActionShipping */
        ShippingActionShipping: {
            /** @description Set this property to true to provide a separate free shipping method. Read-Only. */
            free_shipping?: boolean;
            zone_ids: components["schemas"]["ShippingActionShippingZoneIds"];
        };
        /**
         * ShippingAction
         * @description **Shipping Action**
         *     Applies discount on shipping, optionally restricted to specific shipping zones.
         */
        ShippingAction: {
            shipping?: components["schemas"]["ShippingActionShipping"];
        };
        /**
         * ShippingDiscountActionShippingDiscountMethodIds0
         * @description All configured shipping methods.
         * @enum {string}
         */
        ShippingDiscountActionShippingDiscountMethodIds0: "*";
        /** ShippingDiscountActionShippingDiscountMethodIds */
        ShippingDiscountActionShippingDiscountMethodIds: components["schemas"]["ShippingDiscountActionShippingDiscountMethodIds0"] | number[];
        /** ShippingDiscountActionShippingDiscount */
        ShippingDiscountActionShippingDiscount: {
            discount: components["schemas"]["Discount"];
            maximum_allowed_discount_amount?: components["schemas"]["MaximumAllowedDiscountAmount"];
            method_ids: components["schemas"]["ShippingDiscountActionShippingDiscountMethodIds"];
        };
        /**
         * ShippingDiscountAction
         * @description **Shipping Discount Action**
         *     Discounts shipping, optionally restricted to specific shipping methods.
         */
        ShippingDiscountAction: {
            shipping_discount?: components["schemas"]["ShippingDiscountActionShippingDiscount"];
        };
        /** ComboActionCombo */
        ComboActionCombo: {
            fixed_price: components["schemas"]["Money"];
        };
        /**
         * ComboAction
         * @description **ComboAction**
         *     Sets a fixed total price for all items matched by the combo condition. The discount is distributed proportionally across all matched items based on their current prices.
         *
         *     Notes:
         *     - Must always be paired with a `combo` condition in the same rule.
         *     - `fixed_price` must be greater than 0.
         *     - The action has no effect when the matched items' combined subtotal is already at or below the fixed price; in that case the combo does not apply.
         */
        ComboAction: {
            combo: components["schemas"]["ComboActionCombo"];
        };
        /**
         * Action
         * @description **Action**
         */
        Action: components["schemas"]["CartValueAction"] | components["schemas"]["CartItemsAction"] | components["schemas"]["GiftItemAction"] | components["schemas"]["FixedPriceSetAction"] | components["schemas"]["ShippingAction"] | components["schemas"]["ShippingDiscountAction"] | components["schemas"]["ComboAction"];
        /** CartConditionCart */
        CartConditionCart: {
            items?: components["schemas"]["ItemMatcher"];
            minimum_spend?: components["schemas"]["Money"];
            /** @description Minimum required quantity of the item in the cart for the condition to match. This field is *mandatory* when `items` are specified, but has *no effect* if `items` are not specified. */
            minimum_quantity?: number;
        };
        /**
         * CartCondition
         * @description **Cart Condition**
         *     Condition based on the content of the current cart.
         */
        CartCondition: {
            cart: components["schemas"]["CartConditionCart"];
        };
        /**
         * AndCondition
         * @description **AndCondition**
         *     Evaluates to true when all children are evaluated to true.
         */
        AndCondition: {
            /** @description Array of [Conditions](/developer/api-reference/rest/admin/management/promotions). */
            and: components["schemas"]["CartCondition"][];
        };
        /**
         * ComboConditionBranch
         * @description **ComboConditionBranch**
         *     A single branch of a combo condition. Each branch specifies a set of eligible items and the required quantity from that set. Exactly one of `products`, `categories`, `brands`, or `variants` must be specified.
         */
        ComboConditionBranch: {
            /** @description Number of items from this branch required to satisfy it. */
            quantity: number;
            /** @description List of product IDs eligible for this branch. */
            products?: number[];
            /** @description List of category IDs eligible for this branch. */
            categories?: number[];
            /** @description List of brand IDs eligible for this branch. */
            brands?: number[];
            /** @description List of variant IDs eligible for this branch. */
            variants?: number[];
        };
        /** ComboConditionCombo */
        ComboConditionCombo: {
            /** @description A list of branches to satisfy simultaneously. */
            items: components["schemas"]["ComboConditionBranch"][];
            /**
             * @description Enable this option to prevent items already on sale from being considered for the combo. By default, items on sale are eligible for the combo.
             * @default false
             */
            exclude_items_on_sale?: boolean;
        };
        /**
         * ComboCondition
         * @description **ComboCondition**
         *     A combo condition requires matching items across multiple branches simultaneously. Each branch specifies a target item set (`products`, `categories`, `brands`, or `variants`) and a required quantity. All branches must be satisfied at the same time for the condition to match.
         *
         *     Notes:
         *     - Between 2 and 5 branches are required (`items` length: 2–5).
         *     - Quantity per branch: 1–5.
         *     - Must always be paired with a `combo` action in the same rule.
         *     - Set `exclude_items_on_sale` to `true` to prevent items already on sale from being considered for the combo.
         */
        ComboCondition: {
            combo: components["schemas"]["ComboConditionCombo"];
        };
        /**
         * Condition
         * @description **Condition**
         */
        Condition: components["schemas"]["CartCondition"] | components["schemas"]["AndCondition"] | components["schemas"]["ComboCondition"];
        /**
         * Rule
         * @description **Rule**
         *     A Rule is the executable unit of the promotion. When a ruleʼs condition is met, the API applies the discount defined in the specified action.
         */
        Rule: {
            action: components["schemas"]["Action"];
            /**
             * @description Setting this property to false enables the rule to run repeatedly (for example: 1 free product X for every product Y you purchase)
             * @default true
             */
            apply_once?: boolean;
            /** @description Boolean value that specifies whether to stop executing all the remaining rules down the priority list when the current rule is applied successfully. */
            stop?: boolean;
            condition?: components["schemas"]["Condition"];
        };
        /**
         * SavedAutomaticPromotionStatus
         * @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid.
         * @enum {string}
         */
        SavedAutomaticPromotionStatus: "ENABLED" | "DISABLED" | "INVALID";
        /**
         * NotificationType
         * @enum {string}
         */
        NotificationType: "UPSELL" | "ELIGIBLE" | "APPLIED";
        /**
         * Notification
         * @description **Notification**
         *     A notification displayed to the user based on the result of executing a promotion, for example, a "Congratulations! Youʼve received free shipping!" message when the shopper receives free shipping.
         */
        Notification: {
            /**
             * @description The notification content to be displayed to the user.
             *     Data from the condition and action are available allowing the message to be customized.
             */
            content: string;
            type: components["schemas"]["NotificationType"];
            /** @description Specifies where the notification message will be displayed. */
            locations: string[];
        };
        /**
         * CountryRuleInfo
         * @description Country Rule
         */
        CountryRuleInfo: {
            /** @description Specifies the country code, in ISO 3166-1 alpha-2 format. */
            iso2_country_code: string;
        };
        /**
         * CountryAddressMatcher
         * @description Specifies the countries which the promotion targets.
         */
        CountryAddressMatcher: {
            /** @description A list of country rules. */
            countries: components["schemas"]["CountryRuleInfo"][];
        };
        /**
         * NotAddressMatcher
         * @description Evaluates to `true` when the child is evaluated to `false`.
         */
        NotAddressMatcher: {
            not: components["schemas"]["CountryAddressMatcher"];
        };
        /**
         * AddressMatcher
         * @description Specifies which addresses to consider.
         */
        AddressMatcher: components["schemas"]["CountryAddressMatcher"] | components["schemas"]["NotAddressMatcher"];
        /**
         * AvailabilityByWeekDayWeekDaysItems
         * @enum {string}
         */
        AvailabilityByWeekDayWeekDaysItems: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
        /**
         * AvailabilityByWeekDay
         * @description Specifies the availability by weekdays.
         */
        AvailabilityByWeekDay: {
            /** @description Specifies the recurrence, in number of weeks, during which the promotion is available (every "x" weeks). */
            week_frequency: number;
            /** @description Specifies the weekdays during which the promotion is available. */
            week_days: components["schemas"]["AvailabilityByWeekDayWeekDaysItems"][];
            /**
             * Format: time
             * @description Specifies the time of day from which the promotion is available.
             */
            daily_start_time: string;
            /**
             * Format: time
             * @description Specifies the time of day until which the promotion is available.
             */
            daily_end_time: string;
        };
        /**
         * SavedAutomaticPromotionPromotionCategory
         * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
         *
         *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
         * @enum {string}
         */
        SavedAutomaticPromotionPromotionCategory: "cart" | "shipping";
        /**
         * CreatedFrom
         * @description Describes which client originally created the promotion
         * @enum {string}
         */
        CreatedFrom: "react_ui" | "legacy_ui" | "api";
        /**
         * SavedAutomaticPromotion
         * @description The store applies *Automatic promotions* to a shopper’s cart once the promotion criteria are satisfied. The shopper cannot manually apply an *automatic promotion*.
         */
        SavedAutomaticPromotion: {
            /** @description An auto-generated unique identifier for the discount rule. */
            id: number;
            /** @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`. */
            redemption_type: components["schemas"]["SavedAutomaticPromotionRedemptionType"];
            /** @description An internal name for this rule that the merchant can refer to. */
            name: string;
            /** @description Customer-facing name for this rule, that the merchant want to display to customers. */
            display_name?: string;
            /** @description Channels that the promotion targets. Empty array [] means targeting all the channels. In POST request, if omitted, this field defaults to an empty array [] value. */
            channels: components["schemas"]["Channel"][];
            customer: components["schemas"]["Customer"];
            /** @description An ordered list of rules to be executed until the first applicable one applies a discount successfully and the rest will be skipped. */
            rules: components["schemas"]["Rule"][];
            /** @description A read-only count of the times this rule has been used by customers. A rule is considered to be used when a customer successfully checks out with a rule that has applied a discount to their cart. */
            current_uses: number;
            /** @description The maximum number of times this discount can be used by customers. */
            max_uses?: number | null;
            /** @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid. */
            status: components["schemas"]["SavedAutomaticPromotionStatus"];
            /** @description The date and time when this rule will become active. It must be earlier than `2038-01-19T03:14:07+00:00`, otherwise the request returns a `422` error. */
            start_date: string;
            /** @description The date and time when this rule will expire. If this property is left null, the promotion never expires. A value later than `2038-01-19T03:14:07+00:00` is saved as `2038-01-19T03:14:07+00:00`. */
            end_date?: string | null;
            /** @description Boolean value that specifies whether to stop evaluating promotions down the priority list when the promotion is applied successfully. */
            stop: boolean;
            /**
             * @description Boolean value that specifies whether this promotion can be used with other promotions. When set to false, only apply this promotion if there are no discounts applied already, and stop executing other promotions if this promotion applies successfully.
             * @default true
             */
            can_be_used_with_other_promotions: boolean;
            /** @description The ISO-4217-based transactional currency code to which the promotion applies OR * for all currencies. */
            currency_code: string;
            /** @description Notifications to display on the storefront based on the result of the evaluation for promotion eligibility. */
            notifications: components["schemas"]["Notification"][];
            shipping_address?: components["schemas"]["AddressMatcher"] | null;
            schedule?: components["schemas"]["AvailabilityByWeekDay"] | null;
            /**
             * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
             *
             *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
             */
            promotion_category?: components["schemas"]["SavedAutomaticPromotionPromotionCategory"];
            /**
             * @description Whether this promotion is a featured promotion. Featured promotion callouts are displayed to shoppers on storefront products and are evaluated at the highest priority within their category.
             *
             *     A store can have a maximum of **5** featured promotions at any time. Featured promotions have specific constraints:
             *     - Must be an `AUTOMATIC` promotion (`redemption_type` must be `AUTOMATIC`).
             *     - Must allow stacking with other promotions (`can_be_used_with_other_promotions` must be `true`).
             *     - Must not stop evaluation of other promotions (`stop` must be `false`).
             *     - Must not have usage limits (`max_uses` must be `0` or unset).
             *     - Must not target specific shipping countries (`shipping_address` must be null or empty).
             *     - Must not target customer segments (`customer.segments` must be null or empty).
             *     - Must not use logical operators (and/or/not) in conditions.
             *     - Must not target product options or product custom fields in conditions or actions.
             *     - Must not exclude items on sale in actions.
             *     - Must not set `exclude_items_on_sale` to `true` in a `combo` condition.
             *     - Must contain conditions or actions that target products (brands, categories, products, or variants).
             *
             *     When `is_featured_promotion` is included in the request, `featured_promotion_callout_message` must also be provided, and vice versa.
             *
             *     **Priority behavior:** When a promotion is featured, it is automatically placed at the highest priority position among automatic promotions in its category (CART or SHIPPING). Featured promotions always evaluate before non-featured automatic promotions. When a promotion is un-featured, it moves to the bottom of the featured band and becomes a regular automatic promotion in the priority list.
             * @default false
             */
            is_featured_promotion: boolean;
            /**
             * @description A short customer-facing message displayed alongside the targeted products in storefront. This message highlights the promotion to shoppers.
             *
             *     Validation rules:
             *     - Must be included in the request whenever `is_featured_promotion` is also included, and vice versa.
             *     - Required and must not be empty when `is_featured_promotion` is `true`.
             *     - Must be empty or omitted when `is_featured_promotion` is `false`.
             *     - Maximum length is **80** characters.
             */
            featured_promotion_callout_message: string;
            created_from: components["schemas"]["CreatedFrom"];
        };
        /**
         * SavedCouponPromotionRedemptionType
         * @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`.
         * @enum {string}
         */
        SavedCouponPromotionRedemptionType: "COUPON";
        /**
         * SavedCouponPromotionStatus
         * @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid.
         * @enum {string}
         */
        SavedCouponPromotionStatus: "ENABLED" | "DISABLED" | "INVALID";
        /**
         * SavedCouponPromotionPromotionCategory
         * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
         *
         *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
         * @enum {string}
         */
        SavedCouponPromotionPromotionCategory: "cart" | "shipping";
        /** SavedCouponPromotionMultipleCodes */
        SavedCouponPromotionMultipleCodes: {
            /** @default false */
            has_multiple_codes?: boolean;
        };
        /**
         * SavedCouponPromotionCouponType
         * @description The type of the coupon promotion, whether it will have single or multiple codes.
         * @enum {string}
         */
        SavedCouponPromotionCouponType: "SINGLE" | "BULK";
        /**
         * SavedCouponPromotion
         * @description **Coupon Promotion** A shopper must manually apply a *coupon promotion* to their cart.
         */
        SavedCouponPromotion: {
            /** @description An auto-generated unique identifier for the discount rule. */
            id: number;
            /** @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`. */
            redemption_type: components["schemas"]["SavedCouponPromotionRedemptionType"];
            /** @description An internal name for this rule that the merchant can refer to. */
            name: string;
            /** @description Customer-facing name for this rule, that the merchant want to display to customers. */
            display_name?: string;
            /** @description Channels that the promotion targets. Empty array [] means targeting all the channels. In POST request, if omitted, this field defaults to an empty array [] value. */
            channels: components["schemas"]["Channel"][];
            customer: components["schemas"]["Customer"];
            /** @description An ordered list of rules to be executed until the first applicable one applies a discount successfully and the rest will be skipped. */
            rules: components["schemas"]["Rule"][];
            /** @description A read-only count of the times this rule has been used by customers. A rule is considered to be used when a customer successfully checks out with a rule that has applied a discount to their cart. */
            current_uses: number;
            /** @description The maximum number of times this discount can be used by customers. */
            max_uses?: number | null;
            /** @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid. */
            status: components["schemas"]["SavedCouponPromotionStatus"];
            /** @description The date and time when this rule will become active. It must be earlier than `2038-01-19T03:14:07+00:00`, otherwise the request returns a `422` error. */
            start_date: string;
            /** @description The date and time when this rule will expire. If this property is left null, the promotion never expires. A value later than `2038-01-19T03:14:07+00:00` is saved as `2038-01-19T03:14:07+00:00`. */
            end_date?: string | null;
            /** @description Boolean value that specifies whether to stop evaluating promotions down the priority list when the promotion is applied successfully. */
            stop: boolean;
            /**
             * @description Boolean value that specifies whether this promotion can be used with other promotions. When set to false, only apply this promotion if there are no discounts applied already, and stop executing other promotions if this promotion applies successfully.
             * @default true
             */
            can_be_used_with_other_promotions: boolean;
            /** @description The ISO-4217-based transactional currency code to which the promotion applies OR * for all currencies. */
            currency_code: string;
            /** @description Notifications to display on the storefront based on the result of the evaluation for promotion eligibility. */
            notifications: components["schemas"]["Notification"][];
            shipping_address?: components["schemas"]["AddressMatcher"] | null;
            schedule?: components["schemas"]["AvailabilityByWeekDay"] | null;
            /**
             * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
             *
             *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
             */
            promotion_category?: components["schemas"]["SavedCouponPromotionPromotionCategory"];
            /**
             * @description Whether this promotion is a featured promotion. Featured promotion callouts are displayed to shoppers on storefront products and are evaluated at the highest priority within their category.
             *
             *     A store can have a maximum of **5** featured promotions at any time. Featured promotions have specific constraints:
             *     - Must be an `AUTOMATIC` promotion (`redemption_type` must be `AUTOMATIC`).
             *     - Must allow stacking with other promotions (`can_be_used_with_other_promotions` must be `true`).
             *     - Must not stop evaluation of other promotions (`stop` must be `false`).
             *     - Must not have usage limits (`max_uses` must be `0` or unset).
             *     - Must not target specific shipping countries (`shipping_address` must be null or empty).
             *     - Must not target customer segments (`customer.segments` must be null or empty).
             *     - Must not use logical operators (and/or/not) in conditions.
             *     - Must not target product options or product custom fields in conditions or actions.
             *     - Must not exclude items on sale in actions.
             *     - Must not set `exclude_items_on_sale` to `true` in a `combo` condition.
             *     - Must contain conditions or actions that target products (brands, categories, products, or variants).
             *
             *     When `is_featured_promotion` is included in the request, `featured_promotion_callout_message` must also be provided, and vice versa.
             *
             *     **Priority behavior:** When a promotion is featured, it is automatically placed at the highest priority position among automatic promotions in its category (CART or SHIPPING). Featured promotions always evaluate before non-featured automatic promotions. When a promotion is un-featured, it moves to the bottom of the featured band and becomes a regular automatic promotion in the priority list.
             * @default false
             */
            is_featured_promotion: boolean;
            /**
             * @description A short customer-facing message displayed alongside the targeted products in storefront. This message highlights the promotion to shoppers.
             *
             *     Validation rules:
             *     - Must be included in the request whenever `is_featured_promotion` is also included, and vice versa.
             *     - Required and must not be empty when `is_featured_promotion` is `true`.
             *     - Must be empty or omitted when `is_featured_promotion` is `false`.
             *     - Maximum length is **80** characters.
             */
            featured_promotion_callout_message: string;
            created_from: components["schemas"]["CreatedFrom"];
            codes?: components["schemas"]["CouponCode"];
            /**
             * @description This field only has effect when the `redemption_type` is `COUPON` and `can_be_used_with_other_promotions` is `false`:
             *     - When the property is set to `true`, the coupon will override the applied automatic promotions if it provides a greater discount.
             *     - When the property is set to `fasle`, the coupon will not be applied if automatic promotions are already applied.
             *
             *     Trying to set the value of this field to `true` when the `redemption_type` is not `COUPON`, or when `can_be_used_with_other_promotions` is `true` will yield a 422 error response.
             * @default false
             */
            coupon_overrides_automatic_when_offering_higher_discounts: boolean;
            multiple_codes?: components["schemas"]["SavedCouponPromotionMultipleCodes"];
            /** @description The type of the coupon promotion, whether it will have single or multiple codes. */
            coupon_type: components["schemas"]["SavedCouponPromotionCouponType"];
        };
        /** PromotionsGetResponsesContentApplicationJsonSchemaDataItems */
        PromotionsGetResponsesContentApplicationJsonSchemaDataItems: components["schemas"]["SavedAutomaticPromotion"] | components["schemas"]["SavedCouponPromotion"];
        /**
         * PaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        PaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * Pagination
         * @description Data about the response, including pagination and collection totals.
         */
        Pagination: {
            /** @description Total number of items in the result set. */
            total: number;
            /** @description Total number of items in the collection response. */
            count: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit of items per page parameter. */
            per_page: number;
            /** @description The page you are currently on within the collection. */
            current_page: number;
            /** @description The total number of pages in the collection. */
            total_pages: number;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links: components["schemas"]["PaginationLinks"];
        };
        /**
         * CollectionMeta
         * @description Contains data about the response including pagination and collection totals.
         */
        CollectionMeta: {
            pagination: components["schemas"]["Pagination"];
        };
        /** Promotions (Bulk)_getPromotions_Response_200 */
        Promotions__Bulk__getPromotions_Response_200: {
            data: components["schemas"]["PromotionsGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta: components["schemas"]["CollectionMeta"];
        };
        /** DeletePromotionsRequestUnprocessableEntityError */
        DeletePromotionsRequestUnprocessableEntityError: {
            errors?: components["schemas"]["BulkActionResponseError"][];
            meta?: components["schemas"]["BulkActionResponseMeta"];
        };
        /**
         * DraftCouponPromotionRedemptionType
         * @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`.
         * @enum {string}
         */
        DraftCouponPromotionRedemptionType: "COUPON";
        /**
         * DraftCouponPromotionStatus
         * @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid.
         * @enum {string}
         */
        DraftCouponPromotionStatus: "ENABLED" | "DISABLED" | "INVALID";
        /**
         * DraftCouponPromotionPromotionCategory
         * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
         *
         *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
         * @enum {string}
         */
        DraftCouponPromotionPromotionCategory: "cart" | "shipping";
        /**
         * DraftCouponPromotionCouponType
         * @description The type of the coupon promotion, whether it will have single or multiple codes, defaults to "SINGLE" if not provided.
         * @default SINGLE
         * @enum {string}
         */
        DraftCouponPromotionCouponType: "SINGLE" | "BULK";
        /**
         * DraftCouponPromotion
         * @description A draft **Coupon Promotion** to be created. A shopper must manually apply a *coupon promotion* to their cart.
         */
        DraftCouponPromotion: {
            /** @description An auto-generated unique identifier for the discount rule. */
            id?: number;
            /** @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`. */
            redemption_type: components["schemas"]["DraftCouponPromotionRedemptionType"];
            /** @description An internal name for this rule that the merchant can refer to. */
            name: string;
            /** @description Customer-facing name for this rule, that the merchant want to display to customers. */
            display_name?: string;
            /** @description Channels that the promotion targets. Empty array [] means targeting all the channels. In POST request, if omitted, this field defaults to an empty array [] value. */
            channels?: components["schemas"]["Channel"][];
            customer?: components["schemas"]["Customer"];
            /** @description An ordered list of rules to be executed until the first applicable one applies a discount successfully and the rest will be skipped. */
            rules: components["schemas"]["Rule"][];
            /** @description A read-only count of the times this rule has been used by customers. A rule is considered to be used when a customer successfully checks out with a rule that has applied a discount to their cart. */
            current_uses?: number;
            /** @description The maximum number of times this discount can be used by customers. */
            max_uses?: number;
            /** @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid. */
            status?: components["schemas"]["DraftCouponPromotionStatus"];
            /** @description The date and time when this rule will become active. It must be earlier than `2038-01-19T03:14:07+00:00`, otherwise the request returns a `422` error. */
            start_date?: string;
            /** @description The date and time when this rule will expire. If this property is left null, the promotion never expires. A value later than `2038-01-19T03:14:07+00:00` is saved as `2038-01-19T03:14:07+00:00`. */
            end_date?: string;
            /** @description Boolean value that specifies whether to stop evaluating promotions down the priority list when the promotion is applied successfully. */
            stop?: boolean;
            /**
             * @description Boolean value that specifies whether this promotion can be used with other promotions. When set to false, only apply this promotion if there are no discounts applied already, and stop executing other promotions if this promotion applies successfully.
             * @default true
             */
            can_be_used_with_other_promotions?: boolean;
            /** @description The ISO-4217-based transactional currency code to which the promotion applies OR * for all currencies. */
            currency_code?: string;
            /** @description Notifications to display on the storefront based on the result of the evaluation for promotion eligibility. */
            notifications?: components["schemas"]["Notification"][];
            shipping_address?: components["schemas"]["AddressMatcher"];
            schedule?: components["schemas"]["AvailabilityByWeekDay"];
            /**
             * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
             *
             *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
             */
            promotion_category?: components["schemas"]["DraftCouponPromotionPromotionCategory"];
            /**
             * @description Whether this promotion is a featured promotion. Featured promotion callouts are displayed to shoppers on storefront products and are evaluated at the highest priority within their category.
             *
             *     A store can have a maximum of **5** featured promotions at any time. Featured promotions have specific constraints:
             *     - Must be an `AUTOMATIC` promotion (`redemption_type` must be `AUTOMATIC`).
             *     - Must allow stacking with other promotions (`can_be_used_with_other_promotions` must be `true`).
             *     - Must not stop evaluation of other promotions (`stop` must be `false`).
             *     - Must not have usage limits (`max_uses` must be `0` or unset).
             *     - Must not target specific shipping countries (`shipping_address` must be null or empty).
             *     - Must not target customer segments (`customer.segments` must be null or empty).
             *     - Must not use logical operators (and/or/not) in conditions.
             *     - Must not target product options or product custom fields in conditions or actions.
             *     - Must not exclude items on sale in actions.
             *     - Must not set `exclude_items_on_sale` to `true` in a `combo` condition.
             *     - Must contain conditions or actions that target products (brands, categories, products, or variants).
             *
             *     When `is_featured_promotion` is included in the request, `featured_promotion_callout_message` must also be provided, and vice versa.
             *
             *     **Priority behavior:** When a promotion is featured, it is automatically placed at the highest priority position among automatic promotions in its category (CART or SHIPPING). Featured promotions always evaluate before non-featured automatic promotions. When a promotion is un-featured, it moves to the bottom of the featured band and becomes a regular automatic promotion in the priority list.
             * @default false
             */
            is_featured_promotion?: boolean;
            /**
             * @description A short customer-facing message displayed alongside the targeted products in storefront. This message highlights the promotion to shoppers.
             *
             *     Validation rules:
             *     - Must be included in the request whenever `is_featured_promotion` is also included, and vice versa.
             *     - Required and must not be empty when `is_featured_promotion` is `true`.
             *     - Must be empty or omitted when `is_featured_promotion` is `false`.
             *     - Maximum length is **80** characters.
             */
            featured_promotion_callout_message?: string;
            /**
             * @description This field only has effect when `can_be_used_with_other_promotions` is `false`:
             *     - When the property is set to `true`, the coupon will override the applied automatic promotions if it provides a greater discount.
             *     - When the property is set to `fasle`, the coupon will not be applied if automatic promotions are already applied.
             *     Trying to set the value of this field when `can_be_used_with_other_promotions` is `true` will yield a 422 error response.
             * @default false
             */
            coupon_overrides_automatic_when_offering_higher_discounts?: boolean;
            /**
             * @description The type of the coupon promotion, whether it will have single or multiple codes, defaults to "SINGLE" if not provided.
             * @default SINGLE
             */
            coupon_type?: components["schemas"]["DraftCouponPromotionCouponType"];
        };
        /**
         * DraftAutomaticPromotionRedemptionType
         * @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`.
         * @enum {string}
         */
        DraftAutomaticPromotionRedemptionType: "AUTOMATIC";
        /**
         * DraftAutomaticPromotionStatus
         * @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid.
         * @enum {string}
         */
        DraftAutomaticPromotionStatus: "ENABLED" | "DISABLED" | "INVALID";
        /**
         * DraftAutomaticPromotionPromotionCategory
         * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
         *
         *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
         * @enum {string}
         */
        DraftAutomaticPromotionPromotionCategory: "cart" | "shipping";
        /**
         * DraftAutomaticPromotion
         * @description A draft **Automatic Promotion** to be created. The store applies *automatic promotions* to a shopper’s cart once the promotion criteria are satisfied. The shopper cannot manually apply an *automatic promotion*.
         */
        DraftAutomaticPromotion: {
            /** @description An auto-generated unique identifier for the discount rule. */
            id?: number;
            /** @description The type of the promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`. */
            redemption_type: components["schemas"]["DraftAutomaticPromotionRedemptionType"];
            /** @description An internal name for this rule that the merchant can refer to. */
            name: string;
            /** @description Customer-facing name for this rule, that the merchant want to display to customers. */
            display_name?: string;
            /** @description Channels that the promotion targets. Empty array [] means targeting all the channels. In POST request, if omitted, this field defaults to an empty array [] value. */
            channels?: components["schemas"]["Channel"][];
            customer?: components["schemas"]["Customer"];
            /** @description An ordered list of rules to be executed until the first applicable one applies a discount successfully and the rest will be skipped. */
            rules: components["schemas"]["Rule"][];
            /** @description A read-only count of the times this rule has been used by customers. A rule is considered to be used when a customer successfully checks out with a rule that has applied a discount to their cart. */
            current_uses?: number;
            /** @description The maximum number of times this discount can be used by customers. */
            max_uses?: number;
            /** @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid. */
            status?: components["schemas"]["DraftAutomaticPromotionStatus"];
            /** @description The date and time when this rule will become active. It must be earlier than `2038-01-19T03:14:07+00:00`, otherwise the request returns a `422` error. */
            start_date?: string;
            /** @description The date and time when this rule will expire. If this property is left null, the promotion never expires. A value later than `2038-01-19T03:14:07+00:00` is saved as `2038-01-19T03:14:07+00:00`. */
            end_date?: string;
            /** @description Boolean value that specifies whether to stop evaluating promotions down the priority list when the promotion is applied successfully. */
            stop?: boolean;
            /**
             * @description Boolean value that specifies whether this promotion can be used with other promotions. When set to false, only apply this promotion if there are no discounts applied already, and stop executing other promotions if this promotion applies successfully.
             * @default true
             */
            can_be_used_with_other_promotions?: boolean;
            /** @description The ISO-4217-based transactional currency code to which the promotion applies OR * for all currencies. */
            currency_code?: string;
            /** @description Notifications to display on the storefront based on the result of the evaluation for promotion eligibility. */
            notifications?: components["schemas"]["Notification"][];
            shipping_address?: components["schemas"]["AddressMatcher"];
            schedule?: components["schemas"]["AvailabilityByWeekDay"];
            /**
             * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
             *
             *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
             */
            promotion_category?: components["schemas"]["DraftAutomaticPromotionPromotionCategory"];
            /**
             * @description Whether this promotion is a featured promotion. Featured promotion callouts are displayed to shoppers on storefront products and are evaluated at the highest priority within their category.
             *
             *     A store can have a maximum of **5** featured promotions at any time. Featured promotions have specific constraints:
             *     - Must be an `AUTOMATIC` promotion (`redemption_type` must be `AUTOMATIC`).
             *     - Must allow stacking with other promotions (`can_be_used_with_other_promotions` must be `true`).
             *     - Must not stop evaluation of other promotions (`stop` must be `false`).
             *     - Must not have usage limits (`max_uses` must be `0` or unset).
             *     - Must not target specific shipping countries (`shipping_address` must be null or empty).
             *     - Must not target customer segments (`customer.segments` must be null or empty).
             *     - Must not use logical operators (and/or/not) in conditions.
             *     - Must not target product options or product custom fields in conditions or actions.
             *     - Must not exclude items on sale in actions.
             *     - Must not set `exclude_items_on_sale` to `true` in a `combo` condition.
             *     - Must contain conditions or actions that target products (brands, categories, products, or variants).
             *
             *     When `is_featured_promotion` is included in the request, `featured_promotion_callout_message` must also be provided, and vice versa.
             *
             *     **Priority behavior:** When a promotion is featured, it is automatically placed at the highest priority position among automatic promotions in its category (CART or SHIPPING). Featured promotions always evaluate before non-featured automatic promotions. When a promotion is un-featured, it moves to the bottom of the featured band and becomes a regular automatic promotion in the priority list.
             * @default false
             */
            is_featured_promotion?: boolean;
            /**
             * @description A short customer-facing message displayed alongside the targeted products in storefront. This message highlights the promotion to shoppers.
             *
             *     Validation rules:
             *     - Must be included in the request whenever `is_featured_promotion` is also included, and vice versa.
             *     - Required and must not be empty when `is_featured_promotion` is `true`.
             *     - Must be empty or omitted when `is_featured_promotion` is `false`.
             *     - Maximum length is **80** characters.
             */
            featured_promotion_callout_message?: string;
        };
        /** Promotions (Single)_createPromotion_Request */
        Promotions__Single__createPromotion_Request: components["schemas"]["DraftCouponPromotion"] | components["schemas"]["DraftAutomaticPromotion"];
        /** PromotionsPostResponsesContentApplicationJsonSchemaData */
        PromotionsPostResponsesContentApplicationJsonSchemaData: components["schemas"]["SavedCouponPromotion"] | components["schemas"]["SavedAutomaticPromotion"];
        /**
         * PromotionsPostResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object, which may be used at a later time.
         */
        PromotionsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Promotions (Single)_createPromotion_Response_201 */
        Promotions__Single__createPromotion_Response_201: {
            data?: components["schemas"]["PromotionsPostResponsesContentApplicationJsonSchemaData"];
            /** @description Empty meta object, which may be used at a later time. */
            meta?: components["schemas"]["PromotionsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** PromotionsIdGetResponsesContentApplicationJsonSchemaData */
        PromotionsIdGetResponsesContentApplicationJsonSchemaData: components["schemas"]["SavedCouponPromotion"] | components["schemas"]["SavedAutomaticPromotion"];
        /**
         * PromotionsIdGetResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object, which may be used at a later time.
         */
        PromotionsIdGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Promotions (Single)_getPromotion_Response_200 */
        Promotions__Single__getPromotion_Response_200: {
            data?: components["schemas"]["PromotionsIdGetResponsesContentApplicationJsonSchemaData"];
            /** @description Empty meta object, which may be used at a later time. */
            meta?: components["schemas"]["PromotionsIdGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PatchCouponPromotionRedemptionType
         * @description A read-only field indicating the type of promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`.
         * @enum {string}
         */
        PatchCouponPromotionRedemptionType: "AUTOMATIC" | "COUPON";
        /**
         * PatchCouponPromotionStatus
         * @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid.
         * @enum {string}
         */
        PatchCouponPromotionStatus: "ENABLED" | "DISABLED" | "INVALID";
        /**
         * PatchCouponPromotionPromotionCategory
         * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
         *
         *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
         * @enum {string}
         */
        PatchCouponPromotionPromotionCategory: "cart" | "shipping";
        /**
         * PatchCouponPromotionCouponType
         * @description The type of the coupon promotion, whether it will have single or multiple codes.
         *
         *     Must be the same as existing value because changing coupon type is not supported. The field is there just for the ease of drafting PUT payload.
         * @enum {string}
         */
        PatchCouponPromotionCouponType: "SINGLE" | "BULK";
        /**
         * PatchCouponPromotion
         * @description A Partial **Coupon Promotion** that contains properties to patch.
         */
        PatchCouponPromotion: {
            /** @description An auto-generated unique identifier for the discount rule. */
            id?: number;
            /** @description A read-only field indicating the type of promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`. */
            redemption_type?: components["schemas"]["PatchCouponPromotionRedemptionType"];
            /** @description An internal name for this rule that the merchant can refer to. */
            name?: string;
            /** @description Customer-facing name for this rule, that the merchant want to display to customers. */
            display_name?: string;
            /** @description Channels that the promotion targets. Empty array [] means targeting all the channels. In POST request, if omitted, this field defaults to an empty array [] value. */
            channels?: components["schemas"]["Channel"][];
            customer?: components["schemas"]["Customer"];
            /** @description An ordered list of rules to be executed until the first applicable one applies a discount successfully and the rest will be skipped. */
            rules?: components["schemas"]["Rule"][];
            /** @description A read-only count of the times this rule has been used by customers. A rule is considered to be used when a customer successfully checks out with a rule that has applied a discount to their cart. */
            current_uses?: number;
            /** @description The maximum number of times this discount can be used by customers. */
            max_uses?: number;
            /** @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid. */
            status?: components["schemas"]["PatchCouponPromotionStatus"];
            /** @description The date and time when this rule will become active. It must be earlier than `2038-01-19T03:14:07+00:00`, otherwise the request returns a `422` error. */
            start_date?: string;
            /** @description The date and time when this rule will expire. If this property is left null, the promotion never expires. A value later than `2038-01-19T03:14:07+00:00` is saved as `2038-01-19T03:14:07+00:00`. */
            end_date?: string;
            /** @description Boolean value that specifies whether to stop evaluating promotions down the priority list when the promotion is applied successfully. */
            stop?: boolean;
            /**
             * @description Boolean value that specifies whether this promotion can be used with other promotions. When set to false, only apply this promotion if there are no discounts applied already, and stop executing other promotions if this promotion applies successfully.
             * @default true
             */
            can_be_used_with_other_promotions?: boolean;
            /** @description The ISO-4217-based transactional currency code to which the promotion applies OR * for all currencies. */
            currency_code?: string;
            /** @description Notifications to display on the storefront based on the result of the evaluation for promotion eligibility. */
            notifications?: components["schemas"]["Notification"][];
            shipping_address?: components["schemas"]["AddressMatcher"];
            schedule?: components["schemas"]["AvailabilityByWeekDay"];
            /**
             * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
             *
             *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
             */
            promotion_category?: components["schemas"]["PatchCouponPromotionPromotionCategory"];
            /**
             * @description Whether this promotion is a featured promotion. Featured promotion callouts are displayed to shoppers on storefront products and are evaluated at the highest priority within their category.
             *
             *     A store can have a maximum of **5** featured promotions at any time. Featured promotions have specific constraints:
             *     - Must be an `AUTOMATIC` promotion (`redemption_type` must be `AUTOMATIC`).
             *     - Must allow stacking with other promotions (`can_be_used_with_other_promotions` must be `true`).
             *     - Must not stop evaluation of other promotions (`stop` must be `false`).
             *     - Must not have usage limits (`max_uses` must be `0` or unset).
             *     - Must not target specific shipping countries (`shipping_address` must be null or empty).
             *     - Must not target customer segments (`customer.segments` must be null or empty).
             *     - Must not use logical operators (and/or/not) in conditions.
             *     - Must not target product options or product custom fields in conditions or actions.
             *     - Must not exclude items on sale in actions.
             *     - Must not set `exclude_items_on_sale` to `true` in a `combo` condition.
             *     - Must contain conditions or actions that target products (brands, categories, products, or variants).
             *
             *     When `is_featured_promotion` is included in the request, `featured_promotion_callout_message` must also be provided, and vice versa.
             *
             *     **Priority behavior:** When a promotion is featured, it is automatically placed at the highest priority position among automatic promotions in its category (CART or SHIPPING). Featured promotions always evaluate before non-featured automatic promotions. When a promotion is un-featured, it moves to the bottom of the featured band and becomes a regular automatic promotion in the priority list.
             * @default false
             */
            is_featured_promotion?: boolean;
            /**
             * @description A short customer-facing message displayed alongside the targeted products in storefront. This message highlights the promotion to shoppers.
             *
             *     Validation rules:
             *     - Must be included in the request whenever `is_featured_promotion` is also included, and vice versa.
             *     - Required and must not be empty when `is_featured_promotion` is `true`.
             *     - Must be empty or omitted when `is_featured_promotion` is `false`.
             *     - Maximum length is **80** characters.
             */
            featured_promotion_callout_message?: string;
            codes?: components["schemas"]["CouponCode"];
            /**
             * @description This field only has effect when `can_be_used_with_other_promotions` is `false`:
             *     - When the property is set to `true`, the coupon will override the applied automatic promotions if it provides a greater discount.
             *     - When the property is set to `fasle`, the coupon will not be applied if automatic promotions are already applied.
             *     Trying to set the value of this field to `true` when `can_be_used_with_other_promotions` is `true` will yield a 422 error response.
             * @default false
             */
            coupon_overrides_automatic_when_offering_higher_discounts?: boolean;
            /**
             * @description The type of the coupon promotion, whether it will have single or multiple codes.
             *
             *     Must be the same as existing value because changing coupon type is not supported. The field is there just for the ease of drafting PUT payload.
             */
            coupon_type?: components["schemas"]["PatchCouponPromotionCouponType"];
        };
        /**
         * PatchAutomaticPromotionRedemptionType
         * @description A read-only field indicating the type of promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`.
         * @enum {string}
         */
        PatchAutomaticPromotionRedemptionType: "AUTOMATIC" | "COUPON";
        /**
         * PatchAutomaticPromotionStatus
         * @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid.
         * @enum {string}
         */
        PatchAutomaticPromotionStatus: "ENABLED" | "DISABLED" | "INVALID";
        /**
         * PatchAutomaticPromotionPromotionCategory
         * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
         *
         *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
         * @enum {string}
         */
        PatchAutomaticPromotionPromotionCategory: "cart" | "shipping";
        /**
         * PatchAutomaticPromotion
         * @description A Partial **Automatic Promotion** that contains properties to patch.
         */
        PatchAutomaticPromotion: {
            /** @description An auto-generated unique identifier for the discount rule. */
            id?: number;
            /** @description A read-only field indicating the type of promotion. Promotions applied automatically have a value of `AUTOMATIC` whereas promotions requiring a coupon have a value of `COUPON`. */
            redemption_type?: components["schemas"]["PatchAutomaticPromotionRedemptionType"];
            /** @description An internal name for this rule that the merchant can refer to. */
            name?: string;
            /** @description Customer-facing name for this rule, that the merchant want to display to customers. */
            display_name?: string;
            /** @description Channels that the promotion targets. Empty array [] means targeting all the channels. In POST request, if omitted, this field defaults to an empty array [] value. */
            channels?: components["schemas"]["Channel"][];
            customer?: components["schemas"]["Customer"];
            /** @description An ordered list of rules to be executed until the first applicable one applies a discount successfully and the rest will be skipped. */
            rules?: components["schemas"]["Rule"][];
            /** @description A read-only count of the times this rule has been used by customers. A rule is considered to be used when a customer successfully checks out with a rule that has applied a discount to their cart. */
            current_uses?: number;
            /** @description The maximum number of times this discount can be used by customers. */
            max_uses?: number;
            /** @description Controls whether or not a discount rule can be used by customers. `INVALID` is a read-only status into which enabled discount rules may transition when they become invalid. */
            status?: components["schemas"]["PatchAutomaticPromotionStatus"];
            /** @description The date and time when this rule will become active. It must be earlier than `2038-01-19T03:14:07+00:00`, otherwise the request returns a `422` error. */
            start_date?: string;
            /** @description The date and time when this rule will expire. If this property is left null, the promotion never expires. A value later than `2038-01-19T03:14:07+00:00` is saved as `2038-01-19T03:14:07+00:00`. */
            end_date?: string;
            /** @description Boolean value that specifies whether to stop evaluating promotions down the priority list when the promotion is applied successfully. */
            stop?: boolean;
            /**
             * @description Boolean value that specifies whether this promotion can be used with other promotions. When set to false, only apply this promotion if there are no discounts applied already, and stop executing other promotions if this promotion applies successfully.
             * @default true
             */
            can_be_used_with_other_promotions?: boolean;
            /** @description The ISO-4217-based transactional currency code to which the promotion applies OR * for all currencies. */
            currency_code?: string;
            /** @description Notifications to display on the storefront based on the result of the evaluation for promotion eligibility. */
            notifications?: components["schemas"]["Notification"][];
            shipping_address?: components["schemas"]["AddressMatcher"];
            schedule?: components["schemas"]["AvailabilityByWeekDay"];
            /**
             * @description The category of the promotion, determined by the type of discount it applies. Promotions that discount shipping (excluding free shipping) are categorized as `shipping`; all other promotions are categorized as `cart`. This field is computed from the promotion's rules and is read-only.
             *
             *     Featured promotions are prioritized within their category — a featured `cart` promotion does not affect the priority of `shipping` promotions, and vice versa.
             */
            promotion_category?: components["schemas"]["PatchAutomaticPromotionPromotionCategory"];
            /**
             * @description Whether this promotion is a featured promotion. Featured promotion callouts are displayed to shoppers on storefront products and are evaluated at the highest priority within their category.
             *
             *     A store can have a maximum of **5** featured promotions at any time. Featured promotions have specific constraints:
             *     - Must be an `AUTOMATIC` promotion (`redemption_type` must be `AUTOMATIC`).
             *     - Must allow stacking with other promotions (`can_be_used_with_other_promotions` must be `true`).
             *     - Must not stop evaluation of other promotions (`stop` must be `false`).
             *     - Must not have usage limits (`max_uses` must be `0` or unset).
             *     - Must not target specific shipping countries (`shipping_address` must be null or empty).
             *     - Must not target customer segments (`customer.segments` must be null or empty).
             *     - Must not use logical operators (and/or/not) in conditions.
             *     - Must not target product options or product custom fields in conditions or actions.
             *     - Must not exclude items on sale in actions.
             *     - Must not set `exclude_items_on_sale` to `true` in a `combo` condition.
             *     - Must contain conditions or actions that target products (brands, categories, products, or variants).
             *
             *     When `is_featured_promotion` is included in the request, `featured_promotion_callout_message` must also be provided, and vice versa.
             *
             *     **Priority behavior:** When a promotion is featured, it is automatically placed at the highest priority position among automatic promotions in its category (CART or SHIPPING). Featured promotions always evaluate before non-featured automatic promotions. When a promotion is un-featured, it moves to the bottom of the featured band and becomes a regular automatic promotion in the priority list.
             * @default false
             */
            is_featured_promotion?: boolean;
            /**
             * @description A short customer-facing message displayed alongside the targeted products in storefront. This message highlights the promotion to shoppers.
             *
             *     Validation rules:
             *     - Must be included in the request whenever `is_featured_promotion` is also included, and vice versa.
             *     - Required and must not be empty when `is_featured_promotion` is `true`.
             *     - Must be empty or omitted when `is_featured_promotion` is `false`.
             *     - Maximum length is **80** characters.
             */
            featured_promotion_callout_message?: string;
        };
        /** Promotions (Single)_updatePromotion_Request */
        Promotions__Single__updatePromotion_Request: components["schemas"]["PatchCouponPromotion"] | components["schemas"]["PatchAutomaticPromotion"];
        /** PromotionsIdPutResponsesContentApplicationJsonSchemaData */
        PromotionsIdPutResponsesContentApplicationJsonSchemaData: components["schemas"]["SavedCouponPromotion"] | components["schemas"]["SavedAutomaticPromotion"];
        /**
         * PromotionsIdPutResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object, which may be used at a later time.
         */
        PromotionsIdPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Promotions (Single)_updatePromotion_Response_200 */
        Promotions__Single__updatePromotion_Response_200: {
            data?: components["schemas"]["PromotionsIdPutResponsesContentApplicationJsonSchemaData"];
            /** @description Empty meta object, which may be used at a later time. */
            meta?: components["schemas"]["PromotionsIdPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * PromotionsLatestTaskGetResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object, which may be used at a later time.
         */
        PromotionsLatestTaskGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Promotion Tasks_getLatestPromotionTask_Response_200 */
        Promotion_Tasks_getLatestPromotionTask_Response_200: {
            data?: components["schemas"]["PromotionTask"];
            /** @description Empty meta object, which may be used at a later time. */
            meta?: components["schemas"]["PromotionsLatestTaskGetResponsesContentApplicationJsonSchemaMeta"];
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
    couponCodesBulk_getPromotionCodes: {
        parameters: {
            query?: {
                /** @description A cursor that can be used for backwards pagination. Will fetch results before the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'after' query parameter. */
                before?: string;
                /** @description A cursor that can be used for forwards pagination. Will fetch results after the position corresponding to the cursor. Cannot be used with the 'page' query parameter. Cannot be used with the 'before' query parameter. */
                after?: string;
                /**
                 * @deprecated
                 * @description Query parameter that specifies the page number in a paginated list of resources. This field is deprecated and the 'before' and 'after' cursor parameters should be used instead.
                 */
                page?: number;
                /** @description Query parameter that limits the number of items displayed per page in a paginated list of resources. When none is specified a default value of 50 is used. */
                limit?: number;
                /** @description Filter items by `code`. */
                code?: string;
                /** @description Return only codes with a custom `valid_from` on or after this value. The value is a positive integer Unix timestamp. */
                "valid_from:min"?: number;
                /** @description Return only codes with a custom `valid_until` on or before this value. The value is a positive integer Unix timestamp. */
                "valid_until:max"?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the associated promotion. */
                promotion_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of coupon codes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Coupon_Codes__Bulk__getPromotionCodes_Response_200"];
                };
            };
        };
    };
    couponCodesSingle_createPromotionCode: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the associated promotion. */
                promotion_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description A unique code that can be used to manually apply a discount. Only letters, numbers, white spaces, underscores, and hyphens are allowed. */
                    code: string;
                    /** @description The maximum number of times you can use this coupon code. The default value is 0, which represents unlimited uses. The parent promotion's `max_uses` field overrides the coupon code's `max_uses` field. */
                    max_uses?: number;
                    /** @description The maximum number of times a specific customer can use this coupon code. The default value is 0, which represents unlimited uses. */
                    max_uses_per_customer?: number;
                };
            };
        };
        responses: {
            /** @description The requested coupon code. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Coupon_Codes__Single__createPromotionCode_Response_201"];
                };
            };
        };
    };
    couponCodesBulk_deleteCouponCodes: {
        parameters: {
            query: {
                /**
                 * @description A comma-separated list of promotions to filter or target with this operation.
                 *
                 *     Example: **?id:in=11,12,13,14**
                 */
                "id:in": number[];
                /** @description Filter items by `code`. */
                code?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the associated promotion. */
                promotion_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A 204 response. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The result of the bulk delete request. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteCouponCodesRequestUnprocessableEntityError"];
                };
            };
        };
    };
    couponCodesBulk_generatePromotionCodesBatch: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the associated promotion. */
                promotion_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The number of coupon codes to generate in each batch. The maximum value is 250. */
                    batch_size: number;
                    /** @description The maximum number of times each coupon code can be used. The default value is 1. The value 0 means unlimited usage. */
                    max_uses?: number;
                    /** @description The maximum number of times a specific customer can use each coupon code. The default value is 1. The value 0 means unlimited usage. */
                    max_uses_per_customer?: number;
                    /** @description The fixed text that will appear at the beginning of every generated coupon code. Only capital letters, numbers, underscores and hyphens are allowed. */
                    prefix?: string;
                    /** @description The fixed text that will appear at the end of every generated coupon code. Only capital letters, numbers, underscores and hyphens are allowed. */
                    suffix?: string;
                    /** @description An optional single character (_ or -) that will be placed between the prefix and the randomly generated code, and again between the randomly generated code and the suffix. It will only be applied if a valid prefix or suffix is present. */
                    delimiter?: string;
                    /** @description An optional array of single length string elements to exclude from the randomly generated part. Only capital letters and numbers are allowed. The default value is an empty array []. */
                    exclude_characters?: string[];
                    /** @description The length of the random string to be generated for each coupon code. The value must be between 6 and 16. The default length is 16. The total length of each generated coupon code is calculated as `:` code_length + length of prefix with delimiter + length of suffix with delimiter. The maximum total length of a coupon code is 50. */
                    code_length?: number;
                    /**
                     * @description Optional custom schedule applied to every code generated in the batch.
                     *     Omitted or `null` means the codes inherit the promotion's schedule.
                     */
                    schedule?: components["schemas"]["CouponCodeSchedule"] | null;
                };
            };
        };
        responses: {
            /** @description The result of the bulk coupon code request. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Coupon_Codes__Bulk__generatePromotionCodesBatch_Response_201"];
                };
            };
            /** @description Invalid request. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
            /** @description Forbidden. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse403"];
                };
            };
            /** @description Method not allowed. Bulk code generation is only supported for promotions with redemption_type of 'COUPON' and coupon_type of 'BULK'. */
            405: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse405"];
                };
            };
            /** @description The request payload is invalid. */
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
    couponCodesBulk_importPromotionCodes: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the associated promotion. */
                promotion_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description The `.csv` file of coupon codes to import.
                     */
                    importfile: Blob;
                };
            };
        };
        responses: {
            /**
             * @description The promotion task.
             *
             *     **Coupon code import tasks**
             *     * `completed` means the import created at least one code. It may not have processed every row. If the import stopped early, for example because the promotion was archived, `codes_created` plus `codes_failed` is less than `codes_total`.
             *     * `failed` means the import created no codes. `failure_reason` explains why.
             *     * An import that is still `queued` or `processing` more than 24 hours after it was created is treated as abandoned. Its `status` does not change, but a new import can start, including one with the same file.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Coupon_Codes__Bulk__importPromotionCodes_Response_200"];
                };
            };
            /** @description The promotion does not exist or has been deleted. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PromotionImportErrorResponse"];
                };
            };
            /** @description The request body is larger than 20 MB. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PromotionImportErrorResponse"];
                };
            };
            /** @description The import was rejected and no codes were created. When rows fail validation, `errors.rows` lists up to 20 invalid rows. Other failures return only a `title`. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PromotionImportErrorResponse"];
                };
            };
            /** @description Another coupon code import is already queued or processing for the store, and was created less than 24 hours ago. A plain-text 429 is returned instead when more than 3 import requests are in progress at the same time. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PromotionImportErrorResponse"];
                };
            };
            /** @description An internal error occurred while starting the import. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PromotionImportErrorResponse"];
                };
            };
        };
    };
    couponCodesBulk_reschedulePromotionCodes: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the associated promotion. */
                promotion_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The ids of the coupon codes to reschedule. All ids must exist and belong to the promotion. Limited to 250 ids per request. */
                    ids: number[];
                    /**
                     * @description The custom schedule to apply to the selected codes.
                     *     `null` resets the codes to inherit the promotion's schedule.
                     */
                    schedule: components["schemas"]["CouponCodeSchedule"] | null;
                };
            };
        };
        responses: {
            /** @description The coupon codes have the new schedule. The change applies to redemption immediately. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The promotion does not exist. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The server cannot process the request. Possible causes: the body is invalid, the window is outside the promotion schedule, one or more ids do not belong to the promotion, the promotion is not a bulk coupon promotion, or the promotion is archived. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    couponCodesSingle_getCouponCodeByCode: {
        parameters: {
            query: {
                /** @description Filter items by `code`. */
                code: string;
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
            /** @description A list of coupon codes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Coupon_Codes__Single__getCouponCodeByCode_Response_200"];
                };
            };
        };
    };
    couponCodesSingle_deleteCouponCodeByCode: {
        parameters: {
            query: {
                /** @description Filter items by `code`. */
                code: string;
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
            /** @description The deletion was successful or the resource does not exist. */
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
    couponCodesSingle_deleteCouponCode: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the associated promotion. */
                promotion_id: string;
                /** @description The ID of the coupon code to delete. */
                code_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The deletion was successful or the resource does not exist. */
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
    promotionsBulk_getPromotions: {
        parameters: {
            query?: {
                /** @description Filter items by `id`. */
                id?: number;
                /** @description Filter items by `name`. */
                name?: string;
                /** @description Filter items by `code`. */
                code?: string;
                /** @description Filter items by `currency_code`. */
                currency_code?: string;
                /** @description Filter items by `redemption type` */
                redemption_type?: components["schemas"]["PromotionsGetParametersRedemptionType"];
                /** @description Filter items by `status`. */
                status?: string;
                /** @description Query parameter that specifies the page number in a paginated list of resources. */
                page?: number;
                /** @description Query parameter that limits the number of items displayed per page in a paginated list of resources. When none is specified a default value of 50 is used. */
                limit?: number;
                /** @description Query parameter that specifies the field name to sort by. The default value is *id*. */
                sort?: components["schemas"]["PromotionsGetParametersSort"];
                /** @description Query parameter that specifies the sorting direction. The default value is *asc*. */
                direction?: components["schemas"]["PromotionsGetParametersDirection"];
                /** @description Filter promotions that target those `channel IDs`.  Example: **?channels=1,2**. Note: promotions that target all the channels are included in the filtering result. */
                channels?: number[];
                /** @description Filter promotions by featured status. Valid values: `true`, `false`. */
                is_featured?: boolean;
                /** @description Filter items by both name or code. */
                query?: string;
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
            /** @description A list of promotions. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Promotions__Bulk__getPromotions_Response_200"];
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
    promotionsSingle_createPromotion: {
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
                "application/json": components["schemas"]["Promotions__Single__createPromotion_Request"];
            };
        };
        responses: {
            /** @description The requested promotion. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Promotions__Single__createPromotion_Response_201"];
                };
            };
            /** @description The request payload was invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
            /** @description The request payload was invalid. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse403"];
                };
            };
            /** @description The request payload was invalid. */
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
    promotionsBulk_deletePromotions: {
        parameters: {
            query: {
                /**
                 * @description A comma-separated list of promotions to filter or target with this operation.
                 *
                 *     Example: **?id:in=11,12,13,14**
                 */
                "id:in": number[];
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
            /** @description A 204 response. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The result of the bulk delete request. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeletePromotionsRequestUnprocessableEntityError"];
                };
            };
        };
    };
    promotionsBulk_archivePromotions: {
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
                "application/json": number[];
            };
        };
        responses: {
            /** @description The promotions were archived successfully. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The request body was empty or contained a non-positive integer. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description An internal error occurred while archiving the promotions. */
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
    promotionsBulk_unarchivePromotions: {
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
                "application/json": number[];
            };
        };
        responses: {
            /** @description The promotions were unarchived successfully. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The request body was empty or contained a non-positive integer. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description An internal error occurred while unarchiving the promotions. */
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
    promotionsSingle_getPromotion: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the promotion in question. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested promotion. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Promotions__Single__getPromotion_Response_200"];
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
    promotionsSingle_updatePromotion: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the promotion in question. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Promotions__Single__updatePromotion_Request"];
            };
        };
        responses: {
            /** @description The requested promotion. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Promotions__Single__updatePromotion_Response_200"];
                };
            };
            /** @description The requested resource could not be found. */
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
    promotionsSingle_deletePromotion: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the promotion in question. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The deletion was successful or the specified resource does not exist. */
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
    promotionTasks_getLatestPromotionTask: {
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
            /**
             * @description The promotion task.
             *
             *     **Coupon code import tasks**
             *     * `completed` means the import created at least one code. It may not have processed every row. If the import stopped early, for example because the promotion was archived, `codes_created` plus `codes_failed` is less than `codes_total`.
             *     * `failed` means the import created no codes. `failure_reason` explains why.
             *     * An import that is still `queued` or `processing` more than 24 hours after it was created is treated as abandoned. Its `status` does not change, but a new import can start, including one with the same file.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Promotion_Tasks_getLatestPromotionTask_Response_200"];
                };
            };
            /** @description An internal error occurred while reading the promotion task. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PromotionImportErrorResponse"];
                };
            };
        };
    };
}
