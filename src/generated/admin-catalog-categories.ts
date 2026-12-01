// Generated from https://docs.bigcommerce.com/openapi/admin-catalog-categories.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/catalog/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Categories
         * @deprecated
         * @description When possible, use the [Catalog Trees - Get all categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/get-all-categories) endpoint instead.
         *
         *     Returns a list of *Categories*. Optional filter parameters can be passed in.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        get: operations["categories_getCategories"];
        put?: never;
        /**
         * Create Category
         * @deprecated
         * @description When possible, use the [Category Trees - Create categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/create-categories) endpoint instead.
         *
         *     Creates a *Category*.
         *
         *     Use this endpoint when an API only works with categories of a default BigCommerce storefront (`channel_id=1`).
         *
         *     Use the [Create categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/create-categories) endpoint when an API works with categories across different category trees that belong to different storefront channels.
         *
         *     **Required Fields**:
         *     - `parent_id`:
         *     	- To create a child category, set the `parent_id` to the parent category.
         *     	- To create a top level category, set the `parent_id` to `0`.
         *     - `name`
         *
         *     **Read-Only Fields**:
         *     - `id`
         *
         *     **Limits**:
         *     - 16,000 categories per store limit.
         *     - 1,000 categories per product limit.
         *     - 50 characters category name length.
         *     - 8 levels of child categories depth limit.
         *     - 65,535 characters category description length limit.
         */
        post: operations["categories_createCategory"];
        /**
         * Delete Categories
         * @deprecated
         * @description When possible, use the [Category Trees - Delete categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/delete-tree-categories) endpoint instead.
         *
         *     Deletes *Category* objects. At least one filter parameter is required to perform the `DELETE` operation.
         *
         *     **Usage Notes**
         *
         *     - Sending a `DELETE`request without specifying a filter parameter will result in a `422` error.
         *     - Sending a `DELETE` request for a category that contains products will result in a `422` error. Move products to a new category by sending a `PUT` request to the `/catalog/products/{product_id}` endpoint before deleting a category.
         */
        delete: operations["categories_deleteCategories"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/categories/{category_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Category
         * @deprecated
         * @description When possible, use the [Catalog Trees - Get all categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/get-all-categories) endpoint instead. You can provide a category identifier using query parameters to retrieve a single category.
         *
         *     Returns a single *Category*. Optional parameters can be passed in.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        get: operations["categories_getCategory"];
        /**
         * Update Category
         * @deprecated
         * @description When possible, use the [Catalog Trees - Update categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/update-categories) endpoint instead.
         *
         *     Updates a *Category*.
         *
         *     **Required Fields**
         *     * none
         *
         *     **Read-Only Fields**
         *     - id
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        put: operations["categories_updateCategory"];
        post?: never;
        /**
         * Delete Category
         * @deprecated
         * @description When possible, use the [Category Trees - Delete categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/delete-tree-categories) endpoint instead. You can provide a category identifier using query parameters to delete a single category.
         *
         *     Deletes a *Category*.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        delete: operations["categories_deleteCategory"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/categories/{category_id}/image": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Category Image
         * @description Create a *Category Image*.
         *
         *      **Required Fields**
         *     - image_file: Form posts are the only accepted upload option.
         *
         *     Only one image at a time can be created.
         *
         *     Supported file types are `JPEG/JPG`, `GIF`, `PNG` and `ICO`.
         *
         *     Limit image size to `8MB`.
         *     To update a *Category Image*, use the [Update categories](/developer/api-reference/rest/admin/catalog/category-trees/categories/update-categories) endpoint and an `image_url`.
         */
        post: operations["images_createCategoryImage"];
        /**
         * Delete Category Image
         * @description Deletes a *Category Image*.
         */
        delete: operations["images_deleteCategoryImage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/categories/{category_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Category Metafields
         * @description Returns a list of *Metafields* on a single *Category*. Optional filter parameters can be passed in.
         *
         *     To retrieve metafields for several categories in one request, use [List Multiple Category Metafields](/developer/api-reference/rest/admin/catalog/categories/batch-metafields/get-categories-metafields), which takes no `category_id` and accepts a `resource_id:in` filter.
         */
        get: operations["metafields_getCategoryMetafields"];
        put?: never;
        /**
         * Create Category Metafield
         * @description Creates a *Category Metafield*.
         *
         *     **Required Fields:**
         *     - permission_set
         *     - namespace
         *     - key
         *     - value
         *
         *     **Read-Only Fields**
         *     - id
         *
         *     **Note:** The maximum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID. For more information, see [Platform Limits (Help Center)](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        post: operations["metafields_createCategoryMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/categories/{category_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Category Metafield
         * @description Returns a single *Category Metafield*. Optional parameters can be passed in.
         */
        get: operations["metafields_getCategoryMetafield"];
        /**
         * Update Category Metafield
         * @description Updates a *Category Metafield*.
         *
         *     **Required Fields**
         *     * none
         *
         *     **Read-Only Fields**
         *     * id
         *     * These fields can only be modified by the app (API credentials) that created the metafield:
         *     	* namespace
         *     	* key
         *     	* permission_set
         *
         *     **Usage Notes**
         *     * Attempting to modify `namespace`, `key`, and `permission_set` fields using a client ID different from the one used to create those metafields will result in a 403 error message.
         */
        put: operations["metafields_updateCategoryMetafield"];
        post?: never;
        /**
         * Delete Category Metafield
         * @description Deletes a *Category Metafield*.
         */
        delete: operations["metafields_deleteCategoryMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/categories/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Multiple Category Metafields
         * @description Returns a list of category *Metafields* across categories. This endpoint takes no `category_id` path parameter, so you can retrieve metafields for several categories in a single request instead of calling [List Category Metafields](/developer/api-reference/rest/admin/catalog/categories/metafields/get-category-metafields) once per category.
         *
         *     Use the `resource_id:in` query parameter to limit the response to specific categories:
         *
         *     ```http
         *     GET /stores/{store_hash}/v3/catalog/categories/metafields?resource_id:in=1218,1217&page=1&limit=250
         *     ```
         *
         *     Omit `resource_id:in` to return metafields for all categories in the catalog. Each metafield in the response includes a `resource_id` field that identifies the category it belongs to.
         */
        get: operations["batchMetafields_getCategoriesMetafields"];
        /**
         * Update Multiple Metafields
         * @description Create multiple metafields.
         */
        put: operations["batchMetafields_updateCategoriesMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createCategoriesMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all category metafields.
         */
        delete: operations["batchMetafields_deleteCategoriesMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/categories/{category_id}/products/sort-order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Sort Order
         * @description Returns a list of products and their sort order for a specific category.
         *
         *     **Limits**
         *
         *     - page=2&limit=250 will return page 2 of the results with 250 items per page.
         *
         *     **Usage Notes**
         *
         *     * Product sort order only takes effect on the storefront when sorting by **Featured Items** in the category. See [Sort Order](https://support.bigcommerce.com/s/article/Sort-Order) for more information.
         *     * Data pairs are displayed in ascending order based on products' `sort_order` values.
         *     * `null` values are allowed for products without specified `sort_order` values.
         *     * Products with `sort_order` value of `null` will be displayed after products with valid numerical values.
         *     * The priorities for determining product sort order on a storefront are the following:
         *         * Priority 1: Manually specified sort order on Category Level (API).
         *         * Priority 2: Manually specified sort order on Product (Global) Level (UI/API).
         *         * Priority 3: Default sorting by Product ID (newly added products go first) (UI/API).
         */
        get: operations["sortOrder_getCategorySortOrders"];
        /**
         * Update Product Sort Order
         * @description Updates sort order of products within a specific category.
         */
        put: operations["sortOrder_updateCategorySortOrders"];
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
         * CatalogCategoriesGetParametersSort
         * @enum {string}
         */
        CatalogCategoriesGetParametersSort: "name" | "id" | "parent_id" | "sort_order";
        /**
         * CategoryDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        CategoryDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /** Url */
        Url: {
            url?: string;
            is_customized?: boolean;
        };
        /** Category */
        Category: {
            /**
             * @description Unique ID of the *Category*. Increments sequentially.
             *     Read-Only.
             */
            id?: number;
            /**
             * @description The unique numeric ID of the categoryʼs parent. This field controls where the category sits in the tree of categories that organize the catalog.
             *     Required in a POST if creating a child category.
             */
            parent_id?: number;
            /**
             * @description The name displayed for the category. Name is unique with respect to the categoryʼs siblings.
             *     Required in a POST.
             */
            name?: string;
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
            /** @description A valid layout file. Please refer to [the article on creating category files (Help Center)](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/). This field is writable only for stores with a Blueprint theme applied. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description Image URL used for this category on the storefront. Images can be uploaded using form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. An image extension like .jpg or .png is required. */
            image_url?: string;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
            is_visible?: boolean;
            /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
            search_keywords?: string;
            /** @description Determines how the products are sorted on category page load. */
            default_product_sort?: components["schemas"]["CategoryDefaultProductSort"];
            custom_url?: components["schemas"]["Url"];
        };
        /**
         * PaginationFullLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        PaginationFullLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * pagination_Full
         * @description Data about the response, including pagination and collection totals.
         */
        pagination_Full: {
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
            links?: components["schemas"]["PaginationFullLinks"];
        };
        /**
         * metaCollection_Full
         * @description Data about the response, including pagination and collection totals.
         */
        metaCollection_Full: {
            pagination?: components["schemas"]["pagination_Full"];
        };
        /** Categories_getCategories_Response_200 */
        Categories_getCategories_Response_200: {
            data?: components["schemas"]["Category"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * CatalogCategoriesPostRequestBodyContentApplicationJsonSchemaDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        CatalogCategoriesPostRequestBodyContentApplicationJsonSchemaDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /**
         * CatalogCategoriesPostRequestBodyContentApplicationJsonSchemaCustomUrl
         * @description The custom URL for the category on the storefront. If not provided, the URL will be autogenerated from the category name.
         */
        CatalogCategoriesPostRequestBodyContentApplicationJsonSchemaCustomUrl: {
            /** @description Category URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * CategoryFullDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        CategoryFullDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /**
         * customUrl_Full
         * @description The custom URL for the product on the storefront.
         */
        customUrl_Full: {
            /** @description Product URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * category_Full
         * @description Common Category object properties.
         */
        category_Full: {
            /**
             * @description Unique ID of the *Category*. Increments sequentially.
             *     Read-Only.
             */
            id?: number;
            /**
             * @description The unique numeric ID of the categoryʼs parent. This field controls where the category sits in the tree of categories that organize the catalog.
             *     Required in a POST if creating a child category.
             */
            parent_id?: number;
            /**
             * @description The name displayed for the category. Name is unique with respect to the categoryʼs siblings.
             *     Required in a POST.
             */
            name?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Number of views the category has on the storefront. */
            views?: number;
            /** @description Priority this category will be given when included in the menu and category pages. The lower the number, the closer to the top of the results the category will be. */
            sort_order?: number;
            /** @description Custom title for the category page. If not defined, the category name will be used as the meta title. */
            page_title?: string;
            /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
            search_keywords?: string;
            /** @description Custom meta keywords for the category page. If not defined, the storeʼs default keywords will be used. Must post as an array like: ["awesome","sauce"]. */
            meta_keywords?: string[];
            /** @description Custom meta description for the category page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /** @description A valid layout file. Please refer to [the article on creating category files (Help Center)](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/). This field is writable only for stores with a Blueprint theme applied. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
            is_visible?: boolean;
            /** @description Determines how the products are sorted on category page load. */
            default_product_sort?: components["schemas"]["CategoryFullDefaultProductSort"];
            /** @description Image URL used for this category on the storefront. Images can be uploaded using form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. An image extension like .jpg or .png is required. */
            image_url?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /** Categories_createCategory_Response_200 */
        Categories_createCategory_Response_200: {
            data?: components["schemas"]["category_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogCategoriesPostResponsesContentApplicationJsonSchemaErrors */
        CatalogCategoriesPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateCategoryRequestConflictError */
        CreateCategoryRequestConflictError: {
            errors?: components["schemas"]["CatalogCategoriesPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateCategoryRequestUnprocessableEntityError */
        CreateCategoryRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogCategoriesPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** Categories_getCategory_Response_200 */
        Categories_getCategory_Response_200: {
            data?: components["schemas"]["category_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetCategoryRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetCategoryRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogCategoriesCategoryIdPutRequestBodyContentApplicationJsonSchemaDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        CatalogCategoriesCategoryIdPutRequestBodyContentApplicationJsonSchemaDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /**
         * CatalogCategoriesCategoryIdPutRequestBodyContentApplicationJsonSchemaCustomUrl
         * @description The custom URL for the category on the storefront.
         */
        CatalogCategoriesCategoryIdPutRequestBodyContentApplicationJsonSchemaCustomUrl: {
            /** @description Category URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaDataDefaultProductSort
         * @description Determines how the products are sorted on category page load.
         * @enum {string}
         */
        CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaDataDefaultProductSort: "use_store_settings" | "featured" | "newest" | "best_selling" | "alpha_asc" | "alpha_desc" | "avg_customer_review" | "price_asc" | "price_desc";
        /**
         * CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaDataCustomUrl
         * @description The custom URL for the category on the storefront.
         */
        CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaDataCustomUrl: {
            /** @description Category URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaData
         * @description Common Category object properties.
         */
        CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaData: {
            /**
             * @description Unique ID of the *Category*. Increments sequentially.
             *     Read-Only.
             */
            id?: number;
            /**
             * @description The unique numeric ID of the categoryʼs parent. This field controls where the category sits in the tree of categories that organize the catalog.
             *     Required in a POST if creating a child category.
             */
            parent_id?: number;
            /**
             * @description The name displayed for the category. Name is unique with respect to the categoryʼs siblings.
             *     Required in a POST.
             */
            name?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Number of views the category has on the storefront. */
            views?: number;
            /** @description Priority this category will be given when included in the menu and category pages. The lower the number, the closer to the top of the results the category will be. */
            sort_order?: number;
            /** @description Custom title for the category page. If not defined, the category name will be used as the meta title. */
            page_title?: string;
            /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
            search_keywords?: string;
            /** @description Custom meta keywords for the category page. If not defined, the storeʼs default keywords will be used. Must post as an array like: ["awesome","sauce"]. */
            meta_keywords?: string[];
            /** @description Custom meta description for the category page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /** @description A valid layout file. Please refer to [the article on creating category files (Help Center)](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/). This field is writable only for stores with a Blueprint theme applied. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
            is_visible?: boolean;
            /** @description Determines how the products are sorted on category page load. */
            default_product_sort?: components["schemas"]["CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaDataDefaultProductSort"];
            /** @description Image URL used for this category on the storefront. Images can be uploaded using form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. An image extension like .jpg or .png is required. */
            image_url?: string;
            /** @description The custom URL for the category on the storefront. */
            custom_url?: components["schemas"]["CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaDataCustomUrl"];
        };
        /**
         * CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object; may be used later.
         */
        CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Categories_updateCategory_Response_200 */
        Categories_updateCategory_Response_200: {
            /** @description Common Category object properties. */
            data?: components["schemas"]["CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaData"];
            /** @description Empty meta object; may be used later. */
            meta?: components["schemas"]["CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * UpdateCategoryRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateCategoryRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateCategoryRequestConflictError */
        UpdateCategoryRequestConflictError: {
            errors?: components["schemas"]["CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateCategoryRequestUnprocessableEntityError */
        UpdateCategoryRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogCategoriesCategoryIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CatalogCategoriesCategoryIdImagePostResponsesContentApplicationJsonSchemaData */
        CatalogCategoriesCategoryIdImagePostResponsesContentApplicationJsonSchemaData: {
            image_url?: string;
        };
        /** Images_createCategoryImage_Response_200 */
        Images_createCategoryImage_Response_200: {
            data?: components["schemas"]["CatalogCategoriesCategoryIdImagePostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateCategoryImageRequestBadRequestError */
        CreateCategoryImageRequestBadRequestError: Record<string, unknown>;
        /**
         * ErrorDetail
         * @description Error detail response payload for the BigCommerce API.
         */
        ErrorDetail: Record<string, unknown>;
        /**
         * Error
         * @description Error response payload for the BigCommerce API.
         */
        Error: {
            /** @description The HTTP status code for the error. */
            status?: number;
            /** @description The error title. */
            title?: string;
            /** @description The error type. */
            type?: string;
            errors?: components["schemas"]["ErrorDetail"];
        };
        /**
         * CreateCategoryImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateCategoryImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CatalogCategoriesCategoryIdImagePostResponsesContentApplicationJsonSchemaErrors */
        CatalogCategoriesCategoryIdImagePostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateCategoryImageRequestUnprocessableEntityError */
        CreateCategoryImageRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogCategoriesCategoryIdImagePostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * DeleteCategoryImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        DeleteCategoryImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * MetafieldBasePermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     |Value|Description
         *     |-|-|
         *     |`app_only`|Private to the app that owns the field|
         *     |`read`|Visible to other API consumers|
         *     |`write`|Open for reading and writing by other API consumers|
         *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
         *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
         * @enum {string}
         */
        MetafieldBasePermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldFullResourceType
         * @description The type of resource with which the metafield is associated.
         * @enum {string}
         */
        MetafieldFullResourceType: "category" | "brand" | "product" | "variant";
        /** metafield_Full */
        metafield_Full: {
            /** @description The name of the field, for example: `location_id`, `color`. Required for POST. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. Required for POST. */
            value: string;
            /** @description Namespace for the metafield, for organizational purposes. This is set by the developer. Required for POST. */
            namespace: string;
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description
             *     |-|-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["MetafieldBasePermissionSet"];
            /** @description Description for the metafields. */
            description?: string;
            /** @description Unique ID of the *Metafield*. Read-Only. */
            id?: number;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldFullResourceType"];
            /** @description The ID of the resource with which the metafield is associated. */
            resource_id?: number;
            /**
             * Format: date-time
             * @description Date and time of the metafieldʼs creation. Read-Only.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date and time when the metafield was last updated. Read-Only.
             */
            date_modified?: string;
        };
        /** Metafields_getCategoryMetafields_Response_200 */
        Metafields_getCategoryMetafields_Response_200: {
            data?: components["schemas"]["metafield_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * metafield_Base
         * @description Metafield for products, categories, variants, and brands; the max number of metafields allowed on each is 50. For more information, see [Platform Limits (Help Center)](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        metafield_Base: {
            /** @description The name of the field, for example: `location_id`, `color`. Required for POST. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. Required for POST. */
            value: string;
            /** @description Namespace for the metafield, for organizational purposes. This is set by the developer. Required for POST. */
            namespace: string;
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description
             *     |-|-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["MetafieldBasePermissionSet"];
            /** @description Description for the metafields. */
            description?: string;
        };
        /** Metafields_createCategoryMetafield_Response_200 */
        Metafields_createCategoryMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateCategoryMetafieldRequestBadRequestError */
        CreateCategoryMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** CatalogCategoriesCategoryIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors */
        CatalogCategoriesCategoryIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateCategoryMetafieldRequestConflictError */
        CreateCategoryMetafieldRequestConflictError: {
            errors?: components["schemas"]["CatalogCategoriesCategoryIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateCategoryMetafieldRequestUnprocessableEntityError */
        CreateCategoryMetafieldRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogCategoriesCategoryIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** Metafields_getCategoryMetafield_Response_200 */
        Metafields_getCategoryMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetCategoryMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetCategoryMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** Metafields_updateCategoryMetafield_Response_200 */
        Metafields_updateCategoryMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** UpdateCategoryMetafieldRequestBadRequestError */
        UpdateCategoryMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * UpdateCategoryMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateCategoryMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * DeleteCategoryMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        DeleteCategoryMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogCategoriesMetafieldsGetParametersDirection
         * @enum {string}
         */
        CatalogCategoriesMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * CatalogCategoriesMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogCategoriesMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
        /**
         * MetafieldPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
         * @enum {string}
         */
        MetafieldPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldResourceType
         * @description The type of resource with which the metafield is associated.
         * @enum {string}
         */
        MetafieldResourceType: "brand" | "product" | "variant" | "category" | "cart" | "channel" | "location" | "order" | "customer";
        /**
         * Metafield
         * @description Common Metafield properties.
         */
        Metafield: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *     | Value | Description |
             *     | :--- | :--- |
             *     | `app_only` | Private to the app that owns the field. |
             *     | `read` | Visible to other API consumers. |
             *     | `write` | Open for reading and writing by other API consumers. |
             *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
             *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
             */
            permission_set?: components["schemas"]["MetafieldPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldResourceType"];
            /** @description The unique identifier for the resource with which the metafield is associated. */
            resource_id?: number;
            /** @description The unique identifier for the metafield. */
            id?: number;
            /**
             * Format: date-time
             * @description Date and time of the metafieldʼs creation.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date and time when the metafield was last updated.
             */
            date_modified?: string;
            /** @description Client ID for the metafieldʼs creator. */
            owner_client_id?: string;
        };
        /**
         * CollectionMetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        CollectionMetaPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * CollectionMetaPagination
         * @description Data about the response, including pagination and collection totals.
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
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["CollectionMetaPaginationLinks"];
        };
        /**
         * CollectionMeta
         * @description Data about the response, including pagination and collection totals.
         */
        CollectionMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["CollectionMetaPagination"];
        };
        /**
         * MetaFieldCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse: {
            data?: components["schemas"]["Metafield"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /**
         * CatalogCategoriesMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
         * @enum {string}
         */
        CatalogCategoriesMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogCategoriesMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CatalogCategoriesMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *     | Value | Description |
             *     | :--- | :--- |
             *     | `app_only` | Private to the app that owns the field. |
             *     | `read` | Visible to other API consumers. |
             *     | `write` | Open for reading and writing by other API consumers. |
             *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
             *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
             */
            permission_set: components["schemas"]["CatalogCategoriesMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the category with which the metafield is associated. */
            resource_id: number;
        };
        /**
         * MetaFieldCollectionResponse_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /** CreateCategoriesMetafieldsRequestBadRequestError */
        CreateCategoriesMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * WriteCollectionPartialSuccessMeta
         * @description Additional data about the response.
         */
        WriteCollectionPartialSuccessMeta: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items that were successfully deleted. */
            success?: number;
            /** @description Total number of items that failed to be deleted. */
            failed?: number;
        };
        /**
         * MetaFieldCollectionResponsePartialSuccess_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponsePartialSuccess_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            errors?: components["schemas"]["Error"][];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /**
         * CatalogCategoriesMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
         * @enum {string}
         */
        CatalogCategoriesMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogCategoriesMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CatalogCategoriesMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *     | Value | Description |
             *     | :--- | :--- |
             *     | `app_only` | Private to the app that owns the field. |
             *     | `read` | Visible to other API consumers. |
             *     | `write` | Open for reading and writing by other API consumers. |
             *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
             *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
             */
            permission_set?: components["schemas"]["CatalogCategoriesMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID of metafield to update. */
            id: number;
        };
        /** UpdateCategoriesMetafieldsRequestBadRequestError */
        UpdateCategoriesMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * WriteCollectionSuccessMeta
         * @description Additional data about the response.
         */
        WriteCollectionSuccessMeta: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items that were successfully deleted. */
            success?: number;
            /** @description Total number of items that failed to be deleted. */
            failed?: number;
        };
        /**
         * MetaFieldCollectionDeleteResponseSuccess
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionDeleteResponseSuccess: {
            data?: number[];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["WriteCollectionSuccessMeta"];
        };
        /** DeleteCategoriesMetafieldsRequestBadRequestError */
        DeleteCategoriesMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * MetaFieldCollectionResponsePartialSuccess_DELETE
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponsePartialSuccess_DELETE: {
            data?: number[];
            errors?: components["schemas"]["Error"][];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /** productSortOrder */
        productSortOrder: {
            /** @description The ID of the associated product. */
            product_id: number;
            /** @description The relative priority of the product among other products inside the category. */
            sort_order: number;
        };
        /** Sort order_getCategorySortOrders_Response_200 */
        Sort_order_getCategorySortOrders_Response_200: {
            data?: components["schemas"]["productSortOrder"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * error_Base
         * @description Error payload for the BigCommerce API.
         */
        error_Base: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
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
    categories_getCategories: {
        parameters: {
            query?: {
                /** @description Filter items by category ID. */
                id?: number;
                /** @description Explicitly include objects by passing a comma-separated list of IDs. */
                "id:in"?: number[];
                /** @description Exclude objects by passing a comma-separated list of IDs. */
                "id:not_in"?: number[];
                /** @description Filter results to those whose ID is greater than or equal to this value. */
                "id:min"?: number;
                /** @description Filter results to those whose ID is less than or equal to this value. */
                "id:max"?: number;
                /** @description Filter results to those whose ID is greater than this value. */
                "id:greater"?: number;
                /** @description Filter results to those whose ID is less than this value. */
                "id:less"?: number;
                /** @description Filter items by name. */
                name?: string;
                /** @description Filter items by substring in the name property. `name:like=stick` returns both `Stickers` and `Lipstick colors`. */
                "name:like"?: string;
                /** @description Filter items by parent_id. If the category is a child or sub-category it can be filtered with the parent_id. */
                parent_id?: number;
                /** @description Filter results to those whose parent ID is in this list. */
                "parent_id:in"?: number[];
                /** @description Filter results to those whose parent ID is greater than or equal to this value. */
                "parent_id:min"?: number;
                /** @description Filter results to those whose parent ID is less than or equal to this value. */
                "parent_id:max"?: number;
                /** @description Filter results to those whose parent ID is greater than this value. */
                "parent_id:greater"?: number;
                /** @description Filter results to those whose parent ID is less than this value. */
                "parent_id:less"?: number;
                /** @description Filter items by page_title. */
                page_title?: string;
                /** @description Filter items by substring in the page title property. `page_title:like=oil` returns both `Soil and mulch` and `Oil pastels`. */
                "page_title:like"?: string;
                /** @description Filter items by keywords found in the `name`, `description`, or `sku` fields, or in the brand name. */
                keyword?: string;
                /** @description Filter items based on whether the product is currently visible on the storefront. */
                is_visible?: boolean;
                /**
                 * @description Controls the sort order of the response, for example, `sort=name`.
                 *
                 *     Allowed values:
                 *     - `name`: sort categories in alphabetical order by category name.
                 *     - `id`: sort in ascending order by category ID.
                 *     - `parent_id`: sort in ascending order by the ID of the parent category.
                 *     - `sort_order`: sort in ascending order by sort order value.
                 */
                sort?: components["schemas"]["CatalogCategoriesGetParametersSort"];
                /** @description Specifies the page number in a limited (paginated) list of results. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of results. */
                limit?: number;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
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
                    "application/json": components["schemas"]["Categories_getCategories_Response_200"];
                };
            };
        };
    };
    categories_createCategory: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description Common Category object properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description The unique numeric ID of the categoryʼs parent. This field controls where the category sits in the tree of categories that organize the catalog.
                     *     Required in a POST if creating a child category.
                     */
                    parent_id: number;
                    /** @description The name displayed for the category. The name must be unique with respect to the category of siblings on the same level (you can duplicate the name for other siblings on another level). Required in a POST. */
                    name: string;
                    /** @description The category description, which can include HTML formatting. */
                    description?: string;
                    /** @description Number of views the category has on the storefront. */
                    views?: number;
                    /** @description Priority this category will be given when included in the menu and category pages. The lower the number, the closer to the top of the results the category will be. */
                    sort_order?: number;
                    /** @description Custom title for the category page. If not defined, the category name will be used as the meta title. */
                    page_title?: string;
                    /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
                    search_keywords?: string;
                    /** @description Custom meta keywords for the category page. If not defined, the storeʼs default keywords will be used. Must post as an array like: ["awesome","sauce"]. */
                    meta_keywords?: string[];
                    /** @description Custom meta description for the category page. If not defined, the storeʼs default meta description will be used. */
                    meta_description?: string;
                    /** @description A valid layout file. Please refer to [the article on creating category files (Help Center)](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/). This field is writable only for stores with a Blueprint theme applied. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
                    layout_file?: string;
                    /** @description Flag to determine whether the category should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
                    is_visible?: boolean;
                    /** @description Determines how the products are sorted on category page load. */
                    default_product_sort?: components["schemas"]["CatalogCategoriesPostRequestBodyContentApplicationJsonSchemaDefaultProductSort"];
                    /** @description Image URL used for this category on the storefront. Images can be uploaded using form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. An image extension like .jpg or .png is required. */
                    image_url?: string;
                    /** @description The custom URL for the category on the storefront. If not provided, the URL will be autogenerated from the category name. */
                    custom_url?: components["schemas"]["CatalogCategoriesPostRequestBodyContentApplicationJsonSchemaCustomUrl"];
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
                    "application/json": components["schemas"]["Categories_createCategory_Response_200"];
                };
            };
            /** @description The `Category` was in conflict with another category. This is the result of duplicate unique values, such as `name` or `custom_url`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryRequestConflictError"];
                };
            };
            /** @description The `Category` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryRequestUnprocessableEntityError"];
                };
            };
        };
    };
    categories_deleteCategories: {
        parameters: {
            query?: {
                /** @description Filter items by category ID. */
                id?: number;
                /** @description Explicitly include objects by passing a comma-separated list of IDs. */
                "id:in"?: number[];
                /** @description Exclude objects by passing a comma-separated list of IDs. */
                "id:not_in"?: number[];
                /** @description Filter results to those whose ID is greater than or equal to this value. */
                "id:min"?: number;
                /** @description Filter results to those whose ID is less than or equal to this value. */
                "id:max"?: number;
                /** @description Filter results to those whose ID is greater than this value. */
                "id:greater"?: number;
                /** @description Filter results to those whose ID is less than this value. */
                "id:less"?: number;
                /** @description Filter items by name. */
                name?: string;
                /** @description Filter items by parent_id. If the category is a child or sub-category it can be filtered with the parent_id. */
                parent_id?: number;
                /** @description Filter items by page_title. */
                page_title?: string;
                /** @description Filter items by keywords found in the `name`, `description`, or `sku` fields, or in the brand name. */
                keyword?: string;
                /** @description Filter items based on whether the product is currently visible on the storefront. */
                is_visible?: boolean;
                /** @description Filter items by substring in the name property. `name:like=stick` returns both `Stickers` and `Lipstick colors`. */
                "name:like"?: string;
                /** @description Filter results to those whose parent ID is in this list. */
                "parent_id:in"?: number[];
                /** @description Filter results to those whose parent ID is greater than or equal to this value. */
                "parent_id:min"?: number;
                /** @description Filter results to those whose parent ID is less than or equal to this value. */
                "parent_id:max"?: number;
                /** @description Filter results to those whose parent ID is greater than this value. */
                "parent_id:greater"?: number;
                /** @description Filter results to those whose parent ID is less than this value. */
                "parent_id:less"?: number;
                /** @description Filter items by substring in the page title property. `page_title:like=oil` returns both `Soil and mulch` and `Oil pastels`. */
                "page_title:like"?: string;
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
    categories_getCategory: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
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
                    "application/json": components["schemas"]["Categories_getCategory_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetCategoryRequestNotFoundError"];
                };
            };
        };
    };
    categories_updateCategory: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
            };
            cookie?: never;
        };
        /** @description Common Category object properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description Unique ID of the *Category*. Increments sequentially.
                     *     Read-Only.
                     */
                    id?: number;
                    /**
                     * @description The unique numeric ID of the categoryʼs parent. This field controls where the category sits in the tree of categories that organize the catalog.
                     *     Required in a POST if creating a child category.
                     */
                    parent_id: number;
                    /** @description The name displayed for the category. The name must be unique with respect to the category of siblings on the same level (you can duplicate the name for other siblings on another level). Required in a POST. */
                    name: string;
                    /** @description The product description, which can include HTML formatting. */
                    description?: string;
                    /** @description Number of views the category has on the storefront. */
                    views?: number;
                    /** @description Priority this category will be given when included in the menu and category pages. The lower the number, the closer to the top of the results the category will be. */
                    sort_order?: number;
                    /** @description Custom title for the category page. If not defined, the category name will be used as the meta title. */
                    page_title?: string;
                    /** @description A comma-separated list of keywords that can be used to locate the category when searching the store. */
                    search_keywords?: string;
                    /** @description Custom meta keywords for the category page. If not defined, the storeʼs default keywords will be used. Must post as an array like: ["awesome","sauce"]. */
                    meta_keywords?: string[];
                    /** @description Custom meta description for the category page. If not defined, the storeʼs default meta description will be used. */
                    meta_description?: string;
                    /** @description A valid layout file. Please refer to [the article on creating category files (Help Center)](https://support.bigcommerce.com/articles/Public/Creating-Custom-Template-Files/). This field is writable only for stores with a Blueprint theme applied. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
                    layout_file?: string;
                    /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
                    is_visible?: boolean;
                    /** @description Determines how the products are sorted on category page load. */
                    default_product_sort?: components["schemas"]["CatalogCategoriesCategoryIdPutRequestBodyContentApplicationJsonSchemaDefaultProductSort"];
                    /** @description Image URL used for this category on the storefront. Images can be uploaded using form file post to `/categories/{categoryId}/image`, or by providing a publicly accessible URL in this field. An image extension like .jpg or .png is required. */
                    image_url?: string;
                    /** @description The custom URL for the category on the storefront. */
                    custom_url?: components["schemas"]["CatalogCategoriesCategoryIdPutRequestBodyContentApplicationJsonSchemaCustomUrl"];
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
                    "application/json": components["schemas"]["Categories_updateCategory_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCategoryRequestNotFoundError"];
                };
            };
            /** @description The `Category` was in conflict with another category. This is the result of duplicate unique values, such as `name` or `custom_url`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCategoryRequestConflictError"];
                };
            };
            /** @description The `Category` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCategoryRequestUnprocessableEntityError"];
                };
            };
        };
    };
    categories_deleteCategory: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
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
        };
    };
    images_createCategoryImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    image_file?: Blob;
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
                    "application/json": components["schemas"]["Images_createCategoryImage_Response_200"];
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryImageRequestBadRequestError"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryImageRequestNotFoundError"];
                };
            };
            /** @description Image was not valid. This is the result of a missing `image_file` field or an incorrect file type. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryImageRequestUnprocessableEntityError"];
                };
            };
        };
    };
    images_deleteCategoryImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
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
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteCategoryImageRequestNotFoundError"];
                };
            };
        };
    };
    metafields_getCategoryMetafields: {
        parameters: {
            query?: {
                /** @description Filter items by metafield ID. */
                id?: number;
                /** @description Explicitly include objects by passing a comma-separated list of IDs. */
                "id:in"?: number[];
                /** @description Exclude objects by passing a comma-separated list of IDs. */
                "id:not_in"?: number[];
                /** @description Filter results to those whose ID is greater than or equal to this value. */
                "id:min"?: number;
                /** @description Filter results to those whose ID is less than or equal to this value. */
                "id:max"?: number;
                /** @description Filter results to those whose ID is greater than this value. */
                "id:greater"?: number;
                /** @description Filter results to those whose ID is less than this value. */
                "id:less"?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Specifies the page number in a limited (paginated) list of results. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of results. */
                limit?: number;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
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
                    "application/json": components["schemas"]["Metafields_getCategoryMetafields_Response_200"];
                };
            };
        };
    };
    metafields_createCategoryMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["metafield_Base"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_createCategoryMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryMetafieldRequestBadRequestError"];
                };
            };
            /** @description The `Metafield` was in conflict with another `Metafield`. This can be the result of duplicate, unique key combinations of the appʼs client id, namespace, key, resource_type, and resource_id. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryMetafieldRequestConflictError"];
                };
            };
            /** @description The `Metafield` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoryMetafieldRequestUnprocessableEntityError"];
                };
            };
        };
    };
    metafields_getCategoryMetafield: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
                /** @description The ID of the `Metafield`. */
                metafield_id: number;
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
                    "application/json": components["schemas"]["Metafields_getCategoryMetafield_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetCategoryMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_updateCategoryMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
                /** @description The ID of the `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["metafield_Base"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_updateCategoryMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCategoryMetafieldRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCategoryMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_deleteCategoryMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
                /** @description The ID of the `Metafield`. */
                metafield_id: number;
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
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteCategoryMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    batchMetafields_getCategoriesMetafields: {
        parameters: {
            query?: {
                /** @description A comma-separated list of entity ID values that filter results to metafields that belong to one of the matching entities. */
                "resource_id:in"?: string;
                /** @description Specifies the page number in a limited (paginated) list of results. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of results. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on comma-separated metafieldʼs keys. Could be used with vanilla `key` query parameter. */
                "key:in"?: string[];
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Filter based on comma-separated metafieldʼs namespaces. Could be used with vanilla `namespace` query parameter. */
                "namespace:in"?: string[];
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["CatalogCategoriesMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogCategoriesMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description 'Query parameter that lets you filter by the minimum date modified created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified after this date.' */
                "date_modified:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date modified created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified before this date.' */
                "date_modified:max"?: string;
                /** @description 'Query parameter that lets you filter by the minimum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created after this date.' */
                "date_created:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created before this date.' */
                "date_created:max"?: string;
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
            /** @description List of `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse"];
                };
            };
        };
    };
    batchMetafields_updateCategoriesMetafields: {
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
                "application/json": components["schemas"]["CatalogCategoriesMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description List of updated `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_POST_PUT"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCategoriesMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields creation with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_POST_PUT"];
                };
            };
        };
    };
    batchMetafields_createCategoriesMetafields: {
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
                "application/json": components["schemas"]["CatalogCategoriesMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description List of created `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_POST_PUT"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCategoriesMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields creation with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_POST_PUT"];
                };
            };
        };
    };
    batchMetafields_deleteCategoriesMetafields: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description List of metafield IDs. */
        requestBody?: {
            content: {
                "application/json": number[];
            };
        };
        responses: {
            /** @description Response object for metafields deletion with success. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionDeleteResponseSuccess"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteCategoriesMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields deletion with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_DELETE"];
                };
            };
        };
    };
    sortOrder_getCategorySortOrders: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of results. */
                page?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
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
                    "application/json": components["schemas"]["Sort_order_getCategorySortOrders_Response_200"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The requested category was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    sortOrder_updateCategorySortOrders: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of results. */
                page?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Category` to which the resource belongs. */
                category_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["productSortOrder"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["productSortOrder"][];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The requested category was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /**
             * @description Unprocessable entity.
             *
             *     Please verify if all requested products are assigned to the category.
             *
             *     Please verify if all required fields are present in the request body and are filled with values correctly.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
}
