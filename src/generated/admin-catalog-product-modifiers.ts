// Generated from https://docs.bigcommerce.com/openapi/admin-catalog-product-modifiers.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/catalog/products/{product_id}/modifiers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Modifiers
         * @description Returns a list of all product modifiers. Optional parameters can be passed in.
         */
        get: operations["productModifiers_getProductModifiers"];
        put?: never;
        /**
         * Create Product Modifier
         * @description Creates a product modifier.
         *
         *     **Notes**
         *     It takes two separate requests to create a new checkbox modifier with option values. Perform a request to create a modifier, then perform a second request to update option values.
         *
         *     Date modifiers are required to be provided in [ISO-8601 ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format. Excluding them in a request will throw a server error.
         *
         *     **Setting an option value image**
         *     `adjusters.image_url` is read-only on this endpoint. To attach or replace the image shown on the storefront for an option value, upload it via [Create Product Modifier Image](/developer/api-reference/rest/admin/catalog/product-modifiers/images/create-product-modifier-image). The upload binds the image to the value automatically; no follow-up call is needed.
         */
        post: operations["productModifiers_createProductModifier"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/modifiers/{modifier_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Modifier
         * @description Returns a single product modifier. Optional parameters can be passed in.
         */
        get: operations["productModifiers_getProductModifier"];
        /**
         * Update Product Modifier
         * @description Updates a product modifier.
         *
         *     Date modifiers are required to be provided in [ISO-8601 ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format. Excluding them in a request will throw a server error.
         *
         *     **Setting an option value image**
         *     `adjusters.image_url` is read-only on this endpoint. To attach or replace the image shown on the storefront for an option value, upload it via [Create Product Modifier Image](/developer/api-reference/rest/admin/catalog/product-modifiers/images/create-product-modifier-image). The upload binds the image to the value automatically; no follow-up call is needed.
         */
        put: operations["productModifiers_updateProductModifier"];
        post?: never;
        /**
         * Delete Product Modifier
         * @description Deletes a product modifier.
         */
        delete: operations["productModifiers_deleteProductModifier"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}/image": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Product Modifier Image
         * @description Creates a *Modifier Image*.
         *
         *     The image will show on the storefront when the value is selected. Upload via multipart form post; this is the only accepted upload method.
         */
        post: operations["images_createProductModifierImage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/modifiers/{modifier_id}/values": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Modifier Values
         * @description Returns a list of all product *Modifier Values*. Optional parameters can be passed in.
         */
        get: operations["values_getProductModifierValues"];
        put?: never;
        /**
         * Create Product Modifier Value
         * @description Creates a modifier value.
         *
         *     **Read-Only Fields**
         *     * is_default
         *
         *     **Setting an option value image**
         *     `adjusters.image_url` is read-only on this endpoint. To attach the image shown on the storefront for the value, upload it via [Create Product Modifier Image](/developer/api-reference/rest/admin/catalog/product-modifiers/images/create-product-modifier-image) after creating the value.
         *
         *     > `is_default` is derived from the parent modifier configuration and cannot be set on individual values. To change which value is the default, use [Update Product Modifier](/developer/api-reference/rest/admin/catalog/product-modifiers/update-product-modifier) and include the full `option_values` array with the desired `is_default` flags.
         */
        post: operations["values_createProductModifierValue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/modifiers/{modifier_id}/values/{value_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Modifier Value
         * @description Returns a single modifier value. Optional parameters can be passed in.
         */
        get: operations["values_getProductModifierValue"];
        /**
         * Update Product Modifier Value
         * @description Updates a modifier value.
         *
         *     **Read-Only Fields**
         *     * is_default
         *
         *     **Setting an option value image**
         *     `adjusters.image_url` is read-only on this endpoint. To replace the image shown on the storefront for the value, upload a new image via [Create Product Modifier Image](/developer/api-reference/rest/admin/catalog/product-modifiers/images/create-product-modifier-image). The upload binds the image to the value automatically; no follow-up call is needed.
         *
         *     > `is_default` is derived from the parent modifier configuration and cannot be set on individual values. To change which value is the default, use [Update Product Modifier](/developer/api-reference/rest/admin/catalog/product-modifiers/update-product-modifier) and include the full `option_values` array with the desired `is_default` flags.
         */
        put: operations["values_updateProductModifierValue"];
        post?: never;
        /**
         * Delete Product Modifier Value
         * @description Deletes a modifier value.
         */
        delete: operations["values_deleteProductModifierValue"];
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
         * @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. See [Configs](#configs) for more details.
         * @enum {string}
         */
        ConfigFullProductListShippingCalc: "none" | "weight" | "package";
        /**
         * config_Full
         * @description The values for option config can vary based on the Modifier created. See [Configs](#configs) to learn more about the type-specific `config` fields.
         */
        config_Full: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601 ATOM formatted string, or on a text option as a string. See [Configs](#configs) for more details. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["ConfigFullDateLimitMode"];
            /** @description (date) The earliest date allowed to be entered on the date option, as an ISO-8601 ATOM formatted string. */
            date_earliest_value?: string;
            /** @description (date) The latest date allowed to be entered on the date option, as an ISO-8601 ATOM formatted string. */
            date_latest_value?: string;
            /** @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types. */
            file_types_mode?: components["schemas"]["ConfigFullFileTypesMode"];
            /** @description (file) The type of files allowed to be uploaded if the `file_type_option` is set to `specific`.  See [Supported File Types](#supported-file-types) for more details. */
            file_types_supported?: string[];
            /** @description (file) A list of other file types allowed with the file upload option. See [Supported File Types](#supported-file-types) for more details. */
            file_types_other?: string[];
            /** @description (file) The maximum size for a file that can be used with the file upload option. This will still be limited by the server. See [Configs](#configs) for more details. */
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
            /** @description (product_list, product_list_with_images) Flag to add the optional product's price to the main product's price. */
            product_list_adjusts_pricing?: boolean;
            /** @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. See [Configs](#configs) for more details. */
            product_list_shipping_calc?: components["schemas"]["ConfigFullProductListShippingCalc"];
        };
        /**
         * ProductModifierOptionValueBaseValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated.  See [Option Values](#option-values) for more details.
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
            price?: components["schemas"]["adjuster_Full"] | null;
            weight?: components["schemas"]["adjuster_Full"] | null;
            /** @description The URL for an image displayed on the storefront when the modifier value is selected. Read-only on modifier and option-value endpoints. To set or replace the image, use the [Create Product Modifier Image](/developer/api-reference/rest/admin/catalog/product-modifiers/images/create-product-modifier-image) endpoint. Limit of 8MB per file. */
            image_url?: string;
            purchasing_disabled?: components["schemas"]["AdjustersFullPurchasingDisabled"];
        };
        /**
         * productModifierOptionValue_Full
         * @description Product modifier `option_value`.
         */
        productModifierOptionValue_Full: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label?: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order?: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated.  See [Option Values](#option-values) for more details. */
            value_data?: components["schemas"]["ProductModifierOptionValueBaseValueData"] | null;
            adjusters?: components["schemas"]["adjusters_Full"];
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
            option_id?: number;
        };
        /**
         * productModifier_Full
         * @description Product modifier
         */
        productModifier_Full: {
            /** @description BigCommerce API, which determines how it will display on the storefront. Acceptable values: `date`, `checkbox`, `file`, `text`, `multi_line_text`, `numbers_only_text`, `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. Required in a /POST. */
            type: components["schemas"]["ProductModifierBaseType"];
            /** @description Whether or not this modifier is required at checkout. Required in a /POST. */
            required: boolean;
            /** @description The order the modifiers display on the product detail page. */
            sort_order?: number;
            /** @description The values for option config can vary based on the Modifier created. See [Configs](#configs) to learn more about the type-specific `config` fields. */
            config?: components["schemas"]["config_Full"] | unknown[];
            /** @description The name of the option shown on the storefront. */
            display_name?: string;
            /** @description The unique numeric ID of the modifier; increments sequentially. */
            id?: number;
            /** @description The unique numeric ID of the product to which the option belongs. */
            product_id?: number;
            /** @description The unique option name. Auto-generated from the display name, a timestamp, and the product ID. */
            name?: string;
            /** @description Contains information about the values for modifier types with options. Certain fields are not used for specific modifier types. See [Option Values](#option-values) for more details. */
            option_values?: components["schemas"]["productModifierOptionValue_Full"][];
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
        /**
         * Product modifiers_getProductModifiers_Response_200
         * @description Modifier Collection Response return for /GET All Modifiers.
         */
        Product_modifiers_getProductModifiers_Response_200: {
            data?: components["schemas"]["productModifier_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * ProductModifierPostType
         * @description BigCommerce API, which determines how it will display on the storefront. Acceptable values: `date`, `checkbox`, `file`, `text`, `multi_line_text`, `numbers_only_text`, `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. Required in a /POST.
         * @enum {string}
         */
        ProductModifierPostType: "date" | "checkbox" | "file" | "text" | "multi_line_text" | "numbers_only_text" | "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * productModifierOptionValue_Post
         * @description Product modifier `option_value` for POST requests. Adds POST-only required fields on top of the shared base.
         */
        productModifierOptionValue_Post: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label?: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order?: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated.  See [Option Values](#option-values) for more details. */
            value_data?: components["schemas"]["ProductModifierOptionValueBaseValueData"] | null;
            adjusters?: components["schemas"]["adjusters_Full"];
        };
        /**
         * productModifier_Post
         * @description Common Modifier properties.
         */
        productModifier_Post: {
            /** @description BigCommerce API, which determines how it will display on the storefront. Acceptable values: `date`, `checkbox`, `file`, `text`, `multi_line_text`, `numbers_only_text`, `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. Required in a /POST. */
            type: components["schemas"]["ProductModifierPostType"];
            /** @description Whether or not this modifier is required at checkout. Required in a /POST. */
            required: boolean;
            /** @description The order the modifiers display on the product detail page. */
            sort_order?: number;
            config?: components["schemas"]["config_Full"];
            /** @description Contains information about the values for modifier types with options. Certain fields are not used for specific modifier types. See [Option Values](#option-values) for more details. */
            option_values?: components["schemas"]["productModifierOptionValue_Post"][];
            /** @description The name of the option shown on the storefront. */
            display_name: string;
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /** Product modifiers_createProductModifier_Response_200 */
        Product_modifiers_createProductModifier_Response_200: {
            data?: components["schemas"]["productModifier_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdModifiersPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdModifiersPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductModifierRequestConflictError */
        CreateProductModifierRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdModifiersPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateProductModifierRequestUnprocessableEntityError */
        CreateProductModifierRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdModifiersPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** Product modifiers_getProductModifier_Response_200 */
        Product_modifiers_getProductModifier_Response_200: {
            data?: components["schemas"]["productModifier_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductModifierRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductModifierRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaType
         * @description BigCommerce API, which determines how it will display on the storefront. Acceptable values: `date`, `checkbox`, `file`, `text`, `multi_line_text`, `numbers_only_text`, `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. Required in a /POST.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaType: "date" | "checkbox" | "file" | "text" | "multi_line_text" | "numbers_only_text" | "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigDateLimitMode
         * @description (date) The type of limit that is allowed to be entered on a date option.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigDateLimitMode: "earliest" | "range" | "latest";
        /**
         * CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigFileTypesMode
         * @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigFileTypesMode: "specific" | "all";
        /**
         * CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode
         * @description (numbers_only_text) The type of limit on values entered for a number option.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode: "lowest" | "highest" | "range";
        /**
         * CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc
         * @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. See [Configs](#configs) for more details.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc: "none" | "weight" | "package";
        /**
         * CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfig
         * @description The values for option config can vary based on the Modifier created. See [Configs](#configs) to learn more about the type-specific `config` fields.
         */
        CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfig: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601 ATOM formatted string, or on a text option as a string. See [Configs](#configs) for more details. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigDateLimitMode"];
            /** @description (date) The earliest date allowed to be entered on the date option, as an ISO-8601 ATOM formatted string. */
            date_earliest_value?: string;
            /** @description (date) The latest date allowed to be entered on the date option, as an ISO-8601 ATOM formatted string. */
            date_latest_value?: string;
            /** @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types. */
            file_types_mode?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigFileTypesMode"];
            /** @description (file) The type of files allowed to be uploaded if the `file_type_option` is set to `specific`. See [Supported File Types](#supported-file-types) for more details. */
            file_types_supported?: string[];
            /** @description (file) A list of other file types allowed with the file upload option. See [Supported File Types](#supported-file-types) for more details. */
            file_types_other?: string[];
            /** @description (file) The maximum size for a file that can be used with the file upload option. This will still be limited by the server. See [Configs](#configs) for more details. */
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
            number_limit_mode?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode"];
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
            /** @description (product_list, product_list_with_images) Flag to add the optional product's price to the main product's price. */
            product_list_adjusts_pricing?: boolean;
            /** @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. See [Configs](#configs) for more details. */
            product_list_shipping_calc?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc"];
        };
        /** Product modifiers_updateProductModifier_Response_200 */
        Product_modifiers_updateProductModifier_Response_200: {
            data?: components["schemas"]["productModifier_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdModifiersModifierIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdModifiersModifierIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateProductModifierRequestConflictError */
        UpdateProductModifierRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateProductModifierRequestUnprocessableEntityError */
        UpdateProductModifierRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesValueIdImagePostResponsesContentApplicationJsonSchemaData
         * @description An object containing a publicly accessible image URL, or a form post that contains an image file.
         */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdImagePostResponsesContentApplicationJsonSchemaData: {
            /** @description A public URL for a GIF, JPEG, or PNG image. Limit of 8MB per file. */
            image_url?: string;
        };
        /**
         * Images_createProductModifierImage_Response_200
         * @description Image Response returns for:
         *     * Create Variant Image
         *     * Create Modifier Image
         *     * Create Category Image
         *     * Create Brand Image
         */
        Images_createProductModifierImage_Response_200: {
            /** @description An object containing a publicly accessible image URL, or a form post that contains an image file. */
            data?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdImagePostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CreateProductModifierImageRequestBadRequestError */
        CreateProductModifierImageRequestBadRequestError: Record<string, unknown>;
        /**
         * CreateProductModifierImageRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        CreateProductModifierImageRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CatalogProductsProductIdModifiersModifierIdValuesValueIdImagePostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdImagePostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductModifierImageRequestUnprocessableEntityError */
        CreateProductModifierImageRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdImagePostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * Values_getProductModifierValues_Response_200
         * @description Returns for GET All Modifier Values on a Product
         */
        Values_getProductModifierValues_Response_200: {
            data?: components["schemas"]["productModifierOptionValue_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexadecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPriceAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPriceAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPrice
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPrice: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPriceAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersWeightAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersWeightAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersWeight
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersWeight: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersWeightAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /** CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPurchasingDisabled */
        CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPurchasingDisabled: {
            /** @description Flag for whether the modifier value disables purchasing when selected on the storefront. This can be used for temporarily disabling a particular modifier value. */
            status?: boolean;
            /** @description The message displayed on the storefront when the purchasing disabled status is `true`. */
            message?: string;
        };
        /** CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjusters */
        CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjusters: {
            /** @description Adjuster for Complex Rules. */
            price?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPrice"];
            /** @description Adjuster for Complex Rules. */
            weight?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersWeight"];
            /** @description The URL for an image displayed on the storefront when the modifier value is selected.Limit of 8MB per file. */
            image_url?: string;
            purchasing_disabled?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjustersPurchasingDisabled"];
        };
        /** Values_createProductModifierValue_Response_200 */
        Values_createProductModifierValue_Response_200: {
            data?: components["schemas"]["productModifierOptionValue_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdModifiersModifierIdValuesPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdModifiersModifierIdValuesPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductModifierValueRequestUnprocessableEntityError */
        CreateProductModifierValueRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** Values_getProductModifierValue_Response_200 */
        Values_getProductModifierValue_Response_200: {
            data?: components["schemas"]["productModifierOptionValue_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductModifierValueRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductModifierValueRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated.  See [Option Values](#option-values) for more details.
         */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPriceAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPriceAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPrice
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPrice: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPriceAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersWeightAdjuster
         * @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront.
         * @enum {string}
         */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersWeightAdjuster: "relative" | "percentage";
        /**
         * CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersWeight
         * @description Adjuster for Complex Rules.
         */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersWeight: {
            /** @description The type of adjuster for either the price or the weight of the variant, when the modifier value is selected on the storefront. */
            adjuster?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersWeightAdjuster"] | null;
            /**
             * Format: double
             * @description The numeric amount by which the adjuster will change either the price or the weight of the variant, when the modifier value is selected on the storefront.
             */
            adjuster_value?: number;
        };
        /** CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPurchasingDisabled */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPurchasingDisabled: {
            /** @description Flag for whether the modifier value disables purchasing when selected on the storefront. This can be used for temporarily disabling a particular modifier value. */
            status?: boolean;
            /** @description The message displayed on the storefront when the purchasing disabled status is `true`. */
            message?: string;
        };
        /** CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjusters */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjusters: {
            /** @description Adjuster for Complex Rules. */
            price?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPrice"];
            /** @description Adjuster for Complex Rules. */
            weight?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersWeight"];
            /** @description The URL for an image displayed on the storefront when the modifier value is selected.Limit of 8MB per file. */
            image_url?: string;
            purchasing_disabled?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjustersPurchasingDisabled"];
        };
        /** Values_updateProductModifierValue_Response_200 */
        Values_updateProductModifierValue_Response_200: {
            data?: components["schemas"]["productModifierOptionValue_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdModifiersModifierIdValuesValueIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdModifiersModifierIdValuesValueIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateProductModifierValueRequestUnprocessableEntityError */
        UpdateProductModifierValueRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutResponsesContentApplicationJsonSchemaErrors"];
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
    productModifiers_getProductModifiers: {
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
                /** @description The ID of the product to which the resource belongs. */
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
                    "application/json": components["schemas"]["Product_modifiers_getProductModifiers_Response_200"];
                };
            };
        };
    };
    productModifiers_createProductModifier: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["productModifier_Post"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product_modifiers_createProductModifier_Response_200"];
                };
            };
            /** @description The `Modifier` was in conflict with another option. This is the result of duplicate unique fields, such as `name`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductModifierRequestConflictError"];
                };
            };
            /** @description The `Modifier` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductModifierRequestUnprocessableEntityError"];
                };
            };
        };
    };
    productModifiers_getProductModifier: {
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
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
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
                    "application/json": components["schemas"]["Product_modifiers_getProductModifier_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductModifierRequestNotFoundError"];
                };
            };
        };
    };
    productModifiers_updateProductModifier: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
            };
            cookie?: never;
        };
        /** @description Common Modifier properties. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description BigCommerce API, which determines how it will display on the storefront. Acceptable values: `date`, `checkbox`, `file`, `text`, `multi_line_text`, `numbers_only_text`, `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. Required in a /POST. */
                    type?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaType"];
                    /** @description Whether or not this modifier is required at checkout. Required in a /POST. */
                    required?: boolean;
                    /** @description The order the modifiers display on the product detail page. */
                    sort_order?: number;
                    /** @description The values for option config can vary based on the Modifier created. See [Configs](#configs) to learn more about the type-specific `config` fields. */
                    config?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdPutRequestBodyContentApplicationJsonSchemaConfig"];
                    /** @description Contains information about the values for modifier types with options. Certain fields are not used for specific modifier types. See [Option Values](#option-values) for more details. */
                    option_values?: components["schemas"]["productModifierOptionValue_Full"][];
                    /** @description The name of the option shown on the storefront. */
                    display_name?: string;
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
                    "application/json": components["schemas"]["Product_modifiers_updateProductModifier_Response_200"];
                };
            };
            /** @description The `Modifier` was in conflict with another modifier or option. This is the result of duplicate unique fields, such as `name`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductModifierRequestConflictError"];
                };
            };
            /** @description The `Modifier` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductModifierRequestUnprocessableEntityError"];
                };
            };
        };
    };
    productModifiers_deleteProductModifier: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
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
    images_createProductModifierImage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
                /** @description The ID of the product modifier value. */
                value_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description The image file to upload. Maximum 8 MB.
                     */
                    image_file: Blob;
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
                    "application/json": components["schemas"]["Images_createProductModifierImage_Response_200"];
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductModifierImageRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductModifierImageRequestNotFoundError"];
                };
            };
            /** @description Modifier image was not valid. This is the result of missing `image_file` fields, or of a non-URL value for the `image_file` field. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductModifierImageRequestUnprocessableEntityError"];
                };
            };
        };
    };
    values_getProductModifierValues: {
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
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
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
                    "application/json": components["schemas"]["Values_getProductModifierValues_Response_200"];
                };
            };
        };
    };
    values_createProductModifierValue: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
            };
            cookie?: never;
        };
        /** @description The model for a POST to create a modifier value on a product. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. Read-only on this endpoint; use [Update Product Modifier](/developer/api-reference/rest/admin/catalog/product-modifiers/update-product-modifier) with the full `option_values` array to change the default. */
                    is_default?: boolean;
                    /** @description The text display identifying the value on the storefront. Required in a /POST. */
                    label: string;
                    /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
                    sort_order: number;
                    /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexadecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
                    value_data?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaValueData"];
                    adjusters?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesPostRequestBodyContentApplicationJsonSchemaAdjusters"];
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
                    "application/json": components["schemas"]["Values_createProductModifierValue_Response_200"];
                };
            };
            /** @description The `ModifierValue` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductModifierValueRequestUnprocessableEntityError"];
                };
            };
        };
    };
    values_getProductModifierValue: {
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
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
                /** @description The ID of the product modifier value. */
                value_id: number;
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
                    "application/json": components["schemas"]["Values_getProductModifierValue_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductModifierValueRequestNotFoundError"];
                };
            };
        };
    };
    values_updateProductModifierValue: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
                /** @description The ID of the product modifier value. */
                value_id: number;
            };
            cookie?: never;
        };
        /** @description The model for a PUT to update a modifier value on a product. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. Read-only on this endpoint; use [Update Product Modifier](/developer/api-reference/rest/admin/catalog/product-modifiers/update-product-modifier) with the full `option_values` array to change the default. */
                    is_default?: boolean;
                    /** @description The text display identifying the value on the storefront. Required in a /POST. */
                    label: string;
                    /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
                    sort_order: number;
                    /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated.  See [Option Values](#option-values) for more details. */
                    value_data?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaValueData"];
                    adjusters?: components["schemas"]["CatalogProductsProductIdModifiersModifierIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaAdjusters"];
                    /** @description The unique numeric ID of the value; increments sequentially. */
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
                    "application/json": components["schemas"]["Values_updateProductModifierValue_Response_200"];
                };
            };
            /** @description The `ModifierValue` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductModifierValueRequestUnprocessableEntityError"];
                };
            };
        };
    };
    values_deleteProductModifierValue: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the product to which the resource belongs. */
                product_id: number;
                /** @description The ID of the product modifier. */
                modifier_id: number;
                /** @description The ID of the product modifier value. */
                value_id: number;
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
