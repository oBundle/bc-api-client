// Generated from https://docs.bigcommerce.com/openapi/admin-catalog-products.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/catalog/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Products
         * @description Returns a list of **Products**. Optional filter parameters can be passed in.
         */
        get: operations["products_getProducts"];
        /**
         * Update Products (batch)
         * @description Updates products in batches. Batches are limited to 10 products.
         *
         *     **Required Fields**
         *     * `id` - product `id` is required for batch updates to products.
         *
         *     **Read-Only Fields**
         *     - `id`
         *     - `date_created`
         *     - `date_modified`
         *     - `calculated_price`
         *     - `base_variant_id`
         */
        put: operations["products_updateProducts"];
        /**
         * Create Product
         * @description Creates a *Product*. Only one product can be created at a time; however, you can create multiple product variants using the `variants` array.
         *
         *     **Required Fields:**
         *     - `name`
         *     - `type`
         *     - `weight`
         *     - `price`
         *     - `categories` (required when you enable the V2 product experience in the control panel)
         *
         *     **Read-Only Fields**
         *     - `id`
         *     - `date_created`
         *     - `date_modified`
         *     - `calculated_price`
         *     - `base_variant_id`
         *
         *     **Limits**
         *     - 250 characters product name length.
         *     - A product can have up to 1000 images. Each image file or image uploaded by URL can be up to 8 MB.
         *
         *     **Usage Notes**
         *     * You can create multiple product variants using the `variants` array.
         *     * This endpoint accepts a `video` array. To create a product video that accepts a `video` object, see [Create a Product Video](/developer/api-reference/rest/admin/catalog/products/videos/create-product-video) for information.
         */
        post: operations["products_createProduct"];
        /**
         * Delete Products
         * @description To delete *Product* objects, you must include a filter, such as `id:in` or any other supported query parameter. This requirement prevents you from inadvertently deleting every *Product* in a store with an unfiltered request. A `DELETE` request with no filter returns a `422` response.
         *
         *     > #### Note
         *     > The maximum number of products you can delete at one time is 250.
         *
         *     **Example**:
         *     To delete products with IDs 1, 2, and 3, use `DELETE /v3/catalog/products?id:in=1,2,3`.
         *
         *     ### Delete all products
         *
         *     No single request deletes an entire catalog; the filter requirement and the 250-product limit are both intentional safeguards against mass deletion. To remove every product, delete in batches until the catalog is empty:
         *
         *     1. Fetch a page of product IDs with `GET /v3/catalog/products?limit=250&include_fields=id`.
         *     2. Delete that batch with `DELETE /v3/catalog/products?id:in={comma-separated IDs}`.
         *     3. Repeat from step 1 until `GET /v3/catalog/products` returns an empty `data` array.
         *
         *     Deletions take effect immediately, so each request in step 1 reflects the products removed by the previous batch. Keep requesting the first page rather than paging through offsets, since the list shrinks as you delete.
         */
        delete: operations["products_deleteProducts"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product
         * @description Returns a single *Product*. Optional parameters can be passed in.
         */
        get: operations["products_getProduct"];
        /**
         * Update Product
         * @description Updates a *Product*.
         *
         *     **Limits**
         *     - A product can have up to 1000 images. Each image file or image uploaded by URL can be up to 8 MB.
         *
         *     **Read-Only Fields**
         *     - id
         *     - date_created
         *     - date_modified
         *     - calculated_price
         *     - base_variant_id
         */
        put: operations["products_updateProduct"];
        post?: never;
        /**
         * Delete Product
         * @description Deletes a *Product*.
         */
        delete: operations["products_deleteProduct"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/bulk-pricing-rules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Bulk Pricing Rules
         * @description Returns all *Bulk Pricing Rules*. Optional parameters can be passed in.
         */
        get: operations["bulkPricingRules_getAllBulkPricingRules"];
        put?: never;
        /**
         * Create Bulk Pricing Rule
         * @description Creates a *Bulk Pricing Rule*.
         */
        post: operations["bulkPricingRules_createBulkPricingRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Bulk Pricing Rule
         * @description Returns a single *Bulk Pricing Rule*. Optional parameters can be passed in.
         */
        get: operations["bulkPricingRules_getBulkPricingRule"];
        /**
         * Update Bulk Pricing Rule
         * @description Updates a *Bulk Pricing Rule*.
         *
         *     **Required Fields**
         *     * none
         *
         *     **Read-Only Fields**
         *     - id
         */
        put: operations["bulkPricingRules_updateBulkPricingRule"];
        post?: never;
        /**
         * Delete Bulk Pricing Rule
         * @description Deletes a *Bulk Pricing Rule*.
         */
        delete: operations["bulkPricingRules_deleteBulkPricingRule"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/category-assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Products Category Assignments
         * @description Returns a list of products category assignments.
         */
        get: operations["categoryAssignments_getProductsCategoryAssignments"];
        /**
         * Create Products Category Assignments
         * @description Creates products category assignments.
         */
        put: operations["categoryAssignments_createProductsCategoryAssignments"];
        post?: never;
        /**
         * Delete Products Category Assignments
         * @description Deletes products category assignments. A filter must be supplied.
         */
        delete: operations["categoryAssignments_deleteProductsCategoryAssignments"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/channel-assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Products Channel Assignments
         * @description Returns a list of products channel assignments.
         */
        get: operations["channelAssignments_getProductsChannelAssignments"];
        /**
         * Create Products Channel Assignments
         * @description Creates products channel assignments.
         *
         *     Notes:
         *      * Avoid parallel assignment requests if possible.
         *      * Do not make parallel assignment requests with the same product IDs.
         */
        put: operations["channelAssignments_createProductsChannelAssignments"];
        post?: never;
        /**
         * Delete Products Channel Assignments
         * @description Delete products channel assignments. A filter must be supplied.
         */
        delete: operations["channelAssignments_deleteProductsChannelAssignments"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/complex-rules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Complex Rules
         * @description Returns a list of all product *Complex Rules*. Optional parameters may be passed in.
         */
        get: operations["complexRules_getProductComplexRules"];
        put?: never;
        /**
         * Create Complex Rule
         * @description Creates a product *Complex Rule*.
         *
         *     **Required Fields**
         *     - conditions
         *     - modifier_id
         *     - modifier_value_id
         *     - variant_id
         *
         *     **Read-Only Fields**
         *     - complex_rule_id
         *     - conditions_id
         *     - rule_id
         *     - combination_id
         *     - id
         */
        post: operations["complexRules_createProductComplexRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/complex-rules/{complex_rule_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Complex Rule
         * @description Returns a single *Complex Rule*. Optional parameters can be passed in.
         */
        get: operations["complexRules_getProductComplexRule"];
        /**
         * Update Product Complex Rule
         * @description Updates a *Complex Rule*.
         *
         *     **Required Fields**:
         *     - none
         *
         *     **Read-Only Fields**:
         *     - complex_rule_id
         *     - conditions_id
         *     - rule_id
         *     - combination_id
         *     - id
         */
        put: operations["complexRules_updateProductComplexRule"];
        post?: never;
        /**
         * Delete Product Complex Rule
         * @description Deletes a product *Complex Rule*.
         */
        delete: operations["complexRules_deleteProductComplexRule"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/custom-fields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Custom Fields
         * @description Returns a list of product *Custom Fields*. You can pass in optional parameters.
         */
        get: operations["customFields_getProductCustomFields"];
        put?: never;
        /**
         * Create Product Custom Field
         * @description Creates a *Custom Field*.
         *
         *     **Required Fields:**
         *     - name
         *     - value
         *
         *     **Name-Value Pair Uniqueness**
         *     - Every name-value pair must be unique inside a product.
         *
         *     **Read-Only:**
         *     - id
         *
         *     **Limits**
         *     - 200 custom fields per product limit.
         *     - 250 characters per custom field limit.
         */
        post: operations["customFields_createProductCustomField"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/custom-fields/{custom_field_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Custom Field
         * @description Returns a *Custom Field*.
         */
        get: operations["customFields_getProductCustomField"];
        /**
         * Update Product Custom Field
         * @description Updates a *Custom Field*.
         *
         *     **Required Fields**
         *     - none
         *
         *     **Name-Value Pair Uniqueness**
         *     - Every name-value pair must be unique inside a product.
         *
         *     **Read-Only**
         *     - id
         *
         *      **Limits**
         *     - 200 custom fields per product limit.
         *     - 250 characters per custom field limit.
         */
        put: operations["customFields_updateProductCustomField"];
        post?: never;
        /**
         * Delete Product Custom Field
         * @description Deletes a product *Custom Field*.
         */
        delete: operations["customFields_deleteProductCustomField"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/images": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Images
         * @description Returns a list of *Product Images*. Optional parameters can be passed in.
         */
        get: operations["images_getProductImages"];
        put?: never;
        /**
         * Create Product Image
         * @description Creates a *Product Image*.
         *
         *      **Required Fields**
         *     - `image_file`, or
         *     - `image_url`
         *
         *     **Usage Notes**
         *     - `image_url` - `255` character limit
         *     - `Content-Type` - For `image_file`, use the `multipart/form-data` media type. For `image_url`, use the `application/json` type. See [Adding product images](/developer/docs/admin/catalog-and-inventory/products-overview#adding-product-images) for more information.
         *     - When you upload an `image_file`, send `description`, `sort_order`, and `is_thumbnail` as separate form fields in the same `multipart/form-data` request.
         *     - You can create only one image at a time. A product can have up to 1000 images.
         *     - Supported image file types are BMP, GIF, JPEG, PNG, and WEBP.
         *     - Each image file or image uploaded by URL can be up to 8 MB.
         */
        post: operations["images_createProductImage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/images/{image_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Image
         * @description Returns a single *Product Image*. Optional parameters can be passed in.
         */
        get: operations["images_getProductImage"];
        /**
         * Update Product Image
         * @description Updates a *Product Image*.
         *
         *     **Usage Notes**
         *     - `image_url` - `255` character limit
         *     - Supported image file types are BMP, GIF, JPEG, PNG, and WEBP.
         *     - Each image file or image uploaded by URL can be up to 8 MB.
         *     - For file uploads, send a POST request using the `multipart/form-data` media type
         */
        put: operations["images_updateProductImage"];
        post?: never;
        /**
         * Delete Product Image
         * @description Deletes a *Product Image*.
         */
        delete: operations["images_deleteProductImage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Metafields
         * @description Returns a list of *Product Metafields* for a single product. Optional parameters can be passed in.
         *
         *     To retrieve metafields for several products in one request, use [List Multiple Product Metafields](/developer/api-reference/rest/admin/catalog/products/batch-metafields/get-products-metafields), which takes no `product_id` and accepts a `resource_id:in` filter.
         */
        get: operations["metafields_getProductMetafields"];
        put?: never;
        /**
         * Create Product Metafield
         * @description Creates a *Product Metafield*.
         *
         *     **Required Fields:**
         *     * permission_set
         *     * namespace
         *     * key
         *     * value
         *
         *     **Note:** The maxiumum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        post: operations["metafields_createProductMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Metafield
         * @description Returns a single *Product Metafield*. Optional parameters can be passed in.
         */
        get: operations["metafields_getProductMetafield"];
        /**
         * Update Product Metafield
         * @description Updates a *Product Metafield*.
         *
         *     **Required Fields**
         *     * none
         *
         *     **Read-Only Fields**
         *     * id
         *     * These fields can only be modified using the API account that created the metafield:
         *     	* `namespace`
         *     	* `key`
         *     	* `permission_set`
         *     	* `value`
         *
         *     **Usage Notes**
         *     * Attempting to modify the `namespace`, `key`, `permission_set`, or `value` field using an API account different from the one used to create those metafields will result in a `403` error message.
         */
        put: operations["metafields_updateProductMetafield"];
        post?: never;
        /**
         * Delete Product Metafield
         * @description Deletes a *Product Metafield*.
         */
        delete: operations["metafields_deleteProductMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Multiple Product Metafields
         * @description Returns a list of *Product Metafields* across products. This endpoint does not take a `product_id` path parameter, so you can retrieve metafields for several products in a single request instead of calling [List Product Metafields](/developer/api-reference/rest/admin/catalog/products/metafields/get-product-metafields) once per product.
         *
         *     Use the `resource_id:in` query parameter to limit the response to specific products:
         *
         *     ```http
         *     GET /stores/{store_hash}/v3/catalog/products/metafields?resource_id:in=1218,1217&page=1&limit=250
         *     ```
         *
         *     Omit `resource_id:in` to return metafields for all products in the catalog. Each metafield in the response includes a `resource_id` field that identifies the product it belongs to.
         */
        get: operations["batchMetafields_getProductsMetafields"];
        /**
         * Update Multiple Metafields
         * @description Update multiple metafields.
         */
        put: operations["batchMetafields_updateProductsMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createProductsMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all product metafields.
         */
        delete: operations["batchMetafields_deleteProductsMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/reviews": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Reviews
         * @description Returns a list of all *Product Reviews*. Optional parameters can be passed in.
         */
        get: operations["reviews_getProductReviews"];
        put?: never;
        /**
         * Create Product Review
         * @description Creates a *Product Review*.
         *
         *     **Required Fields**
         *     - title
         *     - date_reviewed
         *
         *     **Read-Only Fields**
         *     * id
         */
        post: operations["reviews_createProductReview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/reviews/{review_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Review
         * @description Returns a single *Product Review*. Optional parameters maybe passed in.
         */
        get: operations["reviews_getProductReview"];
        /**
         * Update Product Review
         * @description Updates a *Product Review*.
         *
         *     **Required Fields**
         *     * none
         *
         *     **Read-Only Fields**
         *     * id
         */
        put: operations["reviews_updateProductReview"];
        post?: never;
        /**
         * Delete Product Review
         * @description Deletes a *Product Review*.
         */
        delete: operations["reviews_deleteProductReview"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Catalog Summary
         * @description Returns a lightweight inventory summary from the BigCommerce Catalog.
         *
         *     The inventory summary includes:
         *     * "inventory_count"
         *     * "variant_count"
         *     * "inventory_value"
         *     * "highest_variant_price"
         *     * "average_variant_price"
         *     * "lowest_variant_price"
         *     * "oldest_variant_date"
         *     * "newest_variant_date"
         *     * "primary_category_id"
         *     * "primary_category_name"
         */
        get: operations["summary_getCatalogSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/videos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Videos
         * @description Returns a list of *Product Videos*. Optional parameters can be passed in.
         */
        get: operations["videos_getProductVideos"];
        put?: never;
        /**
         * Create Product Video
         * @description Creates a *Product Video*.
         *
         *     **Required Fields**
         *     * video_id
         *
         *     **Read-Only Fields**
         *     * id
         *
         *     Publicly accessible URLs are valid parameters.
         *
         *     The Catalog API integrates with third-party YouTube, and you must load videos through YouTube.
         *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
         */
        post: operations["videos_createProductVideo"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/videos/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Video
         * @description Returns a single *Product Video*. Optional parameters can be passed in.
         */
        get: operations["videos_getProductVideo"];
        /**
         * Update Product Video
         * @description Updates a *Product Video.
         *
         *     **Required Fields**
         *     * none
         *
         *     **Read-Only Fields**
         *     * id
         *
         *     The Catalog API integrates with third-party YouTube, and you must load videos through YouTube.
         *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
         */
        put: operations["videos_updateProductVideo"];
        post?: never;
        /**
         * Delete Product Video
         * @description Deletes a *Product Video*.
         */
        delete: operations["videos_deleteProductVideo"];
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
         * IncludeParamBaseItems
         * @enum {string}
         */
        IncludeParamBaseItems: "bulk_pricing_rules" | "channels" | "custom_fields" | "images" | "modifiers" | "options" | "parent_relations" | "primary_image" | "reviews" | "variants" | "videos";
        /** IncludeParamBase */
        IncludeParamBase: components["schemas"]["IncludeParamBaseItems"][];
        /**
         * CatalogProductsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * CatalogProductsGetParametersDirection
         * @enum {string}
         */
        CatalogProductsGetParametersDirection: "asc" | "desc";
        /**
         * CatalogProductsGetParametersSort
         * @enum {string}
         */
        CatalogProductsGetParametersSort: "id" | "name" | "sku" | "price" | "date_modified" | "date_last_imported" | "inventory_level" | "is_visible" | "total_sold" | "calculated_price" | "available_to_sell" | "qty_backordered" | "backorder_limit";
        /**
         * CatalogProductsGetParametersCondition
         * @enum {string}
         */
        CatalogProductsGetParametersCondition: "new" | "used" | "refurbished";
        /**
         * CatalogProductsGetParametersIsFeatured
         * @enum {string}
         */
        CatalogProductsGetParametersIsFeatured: "1" | "0";
        /**
         * CatalogProductsGetParametersType
         * @enum {string}
         */
        CatalogProductsGetParametersType: "digital" | "physical";
        /**
         * CatalogProductsGetParametersKeywordContext
         * @enum {string}
         */
        CatalogProductsGetParametersKeywordContext: "shopper" | "merchant";
        /**
         * CatalogProductsGetParametersAvailability
         * @enum {string}
         */
        CatalogProductsGetParametersAvailability: "available" | "disabled" | "preorder";
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsType
         * @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download.
         * @enum {string}
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsType: "physical" | "digital";
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsInventoryTracking
         * @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out.
         * @enum {string}
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsInventoryTracking: "none" | "product" | "variant";
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsAvailability
         * @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders.
         * @enum {string}
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsAvailability: "available" | "disabled" | "preorder";
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsGiftWrappingOptionsType
         * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
         *
         *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
         * @enum {string}
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsGiftWrappingOptionsType: "any" | "none" | "list";
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsCondition
         * @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`.
         * @enum {string}
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsCondition: "New" | "Used" | "Refurbished";
        /**
         * customUrl_Full
         * @description The custom URL for the product on the storefront. If not provided in the POST request, the URL will be autogenerated from the product name.
         */
        customUrl_Full: {
            /** @description Product URL on the storefront. */
            url?: string;
            /** @description Returns `true` if the URL has been changed from its default state (the auto-assigned URL that BigCommerce provides). */
            is_customized?: boolean;
            /** @description Optional field. This field automatically creates a dynamic 301 redirect when a product URL change occurs with a PUT request. Existing dynamic redirects will automatically update to a new URL to avoid a loop. */
            create_redirect?: boolean;
        };
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsOpenGraphType
         * @description Type of product, defaults to `product`.
         * @enum {string}
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsOpenGraphType: "product" | "album" | "book" | "drink" | "food" | "game" | "movie" | "song" | "tv_show";
        /**
         * productCustomField_Put
         * @description The model for a PUT to update a custom field on a product.
         */
        productCustomField_Put: {
            /**
             * @description The unique numeric ID of the custom field; increments sequentially. Required to update existing custom field in /PUT request.
             *     Read-Only
             */
            id?: number;
            /** @description The name of the field, shown on the storefront, orders, etc. Required for /POST */
            name: string;
            /** @description The name of the field, shown on the storefront, orders, etc. Required for /POST */
            value: string;
        };
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItemsType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItemsType: "price" | "percent" | "fixed";
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItemsAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItemsAmount: number | string;
        /** CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItems */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItems: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItemsType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             *     Required in /POST.
             */
            amount: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItemsAmount"];
        };
        /**
         * productImage_Full
         * @description Common ProductImage properties.
         */
        productImage_Full: {
            /** @description Flag for identifying whether the image is used as the productʼs thumbnail. */
            is_thumbnail?: boolean;
            /** @description The order in which the image will be displayed on the product page. Higher integers give the image a lower priority. When updating, if the image is given a lower priority, all images with a `sort_order` the same as or greater than the imageʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The description for the image. */
            description?: string;
            /**
             * Format: date-time
             * @description The date on which the product image was modified.
             */
            date_modified?: string;
            /** @description The unique numeric ID of the image; increments sequentially. */
            id?: number;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /**
             * @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file.
             *
             *     Cannot be used with `image_file`.
             */
            image_url?: string;
            /** @description The zoom URL for this image. By default, this is used as the zoom image on product pages when zoom images are enabled. You should provide an image smaller than 1280x1280; otherwise, the API returns a resized image. */
            url_zoom?: string;
            /** @description The standard URL for this image. By default, this is used for product-page images. */
            url_standard?: string;
            /** @description The thumbnail URL for this image. By default, this is the image size used on the category page and in side panels. */
            url_thumbnail?: string;
            /** @description The tiny URL for this image. By default, this is the image size used for thumbnails beneath the product image on a product page. */
            url_tiny?: string;
        };
        /**
         * primaryImage_Full
         * @description Common PrimaryImage properties.
         */
        primaryImage_Full: {
            /** @description The unique numeric ID of the image; increments sequentially. */
            id?: number;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /** @description Flag for identifying whether the image is used as the productʼs thumbnail. */
            is_thumbnail?: boolean;
            /** @description The order in which the image will be displayed on the product page. Higher integers give the image a lower priority. When updating, if the image is given a lower priority, all images with a `sort_order` the same as or greater than the imageʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The description for the image. */
            description?: string;
            /**
             * @description The local path to the original image file uploaded to BigCommerce. Use image_url when creating a product.
             *
             *     Must be sent as a `multipart/form-data` field in the request body. Limit of 8 MB per file.
             */
            image_file?: string;
            /** @description The zoom URL for this image. By default, this is used as the zoom image on product pages when zoom images are enabled. You should provide an image smaller than 1280x1280; otherwise, the API returns a resized image. */
            url_zoom?: string;
            /** @description The standard URL for this image. By default, this is used for product-page images. */
            url_standard?: string;
            /** @description The thumbnail URL for this image. By default, this is the image size used on the category page and in side panels. */
            url_thumbnail?: string;
            /** @description The tiny URL for this image. By default, this is the image size used for thumbnails beneath the product image on a product page. */
            url_tiny?: string;
            /**
             * Format: date-time
             * @description The date on which the product image was modified.
             */
            date_modified?: string;
        };
        /**
         * ProductVideoBaseType
         * @description The video type (a short name of a host site).
         * @enum {string}
         */
        ProductVideoBaseType: "youtube";
        /**
         * productVideo_Full
         * @description A product video model.
         */
        productVideo_Full: {
            /** @description The title for the video. If left blank, this will be filled in according to data on a host site. */
            title?: string;
            /** @description The description for the video. If left blank, this will be filled in according to data on a host site. */
            description?: string;
            /** @description The order in which the video will be displayed on the product page. Higher integers give the video a lower priority. When updating, if the video is given a lower priority, all videos with a `sort_order` the same as or greater than the videoʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The video type (a short name of a host site). */
            type?: components["schemas"]["ProductVideoBaseType"];
            /** @description The ID of the video on a host site. */
            video_id?: string;
            /** @description The unique numeric ID of the product video; increments sequentially. */
            id?: number;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /** @description Length of the video. This will be filled in according to data on a host site. */
            length?: string;
        };
        /**
         * ProductOptionBaseType
         * @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch.
         * @enum {string}
         */
        ProductOptionBaseType: "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * ProductOptionConfigFullDateLimitMode
         * @description (date) The type of limit that is allowed to be entered on a date option.
         * @enum {string}
         */
        ProductOptionConfigFullDateLimitMode: "earliest" | "range" | "latest";
        /**
         * ProductOptionConfigFullFileTypesMode
         * @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types.
         * @enum {string}
         */
        ProductOptionConfigFullFileTypesMode: "specific" | "all";
        /**
         * ProductOptionConfigFullNumberLimitMode
         * @description (numbers_only_text) The type of limit on values entered for a number option.
         * @enum {string}
         */
        ProductOptionConfigFullNumberLimitMode: "lowest" | "highest" | "range";
        /**
         * ProductOptionConfigFullProductListShippingCalc
         * @description (product_list, product_list_with_images) How to factor the optional productʼs weight and package dimensions into the shipping quote. Values: `none` - donʼt adjust; `weight` - use shipping weight only; `package` - use weight and dimensions.
         * @enum {string}
         */
        ProductOptionConfigFullProductListShippingCalc: "none" | "weight" | "package";
        /**
         * productOptionConfig_Full
         * @description The values for option config can vary based on the Modifier created.
         */
        productOptionConfig_Full: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601–formatted string, or on a text option as a string. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["ProductOptionConfigFullDateLimitMode"];
            /**
             * Format: date
             * @description (date) The earliest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_earliest_value?: string;
            /**
             * Format: date
             * @description (date) The latest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_latest_value?: string;
            /** @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types. */
            file_types_mode?: components["schemas"]["ProductOptionConfigFullFileTypesMode"];
            /**
             * @description (file) The type of files allowed to be uploaded if the `file_type_option` is set to `specific`. Values:
             *       `images` - Allows upload of image MIME types (`bmp`, `gif`, `jpg`, `jpeg`, `jpe`, `jif`, `jfif`, `jfi`, `png`, `wbmp`, `xbm`, `tiff`). `documents` - Allows upload of document MIME types (`txt`, `pdf`, `rtf`, `doc`, `docx`, `xls`, `xlsx`, `accdb`, `mdb`, `one`, `pps`, `ppsx`, `ppt`, `pptx`, `pub`, `odt`, `ods`, `odp`, `odg`, `odf`).
             *       `other` - Allows file types defined in the `file_types_other` array.
             */
            file_types_supported?: string[];
            /** @description (file) A list of other file types allowed with the file upload option. */
            file_types_other?: string[];
            /** @description (file) The maximum size for a file that can be used with the file upload option. This will still be limited by the server. */
            file_max_size?: number;
            /** @description (text, multi_line_text) Flag to validate the length of a text or multi-line text input. */
            text_characters_limited?: boolean;
            /** @description (text, multi_line_text) The minimum length allowed for a text or multi-line text option. */
            text_min_length?: number;
            /** @description (text, multi_line_text) The maximum length allowed for a text or multi line text option. */
            text_max_length?: number;
            /** @description (multi_line_text) Flag to validate the maximum number of lines allowed on a multi-line text input. */
            text_lines_limited?: boolean;
            /** @description (multi_line_text) The maximum number of lines allowed on a multi-line text input. */
            text_max_lines?: number;
            /** @description (numbers_only_text) Flag to limit the value of a number option. */
            number_limited?: boolean;
            /** @description (numbers_only_text) The type of limit on values entered for a number option. */
            number_limit_mode?: components["schemas"]["ProductOptionConfigFullNumberLimitMode"];
            /**
             * Format: double
             * @description (numbers_only_text) The lowest allowed value for a number option if `number_limited` is true.
             */
            number_lowest_value?: number;
            /**
             * Format: double
             * @description (numbers_only_text) The highest allowed value for a number option if `number_limited` is true.
             */
            number_highest_value?: number;
            /** @description (numbers_only_text) Flag to limit the input on a number option to whole numbers only. */
            number_integers_only?: boolean;
            /** @description (product_list, product_list_with_images) Flag for automatically adjusting inventory on a product included in the list. */
            product_list_adjusts_inventory?: boolean;
            /** @description (product_list, product_list_with_images) Flag to add the optional productʼs price to the main productʼs price. */
            product_list_adjusts_pricing?: boolean;
            /** @description (product_list, product_list_with_images) How to factor the optional productʼs weight and package dimensions into the shipping quote. Values: `none` - donʼt adjust; `weight` - use shipping weight only; `package` - use weight and dimensions. */
            product_list_shipping_calc?: components["schemas"]["ProductOptionConfigFullProductListShippingCalc"];
        };
        /**
         * ProductOptionOptionValueBaseValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. If no data is available, returns `null`.
         */
        ProductOptionOptionValueBaseValueData: Record<string, unknown>;
        /**
         * productOptionOptionValue_Full
         * @description Product Option `option_value`.
         */
        productOptionOptionValue_Full: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. If no data is available, returns `null`. */
            value_data?: components["schemas"]["ProductOptionOptionValueBaseValueData"] | null;
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /**
         * productOption_Base
         * @description Common Option properties.
         */
        productOption_Base: {
            /** @description The unique numerical ID of the option, increments sequentially. */
            id?: number | null;
            /** @description The unique numerical ID of the product to which the option belongs. */
            product_id?: number;
            /** @description The name of the option shown on the storefront. */
            display_name?: string;
            /** @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch. */
            type?: components["schemas"]["ProductOptionBaseType"];
            config?: components["schemas"]["productOptionConfig_Full"];
            /** @description Order in which the option is displayed on the storefront. */
            sort_order?: number;
            option_values?: components["schemas"]["productOptionOptionValue_Full"][];
        };
        /**
         * ProductModifierBaseType
         * @description BigCommerce API, which determines how it will display on the storefront. Acceptable values: `date`, `checkbox`, `file`, `text`, `multi_line_text`, `numbers_only_text`, `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. Required in a /POST.
         * @enum {string}
         */
        ProductModifierBaseType: "date" | "checkbox" | "file" | "text" | "multi_line_text" | "numbers_only_text" | "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * ConfigFullDateLimitMode
         * @description (date) The type of limit that is allowed to be entered on a date option.
         * @enum {string}
         */
        ConfigFullDateLimitMode: "earliest" | "range" | "latest";
        /**
         * ConfigFullFileTypesMode
         * @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types.
         * @enum {string}
         */
        ConfigFullFileTypesMode: "specific" | "all";
        /**
         * ConfigFullNumberLimitMode
         * @description (numbers_only_text) The type of limit on values entered for a number option.
         * @enum {string}
         */
        ConfigFullNumberLimitMode: "lowest" | "highest" | "range";
        /**
         * ConfigFullProductListShippingCalc
         * @description (product_list, product_list_with_images) How to factor the optional productʼs weight and package dimensions into the shipping quote. Values: `none` - donʼt adjust; `weight` - use shipping weight only; `package` - use weight and dimensions.
         * @enum {string}
         */
        ConfigFullProductListShippingCalc: "none" | "weight" | "package";
        /**
         * config_Full
         * @description The values for option config can vary based on the Modifier created.
         */
        config_Full: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601–formatted string, or on a text option as a string. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["ConfigFullDateLimitMode"];
            /**
             * Format: date
             * @description (date) The earliest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_earliest_value?: string;
            /**
             * Format: date
             * @description (date) The latest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_latest_value?: string;
            /** @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types. */
            file_types_mode?: components["schemas"]["ConfigFullFileTypesMode"];
            /**
             * @description (file) The type of files allowed to be uploaded if the `file_type_option` is set to `specific`. Values:
             *       `images` - Allows upload of image MIME types (`bmp`, `gif`, `jpg`, `jpeg`, `jpe`, `jif`, `jfif`, `jfi`, `png`, `wbmp`, `xbm`, `tiff`). `documents` - Allows upload of document MIME types (`txt`, `pdf`, `rtf`, `doc`, `docx`, `xls`, `xlsx`, `accdb`, `mdb`, `one`, `pps`, `ppsx`, `ppt`, `pptx`, `pub`, `odt`, `ods`, `odp`, `odg`, `odf`).
             *       `other` - Allows file types defined in the `file_types_other` array.
             */
            file_types_supported?: string[];
            /** @description (file) A list of other file types allowed with the file upload option. */
            file_types_other?: string[];
            /** @description (file) The maximum size for a file that can be used with the file upload option. This will still be limited by the server. */
            file_max_size?: number;
            /** @description (text, multi_line_text) Flag to validate the length of a text or multi-line text input. */
            text_characters_limited?: boolean;
            /** @description (text, multi_line_text) The minimum length allowed for a text or multi-line text option. */
            text_min_length?: number;
            /** @description (text, multi_line_text) The maximum length allowed for a text or multi line text option. */
            text_max_length?: number;
            /** @description (multi_line_text) Flag to validate the maximum number of lines allowed on a multi-line text input. */
            text_lines_limited?: boolean;
            /** @description (multi_line_text) The maximum number of lines allowed on a multi-line text input. */
            text_max_lines?: number;
            /** @description (numbers_only_text) Flag to limit the value of a number option. */
            number_limited?: boolean;
            /** @description (numbers_only_text) The type of limit on values entered for a number option. */
            number_limit_mode?: components["schemas"]["ConfigFullNumberLimitMode"];
            /**
             * Format: double
             * @description (numbers_only_text) The lowest allowed value for a number option if `number_limited` is true.
             */
            number_lowest_value?: number;
            /**
             * Format: double
             * @description (numbers_only_text) The highest allowed value for a number option if `number_limited` is true.
             */
            number_highest_value?: number;
            /** @description (numbers_only_text) Flag to limit the input on a number option to whole numbers only. */
            number_integers_only?: boolean;
            /** @description (product_list, product_list_with_images) Flag for automatically adjusting inventory on a product included in the list. */
            product_list_adjusts_inventory?: boolean;
            /** @description (product_list, product_list_with_images) Flag to add the optional productʼs price to the main productʼs price. */
            product_list_adjusts_pricing?: boolean;
            /** @description (product_list, product_list_with_images) How to factor the optional productʼs weight and package dimensions into the shipping quote. Values: `none` - donʼt adjust; `weight` - use shipping weight only; `package` - use weight and dimensions. */
            product_list_shipping_calc?: components["schemas"]["ConfigFullProductListShippingCalc"];
        };
        /**
         * ProductModifierOptionValueBaseValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. If no data is available, returns `null`.
         */
        ProductModifierOptionValueBaseValueData: Record<string, unknown>;
        /**
         * AdjusterFullAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        AdjusterFullAdjuster: "relative" | "percentage";
        /**
         * adjuster_Full
         * @description Adjuster for Complex Rules.
         */
        adjuster_Full: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["AdjusterFullAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /** AdjustersFullPurchasingDisabled */
        AdjustersFullPurchasingDisabled: {
            /** @description Flag for whether the modifier value disables purchasing when selected on the storefront. This can be used for temporarily disabling a particular modifier value. */
            status?: boolean;
            /** @description The message displayed on the storefront when the purchasing disabled status is `true`. */
            message?: string;
        };
        /** adjusters_Full */
        adjusters_Full: {
            price?: components["schemas"]["adjuster_Full"];
            weight?: components["schemas"]["adjuster_Full"];
            /** @description The URL for an image displayed on the storefront when the modifier value is selected.Limit of 8MB per file. */
            image_url?: string;
            purchasing_disabled?: components["schemas"]["AdjustersFullPurchasingDisabled"];
        };
        /**
         * productModifierOptionValue_Full
         * @description Product Modifer `option_value`.
         */
        productModifierOptionValue_Full: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. If no data is available, returns `null`. */
            value_data?: components["schemas"]["ProductModifierOptionValueBaseValueData"] | null;
            adjusters?: components["schemas"]["adjusters_Full"];
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
            option_id?: number;
        };
        /**
         * productModifier_Full
         * @description Product Modifier
         */
        productModifier_Full: {
            /** @description BigCommerce API, which determines how it will display on the storefront. Acceptable values: `date`, `checkbox`, `file`, `text`, `multi_line_text`, `numbers_only_text`, `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. Required in a /POST. */
            type: components["schemas"]["ProductModifierBaseType"];
            /** @description Whether or not this modifer is required or not at checkout. Required in a /POST. */
            required: boolean;
            /** @description The order the modifiers display on the product detail page. */
            sort_order?: number;
            config?: components["schemas"]["config_Full"];
            /** @description The name of the option shown on the storefront. */
            display_name?: string;
            /** @description The unique numeric ID of the modifier; increments sequentially. */
            id?: number;
            /** @description The unique numeric ID of the product to which the option belongs. */
            product_id?: number;
            /** @description The unique option name. Auto-generated from the display name, a timestamp, and the product ID. */
            name?: string;
            option_values?: components["schemas"]["productModifierOptionValue_Full"][];
        };
        /**
         * CatalogProductsGetResponsesContentApplicationJsonSchemaDataItems
         * @description Base Product response
         */
        CatalogProductsGetResponsesContentApplicationJsonSchemaDataItems: {
            /** @description ID of the product. Read-Only. */
            id?: number;
            /** @description A unique product name. */
            name?: string;
            /** @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download. */
            type?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsType"];
            /** @description A unique user-defined alphanumeric product code/stock keeping unit (SKU). */
            sku?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Weight of the product, which can be used when calculating shipping costs. This is based on the unit set on the store */
            weight?: number;
            /** @description Width of the product, which can be used when calculating shipping costs. */
            width?: number;
            /** @description Depth of the product, which can be used when calculating shipping costs. */
            depth?: number;
            /** @description Height of the product, which can be used when calculating shipping costs. */
            height?: number;
            /** @description The price of the product. The price should include or exclude tax, based on the store settings. */
            price?: number;
            /** @description The cost price of the product. Stored for reference only; it is not used or displayed anywhere on the store. */
            cost_price?: number;
            /** @description The retail cost of the product. If entered, the retail cost price will be shown on the product page. */
            retail_price?: number;
            /** @description If entered, the sale price will be used instead of value in the price field when calculating the productʼs cost. */
            sale_price?: number;
            /**
             * Format: double
             * @description Minimum Advertised Price.
             */
            map_price?: number;
            /**
             * Format: double
             * @description The ID of the tax class applied to the product. (NOTE: Value ignored if automatic tax is enabled.)
             */
            tax_class_id?: number;
            /** @description Tax Codes, such as AvaTax System Tax Codes, identify products and services that fall into special sales-tax categories. By using these codes, merchants who subscribe to a tax provider integration, such as BigCommerceʼs Avalara Premium, can calculate sales taxes more accurately. Stores without a tax provider will ignore the code when calculating sales tax. Do not pass more than one code. The codes are case-sensitive. For details, please see the tax providerʼs documentation. */
            product_tax_code?: string;
            /** @description An array of IDs for the categories to which this product belongs. When updating a product, if an array of categories is supplied, all product categories will be overwritten. Does not accept more than 1,000 ID values. */
            categories?: number[];
            /** @description You can add a product to an existing brand during a product /PUT or /POST use the `brand_id` field. The response body can include `brand_id'. */
            brand_id?: number;
            /**
             * @description Current inventory level of the product. You must track inventory by _product_ for this to take effect (see the `inventory_tracking` field). The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a product cannot exceed 2,147,483,647 in the catalog. If you exceed the limit, the store sets the inventory level to the limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description Inventory warning level for the product. When the productʼs inventory level drops below the warning level, the store owner will be informed. Simple inventory tracking must be enabled (see the `inventory_tracking` field) for this to take any effect. */
            inventory_warning_level?: number;
            /** @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out. */
            inventory_tracking?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsInventoryTracking"];
            /** @description A fixed shipping cost for the product. If defined, this value will be used during checkout instead of normal shipping-cost calculation. */
            fixed_cost_shipping_price?: number;
            /** @description Flag used to indicate whether the product has free shipping. If `true`, the shipping cost for the product will be zero. */
            is_free_shipping?: boolean;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the product will be displayed. If `false`, the product will be hidden from view. */
            is_visible?: boolean;
            /** @description Flag to determine whether the product should be included in the `featured products` panel when viewing the store. */
            is_featured?: boolean;
            /** @description An array of IDs for the related products. */
            related_products?: number[];
            /** @description Warranty information displayed on the product page. Can include HTML formatting. */
            warranty?: string;
            /** @description The BIN picking number for the product. */
            bin_picking_number?: string;
            /** @description The layout template file used to render this product. This field applies only to stores with a Blueprint theme applied, and the returned value is a template file from the store's Blueprint theme. Custom Stencil template associations are not returned in this field. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description The product UPC code, which is used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string;
            /** @description A comma-separated list of keywords that can be used to locate the product when searching the store. */
            search_keywords?: string;
            /** @description Availability text displayed on the checkout page, under the product title. Tells the customer how long it will normally take to ship this product, such as: 'Usually ships in 24 hours.' */
            availability_description?: string;
            /** @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders. */
            availability?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsAvailability"];
            /**
             * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_type?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsGiftWrappingOptionsType"];
            /**
             * @description A list of gift-wrapping option IDs.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_list?: number[];
            /** @description Priority to give this product when included in product lists on category pages and in search results. Lower integers will place the product closer to the top of the results. */
            sort_order?: number;
            /** @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`. */
            condition?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsCondition"];
            /** @description Flag used to determine whether the product condition is shown to the customer on the product page. */
            is_condition_shown?: boolean;
            /** @description The minimum quantity an order must contain, to be eligible to purchase this product. */
            order_quantity_minimum?: number;
            /** @description The maximum quantity an order can contain when purchasing the product. */
            order_quantity_maximum?: number;
            /** @description Custom title for the product page. If not defined, the product name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the product page. If not defined, the storeʼs default keywords will be used. */
            meta_keywords?: string[];
            /** @description Custom meta description for the product page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /**
             * @deprecated
             * @description The number of times the product has been viewed.
             */
            view_count?: number;
            /**
             * Format: date-time
             * @description Pre-order release date. See the `availability` field for details on setting a productʼs availability to accept pre-orders.
             */
            preorder_release_date?: string | null;
            /** @description Custom expected-date message to display on the product page. If undefined, the message defaults to the storewide setting. Can contain the `%%DATE%%` placeholder, which will be substituted for the release date. */
            preorder_message?: string;
            /**
             * @description If set to true then on the preorder release date the preorder status will automatically be removed.
             *     If set to false, then on the release date the preorder status **will not** be removed. It will need to be changed manually either in the
             *     control panel or using the API. Using the API set `availability` to `available`.
             */
            is_preorder_only?: boolean;
            /** @description False by default, indicating that this productʼs price should be shown on the product page. If set to `true`, the price is hidden. (NOTE: To successfully set `is_price_hidden` to `true`, the `availability` value must be `disabled`.) */
            is_price_hidden?: boolean;
            /** @description By default, an empty string. If `is_price_hidden` is `true`, the value of `price_hidden_label` is displayed instead of the price. (NOTE: To successfully set a non-empty string value with `is_price_hidden` set to `true`, the `availability` value must be `disabled`.) */
            price_hidden_label?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
            /** @description Type of product, defaults to `product`. */
            open_graph_type?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsOpenGraphType"];
            /** @description Title of the product, if not specified the product name will be used instead. */
            open_graph_title?: string;
            /** @description Description to use for the product, if not specified then the meta_description will be used instead. */
            open_graph_description?: string;
            /** @description Flag to determine if product description or open graph description is used. */
            open_graph_use_meta_description?: boolean;
            /** @description Flag to determine if product name or open graph name is used. */
            open_graph_use_product_name?: boolean;
            /** @description Flag to determine if product image or open graph image is used. */
            open_graph_use_image?: boolean;
            /** @description Global Trade Item Number */
            gtin?: string;
            /** @description Manufacturer Part Number */
            mpn?: string;
            /** @description the date when the Product had been imported */
            date_last_imported?: string | null;
            /** @description The total (cumulative) rating for the product. */
            reviews_rating_sum?: number;
            /** @description The number of times the product has been rated. */
            reviews_count?: number;
            /** @description The total quantity of this product sold. */
            total_sold?: number;
            /** @description 200 maximum custom fields per product. 255 maximum characters per custom field. */
            custom_fields?: components["schemas"]["productCustomField_Put"][];
            bulk_pricing_rules?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItemsBulkPricingRulesItems"][];
            images?: components["schemas"]["productImage_Full"][];
            primary_image?: components["schemas"]["primaryImage_Full"] | null;
            /**
             * @description The Catalog API integrates with third-party YouTube.
             *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
             */
            videos?: components["schemas"]["productVideo_Full"][];
            /**
             * Format: date-time
             * @description The date on which the product was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the product was last modified.
             *
             *     This value changes when the product record itself changes, for example when you update a product using the Catalog API or edit the product in the control panel. Changes to fields such as the product's name, description, pricing, categories, custom fields, images, options, modifiers, and variants update this value.
             *
             *     Inventory is a separate entity from the product, so a stock change does not always update `date_modified`. Inventory updates that the [Inventory API](/developer/docs/admin/catalog-and-inventory/inventory-adjustments) processes, including stock edits made from the control panel **Products** list, leave `date_modified` unchanged. Inventory updates that the Catalog API processes, such as a `PUT` request that sets `inventory_level`, update it.
             *
             *     To track when a product or its stock changes, use the `store/product/updated` and `store/product/inventory/updated` [webhooks](/developer/docs/integrations/webhooks/event-reference/events#products) rather than polling `date_modified`.
             */
            date_modified?: string;
            /** @description The unique identifier of the base variant associated with a simple product. This value is `null` for complex products. */
            base_variant_id?: number | null;
            /** @description The calculated_price is derived from the default price and sale price of the product. It is equal to the sale price if set or the default price if there is not a sale price present. Depending on your store settings and customer group, or channel-specific pricing, this value may or may not be equal to the price seen on the storefront. */
            calculated_price?: number;
            options?: components["schemas"]["productOption_Base"][];
            modifiers?: components["schemas"]["productModifier_Full"][];
            /** @description Indicates that the product is in an Option Set (legacy V2 concept). */
            option_set_id?: number | null;
            /** @description Legacy template setting which controls if the option set shows up to the side of or below the product image and description. */
            option_set_display?: string;
            /** @description The channels to which the product is assigned. This field only appears in the response if you include `channels` in the `include` query parameter. */
            channels?: number[];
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
        /** Products_getProducts_Response_200 */
        Products_getProducts_Response_200: {
            data?: components["schemas"]["CatalogProductsGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * CatalogProductsPutParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsPutParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * ProductPutCollectionItemsType
         * @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download.
         * @enum {string}
         */
        ProductPutCollectionItemsType: "physical" | "digital";
        /**
         * ProductPutCollectionItemsInventoryTracking
         * @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out.
         * @enum {string}
         */
        ProductPutCollectionItemsInventoryTracking: "none" | "product" | "variant";
        /**
         * ProductPutCollectionItemsAvailability
         * @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders.
         * @enum {string}
         */
        ProductPutCollectionItemsAvailability: "available" | "disabled" | "preorder";
        /**
         * ProductPutCollectionItemsGiftWrappingOptionsType
         * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
         *
         *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
         * @enum {string}
         */
        ProductPutCollectionItemsGiftWrappingOptionsType: "any" | "none" | "list";
        /**
         * ProductPutCollectionItemsCondition
         * @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`.
         * @enum {string}
         */
        ProductPutCollectionItemsCondition: "New" | "Used" | "Refurbished";
        /**
         * ProductPutCollectionItemsOpenGraphType
         * @description Type of product, defaults to `product`.
         * @enum {string}
         */
        ProductPutCollectionItemsOpenGraphType: "product" | "album" | "book" | "drink" | "food" | "game" | "movie" | "song" | "tv_show";
        /**
         * ProductPutCollectionItemsBulkPricingRulesItemsType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        ProductPutCollectionItemsBulkPricingRulesItemsType: "price" | "percent" | "fixed";
        /**
         * ProductPutCollectionItemsBulkPricingRulesItemsAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        ProductPutCollectionItemsBulkPricingRulesItemsAmount: number | string;
        /** ProductPutCollectionItemsBulkPricingRulesItems */
        ProductPutCollectionItemsBulkPricingRulesItems: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id?: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type: components["schemas"]["ProductPutCollectionItemsBulkPricingRulesItemsType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             *     Required in /POST.
             */
            amount: components["schemas"]["ProductPutCollectionItemsBulkPricingRulesItemsAmount"];
        };
        /**
         * ProductPutCollectionItems
         * @description `Product` properties used in:
         *     * `PUT`
         */
        ProductPutCollectionItems: {
            /** @description Unique ID of the *Product*. Read-Only. */
            id: number;
            /** @description A unique product name. */
            name?: string;
            /** @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download. */
            type?: components["schemas"]["ProductPutCollectionItemsType"];
            /** @description A unique user-defined alphanumeric product code/stock keeping unit (SKU). The SKU is always unique regardless of the letter case for both products and variants. */
            sku?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Weight of the product, which can be used when calculating shipping costs. This is based on the unit set on the store. */
            weight?: number;
            /** @description Width of the product, which can be used when calculating shipping costs. */
            width?: number;
            /** @description Depth of the product, which can be used when calculating shipping costs. */
            depth?: number;
            /** @description Height of the product, which can be used when calculating shipping costs. */
            height?: number;
            /** @description The price of the product. The price should include or exclude tax, based on the store settings. */
            price?: number;
            /** @description The cost price of the product. Stored for reference only; it is not used or displayed anywhere on the store. */
            cost_price?: number;
            /** @description The retail cost of the product. If entered, the retail cost price will be shown on the product page. */
            retail_price?: number;
            /** @description If entered, the sale price will be used instead of value in the price field when calculating the productʼs cost. */
            sale_price?: number;
            /**
             * Format: double
             * @description Minimum Advertised Price
             */
            map_price?: number;
            /**
             * Format: double
             * @description The ID of the tax class applied to the product. (NOTE: Value ignored if automatic tax is enabled.)
             */
            tax_class_id?: number;
            /** @description Tax Codes, such as AvaTax System Tax Codes, identify products and services that fall into special sales-tax categories. By using these codes, merchants who subscribe to a tax provider integration, such as BigCommerceʼs Avalara Premium, can calculate sales taxes more accurately. Stores without a tax provider will ignore the code when calculating sales tax. Do not pass more than one code. The codes are case-sensitive. For details, please see the tax providerʼs documentation. */
            product_tax_code?: string;
            /** @description An array of IDs for the categories to which this product belongs. When updating a product, if an array of categories is supplied, all product categories will be overwritten. Does not accept more than 1,000 ID values. */
            categories?: number[];
            /** @description You can add a product to an existing brand during a product /PUT or /POST. Use either the `brand_id` or the `brand_name` field. The response body can include `brand_id`. */
            brand_id?: number;
            /** @description You can create the brand during a product PUT or POST request. If the brand already exists, the product /PUT or /POST request adds the product to the brand. If not, the product /PUT or /POST request creates the brand and then adds the product to the brand. Brand name is not case-sensitive; "Common Good" and "Common good" are the same. Use either the `brand_id` or the `brand_name` field. The response body does not include `brand_name`. */
            brand_name?: string;
            /**
             * @description Current inventory level of the product. You must track inventory by _product_ for this to take effect (see the `inventory_tracking` field). The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a product cannot exceed 2,147,483,647 in the catalog. If you exceed the limit, the store sets the inventory level to the limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description Inventory warning level for the product. When the productʼs inventory level drops below the warning level, the store owner will be informed. Simple inventory tracking must be enabled (see the `inventory_tracking` field) for this to take any effect. */
            inventory_warning_level?: number;
            /** @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out. */
            inventory_tracking?: components["schemas"]["ProductPutCollectionItemsInventoryTracking"];
            /** @description A fixed shipping cost for the product. If defined, this value will be used during checkout instead of normal shipping-cost calculation. */
            fixed_cost_shipping_price?: number;
            /** @description Flag used to indicate whether the product has free shipping. If `true`, the shipping cost for the product will be zero. */
            is_free_shipping?: boolean;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the product will be displayed. If `false`, the product will be hidden from view. */
            is_visible?: boolean;
            /** @description Flag to determine whether the product should be included in the `featured products` panel when viewing the store. */
            is_featured?: boolean;
            /** @description An array of IDs for the related products. */
            related_products?: number[];
            /** @description Warranty information displayed on the product page. Can include HTML formatting. */
            warranty?: string;
            /** @description The BIN picking number for the product. */
            bin_picking_number?: string;
            /** @description The layout template file used to render this product. This field is writable only for stores with a Blueprint theme applied, and its value must be a template file from the store's Blueprint theme. For stores with a Stencil theme applied, custom templates are managed through [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description The product UPC code, which is used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string;
            /** @description A comma-separated list of keywords that can be used to locate the product when searching the store. */
            search_keywords?: string;
            /** @description Availability text displayed on the checkout page, under the product title. Tells the customer how long it will normally take to ship this product, such as: 'Usually ships in 24 hours.' */
            availability_description?: string;
            /** @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders. */
            availability?: components["schemas"]["ProductPutCollectionItemsAvailability"];
            /**
             * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_type?: components["schemas"]["ProductPutCollectionItemsGiftWrappingOptionsType"];
            /**
             * @description A list of gift-wrapping option IDs.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_list?: number[];
            /** @description Priority to give this product when included in product lists on category pages and in search results. Lower integers will place the product closer to the top of the results. */
            sort_order?: number;
            /** @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`. */
            condition?: components["schemas"]["ProductPutCollectionItemsCondition"];
            /** @description Flag used to determine whether the product condition is shown to the customer on the product page. */
            is_condition_shown?: boolean;
            /** @description The minimum quantity an order must contain, to be eligible to purchase this product. */
            order_quantity_minimum?: number;
            /** @description The maximum quantity an order can contain when purchasing the product. */
            order_quantity_maximum?: number;
            /** @description Custom title for the product page. If not defined, the product name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the product page. If not defined, the storeʼs default keywords will be used. */
            meta_keywords?: string[];
            /** @description Custom meta description for the product page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /**
             * @deprecated
             * @description The number of times the product has been viewed.
             */
            view_count?: number;
            /**
             * Format: date-time
             * @description Pre-order release date. See the `availability` field for details on setting a productʼs availability to accept pre-orders.
             */
            preorder_release_date?: string | null;
            /** @description Custom expected-date message to display on the product page. If undefined, the message defaults to the storewide setting. Can contain the `%%DATE%%` placeholder, which will be substituted for the release date. */
            preorder_message?: string;
            /**
             * @description If set to true then on the preorder release date the preorder status will automatically be removed.
             *     If set to false, then on the release date the preorder status **will not** be removed. It will need to be changed manually either in the
             *     control panel or using the API. Using the API set `availability` to `available`.
             */
            is_preorder_only?: boolean;
            /** @description False by default, indicating that this productʼs price should be shown on the product page. If set to `true`, the price is hidden. (NOTE: To successfully set `is_price_hidden` to `true`, the `availability` value must be `disabled`.) */
            is_price_hidden?: boolean;
            /** @description By default, an empty string. If `is_price_hidden` is `true`, the value of `price_hidden_label` is displayed instead of the price. (NOTE: To successfully set a non-empty string value with `is_price_hidden` set to `true`, the `availability` value must be `disabled`.) */
            price_hidden_label?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
            /** @description Type of product, defaults to `product`. */
            open_graph_type?: components["schemas"]["ProductPutCollectionItemsOpenGraphType"];
            /** @description Title of the product, if not specified the product name will be used instead. */
            open_graph_title?: string;
            /** @description Description to use for the product, if not specified then the meta_description will be used instead. */
            open_graph_description?: string;
            /** @description Flag to determine if product description or open graph description is used. */
            open_graph_use_meta_description?: boolean;
            /** @description Flag to determine if product name or open graph name is used. */
            open_graph_use_product_name?: boolean;
            /** @description Flag to determine if product image or open graph image is used. */
            open_graph_use_image?: boolean;
            /** @description Global Trade Item Number */
            gtin?: string;
            /** @description Manufacturer Part Number */
            mpn?: string;
            /** @description the date when the Product had been imported */
            date_last_imported?: string;
            /** @description The total (cumulative) rating for the product. */
            reviews_rating_sum?: number;
            /** @description The number of times the product has been rated. */
            reviews_count?: number;
            /** @description The total quantity of this product sold. */
            total_sold?: number;
            /** @description 200 maximum custom fields per product. 255 maximum characters per custom field. */
            custom_fields?: components["schemas"]["productCustomField_Put"][];
            bulk_pricing_rules?: components["schemas"]["ProductPutCollectionItemsBulkPricingRulesItems"][];
            images?: components["schemas"]["productImage_Full"][];
            /**
             * @description The Catalog API integrates with third-party YouTube.
             *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
             */
            videos?: components["schemas"]["productVideo_Full"][];
        };
        /**
         * product_Put_Collection
         * @description The model for batch updating products.
         */
        product_Put_Collection: components["schemas"]["ProductPutCollectionItems"][];
        /**
         * ProductBaseResponseType
         * @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download.
         * @enum {string}
         */
        ProductBaseResponseType: "physical" | "digital";
        /**
         * ProductBaseResponseInventoryTracking
         * @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out.
         * @enum {string}
         */
        ProductBaseResponseInventoryTracking: "none" | "product" | "variant";
        /**
         * ProductBaseResponseAvailability
         * @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders.
         * @enum {string}
         */
        ProductBaseResponseAvailability: "available" | "disabled" | "preorder";
        /**
         * ProductBaseResponseGiftWrappingOptionsType
         * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
         *
         *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
         * @enum {string}
         */
        ProductBaseResponseGiftWrappingOptionsType: "any" | "none" | "list";
        /**
         * ProductBaseResponseCondition
         * @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`.
         * @enum {string}
         */
        ProductBaseResponseCondition: "New" | "Used" | "Refurbished";
        /**
         * ProductBaseResponseOpenGraphType
         * @description Type of product, defaults to `product`.
         * @enum {string}
         */
        ProductBaseResponseOpenGraphType: "product" | "album" | "book" | "drink" | "food" | "game" | "movie" | "song" | "tv_show";
        /**
         * ProductBaseResponseBulkPricingRulesItemsType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        ProductBaseResponseBulkPricingRulesItemsType: "price" | "percent" | "fixed";
        /**
         * ProductBaseResponseBulkPricingRulesItemsAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        ProductBaseResponseBulkPricingRulesItemsAmount: number | string;
        /** ProductBaseResponseBulkPricingRulesItems */
        ProductBaseResponseBulkPricingRulesItems: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type: components["schemas"]["ProductBaseResponseBulkPricingRulesItemsType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             *     Required in /POST.
             */
            amount: components["schemas"]["ProductBaseResponseBulkPricingRulesItemsAmount"];
        };
        /** product_Full */
        product_Full: {
            /** @description A unique product name. */
            name?: string;
            /** @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download. */
            type?: components["schemas"]["ProductBaseResponseType"];
            /** @description A unique user-defined alphanumeric product code/stock keeping unit (SKU). */
            sku?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Weight of the product, which can be used when calculating shipping costs. This is based on the unit set on the store */
            weight?: number;
            /** @description Width of the product, which can be used when calculating shipping costs. */
            width?: number;
            /** @description Depth of the product, which can be used when calculating shipping costs. */
            depth?: number;
            /** @description Height of the product, which can be used when calculating shipping costs. */
            height?: number;
            /** @description The price of the product. The price should include or exclude tax, based on the store settings. */
            price?: number;
            /** @description The cost price of the product. Stored for reference only; it is not used or displayed anywhere on the store. */
            cost_price?: number;
            /** @description The retail cost of the product. If entered, the retail cost price will be shown on the product page. */
            retail_price?: number;
            /** @description If entered, the sale price will be used instead of value in the price field when calculating the productʼs cost. */
            sale_price?: number;
            /**
             * Format: double
             * @description Minimum Advertised Price.
             */
            map_price?: number;
            /**
             * Format: double
             * @description The ID of the tax class applied to the product. (NOTE: Value ignored if automatic tax is enabled.)
             */
            tax_class_id?: number;
            /** @description Tax Codes, such as AvaTax System Tax Codes, identify products and services that fall into special sales-tax categories. By using these codes, merchants who subscribe to a tax provider integration, such as BigCommerceʼs Avalara Premium, can calculate sales taxes more accurately. Stores without a tax provider will ignore the code when calculating sales tax. Do not pass more than one code. The codes are case-sensitive. For details, please see the tax providerʼs documentation. */
            product_tax_code?: string;
            /** @description An array of IDs for the categories to which this product belongs. When updating a product, if an array of categories is supplied, all product categories will be overwritten. Does not accept more than 1,000 ID values. */
            categories?: number[];
            /** @description You can add a product to an existing brand during a product /PUT or /POST use the `brand_id` field. The response body can include `brand_id'. */
            brand_id?: number;
            /**
             * @description Current inventory level of the product. You must track inventory by _product_ for this to take effect (see the `inventory_tracking` field). The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a product cannot exceed 2,147,483,647 in the catalog. If you exceed the limit, the store sets the inventory level to the limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description Inventory warning level for the product. When the productʼs inventory level drops below the warning level, the store owner will be informed. Simple inventory tracking must be enabled (see the `inventory_tracking` field) for this to take any effect. */
            inventory_warning_level?: number;
            /** @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out. */
            inventory_tracking?: components["schemas"]["ProductBaseResponseInventoryTracking"];
            /** @description A fixed shipping cost for the product. If defined, this value will be used during checkout instead of normal shipping-cost calculation. */
            fixed_cost_shipping_price?: number;
            /** @description Flag used to indicate whether the product has free shipping. If `true`, the shipping cost for the product will be zero. */
            is_free_shipping?: boolean;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the product will be displayed. If `false`, the product will be hidden from view. */
            is_visible?: boolean;
            /** @description Flag to determine whether the product should be included in the `featured products` panel when viewing the store. */
            is_featured?: boolean;
            /** @description An array of IDs for the related products. */
            related_products?: number[];
            /** @description Warranty information displayed on the product page. Can include HTML formatting. */
            warranty?: string;
            /** @description The BIN picking number for the product. */
            bin_picking_number?: string;
            /** @description The layout template file used to render this product. This field applies only to stores with a Blueprint theme applied, and the returned value is a template file from the store's Blueprint theme. Custom Stencil template associations are not returned in this field. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description The product UPC code, which is used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string;
            /** @description A comma-separated list of keywords that can be used to locate the product when searching the store. */
            search_keywords?: string;
            /** @description Availability text displayed on the checkout page, under the product title. Tells the customer how long it will normally take to ship this product, such as: 'Usually ships in 24 hours.' */
            availability_description?: string;
            /** @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders. */
            availability?: components["schemas"]["ProductBaseResponseAvailability"];
            /**
             * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_type?: components["schemas"]["ProductBaseResponseGiftWrappingOptionsType"];
            /**
             * @description A list of gift-wrapping option IDs.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_list?: number[];
            /** @description Priority to give this product when included in product lists on category pages and in search results. Lower integers will place the product closer to the top of the results. */
            sort_order?: number;
            /** @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`. */
            condition?: components["schemas"]["ProductBaseResponseCondition"];
            /** @description Flag used to determine whether the product condition is shown to the customer on the product page. */
            is_condition_shown?: boolean;
            /** @description The minimum quantity an order must contain, to be eligible to purchase this product. */
            order_quantity_minimum?: number;
            /** @description The maximum quantity an order can contain when purchasing the product. */
            order_quantity_maximum?: number;
            /** @description Custom title for the product page. If not defined, the product name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the product page. If not defined, the storeʼs default keywords will be used. */
            meta_keywords?: string[];
            /** @description Custom meta description for the product page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /**
             * @deprecated
             * @description The number of times the product has been viewed.
             */
            view_count?: number;
            /**
             * Format: date-time
             * @description Pre-order release date. See the `availability` field for details on setting a productʼs availability to accept pre-orders.
             */
            preorder_release_date?: string | null;
            /** @description Custom expected-date message to display on the product page. If undefined, the message defaults to the storewide setting. Can contain the `%%DATE%%` placeholder, which will be substituted for the release date. */
            preorder_message?: string;
            /**
             * @description If set to true then on the preorder release date the preorder status will automatically be removed.
             *     If set to false, then on the release date the preorder status **will not** be removed. It will need to be changed manually either in the
             *     control panel or using the API. Using the API set `availability` to `available`.
             */
            is_preorder_only?: boolean;
            /** @description False by default, indicating that this productʼs price should be shown on the product page. If set to `true`, the price is hidden. (NOTE: To successfully set `is_price_hidden` to `true`, the `availability` value must be `disabled`.) */
            is_price_hidden?: boolean;
            /** @description By default, an empty string. If `is_price_hidden` is `true`, the value of `price_hidden_label` is displayed instead of the price. (NOTE: To successfully set a non-empty string value with `is_price_hidden` set to `true`, the `availability` value must be `disabled`.) */
            price_hidden_label?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
            /** @description Type of product, defaults to `product`. */
            open_graph_type?: components["schemas"]["ProductBaseResponseOpenGraphType"];
            /** @description Title of the product, if not specified the product name will be used instead. */
            open_graph_title?: string;
            /** @description Description to use for the product, if not specified then the meta_description will be used instead. */
            open_graph_description?: string;
            /** @description Flag to determine if product description or open graph description is used. */
            open_graph_use_meta_description?: boolean;
            /** @description Flag to determine if product name or open graph name is used. */
            open_graph_use_product_name?: boolean;
            /** @description Flag to determine if product image or open graph image is used. */
            open_graph_use_image?: boolean;
            /** @description Global Trade Item Number */
            gtin?: string;
            /** @description Manufacturer Part Number */
            mpn?: string;
            /** @description the date when the Product had been imported */
            date_last_imported?: string | null;
            /** @description The total (cumulative) rating for the product. */
            reviews_rating_sum?: number;
            /** @description The number of times the product has been rated. */
            reviews_count?: number;
            /** @description The total quantity of this product sold. */
            total_sold?: number;
            /** @description 200 maximum custom fields per product. 255 maximum characters per custom field. */
            custom_fields?: components["schemas"]["productCustomField_Put"][];
            bulk_pricing_rules?: components["schemas"]["ProductBaseResponseBulkPricingRulesItems"][];
            images?: components["schemas"]["productImage_Full"][];
            primary_image?: components["schemas"]["primaryImage_Full"] | null;
            /**
             * @description The Catalog API integrates with third-party YouTube.
             *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
             */
            videos?: components["schemas"]["productVideo_Full"][];
            /** @description ID of the product. Read-Only. */
            id?: number;
            /**
             * Format: date-time
             * @description The date on which the product was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the product was last modified.
             *
             *     This value changes when the product record itself changes, for example when you update a product using the Catalog API or edit the product in the control panel. Changes to fields such as the product's name, description, pricing, categories, custom fields, images, options, modifiers, and variants update this value.
             *
             *     Inventory is a separate entity from the product, so a stock change does not always update `date_modified`. Inventory updates that the [Inventory API](/developer/docs/admin/catalog-and-inventory/inventory-adjustments) processes, including stock edits made from the control panel **Products** list, leave `date_modified` unchanged. Inventory updates that the Catalog API processes, such as a `PUT` request that sets `inventory_level`, update it.
             *
             *     To track when a product or its stock changes, use the `store/product/updated` and `store/product/inventory/updated` [webhooks](/developer/docs/integrations/webhooks/event-reference/events#products) rather than polling `date_modified`.
             */
            date_modified?: string;
            /** @description The unique identifier of the base variant associated with a simple product. This value is `null` for complex products. */
            base_variant_id?: number | null;
            /** @description The calculated_price is derived from the default price and sale price of the product. It is equal to the sale price if set or the default price if there is not a sale price present. Depending on your store settings and customer group, or channel-specific pricing, this value may or may not be equal to the price seen on the storefront. */
            calculated_price?: number;
            options?: components["schemas"]["productOption_Base"][];
            modifiers?: components["schemas"]["productModifier_Full"][];
            /** @description Indicates that the product is in an Option Set (legacy V2 concept). */
            option_set_id?: number | null;
            /** @description Legacy template setting which controls if the option set shows up to the side of or below the product image and description. */
            option_set_display?: string;
        };
        /** Products_updateProducts_Response_200 */
        Products_updateProducts_Response_200: {
            data?: components["schemas"]["product_Full"][];
            /** @description Any type */
            meta?: unknown;
        };
        /**
         * UpdateProductsRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductsRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * DetailedErrors
         * @description Each key-value pair describes a failure or partial success case.
         */
        DetailedErrors: Record<string, unknown>;
        /** errorResponse_409 */
        errorResponse_409: {
            code?: number;
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["DetailedErrors"];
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
        /** errorResponse_422 */
        errorResponse_422: {
            code?: number;
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["DetailedErrors"];
        };
        /**
         * CatalogProductsPostParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsPostParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * ProductBasePostType
         * @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download.
         * @enum {string}
         */
        ProductBasePostType: "physical" | "digital";
        /**
         * ProductBasePostInventoryTracking
         * @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out.
         * @enum {string}
         */
        ProductBasePostInventoryTracking: "none" | "product" | "variant";
        /**
         * ProductBasePostAvailability
         * @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders.
         * @enum {string}
         */
        ProductBasePostAvailability: "available" | "disabled" | "preorder";
        /**
         * ProductBasePostGiftWrappingOptionsType
         * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
         *
         *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
         * @enum {string}
         */
        ProductBasePostGiftWrappingOptionsType: "any" | "none" | "list";
        /**
         * ProductBasePostCondition
         * @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`.
         * @enum {string}
         */
        ProductBasePostCondition: "New" | "Used" | "Refurbished";
        /**
         * ProductBasePostOpenGraphType
         * @description Type of product, defaults to `product`.
         * @enum {string}
         */
        ProductBasePostOpenGraphType: "product" | "album" | "book" | "drink" | "food" | "game" | "movie" | "song" | "tv_show";
        /**
         * ProductBasePostBulkPricingRulesItemsType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        ProductBasePostBulkPricingRulesItemsType: "price" | "percent" | "fixed";
        /**
         * ProductBasePostBulkPricingRulesItemsAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        ProductBasePostBulkPricingRulesItemsAmount: number | string;
        /** ProductBasePostBulkPricingRulesItems */
        ProductBasePostBulkPricingRulesItems: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id?: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type: components["schemas"]["ProductBasePostBulkPricingRulesItemsType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             *     Required in /POST.
             */
            amount: components["schemas"]["ProductBasePostBulkPricingRulesItemsAmount"];
        };
        /** productVariantOptionValue_Full */
        productVariantOptionValue_Full: {
            /** @description The option_value ID. */
            id?: number;
            /** @description The label of the option value. */
            label: string;
            /** @description The option ID. */
            option_id?: number;
            /** @description The name of the option. */
            option_display_name: string;
        };
        /** productVariant_Full */
        productVariant_Full: {
            /**
             * Format: double
             * @description The cost price of the variant. Not affected by Price List prices.
             */
            cost_price?: number | null;
            /**
             * Format: double
             * @description This variant’s base price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is `null`, the product’s default price (set in the Product resource’s `price` field) will be used as the base price.
             */
            price?: number | null;
            /**
             * Format: double
             * @description This variant’s sale price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is null, the product’s sale price (set in the Product resource’s `price` field) will be used as the sale price.
             */
            sale_price?: number | null;
            /**
             * Format: double
             * @description This variant’s retail price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is null, the product’s retail price (set in the Product resource’s `price` field) will be used as the retail price.
             */
            retail_price?: number | null;
            /**
             * Format: double
             * @description Minimum Advertised Price.
             */
            map_price?: number;
            /**
             * Format: double
             * @description This variant’s base weight on the storefront. If this value is null, the product’s default weight (set in the Product resource’s weight field) will be used as the base weight.
             */
            weight?: number | null;
            /**
             * Format: double
             * @description Width of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default width (set in the Product resourceʼs `width` field) will be used as the base width.
             */
            width?: number | null;
            /**
             * Format: double
             * @description Height of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default height (set in the Product resourceʼs `height` field) will be used as the base height.
             */
            height?: number | null;
            /**
             * Format: double
             * @description Depth of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default depth (set in the Product resourceʼs `depth` field) will be used as the base depth.
             */
            depth?: number | null;
            /** @description Flag used to indicate whether the variant has free shipping. If `true`, the shipping cost for the variant will be zero. */
            is_free_shipping?: boolean;
            /**
             * Format: double
             * @description A fixed shipping cost for the variant. If defined, this value will be used during checkout instead of normal shipping-cost calculation.
             */
            fixed_cost_shipping_price?: number | null;
            /** @description If `true`, this variant will not be purchasable on the storefront. */
            purchasing_disabled?: boolean;
            /** @description If `purchasing_disabled` is `true`, this message should show on the storefront when the variant is selected. */
            purchasing_disabled_message?: string;
            /** @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file. */
            image_url?: string;
            /** @description The UPC code used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string;
            /**
             * @description Inventory level for the variant, which is used when the product’s inventory_tracking is set to `variant`. The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a variant cannot exceed 2,147,483,647 in the catalog. The sum of the variant inventories, or the total inventory for a product, cannot exceed 2,147,483,647.
             *
             *     If you exceed the limit, the store sets the variant inventory to the limit if no other variant inventories are set. If other variant inventories are set, the store does not save the variant inventory rather than setting the variant inventory to the remaining limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number | null;
            /** @description When the variant hits this inventory level, it is considered low stock. */
            inventory_warning_level?: number | null;
            /** @description Identifies where in a warehouse the variant is located. */
            bin_picking_number?: string | null;
            /** @description The Manufacturer Part Number (MPN) for the variant. */
            mpn?: string;
            gtin?: string;
            /** @description Product ID */
            product_id?: number;
            /** @description Variant ID */
            id?: number;
            /** @description A unique user-defined alphanumeric product code/stock keeping unit (SKU). The SKU is always unique regardless of the letter case for both products and variants. */
            sku: string;
            sku_id?: number;
            /** @description Array of option and option values IDs that make up this variant. Will be empty if the variant is the productʼs base variant. */
            option_values?: components["schemas"]["productVariantOptionValue_Full"][];
            /**
             * Format: double
             * @description The price of the variant as seen on the storefront. This price takes into account `sale_price` and any price adjustment rules that are applicable to this variant.
             */
            calculated_price?: number;
            /** Format: double */
            calculated_weight?: number;
        };
        /**
         * product_Base_POST
         * @description `Product` properties used in:
         *     * `POST`
         */
        product_Base_POST: {
            /** @description A unique product name. */
            name: string;
            /** @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download. */
            type: components["schemas"]["ProductBasePostType"];
            /** @description A unique user-defined alphanumeric product code/stock keeping unit (SKU). The SKU is always unique regardless of the letter case for both products and variants. */
            sku?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Weight of the product, which can be used when calculating shipping costs. This is based on the unit set on the store */
            weight: number;
            /** @description Width of the product, which can be used when calculating shipping costs. */
            width?: number;
            /** @description Depth of the product, which can be used when calculating shipping costs. */
            depth?: number;
            /** @description Height of the product, which can be used when calculating shipping costs. */
            height?: number;
            /** @description The price of the product. The price should include or exclude tax, based on the store settings. */
            price: number;
            /** @description The cost price of the product. Stored for reference only; it is not used or displayed anywhere on the store. */
            cost_price?: number;
            /** @description The retail cost of the product. If entered, the retail cost price will be shown on the product page. */
            retail_price?: number;
            /** @description If entered, the sale price will be used instead of value in the price field when calculating the productʼs cost. */
            sale_price?: number;
            /**
             * Format: double
             * @description Minimum Advertised Price
             */
            map_price?: number;
            /**
             * Format: double
             * @description The ID of the tax class applied to the product. (NOTE: Value ignored if automatic tax is enabled.)
             */
            tax_class_id?: number;
            /** @description Tax Codes, such as AvaTax System Tax Codes, identify products and services that fall into special sales-tax categories. By using these codes, merchants who subscribe to a tax provider integration, such as BigCommerceʼs Avalara Premium, can calculate sales taxes more accurately. Stores without a tax provider will ignore the code when calculating sales tax. Do not pass more than one code. The codes are case-sensitive. For details, please see the tax providerʼs documentation. */
            product_tax_code?: string;
            /** @description An array of IDs for the categories to which this product belongs. You will overwrite all product categories when updating a product and supplying an array of categories. The limit is 1,000 ID values. When you enable the catalog V2 product experience in the control panel, you must include the categories array in the request body. */
            categories?: number[];
            /** @description You can add a product to an existing brand during a product /PUT or /POST. Use either the `brand_id` or the `brand_name` field. The response body can include `brand_id`. */
            brand_id?: number;
            /** @description You can create the brand during a product PUT or POST request. If the brand already exists, the product /PUT or /POST request adds the product to the brand. If not, the product /PUT or /POST request creates the brand and then adds the product to the brand. Brand name is not case-sensitive; "Common Good" and "Common good" are the same. Use either the `brand_id` or the `brand_name` field. The response body does not include `brand_name`. */
            brand_name?: string;
            /**
             * @description Current inventory level of the product. You must track inventory by _product_ for this to take effect (see the `inventory_tracking` field). The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a product cannot exceed 2,147,483,647 in the catalog. If you exceed the limit, the store sets the inventory level to the limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description Inventory warning level for the product. When the productʼs inventory level drops below the warning level, the store owner will be informed. Simple inventory tracking must be enabled (see the `inventory_tracking` field) for this to take any effect. */
            inventory_warning_level?: number;
            /** @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out. */
            inventory_tracking?: components["schemas"]["ProductBasePostInventoryTracking"];
            /** @description A fixed shipping cost for the product. If defined, this value will be used during checkout instead of normal shipping-cost calculation. */
            fixed_cost_shipping_price?: number;
            /** @description Flag used to indicate whether the product has free shipping. If `true`, the shipping cost for the product will be zero. */
            is_free_shipping?: boolean;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the product will be displayed. If `false`, the product will be hidden from view. */
            is_visible?: boolean;
            /** @description Flag to determine whether the product should be included in the `featured products` panel when viewing the store. */
            is_featured?: boolean;
            /** @description An array of IDs for the related products. */
            related_products?: number[];
            /** @description Warranty information displayed on the product page. Can include HTML formatting. */
            warranty?: string;
            /** @description The BIN picking number for the product. */
            bin_picking_number?: string;
            /** @description The layout template file used to render this product. This field is writable only for stores with a Blueprint theme applied, and its value must be a template file from the store's Blueprint theme. For stores with a Stencil theme applied, custom templates are managed through [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description The product UPC code, which is used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string;
            /** @description A comma-separated list of keywords that can be used to locate the product when searching the store. */
            search_keywords?: string;
            /** @description Availability text displayed on the checkout page, under the product title. Tells the customer how long it will normally take to ship this product, such as: 'Usually ships in 24 hours.' */
            availability_description?: string;
            /** @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders. */
            availability?: components["schemas"]["ProductBasePostAvailability"];
            /**
             * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_type?: components["schemas"]["ProductBasePostGiftWrappingOptionsType"];
            /**
             * @description A list of gift-wrapping option IDs.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_list?: number[];
            /** @description Priority to give this product when included in product lists on category pages and in search results. Lower integers will place the product closer to the top of the results. */
            sort_order?: number;
            /** @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`. */
            condition?: components["schemas"]["ProductBasePostCondition"];
            /** @description Flag used to determine whether the product condition is shown to the customer on the product page. */
            is_condition_shown?: boolean;
            /** @description The minimum quantity an order must contain, to be eligible to purchase this product. */
            order_quantity_minimum?: number;
            /** @description The maximum quantity an order can contain when purchasing the product. */
            order_quantity_maximum?: number;
            /** @description Custom title for the product page. If not defined, the product name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the product page. If not defined, the storeʼs default keywords will be used. */
            meta_keywords?: string[];
            /** @description Custom meta description for the product page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /**
             * @deprecated
             * @description The number of times the product has been viewed.
             */
            view_count?: number;
            /**
             * Format: date-time
             * @description Pre-order release date. See the `availability` field for details on setting a productʼs availability to accept pre-orders.
             */
            preorder_release_date?: string | null;
            /** @description Custom expected-date message to display on the product page. If undefined, the message defaults to the storewide setting. Can contain the `%%DATE%%` placeholder, which will be substituted for the release date. */
            preorder_message?: string;
            /**
             * @description If set to true then on the preorder release date the preorder status will automatically be removed.
             *     If set to false, then on the release date the preorder status **will not** be removed. It will need to be changed manually either in the
             *     control panel or using the API. Using the API set `availability` to `available`.
             */
            is_preorder_only?: boolean;
            /** @description False by default, indicating that this productʼs price should be shown on the product page. If set to `true`, the price is hidden. (NOTE: To successfully set `is_price_hidden` to `true`, the `availability` value must be `disabled`.) */
            is_price_hidden?: boolean;
            /** @description By default, an empty string. If `is_price_hidden` is `true`, the value of `price_hidden_label` is displayed instead of the price. (NOTE: To successfully set a non-empty string value with `is_price_hidden` set to `true`, the `availability` value must be `disabled`.) */
            price_hidden_label?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
            /** @description Type of product, defaults to `product`. */
            open_graph_type?: components["schemas"]["ProductBasePostOpenGraphType"];
            /** @description Title of the product, if not specified the product name will be used instead. */
            open_graph_title?: string;
            /** @description Description to use for the product, if not specified then the meta_description will be used instead. */
            open_graph_description?: string;
            /** @description Flag to determine if product description or open graph description is used. */
            open_graph_use_meta_description?: boolean;
            /** @description Flag to determine if product name or open graph name is used. */
            open_graph_use_product_name?: boolean;
            /** @description Flag to determine if product image or open graph image is used. */
            open_graph_use_image?: boolean;
            /** @description Global Trade Item Number */
            gtin?: string;
            /** @description Manufacturer Part Number */
            mpn?: string;
            /** @description the date when the Product had been imported */
            date_last_imported?: string;
            /** @description The total (cumulative) rating for the product. */
            reviews_rating_sum?: number;
            /** @description The number of times the product has been rated. */
            reviews_count?: number;
            /** @description The total quantity of this product sold. */
            total_sold?: number;
            /** @description 200 maximum custom fields per product. 255 maximum characters per custom field. */
            custom_fields?: components["schemas"]["productCustomField_Put"][];
            bulk_pricing_rules?: components["schemas"]["ProductBasePostBulkPricingRulesItems"][];
            images?: components["schemas"]["productImage_Full"][];
            /**
             * @description The Catalog API integrates with third-party YouTube.
             *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
             */
            videos?: components["schemas"]["productVideo_Full"][];
            variants?: components["schemas"]["productVariant_Full"][];
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /** Products_createProduct_Response_200 */
        Products_createProduct_Response_200: {
            data?: components["schemas"]["product_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductRequestConflictError */
        CreateProductRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateProductRequestUnprocessableEntityError */
        CreateProductRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsDeleteParametersCondition
         * @enum {string}
         */
        CatalogProductsDeleteParametersCondition: "new" | "used" | "refurbished";
        /**
         * CatalogProductsDeleteParametersIsFeatured
         * @enum {string}
         */
        CatalogProductsDeleteParametersIsFeatured: "1" | "0";
        /**
         * CatalogProductsDeleteParametersType
         * @enum {string}
         */
        CatalogProductsDeleteParametersType: "digital" | "physical";
        /** CatalogProductsDeleteResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsDeleteResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** DeleteProductsRequestUnprocessableEntityError */
        DeleteProductsRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsDeleteResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataType
         * @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download.
         * @enum {string}
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataType: "physical" | "digital";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataInventoryTracking
         * @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out.
         * @enum {string}
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataInventoryTracking: "none" | "product" | "variant";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataAvailability
         * @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders.
         * @enum {string}
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataAvailability: "available" | "disabled" | "preorder";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataGiftWrappingOptionsType
         * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
         *
         *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
         * @enum {string}
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataGiftWrappingOptionsType: "any" | "none" | "list";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataCondition
         * @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`.
         * @enum {string}
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataCondition: "New" | "Used" | "Refurbished";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataOpenGraphType
         * @description Type of product, defaults to `product`.
         * @enum {string}
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataOpenGraphType: "product" | "album" | "book" | "drink" | "food" | "game" | "movie" | "song" | "tv_show";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItemsType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItemsType: "price" | "percent" | "fixed";
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItemsAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItemsAmount: number | string;
        /** CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItems */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItems: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItemsType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             *     Required in /POST.
             */
            amount: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItemsAmount"];
        };
        /**
         * CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaData
         * @description Base Product response
         */
        CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaData: {
            /** @description ID of the product. Read-Only. */
            id?: number;
            /** @description A unique product name. */
            name?: string;
            /** @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download. */
            type?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataType"];
            /** @description A unique user-defined alphanumeric product code/stock keeping unit (SKU). */
            sku?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Weight of the product, which can be used when calculating shipping costs. This is based on the unit set on the store */
            weight?: number;
            /** @description Width of the product, which can be used when calculating shipping costs. */
            width?: number;
            /** @description Depth of the product, which can be used when calculating shipping costs. */
            depth?: number;
            /** @description Height of the product, which can be used when calculating shipping costs. */
            height?: number;
            /** @description The price of the product. The price should include or exclude tax, based on the store settings. */
            price?: number;
            /** @description The cost price of the product. Stored for reference only; it is not used or displayed anywhere on the store. */
            cost_price?: number;
            /** @description The retail cost of the product. If entered, the retail cost price will be shown on the product page. */
            retail_price?: number;
            /** @description If entered, the sale price will be used instead of value in the price field when calculating the productʼs cost. */
            sale_price?: number;
            /**
             * Format: double
             * @description Minimum Advertised Price.
             */
            map_price?: number;
            /**
             * Format: double
             * @description The ID of the tax class applied to the product. (NOTE: Value ignored if automatic tax is enabled.)
             */
            tax_class_id?: number;
            /** @description Tax Codes, such as AvaTax System Tax Codes, identify products and services that fall into special sales-tax categories. By using these codes, merchants who subscribe to a tax provider integration, such as BigCommerceʼs Avalara Premium, can calculate sales taxes more accurately. Stores without a tax provider will ignore the code when calculating sales tax. Do not pass more than one code. The codes are case-sensitive. For details, please see the tax providerʼs documentation. */
            product_tax_code?: string;
            /** @description An array of IDs for the categories to which this product belongs. When updating a product, if an array of categories is supplied, all product categories will be overwritten. Does not accept more than 1,000 ID values. */
            categories?: number[];
            /** @description You can add a product to an existing brand during a product /PUT or /POST use the `brand_id` field. The response body can include `brand_id'. */
            brand_id?: number;
            /**
             * @description Current inventory level of the product. You must track inventory by _product_ for this to take effect (see the `inventory_tracking` field). The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a product cannot exceed 2,147,483,647 in the catalog. If you exceed the limit, the store sets the inventory level to the limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description Inventory warning level for the product. When the productʼs inventory level drops below the warning level, the store owner will be informed. Simple inventory tracking must be enabled (see the `inventory_tracking` field) for this to take any effect. */
            inventory_warning_level?: number;
            /** @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out. */
            inventory_tracking?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataInventoryTracking"];
            /** @description A fixed shipping cost for the product. If defined, this value will be used during checkout instead of normal shipping-cost calculation. */
            fixed_cost_shipping_price?: number;
            /** @description Flag used to indicate whether the product has free shipping. If `true`, the shipping cost for the product will be zero. */
            is_free_shipping?: boolean;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the product will be displayed. If `false`, the product will be hidden from view. */
            is_visible?: boolean;
            /** @description Flag to determine whether the product should be included in the `featured products` panel when viewing the store. */
            is_featured?: boolean;
            /** @description An array of IDs for the related products. */
            related_products?: number[];
            /** @description Warranty information displayed on the product page. Can include HTML formatting. */
            warranty?: string;
            /** @description The BIN picking number for the product. */
            bin_picking_number?: string;
            /** @description The layout template file used to render this product. This field applies only to stores with a Blueprint theme applied, and the returned value is a template file from the store's Blueprint theme. Custom Stencil template associations are not returned in this field. For stores with a Stencil theme applied, see [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description The product UPC code, which is used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string;
            /** @description A comma-separated list of keywords that can be used to locate the product when searching the store. */
            search_keywords?: string;
            /** @description Availability text displayed on the checkout page, under the product title. Tells the customer how long it will normally take to ship this product, such as: 'Usually ships in 24 hours.' */
            availability_description?: string;
            /** @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders. */
            availability?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataAvailability"];
            /**
             * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_type?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataGiftWrappingOptionsType"];
            /**
             * @description A list of gift-wrapping option IDs.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_list?: number[];
            /** @description Priority to give this product when included in product lists on category pages and in search results. Lower integers will place the product closer to the top of the results. */
            sort_order?: number;
            /** @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`. */
            condition?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataCondition"];
            /** @description Flag used to determine whether the product condition is shown to the customer on the product page. */
            is_condition_shown?: boolean;
            /** @description The minimum quantity an order must contain, to be eligible to purchase this product. */
            order_quantity_minimum?: number;
            /** @description The maximum quantity an order can contain when purchasing the product. */
            order_quantity_maximum?: number;
            /** @description Custom title for the product page. If not defined, the product name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the product page. If not defined, the storeʼs default keywords will be used. */
            meta_keywords?: string[];
            /** @description Custom meta description for the product page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /**
             * @deprecated
             * @description The number of times the product has been viewed.
             */
            view_count?: number;
            /**
             * Format: date-time
             * @description Pre-order release date. See the `availability` field for details on setting a productʼs availability to accept pre-orders.
             */
            preorder_release_date?: string | null;
            /** @description Custom expected-date message to display on the product page. If undefined, the message defaults to the storewide setting. Can contain the `%%DATE%%` placeholder, which will be substituted for the release date. */
            preorder_message?: string;
            /**
             * @description If set to true then on the preorder release date the preorder status will automatically be removed.
             *     If set to false, then on the release date the preorder status **will not** be removed. It will need to be changed manually either in the
             *     control panel or using the API. Using the API set `availability` to `available`.
             */
            is_preorder_only?: boolean;
            /** @description False by default, indicating that this productʼs price should be shown on the product page. If set to `true`, the price is hidden. (NOTE: To successfully set `is_price_hidden` to `true`, the `availability` value must be `disabled`.) */
            is_price_hidden?: boolean;
            /** @description By default, an empty string. If `is_price_hidden` is `true`, the value of `price_hidden_label` is displayed instead of the price. (NOTE: To successfully set a non-empty string value with `is_price_hidden` set to `true`, the `availability` value must be `disabled`.) */
            price_hidden_label?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
            /** @description Type of product, defaults to `product`. */
            open_graph_type?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataOpenGraphType"];
            /** @description Title of the product, if not specified the product name will be used instead. */
            open_graph_title?: string;
            /** @description Description to use for the product, if not specified then the meta_description will be used instead. */
            open_graph_description?: string;
            /** @description Flag to determine if product description or open graph description is used. */
            open_graph_use_meta_description?: boolean;
            /** @description Flag to determine if product name or open graph name is used. */
            open_graph_use_product_name?: boolean;
            /** @description Flag to determine if product image or open graph image is used. */
            open_graph_use_image?: boolean;
            /** @description Global Trade Item Number */
            gtin?: string;
            /** @description Manufacturer Part Number */
            mpn?: string;
            /** @description the date when the Product had been imported */
            date_last_imported?: string | null;
            /** @description The total (cumulative) rating for the product. */
            reviews_rating_sum?: number;
            /** @description The number of times the product has been rated. */
            reviews_count?: number;
            /** @description The total quantity of this product sold. */
            total_sold?: number;
            /** @description 200 maximum custom fields per product. 255 maximum characters per custom field. */
            custom_fields?: components["schemas"]["productCustomField_Put"][];
            bulk_pricing_rules?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaDataBulkPricingRulesItems"][];
            images?: components["schemas"]["productImage_Full"][];
            primary_image?: components["schemas"]["primaryImage_Full"] | null;
            /**
             * @description The Catalog API integrates with third-party YouTube.
             *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
             */
            videos?: components["schemas"]["productVideo_Full"][];
            /**
             * Format: date-time
             * @description The date on which the product was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which the product was last modified.
             *
             *     This value changes when the product record itself changes, for example when you update a product using the Catalog API or edit the product in the control panel. Changes to fields such as the product's name, description, pricing, categories, custom fields, images, options, modifiers, and variants update this value.
             *
             *     Inventory is a separate entity from the product, so a stock change does not always update `date_modified`. Inventory updates that the [Inventory API](/developer/docs/admin/catalog-and-inventory/inventory-adjustments) processes, including stock edits made from the control panel **Products** list, leave `date_modified` unchanged. Inventory updates that the Catalog API processes, such as a `PUT` request that sets `inventory_level`, update it.
             *
             *     To track when a product or its stock changes, use the `store/product/updated` and `store/product/inventory/updated` [webhooks](/developer/docs/integrations/webhooks/event-reference/events#products) rather than polling `date_modified`.
             */
            date_modified?: string;
            /** @description The unique identifier of the base variant associated with a simple product. This value is `null` for complex products. */
            base_variant_id?: number | null;
            /** @description The calculated_price is derived from the default price and sale price of the product. It is equal to the sale price if set or the default price if there is not a sale price present. Depending on your store settings and customer group, or channel-specific pricing, this value may or may not be equal to the price seen on the storefront. */
            calculated_price?: number;
            options?: components["schemas"]["productOption_Base"][];
            modifiers?: components["schemas"]["productModifier_Full"][];
            /** @description Indicates that the product is in an Option Set (legacy V2 concept). */
            option_set_id?: number | null;
            /** @description Legacy template setting which controls if the option set shows up to the side of or below the product image and description. */
            option_set_display?: string;
            /** @description The channels to which the product is assigned. This field only appears in the response if you include `channels` in the `include` query parameter. */
            channels?: number[];
        };
        /** Products_getProduct_Response_200 */
        Products_getProduct_Response_200: {
            /** @description Base Product response */
            data?: components["schemas"]["CatalogProductsProductIdGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdPutParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdPutParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * ProductBasePutType
         * @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download.
         * @enum {string}
         */
        ProductBasePutType: "physical" | "digital";
        /**
         * ProductBasePutInventoryTracking
         * @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out.
         * @enum {string}
         */
        ProductBasePutInventoryTracking: "none" | "product" | "variant";
        /**
         * ProductBasePutAvailability
         * @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders.
         * @enum {string}
         */
        ProductBasePutAvailability: "available" | "disabled" | "preorder";
        /**
         * ProductBasePutGiftWrappingOptionsType
         * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
         *
         *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
         * @enum {string}
         */
        ProductBasePutGiftWrappingOptionsType: "any" | "none" | "list";
        /**
         * ProductBasePutCondition
         * @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`.
         * @enum {string}
         */
        ProductBasePutCondition: "New" | "Used" | "Refurbished";
        /**
         * ProductBasePutOpenGraphType
         * @description Type of product, defaults to `product`.
         * @enum {string}
         */
        ProductBasePutOpenGraphType: "product" | "album" | "book" | "drink" | "food" | "game" | "movie" | "song" | "tv_show";
        /**
         * ProductBasePutBulkPricingRulesItemsType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        ProductBasePutBulkPricingRulesItemsType: "price" | "percent" | "fixed";
        /**
         * ProductBasePutBulkPricingRulesItemsAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        ProductBasePutBulkPricingRulesItemsAmount: number | string;
        /** ProductBasePutBulkPricingRulesItems */
        ProductBasePutBulkPricingRulesItems: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id?: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type: components["schemas"]["ProductBasePutBulkPricingRulesItemsType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             *     Required in /POST.
             */
            amount: components["schemas"]["ProductBasePutBulkPricingRulesItemsAmount"];
        };
        /**
         * product_Put
         * @description The model for a PUT to update a product.
         */
        product_Put: {
            /** @description A unique product name. */
            name?: string;
            /** @description The product type. One of: `physical` - a physical stock unit, `digital` - a digital download. */
            type?: components["schemas"]["ProductBasePutType"];
            /** @description A unique user-defined alphanumeric product code/stock keeping unit (SKU). The SKU is always unique regardless of the letter case for both products and variants. */
            sku?: string;
            /** @description The product description, which can include HTML formatting. */
            description?: string;
            /** @description Weight of the product, which can be used when calculating shipping costs. This is based on the unit set on the store. */
            weight?: number;
            /** @description Width of the product, which can be used when calculating shipping costs. */
            width?: number;
            /** @description Depth of the product, which can be used when calculating shipping costs. */
            depth?: number;
            /** @description Height of the product, which can be used when calculating shipping costs. */
            height?: number;
            /** @description The price of the product. The price should include or exclude tax, based on the store settings. */
            price?: number;
            /** @description The cost price of the product. Stored for reference only; it is not used or displayed anywhere on the store. */
            cost_price?: number;
            /** @description The retail cost of the product. If entered, the retail cost price will be shown on the product page. */
            retail_price?: number;
            /** @description If entered, the sale price will be used instead of value in the price field when calculating the productʼs cost. */
            sale_price?: number;
            /**
             * Format: double
             * @description Minimum Advertised Price
             */
            map_price?: number;
            /**
             * Format: double
             * @description The ID of the tax class applied to the product. (NOTE: Value ignored if automatic tax is enabled.)
             */
            tax_class_id?: number;
            /** @description Tax Codes, such as AvaTax System Tax Codes, identify products and services that fall into special sales-tax categories. By using these codes, merchants who subscribe to a tax provider integration, such as BigCommerceʼs Avalara Premium, can calculate sales taxes more accurately. Stores without a tax provider will ignore the code when calculating sales tax. Do not pass more than one code. The codes are case-sensitive. For details, please see the tax providerʼs documentation. */
            product_tax_code?: string;
            /** @description An array of IDs for the categories to which this product belongs. When updating a product, if an array of categories is supplied, all product categories will be overwritten. Does not accept more than 1,000 ID values. */
            categories?: number[];
            /** @description You can add a product to an existing brand during a product /PUT or /POST. Use either the `brand_id` or the `brand_name` field. The response body can include `brand_id`. */
            brand_id?: number;
            /** @description You can create the brand during a product PUT or POST request. If the brand already exists, the product /PUT or /POST request adds the product to the brand. If not, the product /PUT or /POST request creates the brand and then adds the product to the brand. Brand name is not case-sensitive; "Common Good" and "Common good" are the same. Use either the `brand_id` or the `brand_name` field. The response body does not include `brand_name`. */
            brand_name?: string;
            /**
             * @description Current inventory level of the product. You must track inventory by _product_ for this to take effect (see the `inventory_tracking` field). The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a product cannot exceed 2,147,483,647 in the catalog. If you exceed the limit, the store sets the inventory level to the limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description Inventory warning level for the product. When the productʼs inventory level drops below the warning level, the store owner will be informed. Simple inventory tracking must be enabled (see the `inventory_tracking` field) for this to take any effect. */
            inventory_warning_level?: number;
            /** @description The type of inventory tracking for the product. Values are: `none` - inventory levels will not be tracked; `product` - inventory levels will be tracked using the `inventory_level` and `inventory_warning_level` fields; `variant` - inventory levels will be tracked based on variants, which maintain their own warning levels and inventory levels. Setting `variant` also enables storefront option-availability filtering: when the store's out-of-stock option behavior (**Settings** > **Inventory**) is set to label or hide unavailable options, the storefront offers only the option combinations that map to a variant with stock greater than zero. With `none` or `product`, every option combination stays selectable regardless of which variants exist. Because the availability list is built only from combinations with stock greater than zero, enabling `variant` tracking to hide non-existent combinations also hides or labels real variants once they sell out. */
            inventory_tracking?: components["schemas"]["ProductBasePutInventoryTracking"];
            /** @description A fixed shipping cost for the product. If defined, this value will be used during checkout instead of normal shipping-cost calculation. */
            fixed_cost_shipping_price?: number;
            /** @description Flag used to indicate whether the product has free shipping. If `true`, the shipping cost for the product will be zero. */
            is_free_shipping?: boolean;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the product will be displayed. If `false`, the product will be hidden from view. */
            is_visible?: boolean;
            /** @description Flag to determine whether the product should be included in the `featured products` panel when viewing the store. */
            is_featured?: boolean;
            /** @description An array of IDs for the related products. */
            related_products?: number[];
            /** @description Warranty information displayed on the product page. Can include HTML formatting. */
            warranty?: string;
            /** @description The BIN picking number for the product. */
            bin_picking_number?: string;
            /** @description The layout template file used to render this product. This field is writable only for stores with a Blueprint theme applied, and its value must be a template file from the store's Blueprint theme. For stores with a Stencil theme applied, custom templates are managed through [Custom Template Associations](/developer/api-reference/rest/admin/content/custom-template-associations). */
            layout_file?: string;
            /** @description The product UPC code, which is used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string;
            /** @description A comma-separated list of keywords that can be used to locate the product when searching the store. */
            search_keywords?: string;
            /** @description Availability text displayed on the checkout page, under the product title. Tells the customer how long it will normally take to ship this product, such as: 'Usually ships in 24 hours.' */
            availability_description?: string;
            /** @description Availability of the product. (Corresponds to the productʼs [Purchasability](https://support.bigcommerce.com/s/article/Adding-Products-v3?language=en_US#sections) section in the control panel.) Supported values: `available` - the product is available for purchase; `disabled` - the product is listed on the storefront, but cannot be purchased; `preorder` - the product is listed for pre-orders. */
            availability?: components["schemas"]["ProductBasePutAvailability"];
            /**
             * @description Type of gift-wrapping options. Values: `any` - allow any gift-wrapping options in the store; `none` - disallow gift-wrapping on the product; `list` – provide a list of IDs in the `gift_wrapping_options_list` field.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_type?: components["schemas"]["ProductBasePutGiftWrappingOptionsType"];
            /**
             * @description A list of gift-wrapping option IDs.
             *
             *     Always included in the response body; not applicable for the `include_fields` and `exclude_fields` query parameters.
             */
            gift_wrapping_options_list?: number[];
            /** @description Priority to give this product when included in product lists on category pages and in search results. Lower integers will place the product closer to the top of the results. */
            sort_order?: number;
            /** @description The product condition. Will be shown on the product page if the `is_condition_shown` fieldʼs value is `true`. Possible values: `New`, `Used`, `Refurbished`. */
            condition?: components["schemas"]["ProductBasePutCondition"];
            /** @description Flag used to determine whether the product condition is shown to the customer on the product page. */
            is_condition_shown?: boolean;
            /** @description The minimum quantity an order must contain, to be eligible to purchase this product. */
            order_quantity_minimum?: number;
            /** @description The maximum quantity an order can contain when purchasing the product. */
            order_quantity_maximum?: number;
            /** @description Custom title for the product page. If not defined, the product name will be used as the meta title. */
            page_title?: string;
            /** @description Custom meta keywords for the product page. If not defined, the storeʼs default keywords will be used. */
            meta_keywords?: string[];
            /** @description Custom meta description for the product page. If not defined, the storeʼs default meta description will be used. */
            meta_description?: string;
            /**
             * @deprecated
             * @description The number of times the product has been viewed.
             */
            view_count?: number;
            /**
             * Format: date-time
             * @description Pre-order release date. See the `availability` field for details on setting a productʼs availability to accept pre-orders.
             */
            preorder_release_date?: string | null;
            /** @description Custom expected-date message to display on the product page. If undefined, the message defaults to the storewide setting. Can contain the `%%DATE%%` placeholder, which will be substituted for the release date. */
            preorder_message?: string;
            /**
             * @description If set to true then on the preorder release date the preorder status will automatically be removed.
             *     If set to false, then on the release date the preorder status **will not** be removed. It will need to be changed manually either in the
             *     control panel or using the API. Using the API set `availability` to `available`.
             */
            is_preorder_only?: boolean;
            /** @description False by default, indicating that this productʼs price should be shown on the product page. If set to `true`, the price is hidden. (NOTE: To successfully set `is_price_hidden` to `true`, the `availability` value must be `disabled`.) */
            is_price_hidden?: boolean;
            /** @description By default, an empty string. If `is_price_hidden` is `true`, the value of `price_hidden_label` is displayed instead of the price. (NOTE: To successfully set a non-empty string value with `is_price_hidden` set to `true`, the `availability` value must be `disabled`.) */
            price_hidden_label?: string;
            custom_url?: components["schemas"]["customUrl_Full"];
            /** @description Type of product, defaults to `product`. */
            open_graph_type?: components["schemas"]["ProductBasePutOpenGraphType"];
            /** @description Title of the product, if not specified the product name will be used instead. */
            open_graph_title?: string;
            /** @description Description to use for the product, if not specified then the meta_description will be used instead. */
            open_graph_description?: string;
            /** @description Flag to determine if product description or open graph description is used. */
            open_graph_use_meta_description?: boolean;
            /** @description Flag to determine if product name or open graph name is used. */
            open_graph_use_product_name?: boolean;
            /** @description Flag to determine if product image or open graph image is used. */
            open_graph_use_image?: boolean;
            /** @description Global Trade Item Number */
            gtin?: string;
            /** @description Manufacturer Part Number */
            mpn?: string;
            /** @description the date when the Product had been imported */
            date_last_imported?: string;
            /** @description The total (cumulative) rating for the product. */
            reviews_rating_sum?: number;
            /** @description The number of times the product has been rated. */
            reviews_count?: number;
            /** @description The total quantity of this product sold. */
            total_sold?: number;
            /** @description 200 maximum custom fields per product. 255 maximum characters per custom field. */
            custom_fields?: components["schemas"]["productCustomField_Put"][];
            bulk_pricing_rules?: components["schemas"]["ProductBasePutBulkPricingRulesItems"][];
            images?: components["schemas"]["productImage_Full"][];
            /**
             * @description The Catalog API integrates with third-party YouTube.
             *     The [YouTube Terms of Service](https://www.youtube.com/t/terms) and [Google Privacy Policy](https://policies.google.com/privacy) apply, as indicated in our [Privacy Policy](https://www.bigcommerce.com/privacy/) and [Terms of Service](https://www.bigcommerce.com/terms/).
             */
            videos?: components["schemas"]["productVideo_Full"][];
        };
        /** Products_updateProduct_Response_200 */
        Products_updateProduct_Response_200: {
            data?: components["schemas"]["product_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * UpdateProductRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CatalogProductsProductIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateProductRequestConflictError */
        UpdateProductRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateProductRequestUnprocessableEntityError */
        UpdateProductRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdBulkPricingRulesGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdBulkPricingRulesGetParametersIncludeFieldsSchemaItems: "quantity_min" | "quantity_max" | "type" | "amount";
        /**
         * CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaDataType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaDataType: "price" | "percent" | "fixed";
        /**
         * CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaDataAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         */
        CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaDataAmount: number | string;
        /** CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaData */
        CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaData: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id?: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min?: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max?: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaDataType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             */
            amount?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaDataAmount"];
        };
        /** Bulk pricing rules_getAllBulkPricingRules_Response_200 */
        Bulk_pricing_rules_getAllBulkPricingRules_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * BulkPricingRuleFullType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        BulkPricingRuleFullType: "price" | "percent" | "fixed";
        /**
         * BulkPricingRuleFullAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        BulkPricingRuleFullAmount: number | string;
        /** bulkPricingRule_Full */
        bulkPricingRule_Full: {
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type: components["schemas"]["BulkPricingRuleFullType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             *     Required in /POST.
             */
            amount: components["schemas"]["BulkPricingRuleFullAmount"];
        };
        /**
         * CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaDataType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaDataType: "price" | "percent" | "fixed";
        /**
         * CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaDataAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         */
        CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaDataAmount: number | string;
        /** CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaData */
        CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaData: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id?: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min?: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max?: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaDataType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             */
            amount?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaDataAmount"];
        };
        /** Bulk pricing rules_createBulkPricingRule_Response_200 */
        Bulk_pricing_rules_createBulkPricingRule_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetParametersIncludeFieldsSchemaItems: "quantity_min" | "quantity_max" | "type" | "amount";
        /**
         * CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaDataType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaDataType: "price" | "percent" | "fixed";
        /**
         * CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaDataAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaDataAmount: number | string;
        /** CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaData */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaData: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min?: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max?: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaDataType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             */
            amount?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaDataAmount"];
        };
        /** Bulk pricing rules_getBulkPricingRule_Response_200 */
        Bulk_pricing_rules_getBulkPricingRule_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetBulkPricingRuleRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetBulkPricingRuleRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutRequestBodyContentApplicationJsonSchemaType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutRequestBodyContentApplicationJsonSchemaType: "price" | "percent" | "fixed";
        /**
         * CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutRequestBodyContentApplicationJsonSchemaAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         *     Required in /POST.
         */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutRequestBodyContentApplicationJsonSchemaAmount: number | string;
        /**
         * CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaDataType
         * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
         *     Required in /POST.
         * @enum {string}
         */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaDataType: "price" | "percent" | "fixed";
        /**
         * CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaDataAmount
         * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
         *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
         */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaDataAmount: number | string;
        /** CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaData */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaData: {
            /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
            id?: number;
            /**
             * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
             *     Required in /POST.
             */
            quantity_min?: number;
            /**
             * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
             *     Required in /POST.
             */
            quantity_max?: number;
            /**
             * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
             *     Required in /POST.
             */
            type?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaDataType"];
            /**
             * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
             *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
             */
            amount?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaDataAmount"];
        };
        /** Bulk pricing rules_updateBulkPricingRule_Response_200 */
        Bulk_pricing_rules_updateBulkPricingRule_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * UpdateBulkPricingRuleRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateBulkPricingRuleRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateBulkPricingRuleRequestConflictError */
        UpdateBulkPricingRuleRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateBulkPricingRuleRequestUnprocessableEntityError */
        UpdateBulkPricingRuleRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * DeleteBulkPricingRuleRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        DeleteBulkPricingRuleRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** ProductCategoryAssignment */
        ProductCategoryAssignment: {
            product_id?: number;
            category_id?: number;
        };
        /** MetaPaginationObjectPaginationLinks */
        MetaPaginationObjectPaginationLinks: {
            previous?: string;
            current?: string;
            next?: string;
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
        /** Category assignments_getProductsCategoryAssignments_Response_200 */
        Category_assignments_getProductsCategoryAssignments_Response_200: {
            data?: components["schemas"]["ProductCategoryAssignment"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /** beta5DetailedErrors */
        beta5DetailedErrors: Record<string, unknown>;
        /**
         * beta5ErrorResponse
         * @description Error payload for the BigCommerce API.
         */
        beta5ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["beta5DetailedErrors"];
        };
        /** ProductChannelAssignment */
        ProductChannelAssignment: {
            product_id?: number;
            channel_id?: number;
        };
        /** Channel assignments_getProductsChannelAssignments_Response_200 */
        Channel_assignments_getProductsChannelAssignments_Response_200: {
            data?: components["schemas"]["ProductChannelAssignment"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /**
         * CatalogProductsProductIdComplexRulesGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * complexRuleConditionBase
         * @description Complex rules may return with conditions that apply to one or more variants, or with a single modifier value (if the rules were created using the v2 API or the control panel). Complex rules created or updated in the v3 API must have conditions that either reference multiple `modifier_value_id`’s, or else reference a `modifier_value_id` and a `variant_id`.
         */
        complexRuleConditionBase: {
            /** @description The unique numeric ID of the rule condition; increments sequentially. Read-Only */
            id?: number | null;
            /**
             * @description The unique numeric ID of the rule with which the condition is associated.
             *     Read-Only
             */
            rule_id?: number | null;
            /**
             * @description The unique numeric ID of the modifier with which the rule condition is associated.
             *     Required in /POST.
             */
            modifier_id: number | null;
            /**
             * @description The unique numeric ID of the modifier value with which the rule condition is associated.
             *     Required in /POST.
             */
            modifier_value_id: number | null;
            /**
             * @description The unique numeric ID of the variant with which the rule condition is associated.
             *     Required in /POST.
             */
            variant_id: number | null;
            /** @description (READ-ONLY:) The unique numeric ID of the SKU (v2 API), or Combination, with which the rule condition is associated. This is to maintain cross-compatibility between v2 and v3. */
            combination_id?: number;
        };
        /**
         * complexRule_Base
         * @description Common ComplexRule properties.
         */
        complexRule_Base: {
            /**
             * @description The unique numeric ID of the rule; increments sequentially.
             *     Read-Only
             */
            id?: number;
            /** @description The unique numeric ID of the product with which the rule is associated; increments sequentially. */
            product_id?: number | null;
            /** @description The priority to give this rule when making adjustments to the product properties. */
            sort_order?: number;
            /** @description Flag for determining whether the rule is to be used when adjusting a productʼs price, weight, image, or availabilty. */
            enabled?: boolean;
            /** @description Flag for determining whether other rules should not be applied after this rule has been applied. */
            stop?: boolean;
            /** @description Flag for determining whether the rule should disable purchasing of a product when the conditions are applied. */
            purchasing_disabled?: boolean;
            /** @description Message displayed on the storefront when a rule disables the purchasing of a product. */
            purchasing_disabled_message?: string;
            /** @description Flag for determining whether the rule should hide purchasing of a product when the conditions are applied. */
            purchasing_hidden?: boolean;
            /** @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file. */
            image_url?: string;
            price_adjuster?: components["schemas"]["adjuster_Full"];
            weight_adjuster?: components["schemas"]["adjuster_Full"];
            conditions?: components["schemas"]["complexRuleConditionBase"][];
        };
        /**
         * Complex rules_getProductComplexRules_Response_200
         * @description Complex Rule Response
         */
        Complex_rules_getProductComplexRules_Response_200: {
            data?: components["schemas"]["complexRule_Base"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaPriceAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaPriceAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaPriceAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaPriceAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaPriceAdjusterAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaWeightAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaWeightAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaWeightAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaWeightAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaWeightAdjusterAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /** modifierCondition */
        modifierCondition: {
            /** @description Use the [get all product modifiers](/developer/api-reference/rest/admin/catalog/product-modifiers/get-product-modifiers) endpoint to determine the `option_values` `id`. The `option_values` `id` is the `modifier_value_id`. */
            modifier_id?: number;
            /** @description Use the [get all product modifiers](/developer/api-reference/rest/admin/catalog/product-modifiers/get-product-modifiers) endpoint to determine the `option_values` `option_id`. The `option_values` `option_id` is the same as the `modifier_id`. */
            modifier_value_id?: number;
        };
        /** variantCondition */
        variantCondition: {
            /** @description Use the [get all product variants](/developer/api-reference/rest/admin/catalog/product-variants/get-product-variants) endpoint to determine the variant `id`. */
            variant_id?: number;
        };
        /** ConditionsRequestItems */
        ConditionsRequestItems: components["schemas"]["modifierCondition"] | components["schemas"]["variantCondition"];
        /** conditionsRequest */
        conditionsRequest: components["schemas"]["ConditionsRequestItems"][];
        /**
         * CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataPriceAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataPriceAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataWeightAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataWeightAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaData
         * @description Common ComplexRule properties.
         */
        CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaData: {
            /**
             * @description The unique numeric ID of the rule; increments sequentially.
             *     Read-Only
             */
            id?: number;
            /** @description The unique numeric ID of the product with which the rule is associated; increments sequentially. */
            product_id?: number | null;
            /** @description The priority to give this rule when making adjustments to the product properties. */
            sort_order?: number;
            /** @description Flag for determining whether the rule is to be used when adjusting a productʼs price, weight, image, or availabilty. */
            enabled?: boolean;
            /** @description Flag for determining whether other rules should not be applied after this rule has been applied. */
            stop?: boolean;
            /** @description Flag for determining whether the rule should disable purchasing of a product when the conditions are applied. */
            purchasing_disabled?: boolean;
            /** @description Message displayed on the storefront when a rule disables the purchasing of a product. */
            purchasing_disabled_message?: string;
            /** @description Flag for determining whether the rule should hide purchasing of a product when the conditions are applied. */
            purchasing_hidden?: boolean;
            /** @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file. */
            image_url?: string;
            /** @description Adjuster for Complex Rules. */
            price_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataPriceAdjuster"];
            /** @description Adjuster for Complex Rules. */
            weight_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaDataWeightAdjuster"];
            conditions?: components["schemas"]["complexRuleConditionBase"][];
        };
        /** Complex rules_createProductComplexRule_Response_200 */
        Complex_rules_createProductComplexRule_Response_200: {
            /** @description Common ComplexRule properties. */
            data?: components["schemas"]["CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductComplexRuleRequestConflictError */
        CreateProductComplexRuleRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateProductComplexRuleRequestUnprocessableEntityError */
        CreateProductComplexRuleRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdComplexRulesPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataPriceAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataPriceAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster"];
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataWeightAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataWeightAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster"];
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaData
         * @description Common ComplexRule properties.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaData: {
            /**
             * @description The unique numeric ID of the rule; increments sequentially.
             *     Read-Only
             */
            id?: number;
            /** @description The unique numeric ID of the product with which the rule is associated; increments sequentially. */
            product_id?: number;
            /** @description The priority to give this rule when making adjustments to the product properties. */
            sort_order?: number;
            /** @description Flag for determining whether the rule is to be used when adjusting a productʼs price, weight, image, or availabilty. */
            enabled?: boolean;
            /** @description Flag for determining whether other rules should not be applied after this rule has been applied. */
            stop?: boolean;
            /** @description Flag for determining whether the rule should disable purchasing of a product when the conditions are applied. */
            purchasing_disabled?: boolean;
            /** @description Message displayed on the storefront when a rule disables the purchasing of a product. */
            purchasing_disabled_message?: string;
            /** @description Flag for determining whether the rule should hide purchasing of a product when the conditions are applied. */
            purchasing_hidden?: boolean;
            /** @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file. */
            image_url?: string;
            /** @description Adjuster for Complex Rules. */
            price_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataPriceAdjuster"];
            /** @description Adjuster for Complex Rules. */
            weight_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaDataWeightAdjuster"];
            conditions?: components["schemas"]["complexRuleConditionBase"][];
        };
        /** Complex rules_getProductComplexRule_Response_200 */
        Complex_rules_getProductComplexRule_Response_200: {
            /** @description Common ComplexRule properties. */
            data?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductComplexRuleRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductComplexRuleRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaPriceAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaPriceAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaPriceAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaPriceAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaPriceAdjusterAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaWeightAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaWeightAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaWeightAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaWeightAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaWeightAdjusterAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /** complexRuleConditionPut */
        complexRuleConditionPut: {
            /**
             * @description The unique numeric ID of the modifier with which the rule condition is associated.
             *     Required in /POST.
             */
            modifier_id: number | null;
            /**
             * @description The unique numeric ID of the modifier value with which the rule condition is associated.
             *     Required in /POST.
             */
            modifier_value_id: number | null;
            /**
             * @description The unique numeric ID of the variant with which the rule condition is associated.
             *     Required in /POST.
             */
            variant_id: number | null;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataPriceAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataPriceAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataPriceAdjusterAdjuster"];
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataWeightAdjuster
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataWeightAdjuster: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataWeightAdjusterAdjuster"];
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaData
         * @description Common ComplexRule properties.
         */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaData: {
            /**
             * @description The unique numeric ID of the rule; increments sequentially.
             *     Read-Only
             */
            id?: number;
            /** @description The unique numeric ID of the product with which the rule is associated; increments sequentially. */
            product_id?: number;
            /** @description The priority to give this rule when making adjustments to the product properties. */
            sort_order?: number;
            /** @description Flag for determining whether the rule is to be used when adjusting a productʼs price, weight, image, or availabilty. */
            enabled?: boolean;
            /** @description Flag for determining whether other rules should not be applied after this rule has been applied. */
            stop?: boolean;
            /** @description Flag for determining whether the rule should disable purchasing of a product when the conditions are applied. */
            purchasing_disabled?: boolean;
            /** @description Message displayed on the storefront when a rule disables the purchasing of a product. */
            purchasing_disabled_message?: string;
            /** @description Flag for determining whether the rule should hide purchasing of a product when the conditions are applied. */
            purchasing_hidden?: boolean;
            /** @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file. */
            image_url?: string;
            /** @description Adjuster for Complex Rules. */
            price_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataPriceAdjuster"];
            /** @description Adjuster for Complex Rules. */
            weight_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaDataWeightAdjuster"];
            conditions?: components["schemas"]["complexRuleConditionBase"][];
        };
        /** Complex rules_updateProductComplexRule_Response_200 */
        Complex_rules_updateProductComplexRule_Response_200: {
            /** @description Common ComplexRule properties. */
            data?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateProductComplexRuleRequestConflictError */
        UpdateProductComplexRuleRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateProductComplexRuleRequestUnprocessableEntityError */
        UpdateProductComplexRuleRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdCustomFieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdCustomFieldsGetParametersIncludeFieldsSchemaItems: "name" | "value";
        /**
         * CatalogProductsProductIdCustomFieldsGetParametersExcludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdCustomFieldsGetParametersExcludeFieldsSchemaItems: "name" | "value";
        /**
         * customFieldData
         * @description Gets custom fields associated with a product. These allow you to specify additional information that will appear on the product’s page, such as a book’s ISBN or a DVD’s release date.
         */
        customFieldData: {
            /** @description The unique numeric ID of the custom field increments sequentially. Read-Only. */
            id?: number;
            /** @description The name of the field, shown on the storefront, orders, etc. This field is a requirement for /POST requests. */
            name?: string;
            /** @description The value of the field, shown on the storefront, orders, etc. This field is a requirement for /POST requests. */
            value?: string;
        };
        /**
         * MetaCollectionFullPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        MetaCollectionFullPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * MetaCollectionFullPagination
         * @description Data about the response, including pagination and collection totals.
         */
        MetaCollectionFullPagination: {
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
            links?: components["schemas"]["MetaCollectionFullPaginationLinks"];
        };
        /**
         * metaCollectionFull
         * @description Data about the response, including pagination and collection totals.
         */
        metaCollectionFull: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["MetaCollectionFullPagination"];
        };
        /** Custom fields_getProductCustomFields_Response_200 */
        Custom_fields_getProductCustomFields_Response_200: {
            data?: components["schemas"]["customFieldData"][];
            meta?: components["schemas"]["metaCollectionFull"];
        };
        /** GeneralErrorWithErrorsErrors */
        GeneralErrorWithErrorsErrors: Record<string, unknown>;
        /** GeneralErrorWithErrors */
        GeneralErrorWithErrors: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describes the particular error. */
            title: string;
            type: string;
            errors: components["schemas"]["GeneralErrorWithErrorsErrors"];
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
        /** MethodNotAllowedError */
        MethodNotAllowedError: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describes the particular error. */
            title: string;
            type: string;
            /** @description The detailed title describes the particular error. */
            detail: string;
        };
        /**
         * customFieldPost
         * @description Payload for POST request to create custom fields associated with a product.
         */
        customFieldPost: {
            /** @description The name of the field, shown on the storefront, orders, etc. This field is a requirement for /POST requests. */
            name: string;
            /** @description The value of the field, shown on the storefront, orders, etc. This field is a requirement for /POST requests. */
            value: string;
        };
        /**
         * metaEmptyFull
         * @description Response metadata.
         */
        metaEmptyFull: Record<string, unknown>;
        /** Custom fields_createProductCustomField_Response_200 */
        Custom_fields_createProductCustomField_Response_200: {
            data?: components["schemas"]["customFieldData"];
            meta?: components["schemas"]["metaEmptyFull"];
        };
        /**
         * CatalogProductsProductIdCustomFieldsCustomFieldIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdCustomFieldsCustomFieldIdGetParametersIncludeFieldsSchemaItems: "name" | "value";
        /**
         * CatalogProductsProductIdCustomFieldsCustomFieldIdGetParametersExcludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdCustomFieldsCustomFieldIdGetParametersExcludeFieldsSchemaItems: "name" | "value";
        /** Custom fields_getProductCustomField_Response_200 */
        Custom_fields_getProductCustomField_Response_200: {
            data?: components["schemas"]["customFieldData"];
            meta?: components["schemas"]["metaEmptyFull"];
        };
        /**
         * customFieldPut
         * @description Payload for PUT request to update custom fields associated with a product.
         */
        customFieldPut: {
            /** @description The value of the field, shown on the storefront, orders, etc. This field is a requirement for /POST requests. */
            name?: string;
            /** @description The value of the field, shown on the storefront, orders, etc. This field is a requirement for /POST requests. */
            value?: string;
        };
        /** Custom fields_updateProductCustomField_Response_200 */
        Custom_fields_updateProductCustomField_Response_200: {
            data?: components["schemas"]["customFieldData"];
            meta?: components["schemas"]["metaEmptyFull"];
        };
        /**
         * CatalogProductsProductIdImagesGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdImagesGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * Images_getProductImages_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Images_getProductImages_Response_200: {
            data?: components["schemas"]["productImage_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * GetProductImagesRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductImagesRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * productImage_Post_Put
         * @description The model for a POST or PUT to create  or update applicable Product Image fields.
         */
        productImage_Post_Put: {
            /** @description Flag for identifying whether the image is used as the productʼs thumbnail. */
            is_thumbnail?: boolean;
            /** @description The order in which the image will be displayed on the product page. Higher integers give the image a lower priority. When updating, if the image is given a lower priority, all images with a `sort_order` the same as or greater than the imageʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The description for the image. */
            description?: string;
            /**
             * Format: date-time
             * @description The date on which the product image was modified. Read-Only.
             */
            date_modified?: string;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /**
             * @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file.
             *
             *     Cannot be used with `image_file`.
             */
            image_url?: string;
        };
        /**
         * CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData0
         * @description Common ProductImage properties.
         */
        CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData0: {
            /** @description The unique numeric ID of the image; increments sequentially. */
            id?: number;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /** @description The zoom URL for this image. By default, this is used as the zoom image on product pages when zoom images are enabled. You should provide an image smaller than 1280x1280; otherwise, the API returns a resized image. */
            url_zoom?: string;
            /** @description The standard URL for this image. By default, this is used for product-page images. */
            url_standard?: string;
            /** @description The thumbnail URL for this image. By default, this is the image size used on the category page and in side panels. */
            url_thumbnail?: string;
            /** @description The tiny URL for this image. By default, this is the image size used for thumbnails beneath the product image on a product page. */
            url_tiny?: string;
            /**
             * Format: date-time
             * @description The date on which the product image was modified.
             */
            date_modified?: string;
            /** @description Flag for identifying whether the image is used as the productʼs thumbnail. */
            is_thumbnail?: boolean;
            /** @description The order in which the image will be displayed on the product page. Higher integers give the image a lower priority. When updating, if the image is given a lower priority, all images with a `sort_order` the same as or greater than the imageʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The description for the image. */
            description?: string;
            /** @description Must be a fully qualified URL path, including protocol. Limit of 8MB per file. */
            image_url?: string;
        };
        /** CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData1 */
        CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData1: {
            /** @description The unique numeric ID of the image; increments sequentially. */
            id?: number;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /**
             * @description The local path to the original image file uploaded to BigCommerce. Use image_url when creating a product.
             *     A `multipart/form-data` media type.
             *
             *     Must be sent as a multipart/form-data field in the request body. Limit of 8 MB per file.
             */
            image_file?: string;
            /** @description The zoom URL for this image. By default, this is used as the zoom image on product pages when zoom images are enabled. You should provide an image smaller than 1280x1280; otherwise, the API returns a resized image. */
            url_zoom?: string;
            /** @description The standard URL for this image. By default, this is used for product-page images. */
            url_standard?: string;
            /** @description The thumbnail URL for this image. By default, this is the image size used on the category page and in side panels. */
            url_thumbnail?: string;
            /** @description The tiny URL for this image. By default, this is the image size used for thumbnails beneath the product image on a product page. */
            url_tiny?: string;
            /**
             * Format: date-time
             * @description The date on which the product image was modified.
             */
            date_modified?: string;
            /** @description Flag for identifying whether the image is used as the productʼs thumbnail. */
            is_thumbnail?: boolean;
            /** @description The order in which the image will be displayed on the product page. Higher integers give the image a lower priority. When updating, if the image is given a lower priority, all images with a `sort_order` the same as or greater than the imageʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The description for the image. */
            description?: string;
        };
        /** CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData */
        CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData: components["schemas"]["CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData0"] | components["schemas"]["CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData1"];
        /**
         * Images_createProductImage_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Images_createProductImage_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdImagesPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateProductImageRequestBadRequestError */
        CreateProductImageRequestBadRequestError: Record<string, unknown>;
        /**
         * CreateProductImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateProductImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CreateProductImageRequestUnprocessableEntityError */
        CreateProductImageRequestUnprocessableEntityError: {
            /** Format: double */
            status: number;
            title: string;
            type: string;
        };
        /**
         * CatalogProductsProductIdImagesImageIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdImagesImageIdGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * Images_getProductImage_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Images_getProductImage_Response_200: {
            data?: components["schemas"]["productImage_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData0
         * @description Common ProductImage properties.
         */
        CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData0: {
            /** @description The unique numeric ID of the image; increments sequentially. */
            id?: number;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /** @description The zoom URL for this image. By default, this is used as the zoom image on product pages when zoom images are enabled. You should provide an image smaller than 1280x1280; otherwise, the API returns a resized image. */
            url_zoom?: string;
            /** @description The standard URL for this image. By default, this is used for product-page images. */
            url_standard?: string;
            /** @description The thumbnail URL for this image. By default, this is the image size used on the category page and in side panels. */
            url_thumbnail?: string;
            /** @description The tiny URL for this image. By default, this is the image size used for thumbnails beneath the product image on a product page. */
            url_tiny?: string;
            /**
             * Format: date-time
             * @description The date on which the product image was modified.
             */
            date_modified?: string;
            /** @description Flag for identifying whether the image is used as the productʼs thumbnail. */
            is_thumbnail?: boolean;
            /** @description The order in which the image will be displayed on the product page. Higher integers give the image a lower priority. When updating, if the image is given a lower priority, all images with a `sort_order` the same as or greater than the imageʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The description for the image. */
            description?: string;
            /** @description Must be a fully qualified URL path, including protocol. Limit of 8MB per file. */
            image_url?: string;
        };
        /** CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData1 */
        CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData1: {
            /** @description The unique numeric ID of the image; increments sequentially. */
            id?: number;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /**
             * @description The local path to the original image file uploaded to BigCommerce. Use image_url when creating a product.
             *     A `multipart/form-data` media type.
             *
             *     Must be sent as a multipart/form-data field in the request body. Limit of 8 MB per file.
             */
            image_file?: string;
            /** @description The zoom URL for this image. By default, this is used as the zoom image on product pages when zoom images are enabled. You should provide an image smaller than 1280x1280; otherwise, the API returns a resized image. */
            url_zoom?: string;
            /** @description The standard URL for this image. By default, this is used for product-page images. */
            url_standard?: string;
            /** @description The thumbnail URL for this image. By default, this is the image size used on the category page and in side panels. */
            url_thumbnail?: string;
            /** @description The tiny URL for this image. By default, this is the image size used for thumbnails beneath the product image on a product page. */
            url_tiny?: string;
            /**
             * Format: date-time
             * @description The date on which the product image was modified.
             */
            date_modified?: string;
            /** @description Flag for identifying whether the image is used as the productʼs thumbnail. */
            is_thumbnail?: boolean;
            /** @description The order in which the image will be displayed on the product page. Higher integers give the image a lower priority. When updating, if the image is given a lower priority, all images with a `sort_order` the same as or greater than the imageʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The description for the image. */
            description?: string;
        };
        /** CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData */
        CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData: components["schemas"]["CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData0"] | components["schemas"]["CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData1"];
        /**
         * Images_updateProductImage_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Images_updateProductImage_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdImagesImageIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** UpdateProductImageRequestBadRequestError */
        UpdateProductImageRequestBadRequestError: Record<string, unknown>;
        /**
         * UpdateProductImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdMetafieldsGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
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
            /** @description The value of the field, for example: `1`, `blue`. You must enter a JSON formatted string for [ShipperHQ](/developer/docs/admin/store-configuration/shipping/shipper-hq#shipperhq-object-properties) metafields. Required for POST. */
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
            /** @description ID of metafield's creator */
            owner_client_id?: string;
        };
        /** Metafields_getProductMetafields_Response_200 */
        Metafields_getProductMetafields_Response_200: {
            data?: components["schemas"]["metafield_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * metafield_Base
         * @description Metafield for products, categories, variants, and brands; the max number of metafields allowed on each is 250. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        metafield_Base: {
            /** @description The name of the field, for example: `location_id`, `color`. Required for POST. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. You must enter a JSON formatted string for [ShipperHQ](/developer/docs/admin/store-configuration/shipping/shipper-hq#shipperhq-object-properties) metafields. Required for POST. */
            value: string;
            /** @description Namespace for the metafield, for organizational purposes. This is set by the developer. Required for POST. */
            namespace?: string;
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
            permission_set?: components["schemas"]["MetafieldBasePermissionSet"];
            /** @description Description for the metafields. */
            description?: string;
        };
        /** Metafields_createProductMetafield_Response_200 */
        Metafields_createProductMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateProductMetafieldRequestBadRequestError */
        CreateProductMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** CatalogProductsProductIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductMetafieldRequestConflictError */
        CreateProductMetafieldRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateProductMetafieldRequestUnprocessableEntityError */
        CreateProductMetafieldRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdMetafieldsMetafieldIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdMetafieldsMetafieldIdGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /** Metafields_getProductMetafield_Response_200 */
        Metafields_getProductMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** Metafields_updateProductMetafield_Response_200 */
        Metafields_updateProductMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** UpdateProductMetafieldRequestBadRequestError */
        UpdateProductMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * UpdateProductMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * DeleteProductMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        DeleteProductMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsMetafieldsGetParametersDirection
         * @enum {string}
         */
        CatalogProductsMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * CatalogProductsMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "resource_id:in" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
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
            permission_set: components["schemas"]["MetafieldPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description: string;
            /** @description The type of resource with which the metafield is associated. */
            resource_type: components["schemas"]["MetafieldResourceType"];
            /** @description The unique identifier for the resource with which the metafield is associated. */
            resource_id: number;
            /** @description The unique identifier for the metafield. */
            id: number;
            /**
             * Format: date-time
             * @description Date and time of the metafieldʼs creation.
             */
            date_created: string;
            /**
             * Format: date-time
             * @description Date and time when the metafield was last updated.
             */
            date_modified: string;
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
         * CatalogProductsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CatalogProductsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogProductsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CatalogProductsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set: components["schemas"]["CatalogProductsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the product with which the metafield is associated. */
            resource_id: number;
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
         * MetaFieldCollectionResponse_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["WriteCollectionSuccessMeta"];
        };
        /** CreateProductsMetafieldsRequestBadRequestError */
        CreateProductsMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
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
         * CatalogProductsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CatalogProductsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogProductsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CatalogProductsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set?: components["schemas"]["CatalogProductsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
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
        /** UpdateProductsMetafieldsRequestBadRequestError */
        UpdateProductsMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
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
        /** DeleteProductsMetafieldsRequestBadRequestError */
        DeleteProductsMetafieldsRequestBadRequestError: {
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
        /**
         * CatalogProductsProductIdReviewsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdReviewsGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * CatalogProductsProductIdReviewsGetParametersStatus
         * @enum {string}
         */
        CatalogProductsProductIdReviewsGetParametersStatus: "0" | "1";
        /**
         * CatalogProductsProductIdReviewsGetResponsesContentApplicationJsonSchemaDataItems
         * @description A product review model.
         */
        CatalogProductsProductIdReviewsGetResponsesContentApplicationJsonSchemaDataItems: {
            /**
             * @description The title for the product review.
             *     Required in /POST.
             */
            title: string;
            /** @description The text for the product review. */
            text?: string;
            /** @description The status of the product review. Must be one of `approved`, `disapproved` or `pending`. */
            status?: string;
            /** @description The rating of the product review. Must be one of 0, 1, 2, 3, 4, 5. */
            rating?: number;
            /** @description The email of the reviewer. Must be a valid email, or an empty string. */
            email?: string;
            /** @description The name of the reviewer. */
            name?: string;
            /**
             * Format: date-time
             * @description Date the product was reviewed. Required in /POST.
             */
            date_reviewed: string;
            /** @description The unique numeric ID of the product review; increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description Date the product review was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date the product review was modified.
             */
            date_modified?: string;
        };
        /** Reviews_getProductReviews_Response_200 */
        Reviews_getProductReviews_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdReviewsGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * GetProductReviewsRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductReviewsRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdReviewsPostResponsesContentApplicationJsonSchemaData
         * @description A product review model.
         */
        CatalogProductsProductIdReviewsPostResponsesContentApplicationJsonSchemaData: {
            /**
             * @description The title for the product review.
             *     Required in /POST.
             */
            title: string;
            /** @description The text for the product review. */
            text?: string;
            /** @description The status of the product review. Must be one of `approved`, `disapproved` or `pending`. */
            status?: string;
            /** @description The rating of the product review. Must be one of 0, 1, 2, 3, 4, 5. */
            rating?: number;
            /** @description The email of the reviewer. Must be a valid email, or an empty string. */
            email?: string;
            /** @description The name of the reviewer. */
            name?: string;
            /**
             * Format: date-time
             * @description Date the product was reviewed. Required in /POST.
             */
            date_reviewed: string;
            /** @description The unique numeric ID of the product review; increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description Date the product review was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date the product review was modified.
             */
            date_modified?: string;
        };
        /**
         * Reviews_createProductReview_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Reviews_createProductReview_Response_200: {
            /** @description A product review model. */
            data?: components["schemas"]["CatalogProductsProductIdReviewsPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * CreateProductReviewRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateProductReviewRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdReviewsReviewIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdReviewsReviewIdGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * CatalogProductsProductIdReviewsReviewIdGetResponsesContentApplicationJsonSchemaData
         * @description A product review model.
         */
        CatalogProductsProductIdReviewsReviewIdGetResponsesContentApplicationJsonSchemaData: {
            /**
             * @description The title for the product review.
             *     Required in /POST.
             */
            title: string;
            /** @description The text for the product review. */
            text?: string;
            /** @description The status of the product review. Must be one of `approved`, `disapproved` or `pending`. */
            status?: string;
            /** @description The rating of the product review. Must be one of 0, 1, 2, 3, 4, 5. */
            rating?: number;
            /** @description The email of the reviewer. Must be a valid email, or an empty string. */
            email?: string;
            /** @description The name of the reviewer. */
            name?: string;
            /**
             * Format: date-time
             * @description Date the product was reviewed. Required in /POST.
             */
            date_reviewed: string;
            /** @description The unique numeric ID of the product review; increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description Date the product review was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date the product review was modified.
             */
            date_modified?: string;
        };
        /**
         * Reviews_getProductReview_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Reviews_getProductReview_Response_200: {
            /** @description A product review model. */
            data?: components["schemas"]["CatalogProductsProductIdReviewsReviewIdGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductReviewRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductReviewRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdReviewsReviewIdPutResponsesContentApplicationJsonSchemaData
         * @description A product review model.
         */
        CatalogProductsProductIdReviewsReviewIdPutResponsesContentApplicationJsonSchemaData: {
            /**
             * @description The title for the product review.
             *     Required in /POST.
             */
            title: string;
            /** @description The text for the product review. */
            text?: string;
            /** @description The status of the product review. Must be one of `approved`, `disapproved` or `pending`. */
            status?: string;
            /** @description The rating of the product review. Must be one of 0, 1, 2, 3, 4, 5. */
            rating?: number;
            /** @description The email of the reviewer. Must be a valid email, or an empty string. */
            email?: string;
            /** @description The name of the reviewer. */
            name?: string;
            /**
             * Format: date-time
             * @description Date the product was reviewed. Required in /POST.
             */
            date_reviewed: string;
            /** @description The unique numeric ID of the product review; increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description Date the product review was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date the product review was modified.
             */
            date_modified?: string;
        };
        /**
         * Reviews_updateProductReview_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Reviews_updateProductReview_Response_200: {
            /** @description A product review model. */
            data?: components["schemas"]["CatalogProductsProductIdReviewsReviewIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * UpdateProductReviewRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductReviewRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogSummaryGetResponsesContentApplicationJsonSchemaData
         * @description Catalog Summary object describes a lightweight summary of the catalog.
         */
        CatalogSummaryGetResponsesContentApplicationJsonSchemaData: {
            /** @description A count of all inventory items in the catalog. */
            inventory_count?: number;
            /**
             * Format: double
             * @description Total value of storeʼs inventory.
             */
            inventory_value?: number;
            /** @description ID of the category containing the most products. */
            primary_category_id?: number;
            /** @description Name of the category containing the most products. */
            primary_category_name?: string;
            /** @description Total number of variants */
            variant_count?: number;
            /**
             * Format: double
             * @description Highest priced variant
             */
            highest_variant_price?: number;
            /**
             * Format: double
             * @description Average price of all variants
             */
            average_variant_price?: number;
            /** @description Lowest priced variant in the store */
            lowest_variant_price?: number;
            oldest_variant_date?: string;
            newest_variant_date?: string;
        };
        /** Summary_getCatalogSummary_Response_200 */
        Summary_getCatalogSummary_Response_200: {
            /** @description Catalog Summary object describes a lightweight summary of the catalog. */
            data?: components["schemas"]["CatalogSummaryGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * CatalogProductsProductIdVideosGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdVideosGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /** Videos_getProductVideos_Response_200 */
        Videos_getProductVideos_Response_200: {
            data?: components["schemas"]["productVideo_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * CatalogProductsProductIdVideosPostRequestBodyContentApplicationJsonSchemaType
         * @description The video type (a short name of a host site).
         * @enum {string}
         */
        CatalogProductsProductIdVideosPostRequestBodyContentApplicationJsonSchemaType: "youtube";
        /**
         * CatalogProductsProductIdVideosPostResponsesContentApplicationJsonSchemaDataType
         * @description The video type (a short name of a host site).
         * @enum {string}
         */
        CatalogProductsProductIdVideosPostResponsesContentApplicationJsonSchemaDataType: "youtube";
        /**
         * CatalogProductsProductIdVideosPostResponsesContentApplicationJsonSchemaData
         * @description A product video model.
         */
        CatalogProductsProductIdVideosPostResponsesContentApplicationJsonSchemaData: {
            /** @description The title for the video. If left blank, this will be filled in according to data on a host site. */
            title?: string;
            /** @description The description for the video. If left blank, this will be filled in according to data on a host site. */
            description?: string;
            /** @description The order in which the video will be displayed on the product page. Higher integers give the video a lower priority. When updating, if the video is given a lower priority, all videos with a `sort_order` the same as or greater than the videoʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The video type (a short name of a host site). */
            type?: components["schemas"]["CatalogProductsProductIdVideosPostResponsesContentApplicationJsonSchemaDataType"];
            /** @description The unique numeric ID of the product video; increments sequentially. */
            id?: number;
            /** @description The ID of the video on a host site. */
            video_id?: string;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /** @description Length of the video. This will be filled in according to data on a host site. */
            length?: string;
        };
        /**
         * Videos_createProductVideo_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Videos_createProductVideo_Response_200: {
            /** @description A product video model. */
            data?: components["schemas"]["CatalogProductsProductIdVideosPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * CreateProductVideoRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateProductVideoRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdVideosIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdVideosIdGetParametersIncludeFieldsSchemaItems: "name" | "type" | "sku" | "description" | "weight" | "width" | "depth" | "height" | "price" | "cost_price" | "retail_price" | "sale_price" | "map_price" | "tax_class_id" | "product_tax_code" | "calculated_price" | "categories" | "brand_id" | "option_set_id" | "option_set_display" | "inventory_level" | "inventory_warning_level" | "inventory_tracking" | "reviews_rating_sum" | "reviews_count" | "total_sold" | "fixed_cost_shipping_price" | "is_free_shipping" | "is_visible" | "is_featured" | "related_products" | "warranty" | "bin_picking_number" | "layout_file" | "upc" | "mpn" | "gtin" | "date_last_imported" | "search_keywords" | "availability" | "availability_description" | "condition" | "is_condition_shown" | "order_quantity_minimum" | "order_quantity_maximum" | "page_title" | "meta_keywords" | "meta_description" | "date_created" | "date_modified" | "view_count" | "preorder_release_date" | "preorder_message" | "is_preorder_only" | "is_price_hidden" | "price_hidden_label" | "custom_url" | "base_variant_id" | "open_graph_type" | "open_graph_title" | "open_graph_description" | "open_graph_use_meta_description" | "open_graph_use_product_name" | "open_graph_use_image";
        /**
         * Videos_getProductVideo_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Videos_getProductVideo_Response_200: {
            data?: components["schemas"]["productVideo_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductVideoRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductVideoRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdVideosIdPutRequestBodyContentApplicationJsonSchemaType
         * @description The video type (a short name of a host site).
         * @enum {string}
         */
        CatalogProductsProductIdVideosIdPutRequestBodyContentApplicationJsonSchemaType: "youtube";
        /**
         * CatalogProductsProductIdVideosIdPutResponsesContentApplicationJsonSchemaDataType
         * @description The video type (a short name of a host site).
         * @enum {string}
         */
        CatalogProductsProductIdVideosIdPutResponsesContentApplicationJsonSchemaDataType: "youtube";
        /**
         * CatalogProductsProductIdVideosIdPutResponsesContentApplicationJsonSchemaData
         * @description A product video model.
         */
        CatalogProductsProductIdVideosIdPutResponsesContentApplicationJsonSchemaData: {
            /** @description The title for the video. If left blank, this will be filled in according to data on a host site. */
            title?: string;
            /** @description The description for the video. If left blank, this will be filled in according to data on a host site. */
            description?: string;
            /** @description The order in which the video will be displayed on the product page. Higher integers give the video a lower priority. When updating, if the video is given a lower priority, all videos with a `sort_order` the same as or greater than the videoʼs new `sort_order` value will have their `sort_order`s reordered. */
            sort_order?: number;
            /** @description The video type (a short name of a host site). */
            type?: components["schemas"]["CatalogProductsProductIdVideosIdPutResponsesContentApplicationJsonSchemaDataType"];
            /** @description The unique numeric ID of the product video; increments sequentially. */
            id?: number;
            /** @description The ID of the video on a host site. */
            video_id?: string;
            /** @description The unique numeric identifier for the product with which the image is associated. */
            product_id?: number;
            /** @description Length of the video. This will be filled in according to data on a host site. */
            length?: string;
        };
        /**
         * Videos_updateProductVideo_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Videos_updateProductVideo_Response_200: {
            /** @description A product video model. */
            data?: components["schemas"]["CatalogProductsProductIdVideosIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * UpdateProductVideoRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductVideoRequestNotFoundError: {
            /** @description 404 HTTP status code. */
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
    products_getProducts: {
        parameters: {
            query?: {
                /** @description Filter items by product ID. */
                id?: number;
                /** @description Pass a comma-separated list to filter by one or more product IDs. */
                "id:in"?: number[];
                /** @description Pass a comma-separated list to filter by one or more channel IDs. */
                "channel_id:in"?: number[];
                /** @description Pass a comma-separated list to exclude one or more product IDs. */
                "id:not_in"?: number[];
                /**
                 * @description A comma-separated list of sub-resources to return with a product object.
                 *     When you specify `options` or `modifiers`, results are limited to 10 per page.
                 */
                include?: components["schemas"]["IncludeParamBase"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["CatalogProductsGetParametersDirection"];
                /** @description Field name to sort by. Note: Since ID increments when new products are added, you can use the ID value to sort by product create date. */
                sort?: components["schemas"]["CatalogProductsGetParametersSort"];
                /** @description Filters by a single category ID, returning only products assigned exclusively to that category. A product that also belongs to one or more other categories will not be returned — to match products in a category regardless of their other memberships, use `categories:in` instead. */
                categories?: number;
                /** @description A comma-separated list of category IDs. Returns products that belong to any of the specified categories. */
                "categories:in"?: number[];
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
                /** @description Filter items by Manufacturer Part Number (MPN). */
                mpn?: string;
                /** @description Filter items by UPC. */
                upc?: string;
                /** @description Filter items by price. */
                price?: number;
                /** @description Filter items by weight. */
                weight?: number;
                /** @description Filter items by condition. */
                condition?: components["schemas"]["CatalogProductsGetParametersCondition"];
                /** @description Filter items by brand ID. */
                brand_id?: number;
                /** @description Filter items by `date_modified`. */
                date_modified?: string;
                /** @description Filter items by `date_modified`. If the `date modified:max` does not include hours, minutes and seconds, the API automatically adds the current time of the request to the date. For example, `date_modified:max=2025-01-15` or `date_modified:max=2025-01-15T00:03:17Z`. */
                "date_modified:max"?: string;
                /** @description Filter items by `date_modified`. If the `date modified:min` does not include hours, minutes and seconds, the API automatically adds the current time of the request to the date. For example, `date_modified:min=2025-01-15` or `date_modified:min=2025-01-15T00:03:17Z`. */
                "date_modified:min"?: string;
                /** @description Filter items by date_last_imported. */
                date_last_imported?: string;
                /** @description Filter products by specifying a date they were NOT last imported. For example, `date_last_imported:not=2015-08-21T22%3A53%3A23%2B00%3A00`. */
                "date_last_imported:not"?: string;
                /** @description Filter items by date_last_imported. For example, `date_last_imported:max=2015-08-21T22%3A53%3A23%2B00%3A00`. */
                "date_last_imported:max"?: string;
                /** @description Filter items by date_last_imported. For example, `date_last_imported:min=2015-08-21T22%3A53%3A23%2B00%3A00`. */
                "date_last_imported:min"?: string;
                /** @description Filter items based on whether the product is currently visible on the storefront. */
                is_visible?: boolean;
                /** @description Filter items by is_featured. `1` for true, `0` for false. */
                is_featured?: components["schemas"]["CatalogProductsGetParametersIsFeatured"];
                /** @description Filter items by is_free_shipping. `1` for true, `0` for false. */
                is_free_shipping?: number;
                /** @description Filter items by inventory_level. */
                inventory_level?: number;
                /** @description A comma-separated list of inventory levels. Returns a list of all products that have any of the listed inventory amounts. */
                "inventory_level:in"?: number[];
                /** @description A comma-separated list of inventory levels. Returns a list of all products that have inventory amounts other than those specified. */
                "inventory_level:not_in"?: number[];
                /** @description Filter results to those whose inventory level is greater than or equal to this value. */
                "inventory_level:min"?: number;
                /** @description Filter results to those whose inventory level is less than or equal to this value. */
                "inventory_level:max"?: number;
                /** @description Filter results to those whose inventory level is greater than this value. */
                "inventory_level:greater"?: number;
                /** @description Filter results to those whose inventory level is less than this value. */
                "inventory_level:less"?: number;
                /** @description Filter items by inventory_low. Values: 1, 0. */
                inventory_low?: number;
                /** @description Filter items by out_of_stock. To enable the filter, pass `out_of_stock`=`1`. */
                out_of_stock?: number;
                /** @description Filter items by total_sold. */
                total_sold?: number;
                /** @description Filter items by available_to_sell, the quantity available to sell (total inventory on hand minus safety stock). */
                available_to_sell?: number;
                /** @description Filter results to those whose available-to-sell quantity is greater than or equal to this value. */
                "available_to_sell:min"?: number;
                /** @description Filter results to those whose available-to-sell quantity is less than or equal to this value. */
                "available_to_sell:max"?: number;
                /** @description Filter results to those whose available-to-sell quantity is greater than this value. */
                "available_to_sell:greater"?: number;
                /** @description Filter results to those whose available-to-sell quantity is less than this value. */
                "available_to_sell:less"?: number;
                /** @description Filter items by qty_backordered, the quantity currently on backorder. */
                qty_backordered?: number;
                /** @description Filter results to those whose backordered quantity is greater than or equal to this value. */
                "qty_backordered:min"?: number;
                /** @description Filter results to those whose backordered quantity is less than or equal to this value. */
                "qty_backordered:max"?: number;
                /** @description Filter results to those whose backordered quantity is greater than this value. */
                "qty_backordered:greater"?: number;
                /** @description Filter results to those whose backordered quantity is less than this value. */
                "qty_backordered:less"?: number;
                /** @description Filter items by backorder_limit, the maximum quantity that can be backordered. */
                backorder_limit?: number;
                /** @description Filter results to those whose backorder limit is greater than or equal to this value. */
                "backorder_limit:min"?: number;
                /** @description Filter results to those whose backorder limit is less than or equal to this value. */
                "backorder_limit:max"?: number;
                /** @description Filter results to those whose backorder limit is greater than this value. */
                "backorder_limit:greater"?: number;
                /** @description Filter results to those whose backorder limit is less than this value. */
                "backorder_limit:less"?: number;
                /** @description Filter items by type. */
                type?: components["schemas"]["CatalogProductsGetParametersType"];
                /** @description Filter items by keywords found in the `name`, `description`, or `sku` fields, or in the brand name. */
                keyword?: string;
                /** @description Set context used by the search algorithm to return results targeted towards the specified group. Use `merchant` to help merchants search their own catalog. Use `shopper` to return shopper-facing search results. */
                keyword_context?: components["schemas"]["CatalogProductsGetParametersKeywordContext"];
                /** @description Filter items by availability. Values are: available, disabled, preorder. */
                availability?: components["schemas"]["CatalogProductsGetParametersAvailability"];
                /** @description Filter items by main SKU. To filter by variant SKU, see [Get all variants](/developer/api-reference/rest/admin/catalog/product-variants/get-product-variants). */
                sku?: string;
                /** @description A comma-separated list of SKUs. Returns a list of products with those SKUs. */
                "sku:in"?: string[];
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
                    "application/json": components["schemas"]["Products_getProducts_Response_200"];
                };
            };
        };
    };
    products_updateProducts: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsPutParametersIncludeFieldsSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["product_Put_Collection"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Products_updateProducts_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductsRequestNotFoundError"];
                };
            };
            /** @description `Product` was in conflict with another product. This is the result of duplicate unique values such as name or SKU; a missing or invalid `category_id`, `brand_id`, or `tax_class id`; or a conflicting `bulk_pricing_rule`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse_409"];
                };
            };
            /** @description 413 Request Entity Too Large */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description `Product` was not valid. This is the result of missing required fields or invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse_422"];
                };
            };
        };
    };
    products_createProduct: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsPostParametersIncludeFieldsSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["product_Base_POST"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Products_createProduct_Response_200"];
                };
            };
            /** @description `Product` conflicted with another product. This is the result of duplicate unique values, such as name or SKU; a missing or invalid `category_id`, `brand_id`, or `tax_class id`; or a conflicting `bulk_pricing_rule` or `custom_url`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductRequestConflictError"];
                };
            };
            /** @description `Product` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductRequestUnprocessableEntityError"];
                };
            };
        };
    };
    products_deleteProducts: {
        parameters: {
            query?: {
                /** @description Filter items by name. */
                name?: string;
                /** @description Filter items by main SKU. To filter by variant SKU, see [Get all variants](/developer/api-reference/rest/admin/catalog/product-variants/get-product-variants). */
                sku?: string;
                /** @description Filter items by price. */
                price?: number;
                /** @description Filter items by weight. */
                weight?: number;
                /** @description Filter items by condition. */
                condition?: components["schemas"]["CatalogProductsDeleteParametersCondition"];
                /** @description Filter items by brand ID. */
                brand_id?: number;
                /** @description Filter items by `date_modified`. */
                date_modified?: string;
                /** @description Filter items by date_last_imported. */
                date_last_imported?: string;
                /** @description Filter items based on whether the product is currently visible on the storefront. */
                is_visible?: boolean;
                /** @description Filter items by is_featured. `1` for true, `0` for false. */
                is_featured?: components["schemas"]["CatalogProductsDeleteParametersIsFeatured"];
                /** @description Pass a comma-separated list to filter by one or more product IDs. */
                "id:in"?: number[];
                /** @description Filter items by inventory_level. */
                inventory_level?: number;
                /** @description Filter items by total_sold. */
                total_sold?: number;
                /** @description Filter items by type. */
                type?: components["schemas"]["CatalogProductsDeleteParametersType"];
                /** @description Filters by a single category ID, returning only products assigned exclusively to that category. A product that also belongs to one or more other categories will not be returned — to match products in a category regardless of their other memberships, use `categories:in` instead. */
                categories?: number;
                /** @description Filter items by keywords found in the `name`, `description`, or `sku` fields, or in the brand name. */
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
            /** @description The products matching the filter were deleted. No content is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The request did not include an `id` or a filter. At least one is required so that you do not inadvertently delete every product in the store. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteProductsRequestUnprocessableEntityError"];
                };
            };
        };
    };
    products_getProduct: {
        parameters: {
            query?: {
                /** @description A comma-separated list of sub-resources to return with a product object. */
                include?: components["schemas"]["IncludeParamBase"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Products_getProduct_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductRequestNotFoundError"];
                };
            };
        };
    };
    products_updateProduct: {
        parameters: {
            query?: {
                /**
                 * @description A comma-separated list of sub-resources to return with a product object.
                 *     When you specify `options` or `modifiers`, results are limited to 10 per page.
                 */
                include?: components["schemas"]["IncludeParamBase"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdPutParametersIncludeFieldsSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["product_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Products_updateProduct_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductRequestNotFoundError"];
                };
            };
            /** @description `Product` was in conflict with another product. This is caused by: duplicate unique values, such as name or SKU; a missing category, brand, or tax_class with which the product is being associated; or a conflicting bulk pricing rule. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductRequestConflictError"];
                };
            };
            /** @description `Product` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductRequestUnprocessableEntityError"];
                };
            };
        };
    };
    products_deleteProduct: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
    bulkPricingRules_getAllBulkPricingRules: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Bulk_pricing_rules_getAllBulkPricingRules_Response_200"];
                };
            };
        };
    };
    bulkPricingRules_createBulkPricingRule: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["bulkPricingRule_Full"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Bulk_pricing_rules_createBulkPricingRule_Response_200"];
                };
            };
        };
    };
    bulkPricingRules_getBulkPricingRule: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `BulkPricingRule`. */
                bulk_pricing_rule_id: number;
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
                    "application/json": components["schemas"]["Bulk_pricing_rules_getBulkPricingRule_Response_200"];
                };
            };
            /** @description The resource or parent resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetBulkPricingRuleRequestNotFoundError"];
                };
            };
        };
    };
    bulkPricingRules_updateBulkPricingRule: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `BulkPricingRule`. */
                bulk_pricing_rule_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Unique ID of the *Bulk Pricing Rule*. Read-Only. */
                    id?: number;
                    /**
                     * @description The minimum inclusive quantity of a product to satisfy this rule. Must be greater than or equal to zero. For `fixed` rules, the minimum quantity canʼt be less than two.
                     *     Required in /POST.
                     */
                    quantity_min: number;
                    /**
                     * @description The maximum inclusive quantity of a product to satisfy this rule. Must be greater than the `quantity_min` value – unless this field has a value of 0 (zero), in which case there will be no maximum bound for this rule.
                     *     Required in /POST.
                     */
                    quantity_max: number;
                    /**
                     * @description The type of adjustment that is made. Values: `price` - the adjustment amount per product; `percent` - the adjustment as a percentage of the original price; `fixed` - the adjusted absolute price of the product.
                     *     Required in /POST.
                     */
                    type: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutRequestBodyContentApplicationJsonSchemaType"];
                    /**
                     * @description You can express the adjustment type as either a fixed dollar amount or a percentage. Send a number; the response will return a number for `price` and `fixed` adjustments.
                     *     Divide the adjustment percentage by 100 and send the result in string format. For example, represent 10% as “.10”. The response will return a float value for both `price` and `percentage` adjustments.
                     *     Required in /POST.
                     */
                    amount: components["schemas"]["CatalogProductsProductIdBulkPricingRulesBulkPricingRuleIdPutRequestBodyContentApplicationJsonSchemaAmount"];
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
                    "application/json": components["schemas"]["Bulk_pricing_rules_updateBulkPricingRule_Response_200"];
                };
            };
            /** @description The resource or parent resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBulkPricingRuleRequestNotFoundError"];
                };
            };
            /** @description The `BulkPricingRule` was in conflict with another bulk pricing rule. This is the result of quantity range overlapping with existing bulk pricing rules. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBulkPricingRuleRequestConflictError"];
                };
            };
            /** @description The `BulkPricingRule` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateBulkPricingRuleRequestUnprocessableEntityError"];
                };
            };
        };
    };
    bulkPricingRules_deleteBulkPricingRule: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `BulkPricingRule`. */
                bulk_pricing_rule_id: number;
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
            /** @description The resource or parent resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteBulkPricingRuleRequestNotFoundError"];
                };
            };
        };
    };
    categoryAssignments_getProductsCategoryAssignments: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Pass a comma-separated list to filter by one or more product IDs. */
                "product_id:in"?: number[];
                /** @description Pass a comma-separated list to filter by one or more category IDs. */
                "category_id:in"?: number[];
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
            /** @description Collection of category assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Category_assignments_getProductsCategoryAssignments_Response_200"];
                };
            };
        };
    };
    categoryAssignments_createProductsCategoryAssignments: {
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
                "application/json": components["schemas"]["ProductCategoryAssignment"][];
            };
        };
        responses: {
            /** @description Updated */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Error response for batch PUT of Category Assignments. Includes the errors for each reference id. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["beta5ErrorResponse"];
                };
            };
        };
    };
    categoryAssignments_deleteProductsCategoryAssignments: {
        parameters: {
            query?: {
                /** @description Pass a comma-separated list to filter by one or more product IDs. */
                "product_id:in"?: number[];
                /** @description Pass a comma-separated list to filter by one or more category IDs. */
                "category_id:in"?: number[];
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
            /** @description At least one filter must be provided in order to delete category assignments */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["beta5ErrorResponse"];
                };
            };
        };
    };
    channelAssignments_getProductsChannelAssignments: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Pass a comma-separated list to filter by one or more product IDs. */
                "product_id:in"?: number[];
                /** @description Pass a comma-separated list to filter by one or more channel IDs. */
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
            /** @description Collection of channel assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Channel_assignments_getProductsChannelAssignments_Response_200"];
                };
            };
        };
    };
    channelAssignments_createProductsChannelAssignments: {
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
                "application/json": components["schemas"]["ProductChannelAssignment"][];
            };
        };
        responses: {
            /** @description Updated */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Error response for batch PUT of Channel Assignments. Includes the errors for each reference id. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["beta5ErrorResponse"];
                };
            };
        };
    };
    channelAssignments_deleteProductsChannelAssignments: {
        parameters: {
            query?: {
                /** @description Pass a comma-separated list to filter by one or more product IDs. */
                "product_id:in"?: number[];
                /** @description Pass a comma-separated list to filter by one or more channel IDs. */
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
            /** @description Deleted */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description At least one filter must be provided in order to delete channel assignments */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["beta5ErrorResponse"];
                };
            };
        };
    };
    complexRules_getProductComplexRules: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdComplexRulesGetParametersIncludeFieldsSchemaItems"][];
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
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Complex_rules_getProductComplexRules_Response_200"];
                };
            };
        };
    };
    complexRules_createProductComplexRule: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        /** @description Common ComplexRule properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The priority to give this rule when making adjustments to the product properties. */
                    sort_order?: number;
                    /** @description Flag for determining whether the rule is to be used when adjusting a productʼs price, weight, image, or availabilty. */
                    enabled?: boolean;
                    /** @description Flag for determining whether other rules should not be applied after this rule has been applied. */
                    stop?: boolean;
                    /** @description Flag for determining whether the rule should disable purchasing of a product when the conditions are applied. */
                    purchasing_disabled?: boolean;
                    /** @description Message displayed on the storefront when a rule disables the purchasing of a product. */
                    purchasing_disabled_message?: string;
                    /** @description Flag for determining whether the rule should hide purchasing of a product when the conditions are applied. */
                    purchasing_hidden?: boolean;
                    /** @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file. */
                    image_url?: string;
                    /** @description Adjuster for Complex Rules. */
                    price_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaPriceAdjuster"];
                    /** @description Adjuster for Complex Rules. */
                    weight_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesPostRequestBodyContentApplicationJsonSchemaWeightAdjuster"];
                    conditions: components["schemas"]["conditionsRequest"];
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
                    "application/json": components["schemas"]["Complex_rules_createProductComplexRule_Response_200"];
                };
            };
            /** @description The `ComplexRule` was in conflict with another `ComplexRule`. This is the result of duplicate conditions. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductComplexRuleRequestConflictError"];
                };
            };
            /** @description The `ComplexRule` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductComplexRuleRequestUnprocessableEntityError"];
                };
            };
        };
    };
    complexRules_getProductComplexRule: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `ComplexRule`. */
                complex_rule_id: number;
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
                    "application/json": components["schemas"]["Complex_rules_getProductComplexRule_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductComplexRuleRequestNotFoundError"];
                };
            };
        };
    };
    complexRules_updateProductComplexRule: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `ComplexRule`. */
                complex_rule_id: number;
            };
            cookie?: never;
        };
        /** @description Common ComplexRule properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The priority to give this rule when making adjustments to the product properties. */
                    sort_order?: number;
                    /** @description Flag for determining whether the rule is to be used when adjusting a productʼs price, weight, image, or availabilty. */
                    enabled?: boolean;
                    /** @description Flag for determining whether other rules should not be applied after this rule has been applied. */
                    stop?: boolean;
                    /** @description Flag for determining whether the rule should disable purchasing of a product when the conditions are applied. */
                    purchasing_disabled?: boolean;
                    /** @description Message displayed on the storefront when a rule disables the purchasing of a product. */
                    purchasing_disabled_message?: string;
                    /** @description Flag for determining whether the rule should hide purchasing of a product when the conditions are applied. */
                    purchasing_hidden?: boolean;
                    /** @description The URL for an image displayed on the storefront when the conditions are applied. Limit of 8MB per file. */
                    image_url?: string;
                    /** @description Adjuster for Complex Rules. */
                    price_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaPriceAdjuster"];
                    /** @description Adjuster for Complex Rules. */
                    weight_adjuster?: components["schemas"]["CatalogProductsProductIdComplexRulesComplexRuleIdPutRequestBodyContentApplicationJsonSchemaWeightAdjuster"];
                    conditions?: components["schemas"]["complexRuleConditionPut"][];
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
                    "application/json": components["schemas"]["Complex_rules_updateProductComplexRule_Response_200"];
                };
            };
            /** @description The `ComplexRule` was in conflict with another `ComplexRule`. This is the result of duplicate conditions. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductComplexRuleRequestConflictError"];
                };
            };
            /** @description The `ComplexRule` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductComplexRuleRequestUnprocessableEntityError"];
                };
            };
        };
    };
    complexRules_deleteProductComplexRule: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `ComplexRule`. */
                complex_rule_id: number;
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
    customFields_getProductCustomFields: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdCustomFieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: components["schemas"]["CatalogProductsProductIdCustomFieldsGetParametersExcludeFieldsSchemaItems"][];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
            };
            header?: never;
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Gets array of Custom fields. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Custom_fields_getProductCustomFields_Response_200"];
                };
            };
            /** @description General Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralErrorWithErrors"];
                };
            };
            /** @description General Error. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description 405 Method Not Allowed */
            405: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MethodNotAllowedError"];
                };
            };
        };
    };
    customFields_createProductCustomField: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["customFieldPost"];
            };
        };
        responses: {
            /** @description Gets Custom field. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Custom_fields_createProductCustomField_Response_200"];
                };
            };
            /** @description General Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralErrorWithErrors"];
                };
            };
            /** @description General Error. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description 405 Method Not Allowed */
            405: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MethodNotAllowedError"];
                };
            };
            /** @description General Error. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
        };
    };
    customFields_getProductCustomField: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdCustomFieldsCustomFieldIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: components["schemas"]["CatalogProductsProductIdCustomFieldsCustomFieldIdGetParametersExcludeFieldsSchemaItems"][];
            };
            header?: never;
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `CustomField`. */
                custom_field_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Gets Custom field. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Custom_fields_getProductCustomField_Response_200"];
                };
            };
            /** @description General Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralErrorWithErrors"];
                };
            };
            /** @description General Error. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description 405 Method Not Allowed */
            405: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MethodNotAllowedError"];
                };
            };
        };
    };
    customFields_updateProductCustomField: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `CustomField`. */
                custom_field_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["customFieldPut"];
            };
        };
        responses: {
            /** @description Gets Custom field. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Custom_fields_updateProductCustomField_Response_200"];
                };
            };
            /** @description General Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralErrorWithErrors"];
                };
            };
            /** @description General Error. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description 405 Method Not Allowed */
            405: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MethodNotAllowedError"];
                };
            };
            /** @description General Error. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
        };
    };
    customFields_deleteProductCustomField: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `CustomField`. */
                custom_field_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 204 No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description General Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralErrorWithErrors"];
                };
            };
            /** @description General Error. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeneralError"];
                };
            };
            /** @description 405 Method Not Allowed */
            405: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MethodNotAllowedError"];
                };
            };
        };
    };
    images_getProductImages: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdImagesGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Images_getProductImages_Response_200"];
                };
            };
            /** @description The product ID does not exist. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductImagesRequestNotFoundError"];
                };
            };
        };
    };
    images_createProductImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["productImage_Post_Put"];
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description The image file.
                     */
                    image_file: Blob;
                    is_thumbnail?: boolean;
                    sort_order?: number;
                    description?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Images_createProductImage_Response_200"];
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductImageRequestBadRequestError"];
                };
            };
            /** @description The product ID does not exist. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductImageRequestNotFoundError"];
                };
            };
            /**
             * @description Unprocessable Entity. May occur if:
             *     - The `Content-Type` header is set to `multipart/form-data` rather than `application/json` when creating a product image using `image_url`.
             *     - A field fails validation, such as a `sort_order` that isn't an integer or an `is_thumbnail` that isn't a boolean. This applies to both `application/json` and `multipart/form-data` requests.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductImageRequestUnprocessableEntityError"];
                };
            };
        };
    };
    images_getProductImage: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdImagesImageIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Image` that is being operated on. */
                image_id: number;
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
                    "application/json": components["schemas"]["Images_getProductImage_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductImageRequestNotFoundError"];
                };
            };
        };
    };
    images_updateProductImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Image` that is being operated on. */
                image_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["productImage_Post_Put"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Images_updateProductImage_Response_200"];
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductImageRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductImageRequestNotFoundError"];
                };
            };
            /** @description Product image was not valid. This is the result of missing required fields or invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorResponse_422"];
                };
            };
        };
    };
    images_deleteProductImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Image` that is being operated on. */
                image_id: number;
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
    metafields_getProductMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
                /** @description A comma-separated list of entity ID values that filter results to metafields that belong to one of the matching entities. */
                "resource_id:in"?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Metafields_getProductMetafields_Response_200"];
                };
            };
        };
    };
    metafields_createProductMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Metafields_createProductMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductMetafieldRequestBadRequestError"];
                };
            };
            /** @description The `Metafield` was in conflict with another `Metafield`. This can be the result of duplicate unique key combinations of the appʼs client ID, namespace, key, resource_type, and resource_id. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductMetafieldRequestConflictError"];
                };
            };
            /** @description The `Metafield` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductMetafieldRequestUnprocessableEntityError"];
                };
            };
        };
    };
    metafields_getProductMetafield: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdMetafieldsMetafieldIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Metafields_getProductMetafield_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_updateProductMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Metafields_updateProductMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductMetafieldRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_deleteProductMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["DeleteProductMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    batchMetafields_getProductsMetafields: {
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
                direction?: components["schemas"]["CatalogProductsMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description 'Query parameter that lets you filter by the minimum date modified created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified after this date.' */
                "date_modified:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date modified created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified before this date.' */
                "date_modified:max"?: string;
                /** @description 'Query parameter that lets you filter by the minimum date created, ffor example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created after this date.' */
                "date_created:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created before this date.' */
                "date_created:max"?: string;
            };
            header?: never;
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
    batchMetafields_updateProductsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CatalogProductsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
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
                    "application/json": components["schemas"]["UpdateProductsMetafieldsRequestBadRequestError"];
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
    batchMetafields_createProductsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CatalogProductsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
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
                    "application/json": components["schemas"]["CreateProductsMetafieldsRequestBadRequestError"];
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
    batchMetafields_deleteProductsMetafields: {
        parameters: {
            query?: never;
            header?: never;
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
                    "application/json": components["schemas"]["DeleteProductsMetafieldsRequestBadRequestError"];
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
    reviews_getProductReviews: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdReviewsGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter items by status. `1` for approved, `0` for pending. */
                status?: components["schemas"]["CatalogProductsProductIdReviewsGetParametersStatus"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK. If the product has no reviews, `data` is an empty array and `meta.pagination.total` is `0`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Reviews_getProductReviews_Response_200"];
                };
            };
            /** @description The product ID does not exist. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductReviewsRequestNotFoundError"];
                };
            };
        };
    };
    reviews_createProductReview: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        /** @description The model for a POST to create a product review. */
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description The title for the product review.
                     *     Required in /POST.
                     */
                    title: string;
                    /** @description The text for the product review. */
                    text?: string;
                    /** @description The status of the product review. Must be one of `approved`, `disapproved` or `pending`. */
                    status?: string;
                    /** @description The rating of the product review. Must be one of 0, 1, 2, 3, 4, 5. */
                    rating?: number;
                    /** @description The email of the reviewer. Must be a valid email, or an empty string. */
                    email?: string;
                    /** @description The name of the reviewer. */
                    name?: string;
                    /**
                     * Format: date-time
                     * @description Date the product was reviewed. Required in /POST.
                     */
                    date_reviewed: string;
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
                    "application/json": components["schemas"]["Reviews_createProductReview_Response_200"];
                };
            };
            /** @description The product ID does not exist. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductReviewRequestNotFoundError"];
                };
            };
        };
    };
    reviews_getProductReview: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdReviewsReviewIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `review` that is being operated on. */
                review_id: number;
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
                    "application/json": components["schemas"]["Reviews_getProductReview_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductReviewRequestNotFoundError"];
                };
            };
        };
    };
    reviews_updateProductReview: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `review` that is being operated on. */
                review_id: number;
            };
            cookie?: never;
        };
        /** @description A BigCommerce `ProductReview` object. */
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description The title for the product review.
                     *     Required in /POST.
                     */
                    title?: string;
                    /** @description The text for the product review. */
                    text?: string;
                    /** @description The status of the product review. Must be one of `approved`, `disapproved` or `pending`. */
                    status?: string;
                    /** @description The rating of the product review. Must be one of 0, 1, 2, 3, 4, 5. */
                    rating?: number;
                    /** @description The email of the reviewer. Must be a valid email, or an empty string. */
                    email?: string;
                    /** @description The name of the reviewer. */
                    name?: string;
                    /**
                     * Format: date-time
                     * @description Date the product was reviewed. Required in /POST.
                     */
                    date_reviewed?: string;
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
                    "application/json": components["schemas"]["Reviews_updateProductReview_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductReviewRequestNotFoundError"];
                };
            };
        };
    };
    reviews_deleteProductReview: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `review` that is being operated on. */
                review_id: number;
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
    summary_getCatalogSummary: {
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
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Summary_getCatalogSummary_Response_200"];
                };
            };
        };
    };
    videos_getProductVideos: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdVideosGetParametersIncludeFieldsSchemaItems"][];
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
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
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
                    "application/json": components["schemas"]["Videos_getProductVideos_Response_200"];
                };
            };
        };
    };
    videos_createProductVideo: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        /** @description The model for a POST to create a video on a product. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The title for the video. If left blank, this will be filled in according to data on a host site. */
                    title?: string;
                    /** @description The description for the video. If left blank, this will be filled in according to data on a host site. */
                    description?: string;
                    /** @description The order in which the video will be displayed on the product page. Higher integers give the video a lower priority. When updating, if the video is given a lower priority, all videos with a `sort_order` the same as or greater than the videoʼs new `sort_order` value will have their `sort_order`s reordered. */
                    sort_order?: number;
                    /** @description The video type (a short name of a host site). */
                    type?: components["schemas"]["CatalogProductsProductIdVideosPostRequestBodyContentApplicationJsonSchemaType"];
                    /** @description The ID of the video on a host site. */
                    video_id?: string;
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
                    "application/json": components["schemas"]["Videos_createProductVideo_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVideoRequestNotFoundError"];
                };
            };
        };
    };
    videos_getProductVideo: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdVideosIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The BigCommerce ID of the `Video` */
                id: number;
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
                    "application/json": components["schemas"]["Videos_getProductVideo_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductVideoRequestNotFoundError"];
                };
            };
        };
    };
    videos_updateProductVideo: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The BigCommerce ID of the `Video` */
                id: number;
            };
            cookie?: never;
        };
        /** @description The model for a PUT to update a video on a product. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The title for the video. If left blank, this will be filled in according to data on a host site. */
                    title?: string;
                    /** @description The description for the video. If left blank, this will be filled in according to data on a host site. */
                    description?: string;
                    /** @description The order in which the video will be displayed on the product page. Higher integers give the video a lower priority. When updating, if the video is given a lower priority, all videos with a `sort_order` the same as or greater than the videoʼs new `sort_order` value will have their `sort_order`s reordered. */
                    sort_order?: number;
                    /** @description The video type (a short name of a host site). */
                    type?: components["schemas"]["CatalogProductsProductIdVideosIdPutRequestBodyContentApplicationJsonSchemaType"];
                    /** @description The unique numeric ID of the product video; increments sequentially. */
                    id?: number;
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
                    "application/json": components["schemas"]["Videos_updateProductVideo_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductVideoRequestNotFoundError"];
                };
            };
        };
    };
    videos_deleteProductVideo: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The BigCommerce ID of the `Video` */
                id: number;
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
}
