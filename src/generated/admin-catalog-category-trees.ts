// Generated from https://docs.bigcommerce.com/openapi/admin-catalog-category-trees.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/catalog/trees": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Category Trees
         * @description Returns a list of category trees.
         */
        get: operations["categoryTrees_getCategoryTrees"];
        /**
         * Upsert Category Trees
         * @description Upserts category trees.
         *
         *     This single endpoint updates and creates category trees. If a tree object contains an ID, it is processed as an update operation using that ID. If you do not provide an ID, a new tree is created. The category tree `name` field is required to create trees, but is not required on the update.
         *
         *     **Usage Notes**
         *     * Channel ID in the `channels` field is required to create a category tree. You can only assign a category tree to one channel.
         *     * The `channels` field must be absent when updating a category tree. This field is currently unsupported during a category tree update.
         */
        put: operations["categoryTrees_upsertCategoryTrees"];
        post?: never;
        /**
         * Delete Category Trees
         * @description Deletes category trees. A filter must be supplied with the endpoint.
         */
        delete: operations["categoryTrees_deleteCategoryTrees"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/trees/{tree_id}/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Category Tree
         * @description Returns a category tree.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 1 concurrent request.
         */
        get: operations["categoryTrees_getCategoryTree"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/trees/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Categories
         * @description Returns a list of categories.
         *
         *     To get a specific category in a tree, provide a category ID.
         */
        get: operations["categories_getAllCategories"];
        /**
         * Update Categories
         * @description Updates existing categories.
         *
         *     To update a specific category in a tree, provide a `category id`.
         *
         *     The `url` property is optional, but if included, its path must be unique per channel and category. If the path is not unique, the category will still be created but the URL will not — the response returns a multi-status to indicate the partial success.
         */
        put: operations["categories_updateCategories"];
        /**
         * Create Categories
         * @description Creates new categories.
         *
         *     Limits:
         *     - 16,000 categories per store limit.
         *     - 1,000 categories per product limit.
         *     - 50 characters category name length.
         *     - 8 levels of child categories depth limit.
         *     - 65,535 characters category description length limit.
         *
         *     Creating a category requires:
         *      - `name`
         *      - `tree_id` or `parent_id`
         *      - The `url` property is optional, but if included, its path must be unique per channel and category. If the path is not unique, the category will still be created but the URL will not — the response returns a multi-status to indicate the partial success.
         */
        post: operations["categories_createCategories"];
        /**
         * Delete Categories
         * @description Deletes categories.
         *
         *     To delete a specific category in a tree, provide a category ID.
         */
        delete: operations["categories_deleteTreeCategories"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** Tree */
        Tree: {
            id?: number;
            name?: string;
            channels?: number[];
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
        /** CategoryTreeList */
        CategoryTreeList: {
            data?: components["schemas"]["Tree"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /** GeneralError */
        GeneralError: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describes the particular error. */
            title: string;
            type: string;
            /** @description The custom code of the error. */
            code?: number;
        };
        /** GeneralErrorWithErrorsErrors */
        GeneralErrorWithErrorsErrors: Record<string, unknown>;
        /** GeneralErrorWithErrors */
        GeneralErrorWithErrors: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describing the particular error. */
            title: string;
            type: string;
            errors: components["schemas"]["GeneralErrorWithErrorsErrors"];
        };
        /** MetaData */
        MetaData: {
            total?: number;
            success?: number;
            failed?: number;
        };
        /** GetCategoryTreesRequestUnprocessableEntityError */
        GetCategoryTreesRequestUnprocessableEntityError: {
            errors?: components["schemas"]["GeneralErrorWithErrors"];
            meta?: components["schemas"]["MetaData"];
        };
        /** CategoryTreeListRequest */
        CategoryTreeListRequest: components["schemas"]["Tree"][];
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /** CategoryTree */
        CategoryTree: {
            data?: components["schemas"]["Tree"][];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** beta4DetailedErrors */
        beta4DetailedErrors: Record<string, unknown>;
        /**
         * beta4ErrorResponse
         * @description Error payload for the BigCommerce API.
         */
        beta4ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["beta4DetailedErrors"];
        };
        /** DeleteCategoryTreesRequestUnprocessableEntityError */
        DeleteCategoryTreesRequestUnprocessableEntityError: {
            errors?: components["schemas"]["GeneralErrorWithErrors"];
            meta?: components["schemas"]["MetaData"];
        };
        /** CategoryNode */
        CategoryNode: {
            id?: number;
            parent_id?: number;
            depth?: number;
            path?: number[];
            name?: string;
            is_visible?: boolean;
            children?: components["schemas"]["CategoryNode"][];
            url?: string;
        };
        /** CategoryNodeTree */
        CategoryNodeTree: {
            data?: components["schemas"]["CategoryNode"][];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * name
         * @description The name displayed for the category. Name is unique with respect to the categoryʼs siblings.
         *     Required in a POST.
         */
        name: string;
        /**
         * category_id
         * @description Unique ID of the *Category*. Increments sequentially.
         */
        category_id: number;
        /**
         * category_uuid
         * Format: uuid
         * @description An additional unique identifier for the category. Read-Only.
         */
        category_uuid: string;
        /**
         * tree_id
         * @description The ID of the category tree. To create a top-level category, specify the `tree_id`. Otherwise, you can specify the `parent_id`.
         */
        tree_id: number;
        /**
         * parent_id
         * @description The unique numeric ID of the category parent. To create a top-level category, specify the `tree_id`. Otherwise, you can specify the `parent_id`. Required in a POST if creating a child category.
         */
        parent_id: number;
        /**
         * GetCategoriesDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        GetCategoriesDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /**
         * url
         * @description If not provided in POST request, the URL is autogenerated from the category name.
         */
        url: {
            path?: string;
            is_customized?: boolean;
        };
        /** GetCategories */
        GetCategories: {
            name?: components["schemas"]["name"];
            category_id?: components["schemas"]["category_id"];
            category_uuid?: components["schemas"]["category_uuid"];
            tree_id?: components["schemas"]["tree_id"];
            parent_id?: components["schemas"]["parent_id"];
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Number of views the category has on the storefront. */
            views?: number;
            /** @description Priority this category will be given when included in the menu and category pages. The lower the number, the closer to the top of the results the category will be. */
            sort_order?: number;
            /** @description Custom title for the category page. If not defined, the category name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the category page. If not defined, the storeʼs default keywords will be used. Must post as an array like: ["awesome","sauce"]. */
            meta_keywords?: string[];
            /** @description Custom meta description for the category page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /** @description A valid layout file. (Please refer to [this article](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/) on creating category files.) This field is writable only for stores with a Blueprint theme applied. */
            layout_file?: string;
            /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. Must be either a full-qualified URL or an empty string. */
            image_url?: string;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
            is_visible?: boolean;
            /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
            search_keywords?: string;
            /** @description Determines how the products are sorted on category page load. */
            default_product_sort?: components["schemas"]["GetCategoriesDefaultProductSort"];
            url?: components["schemas"]["url"];
        };
        /** MetaPaginationPaginationLinks */
        MetaPaginationPaginationLinks: {
            previous?: string;
            current?: string;
            next?: string;
        };
        /** MetaPaginationPagination */
        MetaPaginationPagination: {
            total?: number;
            count?: number;
            per_page?: number;
            current_page?: number;
            total_pages?: number;
            links?: components["schemas"]["MetaPaginationPaginationLinks"];
        };
        /** MetaPagination */
        MetaPagination: {
            pagination?: components["schemas"]["MetaPaginationPagination"];
        };
        /** CategoryList */
        CategoryList: {
            data?: components["schemas"]["GetCategories"][];
            meta?: components["schemas"]["MetaPagination"];
        };
        /** GetAllCategoriesRequestUnprocessableEntityError */
        GetAllCategoriesRequestUnprocessableEntityError: {
            errors?: components["schemas"]["GeneralErrorWithErrors"];
            meta?: components["schemas"]["MetaData"];
        };
        /**
         * CreateCategoriesItemsDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        CreateCategoriesItemsDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /** CreateCategoriesItems */
        CreateCategoriesItems: {
            name: components["schemas"]["name"];
            url?: components["schemas"]["url"];
            parent_id: components["schemas"]["parent_id"];
            tree_id: components["schemas"]["tree_id"];
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Number of views the category has on the storefront. */
            views?: number;
            /** @description Priority this category will be given when included in the menu and category pages. The lower the number, the closer to the top of the results the category will be. */
            sort_order?: number;
            /** @description Custom title for the category page. If not defined, the category name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the category page. If not defined, the storeʼs default keywords will be used. Must post as an array like: ["awesome","sauce"]. */
            meta_keywords?: string[];
            /** @description Custom meta description for the category page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /** @description A valid layout file. (Please refer to [this article](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/) on creating category files.) This field is writable only for stores with a Blueprint theme applied. */
            layout_file?: string;
            /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. Must be either a full-qualified URL or an empty string. */
            image_url?: string;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
            is_visible?: boolean;
            /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
            search_keywords?: string;
            /** @description Determines how the products are sorted on category page load. */
            default_product_sort?: components["schemas"]["CreateCategoriesItemsDefaultProductSort"];
        };
        /** CreateCategories */
        CreateCategories: components["schemas"]["CreateCategoriesItems"][];
        /** SuccessResponse */
        SuccessResponse: {
            data?: components["schemas"]["GetCategories"][];
            meta?: components["schemas"]["MetaData"];
        };
        /** ErrorBasic */
        ErrorBasic: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** ErrorRequest */
        ErrorRequest: {
            errors?: components["schemas"]["ErrorBasic"][];
        };
        /**
         * DetailedErrors
         * @description Each key-value pair describes a failure or partial success case.
         */
        DetailedErrors: Record<string, unknown>;
        /** MetaError */
        MetaError: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["DetailedErrors"];
        };
        /** ErrorResponse */
        ErrorResponse: {
            errors?: components["schemas"]["MetaError"];
            meta?: components["schemas"]["MetaData"];
        };
        /**
         * UpdateCategoriesItemsDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        UpdateCategoriesItemsDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /** UpdateCategoriesItems */
        UpdateCategoriesItems: {
            category_id: components["schemas"]["category_id"];
            name?: components["schemas"]["name"];
            tree_id?: components["schemas"]["tree_id"];
            parent_id?: components["schemas"]["parent_id"];
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Number of views the category has on the storefront. */
            views?: number;
            /** @description Priority this category will be given when included in the menu and category pages. The lower the number, the closer to the top of the results the category will be. */
            sort_order?: number;
            /** @description Custom title for the category page. If not defined, the category name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the category page. If not defined, the storeʼs default keywords will be used. Must post as an array like: ["awesome","sauce"]. */
            meta_keywords?: string[];
            /** @description Custom meta description for the category page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /** @description A valid layout file. (Please refer to [this article](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/) on creating category files.) This field is writable only for stores with a Blueprint theme applied. */
            layout_file?: string;
            /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. Must be either a full-qualified URL or an empty string. */
            image_url?: string;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
            is_visible?: boolean;
            /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
            search_keywords?: string;
            /** @description Determines how the products are sorted on category page load. */
            default_product_sort?: components["schemas"]["UpdateCategoriesItemsDefaultProductSort"];
            url?: components["schemas"]["url"];
        };
        /** UpdateCategories */
        UpdateCategories: components["schemas"]["UpdateCategoriesItems"][];
        /** SuccessNoContentResponse */
        SuccessNoContentResponse: {
            meta?: components["schemas"]["MetaData"];
        };
        /** DeleteTreeCategoriesRequestUnprocessableEntityError */
        DeleteTreeCategoriesRequestUnprocessableEntityError: {
            errors?: components["schemas"]["GeneralErrorWithErrors"];
            meta?: components["schemas"]["MetaData"];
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
    categoryTrees_getCategoryTrees: {
        parameters: {
            query?: {
                /** @description Filter by supplying a comma-separated list of category tree IDs. */
                "id:in"?: number[];
                /** @description Filter by supplying a comma-separated list of channel IDs. */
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
            /** @description List of category trees. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryTreeList"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description An error response with additional detail about what went wrong. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetCategoryTreesRequestUnprocessableEntityError"];
                };
            };
        };
    };
    categoryTrees_upsertCategoryTrees: {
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
                "application/json": components["schemas"]["CategoryTreeListRequest"];
            };
        };
        responses: {
            /** @description Created a category tree. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryTree"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description The Channel was not valid. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["beta4ErrorResponse"];
                };
            };
        };
    };
    categoryTrees_deleteCategoryTrees: {
        parameters: {
            query?: {
                /** @description Filter by supplying a comma-separated list of category tree IDs. */
                "id:in"?: number[];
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
            /** @description Deleted */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description An error response with additional detail about what went wrong. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteCategoryTreesRequestUnprocessableEntityError"];
                };
            };
        };
    };
    categoryTrees_getCategoryTree: {
        parameters: {
            query?: {
                /** @description Max depth for a tree of categories. */
                depth?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the category tree. */
                tree_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Categories tree */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryNodeTree"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description The tree was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["beta4ErrorResponse"];
                };
            };
        };
    };
    categories_getAllCategories: {
        parameters: {
            query?: {
                /** @description Filter using a comma-separated list of one or more category UUIDs. To use category IDs, use the `category_id:in` parameter. */
                "category_uuid:in"?: string[];
                /** @description Filter using a comma-separated list to exclude one or more category UUIDs. To exclude using category IDs, use the `category_id:not_in` parameter. */
                "category_uuid:not_in"?: string[];
                /** @description Filter using a comma-separated list of one or more category IDs. To use category UUIDs, use the `category_uuid:in` parameter. */
                "category_id:in"?: number[];
                /** @description Filter using a comma-separated list to exclude one or more category IDs. To exclude using category UUIDs, use the `category_uuid:not_in` parameter. */
                "category_id:not_in"?: number[];
                /** @description Filter using a comma-separated list of one or more category tree IDs. */
                "tree_id:in"?: number[];
                /** @description Filter using a comma-separated list to exclude one or more category tree IDs. */
                "tree_id:not_in"?: number[];
                /** @description Filter results to those whose parent ID is in this list. */
                "parent_id:in"?: number[];
                /** @description Filter results to those whose parent ID is not in this list. */
                "parent_id:not_in"?: number[];
                /** @description Filter items by page_title. */
                page_title?: string;
                /** @description Filter items by substring in the page title property. `page_title:like=oil` returns both `Soil and mulch` and `Oil pastels`. */
                "page_title:like"?: string;
                /** @description Filter items by name. */
                name?: string;
                /** @description Filter items by substring in the name property. `name:like=stick` returns both `Stickers` and `Lipstick colors`. */
                "name:like"?: string;
                /** @description Filter items by keywords found in the `name`, `description`, or `sku` fields, or in the brand name. */
                keyword?: string;
                /** @description Filter items based on whether the product is currently visible on the storefront. */
                is_visible?: boolean;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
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
            /** @description List of categories. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryList"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description An error response with additional detail about what went wrong. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetAllCategoriesRequestUnprocessableEntityError"];
                };
            };
        };
    };
    categories_updateCategories: {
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
                "application/json": components["schemas"]["UpdateCategories"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuccessNoContentResponse"];
                };
            };
            /** @description Bad request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorRequest"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description The Category was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    categories_createCategories: {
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
                "application/json": components["schemas"]["CreateCategories"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuccessResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorRequest"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description The Category was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    categories_deleteTreeCategories: {
        parameters: {
            query?: {
                /** @description Filter using a comma-separated list of one or more category UUIDs. To use category IDs, use the `category_id:in` parameter. */
                "category_uuid:in"?: string[];
                /** @description Filter using a comma-separated list of one or more category IDs. To use category UUIDs, use the `category_uuid:in` parameter. */
                "category_id:in"?: number[];
                /** @description Filter using a comma-separated list of one or more category tree IDs. */
                "tree_id:in"?: number[];
                /** @description Filter results to those whose parent ID is in this list. */
                "parent_id:in"?: number[];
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
            /** @description Categories are deleted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuccessNoContentResponse"];
                };
            };
            /** @description Bad request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorRequest"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description An error response with additional detail about what went wrong. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteTreeCategoriesRequestUnprocessableEntityError"];
                };
            };
        };
    };
}
