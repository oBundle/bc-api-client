// Generated from https://docs.bigcommerce.com/openapi/admin-management-pricing.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/pricing/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Get Prices (batch)
         * @description Calculate batch pricing for products for a specific channel, currency, and customer group.
         *
         *     The rounded prices in this endpoint's response will align with the currency's decimal precision as defined in the [currency](https://support.bigcommerce.com/s/article/Managing-Currencies?language=en_US#add) settings page.
         *
         *     **Limits**
         *     * Limit of 50 concurrent requests.
         */
        post: operations["products_getPrices"];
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
        /** PricingProductsPostRequestBodyContentApplicationJsonSchemaItemsItemsOptionsItems */
        PricingProductsPostRequestBodyContentApplicationJsonSchemaItemsItemsOptionsItems: {
            /** @description The ID of the variant option or modifier option that is being configured for this product. */
            option_id?: number;
            /**
             * @description The ID of the value matching the option that's being configured.
             *
             *     **Note:*** This must be the ID, not the value.
             */
            value_id?: number;
        };
        /**
         * PricingProductsPostRequestBodyContentApplicationJsonSchemaItemsItems
         * @description Details/configuration for the product to request a price for.
         */
        PricingProductsPostRequestBodyContentApplicationJsonSchemaItemsItems: {
            /** @description The (required) product ID of the item. */
            product_id?: number;
            /**
             * Format: double
             * @description The (optional) variant ID of the item.
             */
            variant_id?: number;
            /** @description The option configuration of the product (optional); might be partially configured for estimates. */
            options?: components["schemas"]["PricingProductsPostRequestBodyContentApplicationJsonSchemaItemsItemsOptionsItems"][];
        };
        /** PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsOptionsItems */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsOptionsItems: {
            /** @description The ID of the variant option or modifier option configured for this price. */
            option_id?: number;
            /** @description The selected value ID for the configured option. */
            value_id?: number;
        };
        /** ReferenceRequestOptionsItems */
        ReferenceRequestOptionsItems: {
            /** @description The ID of the variant option or modifier option configured for this price. */
            option_id?: number;
            /** @description The selected value ID for the configured option. */
            value_id?: number;
        };
        /**
         * ReferenceRequest
         * @description You can use the original details of the request to identify the exact product variant and fetch prices.
         */
        ReferenceRequest: {
            /** @description The (required) product ID of the item. */
            product_id?: number;
            /** @description The (optional) variant ID of the item. */
            variant_id?: number;
            /** @description The optional product option configuration for this generated price. */
            options?: components["schemas"]["ReferenceRequestOptionsItems"][];
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPrice
         * @description The (optional) RRP/retail price configured for this product and used for price comparison and storefront display purposes.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPrice: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsSalePrice
         * @description The merchant-entered sale price for a product overwrites the default price. The `sale_price` is optional.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsSalePrice: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsMinimumAdvertisedPrice
         * @description The minimum advertised price (MAP) you can display on a storefront. A value supplied by the merchant and used for display purposes.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsMinimumAdvertisedPrice: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsSaved
         * @description The amount that merchants save, determined by the difference between `retail_price` and `calculated_price`.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsSaved: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPrice
         * @description The merchant-entered price for a product, which could include or exclude tax. When creating a product, you must define the price, which serves as the default price.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPrice: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsCalculatedPrice
         * @description The shopper price for a product, which includes modifier, option, and option set rules. The `calculated_price` may include or exclude estimates for tax.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsCalculatedPrice: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRangeMinimum
         * @description The price for a product, including estimates for tax.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRangeMinimum: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRangeMaximum
         * @description The price for a product, including estimates for tax.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRangeMaximum: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRange
         * @description The minimum and maximum price that will typically apply to this product. Only used for complex products (products with variants).
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRange: {
            /** @description The price for a product, including estimates for tax. */
            minimum?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRangeMinimum"];
            /** @description The price for a product, including estimates for tax. */
            maximum?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRangeMaximum"];
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRangeMinimum
         * @description The price for a product, including estimates for tax.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRangeMinimum: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRangeMaximum
         * @description The price for a product, including estimates for tax.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRangeMaximum: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /** @description Determines whether the `as_entered` price is inclusive or exclusive of tax, based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRange
         * @description The productʼs variants that will typically apply to this product.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRange: {
            /** @description The price for a product, including estimates for tax. */
            minimum?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRangeMinimum"];
            /** @description The price for a product, including estimates for tax. */
            maximum?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRangeMaximum"];
        };
        /**
         * BulkPricingTierDiscountType
         * @enum {string}
         */
        BulkPricingTierDiscountType: "price" | "percent" | "fixed";
        /** BulkPricingTierTaxDiscountAmountItems */
        BulkPricingTierTaxDiscountAmountItems: {
            /**
             * Format: double
             * @description The price provided by the merchant, as entered in their catalog/price list; may include or exclude tax.
             */
            as_entered?: number;
            /**
             * Format: double
             * @description The estimated tax-inclusive price for this product based on the provided customer group.
             */
            tax_inclusive?: number;
            /**
             * Format: double
             * @description The estimated tax-exclusive price for this product based on the provided customer group.
             */
            tax_exclusive?: number;
            /** @description Determines whether the 'as_entered' price is inclusive or exclusive of tax based on the store's tax jurisdiction. */
            entered_inclusive?: boolean;
        };
        /** BulkPricingTier */
        BulkPricingTier: {
            /** @description The minimum quantity required to trigger this bulk pricing discount. */
            minimum?: number;
            /** @description The maximum quantity (or 0 for unlimited) to trigger this bulk pricing discount. */
            maximum?: number;
            /** Format: double */
            discount_amount?: number;
            discount_type?: components["schemas"]["BulkPricingTierDiscountType"];
            /** @description Formats the `bulk_pricing.discount_amount` into the tax price amounts. */
            tax_discount_amount?: components["schemas"]["BulkPricingTierTaxDiscountAmountItems"][];
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaDataItems
         * @description You can use the original details of the request to identify the exact product variant and fetch prices.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaDataItems: {
            /** @description The (required) product ID of the item. */
            product_id?: number;
            /** @description The (optional) variant ID of the item. */
            variant_id?: number;
            /** @description The optional product option configuration for this generated price. */
            options?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsOptionsItems"][];
            reference_request?: components["schemas"]["ReferenceRequest"];
            /** @description The (optional) RRP/retail price configured for this product and used for price comparison and storefront display purposes. */
            retail_price?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPrice"];
            /** @description The merchant-entered sale price for a product overwrites the default price. The `sale_price` is optional. */
            sale_price?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsSalePrice"];
            /** @description The minimum advertised price (MAP) you can display on a storefront. A value supplied by the merchant and used for display purposes. */
            minimum_advertised_price?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsMinimumAdvertisedPrice"];
            /** @description The amount that merchants save, determined by the difference between `retail_price` and `calculated_price`. */
            saved?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsSaved"];
            /** @description The merchant-entered price for a product, which could include or exclude tax. When creating a product, you must define the price, which serves as the default price. */
            price?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPrice"];
            /** @description The shopper price for a product, which includes modifier, option, and option set rules. The `calculated_price` may include or exclude estimates for tax. */
            calculated_price?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsCalculatedPrice"];
            /** @description The minimum and maximum price that will typically apply to this product. Only used for complex products (products with variants). */
            price_range?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsPriceRange"];
            /** @description The productʼs variants that will typically apply to this product. */
            retail_price_range?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItemsRetailPriceRange"];
            bulk_pricing?: components["schemas"]["BulkPricingTier"][];
        };
        /**
         * PricingProductsPostResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        PricingProductsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /**
         * Products_getPrices_Response_200
         * @description Note that a storeʼs [tax settings](/developer/api-reference/rest/admin/management/tax/tax-settings) may affect the calculations for `tax_inclusive` and `tax_exclusive` prices.
         */
        Products_getPrices_Response_200: {
            data?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description Response metadata. */
            meta?: components["schemas"]["PricingProductsPostResponsesContentApplicationJsonSchemaMeta"];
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
    products_getPrices: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The channel ID that pricing evaluates within. The default BigCommerce storefront is channel 1. */
                    channel_id: number;
                    /** @description The currency code of prices this request returns. */
                    currency_code: string;
                    /** @description An ISO 3166-1 alpha-2 shopper's country code representing a country or special geographic area. */
                    country_code?: string;
                    /** @description The customer group ID that's relevant for any customer group pricing, tax values, etc. */
                    customer_group_id?: number;
                    /** @description The ID of the customer for whom to fetch prices. */
                    customer_id?: number;
                    /** @description The items for which to fetch prices. */
                    items: components["schemas"]["PricingProductsPostRequestBodyContentApplicationJsonSchemaItemsItems"][];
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
                    "application/json": components["schemas"]["Products_getPrices_Response_200"];
                };
            };
        };
    };
}
