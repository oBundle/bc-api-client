// Generated from https://docs.bigcommerce.com/openapi/admin-catalog-product-variant-options.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/catalog/products/{product_id}/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Variant Options
         * @description Returns a list of product *Variant Options*. Optional parameters can be passed in.
         */
        get: operations["productVariantOptions_getProductVariantOptions"];
        put?: never;
        /**
         * Create Product Variant Option
         * @description Creates a *Variant Option*.
         *
         *     **Required Fields**
         *     * display_name
         *     * type
         *     * option_values
         *
         *     **Read-Only Fields**
         *     * id
         *
         *     **Limits**
         *     * 255 characters option name length.
         *
         *     **Notes**
         *
         *     * Only one variant option at a time can be created; individual variant options will contain an array of multiple values.
         *     * There are several examples listed below that create options, but the SKUs are not updated and they are not a variant on the product. Variant SKUs must be created with a separate request.
         *     * Variant options will show on the storefront as an option that can be selected by the customer. A request like this could be used to add new choices to a variant that has already been created.
         *     * If more than one variant needs to be created, use the [Create a Product](/developer/api-reference/rest/admin/catalog/products/create-product) endpoint.
         */
        post: operations["productVariantOptions_createProductVariantOption"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/options/{option_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Variant Option
         * @description Returns a single *Variant Option*. Optional parameters can be passed in.
         */
        get: operations["productVariantOptions_getProductVariantOption"];
        /**
         * Update Product Variant Option
         * @description Updates a *Variant Option*.
         *
         *     **Read-Only Fields**
         *     * id
         */
        put: operations["productVariantOptions_updateProductVariantOption"];
        post?: never;
        /**
         * Delete Product Variant Option
         * @description Deletes a *Variant Option*.
         */
        delete: operations["productVariantOptions_deleteProductVariantOption"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/options/{option_id}/values": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Variant Option Values
         * @description Returns a list of all *Variant Option Values*. Optional parameters can be passed in.
         */
        get: operations["values_getProductVariantOptionValues"];
        put?: never;
        /**
         * Create Product Variant Option Value
         * @description Creates a *Variant Option Value*.
         *
         *     **Required Fields**
         *     * label
         *     * sort_order
         *
         *     **Read-Only Fields**
         *     * id
         *     * is_default
         *
         *     **Limits**
         *     * 250 option values per option limit.
         *
         *     > `is_default` is derived from the parent option configuration and cannot be set on individual values. To change which value is the default, use [Update Product Variant Option](/developer/api-reference/rest/admin/catalog/product-variant-options/update-product-variant-option) and include the full `option_values` array with the desired `is_default` flags.
         */
        post: operations["values_createProductVariantOptionValue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Product Variant Option Value
         * @description Returns a single *Variant Option Value*. Optional parameters can be passed in.
         */
        get: operations["values_getProductVariantOptionValue"];
        /**
         * Update Product Variant Option Value
         * @description Updates a *Variant Option Value*.
         *
         *     **Read-Only Fields**
         *     * id
         *     * is_default
         *
         *     > `is_default` is derived from the parent option configuration and cannot be set on individual values. To change which value is the default, use [Update Product Variant Option](/developer/api-reference/rest/admin/catalog/product-variant-options/update-product-variant-option) and include the full `option_values` array with the desired `is_default` flags.
         */
        put: operations["values_updateProductVariantOptionValue"];
        post?: never;
        /**
         * Delete Product Variant Option Value
         * @description Deletes a *Variant Option Value*. Rejects removing the last remaining value of a variant option; delete the option itself to simplify the product.
         */
        delete: operations["values_deleteProductVariantOptionValue"];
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
         * @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions.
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
            /** @description (product_list, product_list_with_images) Flag to add the optional product's price to the main product's price. */
            product_list_adjusts_pricing?: boolean;
            /** @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions. */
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
        /** productOption_Full */
        productOption_Full: {
            /** @description The unique numerical ID of the option, increments sequentially. */
            id?: number | null;
            /** @description The unique numerical ID of the product to which the option belongs. */
            product_id?: number;
            /** @description The name of the option shown on the storefront. */
            display_name?: string;
            /** @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch. */
            type?: components["schemas"]["ProductOptionBaseType"];
            /** @description The values for option config can vary based on the Modifier created. */
            config?: components["schemas"]["productOptionConfig_Full"] | unknown[];
            /** @description Order in which the option is displayed on the storefront. */
            sort_order?: number;
            option_values?: components["schemas"]["productOptionOptionValue_Full"][];
            /** @description The unique option name, auto-generated from the display name, a timestamp, and the product ID. */
            name?: string;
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
         * Product variant options_getProductVariantOptions_Response_200
         * @description Get all product options
         */
        Product_variant_options_getProductVariantOptions_Response_200: {
            data?: components["schemas"]["productOption_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * GetProductVariantOptionsRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductVariantOptionsRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaType
         * @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaType: "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigDateLimitMode
         * @description (date) The type of limit that is allowed to be entered on a date option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigDateLimitMode: "earliest" | "range" | "latest";
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigFileTypesMode
         * @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigFileTypesMode: "specific" | "all";
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode
         * @description (numbers_only_text) The type of limit on values entered for a number option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode: "lowest" | "highest" | "range";
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc
         * @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc: "none" | "weight" | "package";
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfig
         * @description The values for option config can vary based on the Modifier created.
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfig: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601–formatted string, or on a text option as a string. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigDateLimitMode"];
            /**
             * Format: date-time
             * @description (date) The earliest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_earliest_value?: string;
            /**
             * Format: date-time
             * @description (date) The latest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_latest_value?: string;
            /** @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types. */
            file_types_mode?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigFileTypesMode"];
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
            number_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode"];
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
            /** @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions. */
            product_list_shipping_calc?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc"];
        };
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaOptionValuesItemsValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaOptionValuesItemsValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaOptionValuesItems
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaOptionValuesItems: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaOptionValuesItemsValueData"];
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataType
         * @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataType: "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigDateLimitMode
         * @description (date) The type of limit that is allowed to be entered on a date option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigDateLimitMode: "earliest" | "range" | "latest";
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigFileTypesMode
         * @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigFileTypesMode: "specific" | "all";
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigNumberLimitMode
         * @description (numbers_only_text) The type of limit on values entered for a number option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigNumberLimitMode: "lowest" | "highest" | "range";
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigProductListShippingCalc
         * @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigProductListShippingCalc: "none" | "weight" | "package";
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfig
         * @description The values for option config can vary based on the Modifier created.
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfig: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601–formatted string, or on a text option as a string. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigDateLimitMode"];
            /**
             * Format: date-time
             * @description (date) The earliest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_earliest_value?: string;
            /**
             * Format: date-time
             * @description (date) The latest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_latest_value?: string;
            /** @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types. */
            file_types_mode?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigFileTypesMode"];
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
            number_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigNumberLimitMode"];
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
            /** @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions. */
            product_list_shipping_calc?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfigProductListShippingCalc"];
        };
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataOptionValuesItemsValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataOptionValuesItemsValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataOptionValuesItems
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataOptionValuesItems: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataOptionValuesItemsValueData"] | null;
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaData
         * @description Common Option properties.
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaData: {
            /** @description The unique numerical ID of the option, increments sequentially. */
            id?: number;
            /** @description The unique numerical ID of the product to which the option belongs. */
            product_id?: number;
            /** @description The name of the option shown on the storefront. */
            display_name?: string;
            /** @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch. */
            type?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataType"];
            /** @description The values for option config can vary based on the Modifier created. */
            config?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataConfig"] | unknown[];
            /** @description Order in which the option is displayed on the storefront. */
            sort_order?: number;
            option_values?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaDataOptionValuesItems"][];
            /** @description Publicly available image url */
            image_url?: string;
            /** @description The unique option name, auto-generated from the display name, a timestamp, and the product ID. */
            name?: string;
        };
        /**
         * CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaMeta
         * @description Empty meta object; may be used later.
         */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Product variant options_createProductVariantOption_Response_200 */
        Product_variant_options_createProductVariantOption_Response_200: {
            /** @description Common Option properties. */
            data?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaData"];
            /** @description Empty meta object; may be used later. */
            meta?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductVariantOptionRequestConflictError */
        CreateProductVariantOptionRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateProductVariantOptionRequestUnprocessableEntityError */
        CreateProductVariantOptionRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdOptionsPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /** Product variant options_getProductVariantOption_Response_200 */
        Product_variant_options_getProductVariantOption_Response_200: {
            data?: components["schemas"]["productOption_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductVariantOptionRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductVariantOptionRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaType
         * @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaType: "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigDateLimitMode
         * @description (date) The type of limit that is allowed to be entered on a date option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigDateLimitMode: "earliest" | "range" | "latest";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigFileTypesMode
         * @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigFileTypesMode: "specific" | "all";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode
         * @description (numbers_only_text) The type of limit on values entered for a number option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode: "lowest" | "highest" | "range";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc
         * @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc: "none" | "weight" | "package";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfig
         * @description The values for option config can vary based on the Modifier created.
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfig: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601–formatted string, or on a text option as a string. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigDateLimitMode"];
            /**
             * Format: date-time
             * @description (date) The earliest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_earliest_value?: string;
            /**
             * Format: date-time
             * @description (date) The latest date allowed to be entered on the date option, as an ISO-8601 formatted string.
             */
            date_latest_value?: string;
            /** @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types. */
            file_types_mode?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigFileTypesMode"];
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
            number_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigNumberLimitMode"];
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
            /** @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions. */
            product_list_shipping_calc?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfigProductListShippingCalc"];
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaOptionValuesItemsValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaOptionValuesItemsValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaOptionValuesItems
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaOptionValuesItems: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaOptionValuesItemsValueData"];
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataType
         * @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataType: "radio_buttons" | "rectangles" | "dropdown" | "product_list" | "product_list_with_images" | "swatch";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigDateLimitMode
         * @description (date) The type of limit that is allowed to be entered on a date option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigDateLimitMode: "earliest" | "range" | "latest";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigFileTypesMode
         * @description (file) The kind of restriction on the file types that can be uploaded with a file upload option. Values: `specific` - restricts uploads to particular file types; `all` - allows all file types.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigFileTypesMode: "specific" | "all";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigNumberLimitMode
         * @description (numbers_only_text) The type of limit on values entered for a number option.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigNumberLimitMode: "lowest" | "highest" | "range";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigProductListShippingCalc
         * @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions.
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigProductListShippingCalc: "none" | "weight" | "package";
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfig
         * @description The values for option config can vary based on the Modifier created.
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfig: {
            /** @description (date, text, multi_line_text, numbers_only_text) The default value. Shown on a date option as an ISO-8601–formatted string, or on a text option as a string. */
            default_value?: string;
            /** @description (checkbox) Flag for setting the checkbox to be checked by default. */
            checked_by_default?: boolean;
            /** @description (checkbox) Label displayed for the checkbox option. */
            checkbox_label?: string;
            /** @description (date) Flag to limit the dates allowed to be entered on a date option. */
            date_limited?: boolean;
            /** @description (date) The type of limit that is allowed to be entered on a date option. */
            date_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigDateLimitMode"];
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
            file_types_mode?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigFileTypesMode"];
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
            number_limit_mode?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigNumberLimitMode"];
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
            /** @description (product_list, product_list_with_images) How to factor the optional product's weight and package dimensions into the shipping quote. Values: `none` - don't adjust; `weight` - use shipping weight only; `package` - use weight and dimensions. */
            product_list_shipping_calc?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfigProductListShippingCalc"];
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataOptionValuesItemsValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataOptionValuesItemsValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataOptionValuesItems
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataOptionValuesItems: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataOptionValuesItemsValueData"] | null;
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaData
         * @description Common Option properties.
         */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaData: {
            /** @description The unique numerical ID of the option, increments sequentially. */
            id?: number;
            /** @description The unique numerical ID of the product to which the option belongs. */
            product_id?: number;
            /** @description The name of the option shown on the storefront. */
            display_name?: string;
            /** @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch. */
            type?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataType"];
            /** @description The values for option config can vary based on the Modifier created. */
            config?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataConfig"] | unknown[];
            /** @description Order in which the option is displayed on the storefront. */
            sort_order?: number;
            option_values?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaDataOptionValuesItems"][];
            /** @description Publicly available image url */
            image_url?: string;
            /** @description The unique option name, auto-generated from the display name, a timestamp, and the product ID. */
            name?: string;
        };
        /** Product variant options_updateProductVariantOption_Response_200 */
        Product_variant_options_updateProductVariantOption_Response_200: {
            /** @description Common Option properties. */
            data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateProductVariantOptionRequestConflictError */
        UpdateProductVariantOptionRequestConflictError: {
            errors?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateProductVariantOptionRequestUnprocessableEntityError */
        UpdateProductVariantOptionRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdValuesGetParametersIncludeFieldsSchemaItems: "label" | "sort_order" | "value_data" | "is_default";
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesGetParametersExcludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdValuesGetParametersExcludeFieldsSchemaItems: "label" | "sort_order" | "value_data" | "is_default";
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesGetResponsesContentApplicationJsonSchemaDataItemsValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdValuesGetResponsesContentApplicationJsonSchemaDataItemsValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesGetResponsesContentApplicationJsonSchemaDataItems
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsOptionIdValuesGetResponsesContentApplicationJsonSchemaDataItems: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesGetResponsesContentApplicationJsonSchemaDataItemsValueData"];
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /**
         * Values_getProductVariantOptionValues_Response_200
         * @description Get Option Values response.
         */
        Values_getProductVariantOptionValues_Response_200: {
            data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesPostRequestBodyContentApplicationJsonSchemaValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdValuesPostRequestBodyContentApplicationJsonSchemaValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaDataValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaDataValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaData
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaData: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaDataValueData"] | null;
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /** Values_createProductVariantOptionValue_Response_200 */
        Values_createProductVariantOptionValue_Response_200: {
            /** @description Common Option Value properties. */
            data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateProductVariantOptionValueRequestUnprocessableEntityError */
        CreateProductVariantOptionValueRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesValueIdGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdGetParametersIncludeFieldsSchemaItems: "label" | "sort_order" | "value_data" | "is_default";
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesValueIdGetParametersExcludeFieldsSchemaItems
         * @enum {string}
         */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdGetParametersExcludeFieldsSchemaItems: "label" | "sort_order" | "value_data" | "is_default";
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesValueIdGetResponsesContentApplicationJsonSchemaDataValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdGetResponsesContentApplicationJsonSchemaDataValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesValueIdGetResponsesContentApplicationJsonSchemaData
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdGetResponsesContentApplicationJsonSchemaData: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdGetResponsesContentApplicationJsonSchemaDataValueData"];
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /** Values_getProductVariantOptionValue_Response_200 */
        Values_getProductVariantOptionValue_Response_200: {
            /** @description Common Option Value properties. */
            data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * GetProductVariantOptionValueRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetProductVariantOptionValueRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaDataValueData
         * @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state.
         */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaDataValueData: Record<string, unknown>;
        /**
         * CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaData
         * @description Common Option Value properties.
         */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaData: {
            /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. */
            is_default?: boolean;
            /** @description The text display identifying the value on the storefront. Required in a /POST. */
            label: string;
            /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
            sort_order: number;
            /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
            value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaDataValueData"] | null;
            /** @description The unique numeric ID of the value; increments sequentially. */
            id?: number;
        };
        /** Values_updateProductVariantOptionValue_Response_200 */
        Values_updateProductVariantOptionValue_Response_200: {
            /** @description Common Option Value properties. */
            data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /** CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateProductVariantOptionValueRequestUnprocessableEntityError */
        UpdateProductVariantOptionValueRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CatalogProductsProductIdOptionsOptionIdValuesValueIdDeleteResponsesContentApplicationJsonSchemaErrors */
        CatalogProductsProductIdOptionsOptionIdValuesValueIdDeleteResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** DeleteProductVariantOptionValueRequestUnprocessableEntityError */
        DeleteProductVariantOptionValueRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdDeleteResponsesContentApplicationJsonSchemaErrors"];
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
    productVariantOptions_getProductVariantOptions: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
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
                    "application/json": components["schemas"]["Product_variant_options_getProductVariantOptions_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductVariantOptionsRequestNotFoundError"];
                };
            };
        };
    };
    productVariantOptions_createProductVariantOption: {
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
        /** @description The model for a POST to create options on a product. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The unique numerical ID of the product to which the option belongs. */
                    product_id?: number;
                    /** @description The name of the option shown on the storefront. */
                    display_name?: string;
                    /** @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch. */
                    type?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaType"];
                    /** @description The values for option config can vary based on the Modifier created. */
                    config?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaConfig"];
                    /** @description Order in which the option is displayed on the storefront. */
                    sort_order?: number;
                    option_values?: components["schemas"]["CatalogProductsProductIdOptionsPostRequestBodyContentApplicationJsonSchemaOptionValuesItems"][];
                    /** @description Publicly available image url */
                    image_url?: string;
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
                    "application/json": components["schemas"]["Product_variant_options_createProductVariantOption_Response_200"];
                };
            };
            /** @description Option was in conflict with another option. This is the result of duplicate unique fields, such as `name`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantOptionRequestConflictError"];
                };
            };
            /** @description Option was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantOptionRequestUnprocessableEntityError"];
                };
            };
        };
    };
    productVariantOptions_getProductVariantOption: {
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
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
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
                    "application/json": components["schemas"]["Product_variant_options_getProductVariantOption_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductVariantOptionRequestNotFoundError"];
                };
            };
        };
    };
    productVariantOptions_updateProductVariantOption: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
            };
            cookie?: never;
        };
        /** @description The model for a PUT to update options on a product. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The unique numerical ID of the option, increments sequentially. */
                    id?: number | null;
                    /** @description The unique numerical ID of the product to which the option belongs. */
                    product_id?: number;
                    /** @description The name of the option shown on the storefront. */
                    display_name?: string;
                    /** @description The type of option, which determines how it will display on the storefront. Acceptable values: `radio_buttons`, `rectangles`, `dropdown`, `product_list`, `product_list_with_images`, `swatch`. For reference, the former v2 API values are: RB = radio_buttons, RT = rectangles, S = dropdown, P = product_list, PI = product_list_with_images, CS = swatch. */
                    type?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaType"];
                    /** @description The values for option config can vary based on the Modifier created. */
                    config?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaConfig"];
                    /** @description Order in which the option is displayed on the storefront. */
                    sort_order?: number;
                    option_values?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdPutRequestBodyContentApplicationJsonSchemaOptionValuesItems"][];
                    /** @description Publicly available image url */
                    image_url?: string;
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
                    "application/json": components["schemas"]["Product_variant_options_updateProductVariantOption_Response_200"];
                };
            };
            /** @description The `Option` was in conflict with another option. This is the result of duplicate unique fields, such as `name`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductVariantOptionRequestConflictError"];
                };
            };
            /** @description The `Option` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductVariantOptionRequestUnprocessableEntityError"];
                };
            };
        };
    };
    productVariantOptions_deleteProductVariantOption: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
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
    values_getProductVariantOptionValues: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesGetParametersExcludeFieldsSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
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
                    "application/json": components["schemas"]["Values_getProductVariantOptionValues_Response_200"];
                };
            };
        };
    };
    values_createProductVariantOptionValue: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
            };
            cookie?: never;
        };
        /** @description The model for a POST to create option values on a product. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. Read-only on this endpoint; use [Update Product Variant Option](/developer/api-reference/rest/admin/catalog/product-variant-options/update-product-variant-option) with the full `option_values` array to change the default. */
                    is_default?: boolean;
                    /** @description The text display identifying the value on the storefront. Required in a /POST. */
                    label: string;
                    /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
                    sort_order: number;
                    /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
                    value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesPostRequestBodyContentApplicationJsonSchemaValueData"];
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
                    "application/json": components["schemas"]["Values_createProductVariantOptionValue_Response_200"];
                };
            };
            /** @description The `OptionValue` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateProductVariantOptionValueRequestUnprocessableEntityError"];
                };
            };
        };
    };
    values_getProductVariantOptionValue: {
        parameters: {
            query?: {
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdGetParametersIncludeFieldsSchemaItems"][];
                /** @description Fields to exclude, in a comma-separated list. The specified fields will be excluded from a response. The ID cannot be excluded. */
                exclude_fields?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdGetParametersExcludeFieldsSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
                /** @description The ID of the `Modifier/Option Value`. */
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
                    "application/json": components["schemas"]["Values_getProductVariantOptionValue_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetProductVariantOptionValueRequestNotFoundError"];
                };
            };
        };
    };
    values_updateProductVariantOptionValue: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
                /** @description The ID of the `Modifier/Option Value`. */
                value_id: number;
            };
            cookie?: never;
        };
        /** @description A BigCommerce `OptionValue` object. */
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The flag for preselecting a value as the default on the storefront. This field is not supported for swatch options/modifiers. Read-only on this endpoint; use [Update Product Variant Option](/developer/api-reference/rest/admin/catalog/product-variant-options/update-product-variant-option) with the full `option_values` array to change the default. */
                    is_default?: boolean;
                    /** @description The text display identifying the value on the storefront. Required in a /POST. */
                    label: string;
                    /** @description The order in which the value will be displayed on the product page. Required in a /POST. */
                    sort_order: number;
                    /** @description Extra data describing the value, based on the type of option or modifier with which the value is associated. The `swatch` type option can accept an array of `colors`, with up to three hexidecimal color keys; or an `image_url`, which is a full image URL path including protocol. The `product list` type option requires a `product_id`. The `checkbox` type option requires a boolean flag, called `checked_value`, to determine which value is considered to be the checked state. */
                    value_data?: components["schemas"]["CatalogProductsProductIdOptionsOptionIdValuesValueIdPutRequestBodyContentApplicationJsonSchemaValueData"];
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
                    "application/json": components["schemas"]["Values_updateProductVariantOptionValue_Response_200"];
                };
            };
            /** @description The `OptionValue` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateProductVariantOptionValueRequestUnprocessableEntityError"];
                };
            };
        };
    };
    values_deleteProductVariantOptionValue: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Product` to which the resource belongs. */
                product_id: number;
                /** @description The ID of the `Option`. */
                option_id: number;
                /** @description The ID of the `Modifier/Option Value`. */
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
            /** @description The value could not be deleted because it is the last remaining value of the variant option. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteProductVariantOptionValueRequestUnprocessableEntityError"];
                };
            };
        };
    };
}
