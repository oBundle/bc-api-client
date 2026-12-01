// Generated from https://docs.bigcommerce.com/openapi/admin-catalog-brands.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/catalog/brands": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Brands
         * @description Returns a list of brands. Optional filter parameters can be passed in.
         */
        get: operations["brands_getBrands"];
        put?: never;
        /**
         * Create Brand
         * @description Creates a brand.
         *
         *     **Required Fields**
         *     - name
         *
         *     **Limits**
         *     - 30,000 brands per store limit
         */
        post: operations["brands_createBrand"];
        /**
         * Delete Brands
         * @description To delete brand objects, you must include a value for the name filter.
         */
        delete: operations["brands_deleteBrands"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/brands/{brand_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Brand
         * @description Returns a single brand. Optional filter parameters can be passed in.
         */
        get: operations["brands_getBrand"];
        /**
         * Update Brand
         * @description Updates a brand.
         *
         *     To update a brand image, send a request with an `image_url`.
         */
        put: operations["brands_updateBrand"];
        post?: never;
        /**
         * Delete Brand
         * @description Deletes a brand.
         */
        delete: operations["brands_deleteBrand"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/brands/{brand_id}/image": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Brand Image
         * @description Creates a brand image.
         *
         *     **Required Fields**
         *     - image_file: Form posts are the only accepted upload option. For more information on how to upload an image see [Adding product images](/developer/docs/admin/catalog-and-inventory/products-overview#adding-product-images). NOTE:  Ensure you set the `Content-Type` header to `multipart/form-data; boundary=--example-boundary--` and set the correct URL for this endpoint.
         *
         *     **Read-Only Fields**
         *     - id
         *
         *     Only one image at a time can be created. To update a brand image, use the [Update a brand](/developer/api-reference/rest/admin/catalog/brands/update-brand) endpoint and an `image_url`.
         */
        post: operations["images_createBrandImage"];
        /**
         * Delete Brand Image
         * @description Deletes a brand image.
         */
        delete: operations["images_deleteBrandImage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/brands/{brand_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Brand Metafields
         * @description Returns a list of *Metafields* for a single brand. Optional filter parameters can be passed in.
         *
         *     To retrieve metafields for several brands in one request, use [List Multiple Brand Metafields](/developer/api-reference/rest/admin/catalog/brands/batch-metafields/get-brands-metafields), which takes no `brand_id` and accepts a `resource_id:in` filter.
         */
        get: operations["metafields_getBrandMetafields"];
        put?: never;
        /**
         * Create Brand Metafield
         * @description Creates a brand metafield.
         *
         *     **Note:** The maximum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        post: operations["metafields_createBrandMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/brands/{brand_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Brand Metafield
         * @description Returns a brand metafield. Optional filter parameters can be passed in.
         */
        get: operations["metafields_getBrandMetafield"];
        /**
         * Update Brand Metafield
         * @description Updates a brand metafield.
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
         *     * The maximum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        put: operations["metafields_updateBrandMetafield"];
        post?: never;
        /**
         * Delete Brand Metafield
         * @description Deletes a brand metafield.
         */
        delete: operations["metafields_deleteBrandMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/brands/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Multiple Brand Metafields
         * @description Returns a list of brand *Metafields* across brands. This endpoint takes no `brand_id` path parameter, so you can retrieve metafields for several brands in a single request instead of calling [List Brand Metafields](/developer/api-reference/rest/admin/catalog/brands/metafields/get-brand-metafields) once per brand.
         *
         *     Use the `resource_id:in` query parameter to limit the response to specific brands:
         *
         *     ```http
         *     GET /stores/{store_hash}/v3/catalog/brands/metafields?resource_id:in=1218,1217&page=1&limit=250
         *     ```
         *
         *     Omit `resource_id:in` to return metafields for all brands in the catalog. Each metafield in the response includes a `resource_id` field that identifies the brand it belongs to.
         */
        get: operations["batchMetafields_getBrandsMetafields"];
        /**
         * Update Multiple Metafields
         * @description Create multiple metafields.
         */
        put: operations["batchMetafields_updateBrandsMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createBrandsMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all brand metafields.
         */
        delete: operations["batchMetafields_deleteBrandsMetafields"];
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
         * CatalogBrandsGetParametersSort
         * @enum {string}
         */
        CatalogBrandsGetParametersSort: "name";
        /**
         * CatalogBrandsGetParametersDirection
         * @enum {string}
         */
        CatalogBrandsGetParametersDirection: "asc" | "desc";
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
         * brand_Full
         * @description Common Brand properties.
         */
        brand_Full: {
            /** @description Unique ID of the brand. */
            id?: number;
            /**
             * @description The name of the brand. Must be unique.
             *     Required in POST.
             */
            name: string;
            /** @description The title shown in the browser while viewing the brand. */
            page_title?: string;
            /** @description An array of meta keywords to include in the HTML. */
            meta_keywords?: string[];
            /** @description A meta description to include. */
            meta_description?: string;
            /** @description A comma-separated list of keywords that can be used to locate this brand. */
            search_keywords?: string;
            /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/brands/{brandId}/image`, or by providing a publicly accessible URL in this field. */
            image_url?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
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
        /** Brands_getBrands_Response_200 */
        Brands_getBrands_Response_200: {
            data?: components["schemas"]["brand_Full"][];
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
        };
        /**
         * CatalogBrandsPostRequestBodyContentApplicationJsonSchemaCustomUrl
         * @description The custom URL for the brand on the storefront. If not provided, the URL will be autogenerated from the brand name.
         */
        CatalogBrandsPostRequestBodyContentApplicationJsonSchemaCustomUrl: {
            /** @description Brand URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * CatalogBrandsPostResponsesContentApplicationJsonSchemaDataCustomUrl
         * @description The custom URL for the brand on the storefront.
         */
        CatalogBrandsPostResponsesContentApplicationJsonSchemaDataCustomUrl: {
            /** @description Brand URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * CatalogBrandsPostResponsesContentApplicationJsonSchemaData
         * @description Common Brand properties.
         */
        CatalogBrandsPostResponsesContentApplicationJsonSchemaData: {
            /** @description Unique ID of the brand. */
            id?: number;
            /**
             * @description The name of the brand. Must be unique.
             *     Required in POST.
             */
            name?: string;
            /** @description The title shown in the browser while viewing the brand. */
            page_title?: string;
            /** @description An array of meta keywords to include in the HTML. */
            meta_keywords?: string[];
            /** @description A meta description to include. */
            meta_description?: string;
            /** @description A comma-separated list of keywords that can be used to locate this brand. */
            search_keywords?: string;
            /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/brands/{brandId}/image`, or by providing a publicly accessible URL in this field. */
            image_url?: string;
            /** @description The custom URL for the brand on the storefront. */
            custom_url?: components["schemas"]["CatalogBrandsPostResponsesContentApplicationJsonSchemaDataCustomUrl"];
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /**
         * Brands_createBrand_Response_200
         * @description Brand Response returns for:
         *     * Create Brand
         *     * Get Brand by Id
         *     * Update Brand by Id
         */
        Brands_createBrand_Response_200: {
            /** @description Common Brand properties. */
            data?: components["schemas"]["CatalogBrandsPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** NotFoundError */
        NotFoundError: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describing the particular error. */
            title: string;
            type: string;
        };
        /** CatalogBrandsPostResponsesContentApplicationJsonSchemaErrors */
        CatalogBrandsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateBrandRequestConflictError */
        CreateBrandRequestConflictError: {
            errors?: components["schemas"]["CatalogBrandsPostResponsesContentApplicationJsonSchemaErrors"];
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateBrandRequestUnprocessableEntityError */
        CreateBrandRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogBrandsPostResponsesContentApplicationJsonSchemaErrors"];
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * Brands_getBrand_Response_200
         * @description Brand Response returns for:
         *     * Create Brand
         *     * Get Brand by Id
         *     * Update Brand by Id
         */
        Brands_getBrand_Response_200: {
            data?: components["schemas"]["brand_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetBrandRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetBrandRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** ConflictErrors */
        ConflictErrors: Record<string, unknown>;
        /** Conflict */
        Conflict: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["ConflictErrors"];
        };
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
         * CatalogBrandsBrandIdPutRequestBodyContentApplicationJsonSchemaCustomUrl
         * @description The custom URL for the brand on the storefront.
         */
        CatalogBrandsBrandIdPutRequestBodyContentApplicationJsonSchemaCustomUrl: {
            /** @description Brand URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaDataCustomUrl
         * @description The custom URL for the brand on the storefront.
         */
        CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaDataCustomUrl: {
            /** @description Brand URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
        };
        /**
         * CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaData
         * @description Common Brand properties.
         */
        CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaData: {
            /** @description Unique ID of the brand. */
            id?: number;
            /**
             * @description The name of the brand. Must be unique.
             *     Required in POST.
             */
            name: string;
            /** @description The title shown in the browser while viewing the brand. */
            page_title?: string;
            /** @description An array of meta keywords to include in the HTML. */
            meta_keywords?: string[];
            /** @description A meta description to include. */
            meta_description?: string;
            /** @description A comma-separated list of keywords that can be used to locate this brand. */
            search_keywords?: string;
            /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/brands/{brandId}/image`, or by providing a publicly accessible URL in this field. */
            image_url?: string;
            /** @description The custom URL for the brand on the storefront. */
            custom_url?: components["schemas"]["CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaDataCustomUrl"];
        };
        /**
         * Brands_updateBrand_Response_200
         * @description Brand Response returns for:
         *     * Create Brand
         *     * Get Brand by Id
         *     * Update Brand by Id
         */
        Brands_updateBrand_Response_200: {
            /** @description Common Brand properties. */
            data?: components["schemas"]["CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * UpdateBrandRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateBrandRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateBrandRequestConflictError */
        UpdateBrandRequestConflictError: {
            errors?: components["schemas"]["CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaErrors"];
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateBrandRequestUnprocessableEntityError */
        UpdateBrandRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogBrandsBrandIdPutResponsesContentApplicationJsonSchemaErrors"];
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CatalogBrandsBrandIdImagePostResponsesContentApplicationJsonSchemaData */
        CatalogBrandsBrandIdImagePostResponsesContentApplicationJsonSchemaData: {
            image_url?: string;
        };
        /** Images_createBrandImage_Response_200 */
        Images_createBrandImage_Response_200: {
            data?: components["schemas"]["CatalogBrandsBrandIdImagePostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateBrandImageRequestBadRequestError */
        CreateBrandImageRequestBadRequestError: Record<string, unknown>;
        /**
         * CreateBrandImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateBrandImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CatalogBrandsBrandIdImagePostResponsesContentApplicationJsonSchemaErrors */
        CatalogBrandsBrandIdImagePostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateBrandImageRequestUnprocessableEntityError */
        CreateBrandImageRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogBrandsBrandIdImagePostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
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
            /** @description Unique ID of the metafield. */
            id?: number;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldFullResourceType"];
            /** @description The ID of the resource with which the metafield is associated. */
            resource_id?: number;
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
        /** Metafields_getBrandMetafields_Response_200 */
        Metafields_getBrandMetafields_Response_200: {
            data?: components["schemas"]["metafield_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * metafield_Base
         * @description Metafield for products, categories, variants, and brands; the max number of metafields allowed on each is 50. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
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
        /**
         * CatalogBrandsBrandIdMetafieldsPostResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object; may be used later.
         */
        CatalogBrandsBrandIdMetafieldsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Metafields_createBrandMetafield_Response_200 */
        Metafields_createBrandMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            /** @description Empty meta object; may be used later. */
            meta?: components["schemas"]["CatalogBrandsBrandIdMetafieldsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** CreateBrandMetafieldRequestBadRequestError */
        CreateBrandMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** CatalogBrandsBrandIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors */
        CatalogBrandsBrandIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateBrandMetafieldRequestConflictError */
        CreateBrandMetafieldRequestConflictError: {
            errors?: components["schemas"]["CatalogBrandsBrandIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateBrandMetafieldRequestUnprocessableEntityError */
        CreateBrandMetafieldRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogBrandsBrandIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** Metafields_getBrandMetafield_Response_200 */
        Metafields_getBrandMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetBrandMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetBrandMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * MetafieldBasePutPermissionSet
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
        MetafieldBasePutPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldBase_Put
         * @description Common Metafield properties.
         */
        MetafieldBase_Put: {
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
            permission_set?: components["schemas"]["MetafieldBasePutPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Description for the metafields. */
            description?: string;
        };
        /** Metafields_updateBrandMetafield_Response_200 */
        Metafields_updateBrandMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** UpdateBrandMetafieldRequestBadRequestError */
        UpdateBrandMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * UpdateBrandMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateBrandMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * DeleteBrandMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        DeleteBrandMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogBrandsMetafieldsGetParametersDirection
         * @enum {string}
         */
        CatalogBrandsMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * CatalogBrandsMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogBrandsMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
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
        /** GetBrandsMetafieldsRequestBadRequestError */
        GetBrandsMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            /** @description Any type */
            errors?: unknown;
        };
        /**
         * CatalogBrandsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CatalogBrandsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogBrandsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CatalogBrandsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set: components["schemas"]["CatalogBrandsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the brand with which the metafield is associated. */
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
        /** CreateBrandsMetafieldsRequestBadRequestError */
        CreateBrandsMetafieldsRequestBadRequestError: {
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
         * CatalogBrandsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CatalogBrandsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogBrandsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CatalogBrandsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set?: components["schemas"]["CatalogBrandsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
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
        /**
         * CatalogBrandsMetafieldsPutResponsesContentApplicationJsonSchemaErrors
         * @description Empty for 200 responses.
         */
        CatalogBrandsMetafieldsPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateBrandsMetafieldsRequestBadRequestError */
        UpdateBrandsMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            errors?: components["schemas"]["CatalogBrandsMetafieldsPutResponsesContentApplicationJsonSchemaErrors"];
        };
        /** UpdateBrandsMetafieldsRequestUnprocessableEntityError */
        UpdateBrandsMetafieldsRequestUnprocessableEntityError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            /** @description Empty for 200 responses. */
            errors?: components["schemas"]["CatalogBrandsMetafieldsPutResponsesContentApplicationJsonSchemaErrors"];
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
        /** DeleteBrandsMetafieldsRequestBadRequestError */
        DeleteBrandsMetafieldsRequestBadRequestError: {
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
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    brands_getBrands: {
        parameters: {
            query?: {
                /** @description Filter items by ID. */
                id?: number;
                /** @description Filter results to those whose ID is in this list. */
                "id:in"?: number[];
                /** @description Filter results to those whose ID is not in this list. */
                "id:not_in"?: number[];
                /** @description Filter results to those whose ID is greater than or equal to this value. */
                "id:min"?: number[];
                /** @description Filter results to those whose ID is less than or equal to this value. */
                "id:max"?: number[];
                /** @description Filter results to those whose ID is greater than this value. */
                "id:greater"?: number[];
                /** @description Filter results to those whose ID is less than this value. */
                "id:less"?: number[];
                /** @description Filter items by name. */
                name?: string;
                /** @description Filter items by part of a name. For example, `name:like=new` returns brands with names that include `new`. */
                "name:like"?: string;
                /** @description Filter items by page_title. */
                page_title?: string;
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
                /** @description Field name to sort by. */
                sort?: components["schemas"]["CatalogBrandsGetParametersSort"];
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["CatalogBrandsGetParametersDirection"];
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
                    "application/json": components["schemas"]["Brands_getBrands_Response_200"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    brands_createBrand: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description Common brand properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description The name of the brand. Must be unique.
                     *     Required in POST.
                     */
                    name: string;
                    /** @description The title shown in the browser while viewing the brand. */
                    page_title?: string;
                    /** @description An array of meta keywords to include in the HTML. */
                    meta_keywords?: string[];
                    /** @description A meta description to include. */
                    meta_description?: string;
                    /** @description A comma-separated list of keywords that can be used to locate this brand. */
                    search_keywords?: string;
                    /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/brands/{brandId}/image`, or by providing a publicly accessible URL in this field. */
                    image_url?: string;
                    /** @description The custom URL for the brand on the storefront. If not provided, the URL will be autogenerated from the brand name. */
                    custom_url?: components["schemas"]["CatalogBrandsPostRequestBodyContentApplicationJsonSchemaCustomUrl"];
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
                    "application/json": components["schemas"]["Brands_createBrand_Response_200"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFoundError"];
                };
            };
            /** @description Brand was in conflict with another brand. This is the result of duplicate unique fields such as name. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandRequestConflictError"];
                };
            };
            /** @description Brand was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandRequestUnprocessableEntityError"];
                };
            };
        };
    };
    brands_deleteBrands: {
        parameters: {
            query: {
                /** @description Filter items by name. */
                name: string;
                /** @description Filter items by page_title. */
                page_title?: string;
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
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description An error response. */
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
    brands_getBrand: {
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
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
                    "application/json": components["schemas"]["Brands_getBrand_Response_200"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetBrandRequestNotFoundError"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description An error response with additional detail about what went wrong. */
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
    brands_updateBrand: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
            };
            cookie?: never;
        };
        /** @description Common Brand properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Unique ID of the brand. */
                    id?: number;
                    /**
                     * @description The name of the brand. Must be unique.
                     *     Required in POST.
                     */
                    name: string;
                    /** @description The title shown in the browser while viewing the brand. */
                    page_title?: string;
                    /** @description An array of meta keywords to include in the HTML. */
                    meta_keywords?: string[];
                    /** @description A meta description to include. */
                    meta_description?: string;
                    /** @description A comma-separated list of keywords that can be used to locate this brand. */
                    search_keywords?: string;
                    /** @description Image URL used for this category on the storefront. Images can be uploaded via form file post to `/brands/{brandId}/image`, or by providing a publicly accessible URL in this field. */
                    image_url?: string;
                    /** @description The custom URL for the brand on the storefront. */
                    custom_url?: components["schemas"]["CatalogBrandsBrandIdPutRequestBodyContentApplicationJsonSchemaCustomUrl"];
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
                    "application/json": components["schemas"]["Brands_updateBrand_Response_200"];
                };
            };
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBrandRequestNotFoundError"];
                };
            };
            /** @description The `Brand` was in conflict with another product. This is the result of duplicate unique values, such as `name`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBrandRequestConflictError"];
                };
            };
            /** @description The `Brand` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBrandRequestUnprocessableEntityError"];
                };
            };
        };
    };
    brands_deleteBrand: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
            /** @description An error response. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFoundError"];
                };
            };
        };
    };
    images_createBrandImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
                    "application/json": components["schemas"]["Images_createBrandImage_Response_200"];
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandImageRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandImageRequestNotFoundError"];
                };
            };
            /** @description Image was not valid. This is the result of a missing `image_file` field, or of an incorrect file type. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandImageRequestUnprocessableEntityError"];
                };
            };
        };
    };
    images_deleteBrandImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
    metafields_getBrandMetafields: {
        parameters: {
            query?: {
                /** @description Filter items by ID. */
                id?: number;
                /** @description Filter results to those whose ID is in this list. */
                "id:in"?: number[];
                /** @description Filter results to those whose ID is not in this list. */
                "id:not_in"?: number[];
                /** @description Filter results to those whose ID is greater than or equal to this value. */
                "id:min"?: number[];
                /** @description Filter results to those whose ID is less than or equal to this value. */
                "id:max"?: number[];
                /** @description Filter results to those whose ID is greater than this value. */
                "id:greater"?: number[];
                /** @description Filter results to those whose ID is less than this value. */
                "id:less"?: number[];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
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
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
                    "application/json": components["schemas"]["Metafields_getBrandMetafields_Response_200"];
                };
            };
        };
    };
    metafields_createBrandMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
                    "application/json": components["schemas"]["Metafields_createBrandMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandMetafieldRequestBadRequestError"];
                };
            };
            /** @description The `Metafield` was in conflict with another `Metafield`. This can be the result of duplicate unique key combination of the appʼs client id, namespace, key, resource_type, and resource_id. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandMetafieldRequestConflictError"];
                };
            };
            /** @description The `Metafield` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateBrandMetafieldRequestUnprocessableEntityError"];
                };
            };
        };
    };
    metafields_getBrandMetafield: {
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
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
                    "application/json": components["schemas"]["Metafields_getBrandMetafield_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetBrandMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_updateBrandMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
                /** @description The ID of the `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldBase_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_updateBrandMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBrandMetafieldRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBrandMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_deleteBrandMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the brand to which the resource belongs. */
                brand_id: number;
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
                    "application/json": components["schemas"]["DeleteBrandMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    batchMetafields_getBrandsMetafields: {
        parameters: {
            query?: {
                /** @description A comma-separated list of entity ID values that filter results to metafields that belong to one of the matching entities. */
                "resource_id:in"?: string;
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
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
                direction?: components["schemas"]["CatalogBrandsMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogBrandsMetafieldsGetParametersIncludeFieldsSchemaItems"][];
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
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetBrandsMetafieldsRequestBadRequestError"];
                };
            };
        };
    };
    batchMetafields_updateBrandsMetafields: {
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
                "application/json": components["schemas"]["CatalogBrandsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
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
                    "application/json": components["schemas"]["UpdateBrandsMetafieldsRequestBadRequestError"];
                };
            };
            /** @description JSON data is missing or invalid */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBrandsMetafieldsRequestUnprocessableEntityError"];
                };
            };
        };
    };
    batchMetafields_createBrandsMetafields: {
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
                "application/json": components["schemas"]["CatalogBrandsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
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
                    "application/json": components["schemas"]["CreateBrandsMetafieldsRequestBadRequestError"];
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
    batchMetafields_deleteBrandsMetafields: {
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
                    "application/json": components["schemas"]["DeleteBrandsMetafieldsRequestBadRequestError"];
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
}
