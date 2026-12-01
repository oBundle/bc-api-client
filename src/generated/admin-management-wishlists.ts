// Generated from https://docs.bigcommerce.com/openapi/admin-management-wishlists.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/wishlists": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Wishlists
         * @description Returns a list of wishlists. Optional filter parameters can be passed in.
         */
        get: operations["wishlists_getWishlists"];
        put?: never;
        /**
         * Create Wishlist
         * @description Creates a wishlist and wishlist item. More than one item can be added in the POST.
         *
         *     **Required Fields**
         *     * name
         *     * customer_id
         */
        post: operations["wishlists_createWishlist"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/wishlists/{wishlist_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Wishlist
         * @description Returns a single wishlist.
         */
        get: operations["wishlists_getWishlist"];
        /**
         * Update Wishlist
         * @description Updates a wishlist.
         *
         *     Use this endpoint to update existing wishlist items, change the wishlistʼs name and whether the wishlist is available publicly. To add or delete a wishlist item, see [Wishlist Items](/developer/api-reference/rest/admin/management/wishlists/wishlists-items).
         */
        put: operations["wishlists_updateWishlist"];
        post?: never;
        /**
         * Delete Wishlist
         * @description Deletes a wishlist.
         */
        delete: operations["wishlists_deleteWishlist"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/wishlists/{wishlist_id}/items/{item_id}": {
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
         * Delete Wishlist Item
         * @description Deletes a wishlist item.
         */
        delete: operations["wishlistsItems_deleteWishlistItem"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/wishlists/{wishlist_id}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add Wishlist Item
         * @description Adds a wishlist item. More than one item can be added at a time.
         */
        post: operations["wishlistsItems_addWishlistItem"];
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
        /** wishlistItem_Full */
        wishlistItem_Full: {
            /** @description The ID of the item. */
            id?: number;
            /** @description The ID of the product. */
            product_id?: number;
            /** @description The variant ID of the product. */
            variant_id?: number;
        };
        /** wishlist_Full */
        wishlist_Full: {
            /** @description Wishlist ID, provided after creating a wishlist with a POST. */
            id?: number;
            /** @description The ID the customer to which the wishlist belongs. */
            customer_id?: number;
            /** @description The name of the wishlist. */
            name?: string;
            /** @description Whether the wishlist is available to the public. */
            is_public?: boolean;
            /**
             * Format: uuid
             * @description The token of the wishlist. This is created internally within BigCommerce. The wishlist ID is to be used for external apps. Read-Only.
             */
            token?: string;
            /** @description Array of wishlist items. */
            items?: components["schemas"]["wishlistItem_Full"][];
        };
        /**
         * pagination
         * @description Data about the response, including pagination and collection totals.
         */
        pagination: {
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
        /** metaCollection */
        metaCollection: {
            pagination?: components["schemas"]["pagination"];
        };
        /** Wishlists_getWishlists_Response_200 */
        Wishlists_getWishlists_Response_200: {
            data?: components["schemas"]["wishlist_Full"][];
            meta?: components["schemas"]["metaCollection"];
        };
        /** GetWishlistsRequestUnauthorizedError */
        GetWishlistsRequestUnauthorizedError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** GetWishlistsRequestInternalServerError */
        GetWishlistsRequestInternalServerError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** WishlistPostItemsItems */
        WishlistPostItemsItems: {
            /** @description The ID of the product. */
            product_id?: number;
            /** @description The variant ID of the product. */
            variant_id?: number;
        };
        /** wishlist_Post */
        wishlist_Post: {
            /** @description The customer id. */
            customer_id: number;
            /** @description Whether the wishlist is available to the public. */
            is_public?: boolean;
            /** @description The title of the wishlist. */
            name?: string;
            /** @description Array of wishlist items. */
            items?: components["schemas"]["WishlistPostItemsItems"][];
        };
        /**
         * WishlistsPostResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        WishlistsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Wishlists_createWishlist_Response_201 */
        Wishlists_createWishlist_Response_201: {
            data?: components["schemas"]["wishlist_Full"];
            /** @description Response metadata. */
            meta?: components["schemas"]["WishlistsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** CreateWishlistRequestUnauthorizedError */
        CreateWishlistRequestUnauthorizedError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** CreateWishlistRequestInternalServerError */
        CreateWishlistRequestInternalServerError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /**
         * WishlistsWishlistIdGetResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        WishlistsWishlistIdGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Wishlists_getWishlist_Response_200 */
        Wishlists_getWishlist_Response_200: {
            data?: components["schemas"]["wishlist_Full"];
            /** @description Response metadata. */
            meta?: components["schemas"]["WishlistsWishlistIdGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** GetWishlistRequestUnauthorizedError */
        GetWishlistRequestUnauthorizedError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** GetWishlistRequestNotFoundError */
        GetWishlistRequestNotFoundError: Record<string, unknown>;
        /** GetWishlistRequestInternalServerError */
        GetWishlistRequestInternalServerError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** WishlistPutItemsItems */
        WishlistPutItemsItems: {
            /** @description The ID of the item. */
            id?: number;
            /** @description The ID of the product. */
            product_id?: number;
            /** @description The variant ID of the product. */
            variant_id?: number;
        };
        /** wishlist_Put */
        wishlist_Put: {
            /** @description The customer ID. A read-only value. */
            customer_id: number;
            /** @description Whether the wishlist is available to the public. */
            is_public?: boolean;
            /** @description The title of the wishlist. */
            name?: string;
            /** @description Array of wishlist items. */
            items: components["schemas"]["WishlistPutItemsItems"][];
        };
        /**
         * WishlistsWishlistIdPutResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        WishlistsWishlistIdPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Wishlists_updateWishlist_Response_201 */
        Wishlists_updateWishlist_Response_201: {
            data?: components["schemas"]["wishlist_Full"];
            /** @description Response metadata. */
            meta?: components["schemas"]["WishlistsWishlistIdPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /** UpdateWishlistRequestUnauthorizedError */
        UpdateWishlistRequestUnauthorizedError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** UpdateWishlistRequestInternalServerError */
        UpdateWishlistRequestInternalServerError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** DeleteWishlistRequestUnauthorizedError */
        DeleteWishlistRequestUnauthorizedError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** DeleteWishlistRequestInternalServerError */
        DeleteWishlistRequestInternalServerError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /**
         * WishlistsWishlistIdItemsItemIdDeleteResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        WishlistsWishlistIdItemsItemIdDeleteResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Wishlists Items_deleteWishlistItem_Response_200 */
        Wishlists_Items_deleteWishlistItem_Response_200: {
            data?: components["schemas"]["wishlist_Full"];
            /** @description Response metadata. */
            meta?: components["schemas"]["WishlistsWishlistIdItemsItemIdDeleteResponsesContentApplicationJsonSchemaMeta"];
        };
        /** DeleteWishlistItemRequestUnauthorizedError */
        DeleteWishlistItemRequestUnauthorizedError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** DeleteWishlistItemRequestNotFoundError */
        DeleteWishlistItemRequestNotFoundError: Record<string, unknown>;
        /** DeleteWishlistItemRequestInternalServerError */
        DeleteWishlistItemRequestInternalServerError: {
            status?: number;
            title?: string;
            type?: string;
        };
        /** WishlistItemPostItemsItems */
        WishlistItemPostItemsItems: {
            product_id?: number;
            variant_id?: number;
        };
        /** wishlistItem_Post */
        wishlistItem_Post: {
            items?: components["schemas"]["WishlistItemPostItemsItems"][];
        };
        /**
         * WishlistsWishlistIdItemsPostResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        WishlistsWishlistIdItemsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Wishlists Items_addWishlistItem_Response_201 */
        Wishlists_Items_addWishlistItem_Response_201: {
            data?: components["schemas"]["wishlist_Full"];
            /** @description Response metadata. */
            meta?: components["schemas"]["WishlistsWishlistIdItemsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** AddWishlistItemRequestUnauthorizedError */
        AddWishlistItemRequestUnauthorizedError: {
            status?: number;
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
    wishlists_getWishlists: {
        parameters: {
            query?: {
                /** @description All wishlists relating to the customer. */
                customer_id?: number;
                /** @description The page number of results to return. 1 is the default and starts from record 0. Use in conjunction with the limit query parameter to request a specific set of records. */
                page?: number;
                /** @description The number of items to return per page. Default is 50 and maximum is 250. */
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
                    "application/json": components["schemas"]["Wishlists_getWishlists_Response_200"];
                };
            };
            /** @description Authentication information is missing or invalid. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetWishlistsRequestUnauthorizedError"];
                };
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetWishlistsRequestInternalServerError"];
                };
            };
        };
    };
    wishlists_createWishlist: {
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
                "application/json": components["schemas"]["wishlist_Post"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Wishlists_createWishlist_Response_201"];
                };
            };
            /** @description Authentication information is missing or invalid. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateWishlistRequestUnauthorizedError"];
                };
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateWishlistRequestInternalServerError"];
                };
            };
        };
    };
    wishlists_getWishlist: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Wishlist. */
                wishlist_id: number;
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
                    "application/json": components["schemas"]["Wishlists_getWishlist_Response_200"];
                };
            };
            /** @description Authentication information is missing or invalid. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetWishlistRequestUnauthorizedError"];
                };
            };
            /** @description Wishlist not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetWishlistRequestNotFoundError"];
                };
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetWishlistRequestInternalServerError"];
                };
            };
        };
    };
    wishlists_updateWishlist: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Wishlist. */
                wishlist_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["wishlist_Put"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Wishlists_updateWishlist_Response_201"];
                };
            };
            /** @description Authentication information is missing or invalid. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateWishlistRequestUnauthorizedError"];
                };
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateWishlistRequestInternalServerError"];
                };
            };
        };
    };
    wishlists_deleteWishlist: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Wishlist. */
                wishlist_id: number;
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
            /** @description Authentication information is missing or invalid. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteWishlistRequestUnauthorizedError"];
                };
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteWishlistRequestInternalServerError"];
                };
            };
        };
    };
    wishlistsItems_deleteWishlistItem: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Wishlist. */
                wishlist_id: number;
                /** @description The ID of the wishlist item. */
                item_id: number;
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
                    "application/json": components["schemas"]["Wishlists_Items_deleteWishlistItem_Response_200"];
                };
            };
            /** @description Authentication information is missing or invalid. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteWishlistItemRequestUnauthorizedError"];
                };
            };
            /** @description Wishlist not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteWishlistItemRequestNotFoundError"];
                };
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteWishlistItemRequestInternalServerError"];
                };
            };
        };
    };
    wishlistsItems_addWishlistItem: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Wishlist. */
                wishlist_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["wishlistItem_Post"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Wishlists_Items_addWishlistItem_Response_201"];
                };
            };
            /** @description Authentication information is missing or invalid. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AddWishlistItemRequestUnauthorizedError"];
                };
            };
        };
    };
}
