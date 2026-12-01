// Generated from https://docs.bigcommerce.com/openapi/admin-management-customer-segmentation.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/segments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Segments
         * @description Returns a paginated *Segments List*.
         */
        get: operations["segments_GetPaginatedSegmentsList"];
        /**
         * Update Segments
         * @description Updates *Segments*.
         *
         *      **Limits**
         *      * Limit of 10 concurrent requests.
         */
        put: operations["segments_PutSegmentObjects"];
        /**
         * Create Segments
         * @description Creates *Segments*.
         *
         *     **Limits**
         *     * Limit of 10 concurrent requests.
         *     * Max total segments allowed per store is 1000.
         */
        post: operations["segments_SegmentsPostRequest"];
        /**
         * Delete Segments
         * @description Deletes one or more *Segments* from a store. This will not delete any associated *Shopper Profiles*.
         */
        delete: operations["segments_DeleteStoreSegment"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/shopper-profiles/{shopperProfileId}/segments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Segments for Shopper Profile
         * @description Returns a paginated *Segments* list for a *Shopper Profile*.
         */
        get: operations["segmentsForAShopperProfile_GetListShopperProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/shopper-profiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Shopper Profiles
         * @description Returns a paginated *Shopper Profiles* list.
         */
        get: operations["shopperProfiles_GetShopperList"];
        put?: never;
        /**
         * Create Shopper Profiles
         * @description Creates a *Shopper Profile*.
         */
        post: operations["shopperProfiles_ShopperProfilesRequest"];
        /**
         * Delete Shopper Profiles
         * @description Deletes one or more *Shopper Profiles* from a store.
         */
        delete: operations["shopperProfiles_DeleteStoreShopperProfile"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/segments/{segmentId}/shopper-profiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Shopper Profiles in Segment
         * @description Returns a list of *Shopper Profiles* that are associated with a given *Segment*.
         *
         *     **NOTE**: The `modify` Customers OAuth scope is a requirement for this endpoint.
         */
        get: operations["shopperProfilesForASegment_GetSegmentProfiles"];
        put?: never;
        /**
         * Add Shopper Profiles to Segment
         * @description Add *Shopper Profiles* to a specific *Segment*.
         *
         *     **Limits**
         *     * Limit of *Shopper Profiles* per request is `50`.
         *     * Limit of 10 concurrent requests.
         */
        post: operations["shopperProfilesForASegment_PostShopperProfile"];
        /**
         * Remove Shopper Profiles from Segment
         * @description Remove one or more *Shopper Profiles* that are associated with a *Segment*. This operation only removes the association; it doesn't delete the *Shopper Profiles*.
         */
        delete: operations["shopperProfilesForASegment_DeleteShopperProfile"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** Segment */
        Segment: {
            /**
             * Format: uuid
             * @description The ID of the segment.
             */
            id?: string;
            /** @description The name of the segment. */
            name?: string;
            /** @description The description of the segment. */
            description?: string;
            /**
             * Format: date-time
             * @description The date of which the segment was created.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description The date of which the segment was updated.
             */
            updated_at?: string;
        };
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
         * @description Data about the response including pagination, and collection totals.
         */
        Pagination: {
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
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["PaginationLinks"];
        };
        /**
         * CollectionMeta
         * @description Data about the response including pagination, and collection totals.
         */
        CollectionMeta: {
            pagination?: components["schemas"]["Pagination"];
        };
        /**
         * SegmentCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        SegmentCollectionResponse: {
            data?: components["schemas"]["Segment"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /** SegmentPost */
        SegmentPost: {
            /** @description Name of the segment */
            name: string;
            /** @description Description of the segment */
            description?: string;
        };
        /**
         * SegmentsPostRequest
         * @description Request payload for the BigCommerce API.
         */
        SegmentsPostRequest: components["schemas"]["SegmentPost"][];
        /**
         * BatchResultMeta
         * @description The number of items (total, successes, failures) in a batch request.
         */
        BatchResultMeta: {
            /** @description The number of items in the batch request. */
            total?: number;
            /** @description The number of items that were processed successfully. */
            success?: number;
            /** @description The number of items that were not processed successfully. */
            failed?: number;
        };
        /**
         * SegmentsResponse
         * @description Response payload for the BigCommerce API.
         */
        SegmentsResponse: {
            data?: components["schemas"]["Segment"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /** SegmentsPostResponsesContentApplicationJsonSchemaDataItems */
        SegmentsPostResponsesContentApplicationJsonSchemaDataItems: Record<string, unknown>;
        /** SegmentsPostResponsesContentApplicationJsonSchemaErrorsItemsErrors */
        SegmentsPostResponsesContentApplicationJsonSchemaErrorsItemsErrors: Record<string, unknown>;
        /** SegmentsPostResponsesContentApplicationJsonSchemaErrorsItems */
        SegmentsPostResponsesContentApplicationJsonSchemaErrorsItems: {
            /** Format: double */
            status: number;
            title?: string;
            type?: string;
            errors?: components["schemas"]["SegmentsPostResponsesContentApplicationJsonSchemaErrorsItemsErrors"];
        };
        /** SegmentsPostResponsesContentApplicationJsonSchemaMeta */
        SegmentsPostResponsesContentApplicationJsonSchemaMeta: {
            /** Format: double */
            total?: number;
            /** Format: double */
            success?: number;
            /** Format: double */
            failed?: number;
        };
        /** SegmentsPostRequestRequestConflictError */
        SegmentsPostRequestRequestConflictError: {
            data: components["schemas"]["SegmentsPostResponsesContentApplicationJsonSchemaDataItems"][];
            errors: components["schemas"]["SegmentsPostResponsesContentApplicationJsonSchemaErrorsItems"][];
            meta: components["schemas"]["SegmentsPostResponsesContentApplicationJsonSchemaMeta"];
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
         * SegmentsWithErrorsResponse
         * @description A partial-success response returned when some items in the batch fail validation.
         */
        SegmentsWithErrorsResponse: {
            data?: components["schemas"]["Segment"][];
            meta?: components["schemas"]["BatchResultMeta"];
            errors?: components["schemas"]["ErrorResponse"][];
        };
        /** SegmentPut */
        SegmentPut: {
            /**
             * Format: uuid
             * @description ID of the segment.
             */
            id: string;
            /** @description Name of the segment. */
            name?: string;
            /** @description Description of the segment. */
            description?: string;
        };
        /**
         * SegmentsPutRequest
         * @description Request payload for the BigCommerce API.
         */
        SegmentsPutRequest: components["schemas"]["SegmentPut"][];
        /** SegmentsRemoveResponseDataItems */
        SegmentsRemoveResponseDataItems: Record<string, unknown>;
        /**
         * SegmentsRemoveResponse
         * @description The response payload returned when *Segments* are deleted.
         */
        SegmentsRemoveResponse: {
            /** @description Empty on success. */
            data?: components["schemas"]["SegmentsRemoveResponseDataItems"][];
            /** @description Empty on success. Populated when one or more *Segments* could not be deleted. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /** SegmentsRemoveWithErrorsResponseDataItems */
        SegmentsRemoveWithErrorsResponseDataItems: Record<string, unknown>;
        /**
         * SegmentsRemoveWithErrorsResponse
         * @description A partial-success response returned when some *Segments* cannot be deleted. The `errors` array is populated and `meta.failed` is greater than zero.
         */
        SegmentsRemoveWithErrorsResponse: {
            /** @description Empty on success. */
            data?: components["schemas"]["SegmentsRemoveWithErrorsResponseDataItems"][];
            /** @description Empty on success. Populated when one or more *Segments* could not be deleted. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /** ShopperProfile */
        ShopperProfile: {
            /**
             * Format: uuid
             * @description The ID of the *Shopper Profile*.
             */
            id?: string;
            /** @description The ID of the registered *Customer* associated with this *Shopper Profile*. */
            customer_id?: number;
            /**
             * Format: date-time
             * @description The date and time when the *Shopper Profile* was created.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description The date and time when the *Shopper Profile* was last updated.
             */
            updated_at?: string;
        };
        /**
         * ShopperProfilesCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        ShopperProfilesCollectionResponse: {
            data?: components["schemas"]["ShopperProfile"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /** ShopperProfilePost */
        ShopperProfilePost: {
            /**
             * Format: double
             * @description The ID of a registered Customer to associate with the new *Shopper Profile*.
             */
            customer_id?: number;
        };
        /**
         * ShopperProfilesPostRequest
         * @description Request payload for the BigCommerce API.
         */
        ShopperProfilesPostRequest: components["schemas"]["ShopperProfilePost"][];
        /**
         * ShopperProfilesResponse
         * @description Response payload for the BigCommerce API.
         */
        ShopperProfilesResponse: {
            data?: components["schemas"]["ShopperProfile"][];
            /** @description Empty on success. Populated when one or more *Shopper Profiles* fail validation. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /**
         * ShopperProfilesWithErrorsResponse
         * @description A partial-success response returned when some items in the batch fail validation. The `errors` array is populated and `meta.failed` is greater than zero.
         */
        ShopperProfilesWithErrorsResponse: {
            data?: components["schemas"]["ShopperProfile"][];
            /** @description Empty on success. Populated when one or more *Shopper Profiles* fail validation. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /** ShopperProfilesRemoveResponseDataItems */
        ShopperProfilesRemoveResponseDataItems: Record<string, unknown>;
        /**
         * ShopperProfilesRemoveResponse
         * @description The response payload returned when *Shopper Profiles* are removed.
         */
        ShopperProfilesRemoveResponse: {
            /** @description Empty on success. */
            data?: components["schemas"]["ShopperProfilesRemoveResponseDataItems"][];
            /** @description Empty on success. Populated when one or more *Shopper Profiles* could not be removed. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /** ShopperProfilesRemoveWithErrorsResponseDataItems */
        ShopperProfilesRemoveWithErrorsResponseDataItems: Record<string, unknown>;
        /**
         * ShopperProfilesRemoveWithErrorsResponse
         * @description A partial-success response returned when some *Shopper Profiles* cannot be removed. The `errors` array is populated and `meta.failed` is greater than zero.
         */
        ShopperProfilesRemoveWithErrorsResponse: {
            /** @description Empty on success. */
            data?: components["schemas"]["ShopperProfilesRemoveWithErrorsResponseDataItems"][];
            /** @description Empty on success. Populated when one or more *Shopper Profiles* could not be removed. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /** ShopperProfilesGetResponse */
        ShopperProfilesGetResponse: {
            data?: components["schemas"]["ShopperProfile"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /**
         * ShopperProfilesAddRequest
         * @description A list of *Shopper Profiles* to associate with the segment.
         */
        ShopperProfilesAddRequest: string[];
        /** ShopperProfilesAddResponse */
        ShopperProfilesAddResponse: {
            data?: components["schemas"]["ShopperProfile"][];
            /** @description Empty on success. Populated when one or more *Shopper Profiles* could not be added to the *Segment*. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
        };
        /** SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaDataItems */
        SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaDataItems: Record<string, unknown>;
        /** SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaErrorsItemsErrors */
        SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaErrorsItemsErrors: {
            0?: string;
        };
        /** SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaErrorsItems */
        SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaErrorsItems: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            errors?: components["schemas"]["SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaErrorsItemsErrors"];
        };
        /** SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaMeta */
        SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaMeta: {
            /** Format: double */
            total: number;
            /** Format: double */
            success: number;
            /** Format: double */
            failed: number;
        };
        /** PostShopperProfileRequestConflictError */
        PostShopperProfileRequestConflictError: {
            data: components["schemas"]["SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaDataItems"][];
            errors: components["schemas"]["SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaErrorsItems"][];
            meta: components["schemas"]["SegmentsSegmentIdShopperProfilesPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * ShopperProfilesAddWithErrorsResponse
         * @description A partial-success response returned when some *Shopper Profiles* cannot be added to the *Segment*. The `errors` array is populated and `meta.failed` is greater than zero.
         */
        ShopperProfilesAddWithErrorsResponse: {
            data?: components["schemas"]["ShopperProfile"][];
            /** @description Empty on success. Populated when one or more *Shopper Profiles* could not be added to the *Segment*. */
            errors?: components["schemas"]["ErrorResponse"][];
            meta?: components["schemas"]["BatchResultMeta"];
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
    segments_GetPaginatedSegmentsList: {
        parameters: {
            query?: {
                /** @description Page number. */
                page?: number;
                /** @description Items count per page. */
                limit?: number;
                /** @description Comma separated IDs. */
                "id:in"?: string[];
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
            /** @description A paginated array of *Segments* and collection metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentCollectionResponse"];
                };
            };
        };
    };
    segments_PutSegmentObjects: {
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
                "application/json": components["schemas"]["SegmentsPutRequest"];
            };
        };
        responses: {
            /** @description An array of created *Segments*. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentsResponse"];
                };
            };
            /** @description The *Segment* was not valid. This is the result of either missing required fields, or because of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentsWithErrorsResponse"];
                };
            };
        };
    };
    segments_SegmentsPostRequest: {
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
                "application/json": components["schemas"]["SegmentsPostRequest"];
            };
        };
        responses: {
            /** @description An array of created *Segments*. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentsResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentsPostRequestRequestConflictError"];
                };
            };
            /** @description The *Segment* was not valid. This is the result of either missing required fields, or because of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentsWithErrorsResponse"];
                };
            };
        };
    };
    segments_DeleteStoreSegment: {
        parameters: {
            query?: {
                /** @description Comma separated IDs. */
                "id:in"?: string[];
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
            /** @description The *Segments* were deleted successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentsRemoveResponse"];
                };
            };
            /** @description Unable to delete some or all *Segments* due to invalid request data. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentsRemoveWithErrorsResponse"];
                };
            };
        };
    };
    segmentsForAShopperProfile_GetListShopperProfile: {
        parameters: {
            query?: {
                /** @description Page number. */
                page?: number;
                /** @description Items count per page. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The *Shopper Profile* ID. */
                shopperProfileId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An array of *Segments* objects and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentCollectionResponse"];
                };
            };
        };
    };
    shopperProfiles_GetShopperList: {
        parameters: {
            query?: {
                /** @description Page number. */
                page?: number;
                /** @description Items count per page. */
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
            /** @description An array of *Shopper Profiles* objects and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesCollectionResponse"];
                };
            };
        };
    };
    shopperProfiles_ShopperProfilesRequest: {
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
                "application/json": components["schemas"]["ShopperProfilesPostRequest"];
            };
        };
        responses: {
            /** @description An array of created *Shopper Profiles*. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesResponse"];
                };
            };
            /** @description The *Shopper Profile* was not valid. This is the result of either missing required fields, or because of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesWithErrorsResponse"];
                };
            };
        };
    };
    shopperProfiles_DeleteStoreShopperProfile: {
        parameters: {
            query?: {
                /** @description Comma separated IDs. */
                "id:in"?: string[];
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
            /** @description The *Shopper Profiles* were removed successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesRemoveResponse"];
                };
            };
            /** @description Unable to remove some or all *Shopper Profiles* due to invalid request data. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesRemoveWithErrorsResponse"];
                };
            };
        };
    };
    shopperProfilesForASegment_GetSegmentProfiles: {
        parameters: {
            query?: {
                /** @description Page number. */
                page?: number;
                /** @description Items count per page. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The *Segment* ID. */
                segmentId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An array of *Shopper Profiles* objects and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesGetResponse"];
                };
            };
        };
    };
    shopperProfilesForASegment_PostShopperProfile: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The *Segment* ID. */
                segmentId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ShopperProfilesAddRequest"];
            };
        };
        responses: {
            /** @description An array of *Shopper Profiles* added to a *Segment*. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesAddResponse"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PostShopperProfileRequestConflictError"];
                };
            };
            /** @description Unable to add some or all *Shopper Profiles* to the *Segment* due to invalid request data. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesAddWithErrorsResponse"];
                };
            };
        };
    };
    shopperProfilesForASegment_DeleteShopperProfile: {
        parameters: {
            query?: {
                /** @description Comma separated IDs. */
                "id:in"?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The *Segment* ID. */
                segmentId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The *Shopper Profiles* were removed from the *Segment* successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesRemoveResponse"];
                };
            };
            /** @description Unable to remove some or all *Shopper Profiles* due to invalid request data. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShopperProfilesRemoveWithErrorsResponse"];
                };
            };
        };
    };
}
