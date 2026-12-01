// Generated from https://docs.bigcommerce.com/openapi/admin-catalog-product-variants.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/catalog/products/{product_id}/variants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Variants
         * @description Returns a list of product variants. Optional parameters can be passed in.
         */
        get: operations["productVariants_getProductVariants"];
        put?: never;
        /**
         * Create Product Variant
         * @description Creates a product variant.
         *
         *     **Required Fields**
         *     * sku
         *     * option_values
         *
         *     **Read-Only Fields**
         *     * id
         *
         *     **Limits**
         *     * 600 SKUs per product limit.
         *     * 255 characters SKU length limit.
         *
         *     Variants need to be created one at a time using this endpoint. To use a variant array, create products, and variants in the same call use the [Create Products](/developer/api-reference/rest/admin/catalog/products/create-product) endpoint during the initial product creation. To obtain the `option_values` to include in this request, use the [Create a product variant option](/developer/api-reference/rest/admin/catalog/product-variant-options/create-product-variant-option) endpoint.
         */
        post: operations["productVariants_createProductVariant"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/variants/{variant_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Variant
         * @description Returns a single product variant. Optional parameters can be passed in.
         */
        get: operations["productVariants_getProductVariant"];
        /**
         * Update Product Variant
         * @description Updates a product variant.
         */
        put: operations["productVariants_updateProductVariant"];
        post?: never;
        /**
         * Delete Product Variant
         * @description Deletes a product variant.
         */
        delete: operations["productVariants_deleteProductVariant"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/variants/{variant_id}/image": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Product Variant Image
         * @description Creates a *Variant Image*.
         *
         *     Only one image can be explicitly associated with a Variant. If the Variant already has an associated image, overwrites the existing Variant Image.
         *
         *     The image displays on the storefront when the Variant is selected.
         *
         *      **Required Fields**
         *     - image_file: Form posts. Files larger than 1 MB are not accepted
         *     - image_url: Any publicly available URL
         */
        post: operations["images_createProductVariantImage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/variants/{variant_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Variant Metafields
         * @description Returns a list of *Metafields* for a single product variant. Optional parameters can be passed in.
         *
         *     To retrieve metafields for several variants in one request, use [List Multiple Product Variant Metafields](/developer/api-reference/rest/admin/catalog/product-variants/batch-metafields/get-variants-metafields), which takes no `product_id` or `variant_id` and accepts a `resource_id:in` filter.
         */
        get: operations["metafields_getProductVariantMetafields"];
        put?: never;
        /**
         * Create Product Variant Metafield
         * @description Creates a product variant *Metafield*.
         *
         *     **Required Fields:**
         *     * permission_set
         *     * namespace
         *     * key
         *     * value
         *
         *     **Read-Only Fields**
         *     * id
         *
         *     **Note:** The maxiumum number of metafields allowed on each order, product, category, variant, or brand is 250 per client ID. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        post: operations["metafields_createProductVariantMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/variants/{variant_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Variant Metafield
         * @description Returns a single product variant *Metafield*. Optional parameters can be passed in.
         */
        get: operations["metafields_getProductVariantMetafield"];
        /**
         * Update Product Variant Metafields
         * @description Updates a product variant *Metafield*.
         *
         *     **Required Fields:**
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
        put: operations["metafields_updateProductVariantMetafield"];
        post?: never;
        /**
         * Delete Product Variant Metafield
         * @description Deletes a product variant *Metafield*.
         */
        delete: operations["metafields_deleteProductVariantMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/variants/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Multiple Product Variant Metafields
         * @description Returns a list of variant *Metafields* across variants. This endpoint takes no `product_id` or `variant_id` path parameters, so you can retrieve metafields for several variants in a single request instead of calling [List Product Variant Metafields](/developer/api-reference/rest/admin/catalog/product-variants/metafields/get-product-variant-metafields) once per variant.
         *
         *     Use the `resource_id:in` query parameter to limit the response to specific variants:
         *
         *     ```http
         *     GET /stores/{store_hash}/v3/catalog/variants/metafields?resource_id:in=1218,1217&page=1&limit=250
         *     ```
         *
         *     Omit `resource_id:in` to return metafields for all variants in the catalog. Each metafield in the response includes a `resource_id` field that identifies the variant it belongs to.
         */
        get: operations["batchMetafields_getVariantsMetafields"];
        /**
         * Update Multiple Metafields
         * @description Create multiple metafields.
         */
        put: operations["batchMetafields_updateVariantsMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createVariantsMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all variant metafields.
         */
        delete: operations["batchMetafields_deleteVariantsMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/variants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Variants
         * @description Returns a list of all variants in your catalog. Optional parameters can be passed in.
         */
        get: operations["variantsBatch_getVariants"];
        /**
         * Update Variants (batch)
         * @description Updates a batch of `variant` objects. Currently the limit is 50 variants however this is subject to change.
         *
         *     **Required Fields**
         *
         *     To update an existing variant:
         *     * id (variant ID)
         *
         *     To create a new variant:
         *     * product_id
         *     * sku
         *     * option_values
         *       - id (option_value ID - Example: 146)
         *       - option_id (Option ID - Example: 151)
         */
        put: operations["variantsBatch_updateVariantsBatch"];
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
        /** productVariantOptionValue_Full */
        productVariantOptionValue_Full: {
            /** @description `option_value` ID. */
            id?: number;
            /** @description `option` ID. */
            option_id?: number;
            /** @description The name of the option. */
            option_display_name?: string;
            /** @description The label of the option value. */
            label?: string;
        };
        /** productVariant_Full */
        productVariant_Full: {
            /**
             * Format: double
             * @description The cost price of the variant. It is not affected by Price List prices. This value displays as null in the control panel when `cost_price` equals zero.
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
            /** @description The UPC code used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string | null;
            /** @description Publicly available image url */
            image_url?: string;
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
            mpn?: string | null;
            gtin?: string | null;
            id?: number;
            product_id?: number;
            sku?: string;
            /** @description Read-only reference to v2 APIʼs SKU ID. Null if it is a base variant. */
            sku_id?: number | null;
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
        /** Product variants_getProductVariants_Response_200 */
        Product_variants_getProductVariants_Response_200: {
            data?: components["schemas"]["productVariant_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * GetProductVariantsRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductVariantsRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * productVariant_Post
         * @description The model for a POST to create variants on a product.
         */
        productVariant_Post: {
            /**
             * Format: double
             * @description The cost price of the variant. It is not affected by Price List prices. This value displays as null in the control panel when `cost_price` equals zero.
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
            /** @description The UPC code used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string | null;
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
            /** @description Publicly available image url */
            image_url?: string;
            /** @description Global Trade Item Number */
            gtin?: string | null;
            /** @description Manufacturer Part Number */
            mpn?: string | null;
            product_id?: number;
            sku?: string;
            /** @description Array of option and option values IDs that make up this variant. Will be empty if the variant is the productʼs base variant. */
            option_values?: components["schemas"]["productVariantOptionValue_Full"][];
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /** Product variants_createProductVariant_Response_200 */
        Product_variants_createProductVariant_Response_200: {
            data?: components["schemas"]["productVariant_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * CreateProductVariantRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateProductVariantRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** Product variants_getProductVariant_Response_200 */
        Product_variants_getProductVariant_Response_200: {
            data?: components["schemas"]["productVariant_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductVariantRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductVariantRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * productVariant_Put
         * @description The model for a PUT to update variants on a product.
         */
        productVariant_Put: {
            /**
             * Format: double
             * @description The cost price of the variant. It is not affected by Price List prices. This value displays as null in the control panel when `cost_price` equals zero.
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
            /** @description The UPC code used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string | null;
            /** @description Publicly available image url */
            image_url?: string;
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
            mpn?: string | null;
            gtin?: string | null;
            product_id?: number;
            sku?: string;
        };
        /** Product variants_updateProductVariant_Response_200 */
        Product_variants_updateProductVariant_Response_200: {
            data?: components["schemas"]["productVariant_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * UpdateProductVariantRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductVariantRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdVariantsVariantIdImagePostResponsesContentApplicationJsonSchemaData
         * @description An object containing a publicly accessible image URL, or a form post that contains an image file.
         */
        CatalogProductsProductIdVariantsVariantIdImagePostResponsesContentApplicationJsonSchemaData: {
            /** @description A public URL for an image. Supported image file types are BMP, GIF, JPEG, PNG, and WEBP. Limit of 8MB per file. */
            image_url?: string;
        };
        /**
         * Images_createProductVariantImage_Response_200
         * @description Image Response returns for:
         *     * Create Variant Image
         *     * Create Modifier Image
         *     * Create Category Image
         *     * Create Brand Image
         */
        Images_createProductVariantImage_Response_200: {
            /** @description An object containing a publicly accessible image URL, or a form post that contains an image file. */
            data?: components["schemas"]["CatalogProductsProductIdVariantsVariantIdImagePostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateProductVariantImageRequestBadRequestError */
        CreateProductVariantImageRequestBadRequestError: Record<string, unknown>;
        /**
         * CreateProductVariantImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateProductVariantImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CatalogProductsProductIdVariantsVariantIdImagePostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdVariantsVariantIdImagePostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductVariantImageRequestUnprocessableEntityError */
        CreateProductVariantImageRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdVariantsVariantIdImagePostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateProductVariantImageRequestInternalServerError */
        CreateProductVariantImageRequestInternalServerError: {
            errors?: components["schemas"]["CatalogProductsProductIdVariantsVariantIdImagePostResponsesContentApplicationJsonSchemaErrors"];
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
        };
        /**
         * categoriesTreeNode_Full
         * @description Used to reflect parent <> child category relationships. Used by Category Tree.
         */
        categoriesTreeNode_Full: {
            /** @description The unique numeric ID of the category; increments sequentially. */
            id?: number;
            /** @description The unique numeric ID of the categoryʼs parent. This field controls where the category sits in the tree of categories that organize the catalog. */
            parent_id?: number;
            /** @description The name displayed for the category. Name is unique with respect to the categoryʼs siblings. */
            name?: string;
            /** @description Flag to determine whether the product should be displayed to customers browsing the store. If `true`, the category will be displayed. If `false`, the category will be hidden from view. */
            is_visible?: boolean;
            /** @description The custom URL for the category on the storefront. */
            url?: string;
        };
        /**
         * categoriesTree_Resp
         * @description Returns the categories tree, a nested lineage of the categories with parent->child relationship. The Category objects returned are simplified versions of the category objects returned in the rest of this API.
         */
        categoriesTree_Resp: {
            data?: components["schemas"]["categoriesTreeNode_Full"][];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** Metafields_getProductVariantMetafields_Response_200 */
        Metafields_getProductVariantMetafields_Response_200: {
            data?: components["schemas"]["metafield_Full"][];
            meta?: components["schemas"]["categoriesTree_Resp"];
        };
        /**
         * metafield_Base
         * @description Metafield for products, categories, variants, and brands; the max number of metafields allowed on each is 50. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        metafield_Base: {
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
        };
        /** Metafields_createProductVariantMetafield_Response_200 */
        Metafields_createProductVariantMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateProductVariantMetafieldRequestBadRequestError */
        CreateProductVariantMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** CatalogProductsProductIdVariantsVariantIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdVariantsVariantIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductVariantMetafieldRequestConflictError */
        CreateProductVariantMetafieldRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdVariantsVariantIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateProductVariantMetafieldRequestUnprocessableEntityError */
        CreateProductVariantMetafieldRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdVariantsVariantIdMetafieldsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** Metafields_getProductVariantMetafield_Response_200 */
        Metafields_getProductVariantMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductVariantMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductVariantMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** Metafields_updateProductVariantMetafield_Response_200 */
        Metafields_updateProductVariantMetafield_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** UpdateProductVariantMetafieldRequestBadRequestError */
        UpdateProductVariantMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * UpdateProductVariantMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateProductVariantMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * DeleteProductVariantMetafieldRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        DeleteProductVariantMetafieldRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogVariantsMetafieldsGetParametersDirection
         * @enum {string}
         */
        CatalogVariantsMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * CatalogVariantsMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogVariantsMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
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
         * @description Common metafield properties.
         */
        Metafield: {
            /** @description The unique identifier for the metafield. */
            id?: number;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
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
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldResourceType"];
            /** @description The unique identifier for the resource with which the metafield is associated. */
            resource_id?: number;
            /** @description Description for the metafields. */
            description?: string;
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
         * CatalogVariantsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CatalogVariantsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogVariantsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common metafield properties.
         */
        CatalogVariantsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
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
            permission_set: components["schemas"]["CatalogVariantsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the product variant with which the metafield is associated. */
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
        /** CreateVariantsMetafieldsRequestBadRequestError */
        CreateVariantsMetafieldsRequestBadRequestError: {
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
         * CatalogVariantsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CatalogVariantsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CatalogVariantsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CatalogVariantsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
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
            permission_set?: components["schemas"]["CatalogVariantsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID of metafield to update. */
            id: number;
        };
        /** UpdateVariantsMetafieldsRequestBadRequestError */
        UpdateVariantsMetafieldsRequestBadRequestError: {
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
        /** DeleteVariantsMetafieldsRequestBadRequestError */
        DeleteVariantsMetafieldsRequestBadRequestError: {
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
         * CatalogVariantsGetResponsesContentApplicationJsonSchemaDataItemsOptionValuesItems
         * @description Common Option Value Product properties.
         */
        CatalogVariantsGetResponsesContentApplicationJsonSchemaDataItemsOptionValuesItems: {
            /** @description The name of the option. */
            option_display_name?: string;
            /** @description The label of the option value. */
            label?: string;
            id?: number;
            option_id?: number;
        };
        /**
         * CatalogVariantsGetResponsesContentApplicationJsonSchemaDataItems
         * @description Common Variant properties.
         */
        CatalogVariantsGetResponsesContentApplicationJsonSchemaDataItems: {
            /**
             * Format: double
             * @description The cost price of the variant. It is not affected by Price List prices. This value displays as null in the control panel when `cost_price` equals zero.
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
            /** @description The UPC code used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string | null;
            /**
             * @description Inventory level for the variant, which is used when the product’s inventory_tracking is set to `variant`. The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a variant cannot exceed 2,147,483,647 in the catalog. The sum of the variant inventories, or the total inventory for a product, cannot exceed 2,147,483,647.
             *
             *     If you exceed the limit, the store sets the variant inventory to the limit if no other variant inventories are set. If other variant inventories are set, the store does not save the variant inventory rather than setting the variant inventory to the remaining limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description When the variant hits this inventory level, it is considered low stock. */
            inventory_warning_level?: number;
            /** @description Identifies where in a warehouse the variant is located. */
            bin_picking_number?: string;
            id?: number;
            product_id?: number;
            sku?: string;
            /** @description Read-only reference to v2 APIʼs SKU ID. Null if it is a base variant. */
            sku_id?: number;
            /** @description Array of option and option values IDs that make up this variant. Will be empty if the variant is the productʼs base variant. */
            option_values?: components["schemas"]["CatalogVariantsGetResponsesContentApplicationJsonSchemaDataItemsOptionValuesItems"][];
            /**
             * Format: double
             * @description The price of the variant as seen on the storefront. This price takes into account `sale_price` and any price adjustment rules that are applicable to this variant.
             */
            calculated_price?: number;
        };
        /** Variants (Batch)_getVariants_Response_200 */
        Variants__Batch__getVariants_Response_200: {
            data?: components["schemas"]["CatalogVariantsGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * GetVariantsRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetVariantsRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogVariantsPutRequestBodyContentApplicationJsonSchemaItems
         * @description The model for a PUT to update variants on a product.
         */
        CatalogVariantsPutRequestBodyContentApplicationJsonSchemaItems: {
            /**
             * Format: double
             * @description The cost price of the variant. It is not affected by Price List prices. This value displays as null in the control panel when `cost_price` equals zero.
             */
            cost_price?: number;
            /**
             * Format: double
             * @description This variant’s base price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is `null`, the product’s default price (set in the Product resource’s `price` field) will be used as the base price.
             */
            price?: number;
            /**
             * Format: double
             * @description This variant’s sale price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is null, the product’s sale price (set in the Product resource’s `price` field) will be used as the sale price.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description This variant’s retail price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is null, the product’s retail price (set in the Product resource’s `price` field) will be used as the retail price.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description This variant’s base weight on the storefront. If this value is null, the product’s default weight (set in the Product resource’s weight field) will be used as the base weight.
             */
            weight?: number;
            /**
             * Format: double
             * @description Width of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default width (set in the Product resourceʼs `width` field) will be used as the base width.
             */
            width?: number;
            /**
             * Format: double
             * @description Height of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default height (set in the Product resourceʼs `height` field) will be used as the base height.
             */
            height?: number;
            /**
             * Format: double
             * @description Depth of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default depth (set in the Product resourceʼs `depth` field) will be used as the base depth.
             */
            depth?: number;
            /** @description Flag used to indicate whether the variant has free shipping. If `true`, the shipping cost for the variant will be zero. */
            is_free_shipping?: boolean;
            /**
             * Format: double
             * @description A fixed shipping cost for the variant. If defined, this value will be used during checkout instead of normal shipping-cost calculation.
             */
            fixed_cost_shipping_price?: number;
            /** @description If `true`, this variant will not be purchasable on the storefront. */
            purchasing_disabled?: boolean;
            /** @description If `purchasing_disabled` is `true`, this message should show on the storefront when the variant is selected. */
            purchasing_disabled_message?: string;
            /** @description The UPC code used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string | null;
            /**
             * @description Inventory level for the variant, which is used when the product’s inventory_tracking is set to `variant`. The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a variant cannot exceed 2,147,483,647 in the catalog. The sum of the variant inventories, or the total inventory for a product, cannot exceed 2,147,483,647.
             *
             *     If you exceed the limit, the store sets the variant inventory to the limit if no other variant inventories are set. If other variant inventories are set, the store does not save the variant inventory rather than setting the variant inventory to the remaining limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description When the variant hits this inventory level, it is considered low stock. */
            inventory_warning_level?: number;
            /** @description Identifies where in a warehouse the variant is located. */
            bin_picking_number?: string;
            id?: number;
        };
        /**
         * CatalogVariantsPutResponsesContentApplicationJsonSchemaDataItemsOptionValuesItems
         * @description Common Option Value Product properties.
         */
        CatalogVariantsPutResponsesContentApplicationJsonSchemaDataItemsOptionValuesItems: {
            /** @description The name of the option. */
            option_display_name?: string;
            /** @description The label of the option value. */
            label?: string;
            id?: number;
            option_id?: number;
        };
        /**
         * CatalogVariantsPutResponsesContentApplicationJsonSchemaDataItems
         * @description Common Variant properties.
         */
        CatalogVariantsPutResponsesContentApplicationJsonSchemaDataItems: {
            /**
             * Format: double
             * @description The cost price of the variant. It is not affected by Price List prices. This value displays as null in the control panel when `cost_price` equals zero.
             */
            cost_price?: number;
            /**
             * Format: double
             * @description This variant’s base price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is `null`, the product’s default price (set in the Product resource’s `price` field) will be used as the base price.
             */
            price?: number;
            /**
             * Format: double
             * @description This variant’s sale price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is null, the product’s sale price (set in the Product resource’s `price` field) will be used as the sale price.
             */
            sale_price?: number;
            /**
             * Format: double
             * @description This variant’s retail price on the storefront. If a Price List ID is used, the Price List value will be used. If a Price List ID is not used, and this value is null, the product’s retail price (set in the Product resource’s `price` field) will be used as the retail price.
             */
            retail_price?: number;
            /**
             * Format: double
             * @description This variant’s base weight on the storefront. If this value is null, the product’s default weight (set in the Product resource’s weight field) will be used as the base weight.
             */
            weight?: number;
            /**
             * Format: double
             * @description Width of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default width (set in the Product resourceʼs `width` field) will be used as the base width.
             */
            width?: number;
            /**
             * Format: double
             * @description Height of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default height (set in the Product resourceʼs `height` field) will be used as the base height.
             */
            height?: number;
            /**
             * Format: double
             * @description Depth of the variant, which can be used when calculating shipping costs. If this value is `null`, the productʼs default depth (set in the Product resourceʼs `depth` field) will be used as the base depth.
             */
            depth?: number;
            /** @description Flag used to indicate whether the variant has free shipping. If `true`, the shipping cost for the variant will be zero. */
            is_free_shipping?: boolean;
            /**
             * Format: double
             * @description A fixed shipping cost for the variant. If defined, this value will be used during checkout instead of normal shipping-cost calculation.
             */
            fixed_cost_shipping_price?: number;
            /** @description If `true`, this variant will not be purchasable on the storefront. */
            purchasing_disabled?: boolean;
            /** @description If `purchasing_disabled` is `true`, this message should show on the storefront when the variant is selected. */
            purchasing_disabled_message?: string;
            /** @description The UPC code used in feeds for shopping comparison sites and external channel integrations. */
            upc?: string | null;
            /**
             * @description Inventory level for the variant, which is used when the product’s inventory_tracking is set to `variant`. The Catalog API returns the inventory for only the default location.
             *
             *     The inventory for a variant cannot exceed 2,147,483,647 in the catalog. The sum of the variant inventories, or the total inventory for a product, cannot exceed 2,147,483,647.
             *
             *     If you exceed the limit, the store sets the variant inventory to the limit if no other variant inventories are set. If other variant inventories are set, the store does not save the variant inventory rather than setting the variant inventory to the remaining limit.
             *
             *     The Catalog API handles limits in a different way than the Inventory API. For more information, see [Limit handling](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#limit-handling-in-inventory-versus-catalog-api).
             */
            inventory_level?: number;
            /** @description When the variant hits this inventory level, it is considered low stock. */
            inventory_warning_level?: number;
            /** @description Identifies where in a warehouse the variant is located. */
            bin_picking_number?: string;
            id?: number;
            product_id?: number;
            sku?: string;
            /** @description Read-only reference to v2 APIʼs SKU ID. Null if it is a base variant. */
            sku_id?: number;
            /** @description Array of option and option values IDs that make up this variant. Will be empty if the variant is the productʼs base variant. */
            option_values?: components["schemas"]["CatalogVariantsPutResponsesContentApplicationJsonSchemaDataItemsOptionValuesItems"][];
            /**
             * Format: double
             * @description The price of the variant as seen on the storefront. This price takes into account `sale_price` and any price adjustment rules that are applicable to this variant.
             */
            calculated_price?: number;
        };
        /**
         * CatalogVariantsPutResponsesContentApplicationJsonSchemaMetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        CatalogVariantsPutResponsesContentApplicationJsonSchemaMetaPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * CatalogVariantsPutResponsesContentApplicationJsonSchemaMetaPagination
         * @description Data about the response, including pagination and collection totals.
         */
        CatalogVariantsPutResponsesContentApplicationJsonSchemaMetaPagination: {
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
            links?: components["schemas"]["CatalogVariantsPutResponsesContentApplicationJsonSchemaMetaPaginationLinks"];
        };
        /**
         * CatalogVariantsPutResponsesContentApplicationJsonSchemaMeta
         * @description Data about the response, including pagination and collection totals.
         */
        CatalogVariantsPutResponsesContentApplicationJsonSchemaMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["CatalogVariantsPutResponsesContentApplicationJsonSchemaMetaPagination"];
        };
        /** Variants (Batch)_updateVariantsBatch_Response_200 */
        Variants__Batch__updateVariantsBatch_Response_200: {
            data?: components["schemas"]["CatalogVariantsPutResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description Data about the response, including pagination and collection totals. */
            meta?: components["schemas"]["CatalogVariantsPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /** CatalogVariantsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsErrors */
        CatalogVariantsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsErrors: Record<string, unknown>;
        /**
         * CatalogVariantsPutResponsesContentApplicationJsonSchemaBatchErrorsItems
         * @description Error payload for the BigCommerce API.
         */
        CatalogVariantsPutResponsesContentApplicationJsonSchemaBatchErrorsItems: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["CatalogVariantsPutResponsesContentApplicationJsonSchemaBatchErrorsItemsErrors"];
        };
        /**
         * UpdateVariantsBatchRequestUnprocessableEntityError
         * @description Errors during batch usage for the BigCommerce API.
         */
        UpdateVariantsBatchRequestUnprocessableEntityError: {
            batch_errors?: components["schemas"]["CatalogVariantsPutResponsesContentApplicationJsonSchemaBatchErrorsItems"][];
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
    productVariants_getProductVariants: {
        parameters: {
            query?: {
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
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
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
                    "application/json": components["schemas"]["Product_variants_getProductVariants_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductVariantsRequestNotFoundError"];
                };
            };
        };
    };
    productVariants_createProductVariant: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["productVariant_Post"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product_variants_createProductVariant_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantRequestNotFoundError"];
                };
            };
        };
    };
    productVariants_getProductVariant: {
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
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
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
                    "application/json": components["schemas"]["Product_variants_getProductVariant_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductVariantRequestNotFoundError"];
                };
            };
        };
    };
    productVariants_updateProductVariant: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["productVariant_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product_variants_updateProductVariant_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductVariantRequestNotFoundError"];
                };
            };
        };
    };
    productVariants_deleteProductVariant: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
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
    images_createProductVariantImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
            };
            cookie?: never;
        };
        /** @description An object containing a publicly accessible image URL, or a form post that contains an image file. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description A public URL for an image. Supported image file types are BMP, GIF, JPEG, PNG, and WEBP. Limit of 8MB per file. */
                    image_url?: string;
                };
            };
        };
        responses: {
            /** @description `image_url` is returned for both `image_file` and `image_url`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Images_createProductVariantImage_Response_200"];
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantImageRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantImageRequestNotFoundError"];
                };
            };
            /** @description Image was not valid. This is the result of a missing `image_file` field or of an incorrect file type. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantImageRequestUnprocessableEntityError"];
                };
            };
            /** @description Returns for an `image_file` larger than 1 MB. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantImageRequestInternalServerError"];
                };
            };
        };
    };
    metafields_getProductVariantMetafields: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description A comma-separated list of entity ID values that filter results to metafields that belong to one of the matching entities. */
                "resource_id:in"?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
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
                    "application/json": components["schemas"]["Metafields_getProductVariantMetafields_Response_200"];
                };
            };
        };
    };
    metafields_createProductVariantMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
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
                    "application/json": components["schemas"]["Metafields_createProductVariantMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantMetafieldRequestBadRequestError"];
                };
            };
            /** @description The `Metafield` was in conflict with another `Metafield`. This can be the result of duplicate unique-key combinations of the appʼs client id, namespace, key, resource_type, and resource_id. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantMetafieldRequestConflictError"];
                };
            };
            /** @description The `Metafield` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantMetafieldRequestUnprocessableEntityError"];
                };
            };
        };
    };
    metafields_getProductVariantMetafield: {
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
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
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
                    "application/json": components["schemas"]["Metafields_getProductVariantMetafield_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductVariantMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_updateProductVariantMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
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
                    "application/json": components["schemas"]["Metafields_updateProductVariantMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductVariantMetafieldRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductVariantMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    metafields_deleteProductVariantMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. Product variant metafield endpoints that have the `product_id` in the request path are successful as long as the parameter is not empty. The `product_id` segment is there only for path consistency. */
                product_id: number;
                /** @description ID of the variant on a product, or on an associated Price List Record. */
                variant_id: number;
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
                    "application/json": components["schemas"]["DeleteProductVariantMetafieldRequestNotFoundError"];
                };
            };
        };
    };
    batchMetafields_getVariantsMetafields: {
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
                direction?: components["schemas"]["CatalogVariantsMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogVariantsMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description 'Query parameter that lets you filter by the minimum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created after this date.' */
                "date_created:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created before this date.' */
                "date_created:max"?: string;
                /** @description 'Query parameter that lets you filter by the minimum date modified, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified after this date.' */
                "date_modified:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date modified, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified before this date.' */
                "date_modified:max"?: string;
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
    batchMetafields_updateVariantsMetafields: {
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
                "application/json": components["schemas"]["CatalogVariantsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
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
                    "application/json": components["schemas"]["UpdateVariantsMetafieldsRequestBadRequestError"];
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
    batchMetafields_createVariantsMetafields: {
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
                "application/json": components["schemas"]["CatalogVariantsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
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
                    "application/json": components["schemas"]["CreateVariantsMetafieldsRequestBadRequestError"];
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
    batchMetafields_deleteVariantsMetafields: {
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
                    "application/json": components["schemas"]["DeleteVariantsMetafieldsRequestBadRequestError"];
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
    variantsBatch_getVariants: {
        parameters: {
            query?: {
                /** @description Filter items by variant ID. */
                id?: number;
                /** @description Filter items by variant SKU. To filter by product / base variant SKU, see [Get all products](/developer/api-reference/rest/admin/catalog/products/get-products). */
                sku?: string;
                /** @description Filter items by UPC. */
                upc?: string;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: string[];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: string[];
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description A comma-separated list of IDs of products you want to request. For example, `?product_id:in=77,80,81`. */
                "product_id:in"?: number[];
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
                    "application/json": components["schemas"]["Variants__Batch__getVariants_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetVariantsRequestNotFoundError"];
                };
            };
        };
    };
    variantsBatch_updateVariantsBatch: {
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
                "application/json": components["schemas"]["CatalogVariantsPutRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Variants__Batch__updateVariantsBatch_Response_200"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateVariantsBatchRequestUnprocessableEntityError"];
                };
            };
        };
    };
}
