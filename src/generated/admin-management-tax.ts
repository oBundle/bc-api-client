// Generated from https://docs.bigcommerce.com/openapi/admin-management-tax.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/tax/customers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Tax Customers
         * @description Retrieves a list of customer tax data.
         */
        get: operations["taxCustomers_getTaxCustomers"];
        /**
         * Update Tax Customers
         * @description Update the tax data associated with one or more customers.
         *     This operation will be additive to any values already associated with the customer, overwriting any existing values.
         */
        put: operations["taxCustomers_updateTaxCustomers"];
        post?: never;
        /**
         * Delete Tax Customers
         * @description Delete tax data that is associated with one or more customers.
         */
        delete: operations["taxCustomers_deleteTaxCustomers"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/tax/properties": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Tax Properties
         * @description Retrieve all tax properties defined in this store.
         */
        get: operations["taxProperties_getTaxProperties"];
        /**
         * Update Tax Properties
         * @description Update one or more tax properties. Only fields specified will be adjusted.
         */
        put: operations["taxProperties_updateTaxProperties"];
        /**
         * Create Tax Properties
         * @description Create one or more tax properties. A **code** and a **display name** must be included when creating tax properties.
         */
        post: operations["taxProperties_createTaxProperties"];
        /**
         * Delete Tax Properties
         * @description Delete one or multiple tax properties. A tax property must have zero usages within product tax properties before you can delete it.
         */
        delete: operations["taxProperties_deleteTaxProperties"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/tax/products/properties": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Product Tax Properties
         * @description Retrieve the tax properties that are associated with one or more products.
         */
        get: operations["productTaxProperties_getProductsTaxProperties"];
        /**
         * Update Product Tax Properties
         * @description Update the tax properties associated with one or more products. This operation will be additive to any tax property values already associated with the product, overwriting any existing tax property values.
         */
        put: operations["productTaxProperties_updateProductTaxProperties"];
        post?: never;
        /**
         * Delete Product Tax Properties
         * @description Delete tax properties that are associated with one or more products.
         */
        delete: operations["productTaxProperties_deleteProductTaxProperties"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/tax/zones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Tax Zones
         * @description Retrieve a selection of tax zones when you provide a list of tax zone IDs. Otherwise, retrieve all tax zones defined on the store.
         */
        get: operations["taxZones_getTaxZones"];
        /**
         * Update Tax Zones
         * @description Update one or more tax zones. Only the tax zone `id` field is required. Fields unspecified by the request will retain their current state.
         */
        put: operations["taxZones_updateTaxZones"];
        /**
         * Create Tax Zones
         * @description Create one or more tax zones.
         *
         *     > #### Note
         *     > You cannot create a default tax zone.
         */
        post: operations["taxZones_createTaxZones"];
        /**
         * Delete Tax Zones
         * @description Delete one or more tax zones. Deleting a tax zone removes all associated tax rates.
         *
         *     > You must specify which zone(s) to delete using the `id:in` query parameter.
         */
        delete: operations["taxZones_deleteTaxZones"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/tax/rates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Tax Rates
         * @description Retrieve a list of tax rates.
         */
        get: operations["taxRates_getTaxRates"];
        /**
         * Update Tax Rates
         * @description Update one or more tax rates. Only the tax rate `id` field is required. Fields unspecified by the request will retain their current state.
         */
        put: operations["taxRates_updateTaxRates"];
        /**
         * Create Tax Rates
         * @description Create one or more tax rates. Tax rates must be associated with a `tax_zone_id`.
         */
        post: operations["taxRates_createTaxRates"];
        /**
         * Delete Tax Rates
         * @description Delete one or more tax rates.
         *
         *     > You must specify which rate(s) to delete using the `id:in` query parameter.
         */
        delete: operations["taxRates_deleteTaxRates"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/tax/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Tax Settings
         * @description Retrieves global-level tax settings.
         */
        get: operations["taxSettings_getTaxSettings"];
        /**
         * Update Tax Settings
         * @description Updates global-level tax settings.
         */
        put: operations["taxSettings_updateTaxSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/tax/zonecheck": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Check Zone for Address
         * @description Check the applicable tax zone for a given address and customer group.
         */
        post: operations["taxZoneCheck_zone-check"];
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
         * TaxCustomerTaxProperties
         * @description A simple key-value pairing.
         *     The tax property must be defined to associate a value.
         *     These values will be sent to the active tax provider during Tax Provider API operations whenever the associated customer is included in the operation.
         */
        TaxCustomerTaxProperties: Record<string, unknown>;
        /**
         * TaxCustomer
         * @description Represents a customer and their associated tax-related attributes.
         */
        TaxCustomer: {
            /** @description A reference to the customer. */
            customer_id: number;
            /**
             * @description A simple key-value pairing.
             *     The tax property must be defined to associate a value.
             *     These values will be sent to the active tax provider during Tax Provider API operations whenever the associated customer is included in the operation.
             */
            tax_properties: components["schemas"]["TaxCustomerTaxProperties"];
        };
        /**
         * MetaOpen
         * @description Response metadata.
         */
        MetaOpen: Record<string, unknown>;
        /** Tax Customers_getTaxCustomers_Response_200 */
        Tax_Customers_getTaxCustomers_Response_200: {
            data?: components["schemas"]["TaxCustomer"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Tax Customers_updateTaxCustomers_Response_200 */
        Tax_Customers_updateTaxCustomers_Response_200: {
            data?: components["schemas"]["TaxCustomer"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * PropertyType
         * @description The type of entity that the tax property can be associated with.
         * @enum {string}
         */
        PropertyType: "PRODUCT" | "CUSTOMER";
        /** Property */
        Property: {
            /** @description An internal identifier used by other operations. */
            id?: number;
            /** @description The unique string programmatically references this unique tax property by the tax provider. Merchants should liaise with their tax provider to explore supported values and functions. */
            code?: string;
            /** @description The human-readable name for this property. This string will be displayed on the Products screen as a field label. */
            display_name?: string;
            /** @description Optional. Additional detail about this tax property may help guide merchants. This string will be displayed on the Products screen as a tooltip associated with the relevant field. */
            description?: string;
            /**
             * Format: date-time
             * @description Datetime.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description Datetime.
             */
            updated_at?: string;
            /** @description The type of entity that the tax property can be associated with. */
            type?: components["schemas"]["PropertyType"];
        };
        /** Tax Properties_getTaxProperties_Response_200 */
        Tax_Properties_getTaxProperties_Response_200: {
            data?: components["schemas"]["Property"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * PropertyPostType
         * @description The type of entity that the tax property can be associated with. Default
         * @enum {string}
         */
        PropertyPostType: "PRODUCT" | "CUSTOMER";
        /** PropertyPOST */
        PropertyPOST: {
            /** @description The unique string programmatically references this unique tax property by the tax provider. Merchants should liaise with their tax provider to explore supported values and functions. */
            code: string;
            /** @description The human-readable name for this property. This string will be displayed on the Products screen as a field label. */
            display_name: string;
            /** @description Additional detail about this tax property may help guide merchants. This string will be displayed on the Products screen as a tooltip associated with the relevant field. */
            description?: string;
            /** @description The type of entity that the tax property can be associated with. Default */
            type: components["schemas"]["PropertyPostType"];
        };
        /** Tax Properties_createTaxProperties_Response_200 */
        Tax_Properties_createTaxProperties_Response_200: {
            data?: components["schemas"]["Property"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** PropertyPUT */
        PropertyPUT: {
            /** @description An internal identifier used by other operations. */
            id: number;
            /** @description The unique string programmatically references this unique tax property by the tax provider. Merchants should liaise with their tax provider to explore supported values and functions. */
            code?: string;
            /** @description The human-readable name for this property. This string will be displayed on the Products screen as a field label. */
            display_name?: string;
            /** @description Optional. Additional detail about this tax property may help guide merchants. This string will be displayed on the Products screen as a tooltip associated with the relevant field. */
            description?: string;
        };
        /** Tax Properties_updateTaxProperties_Response_200 */
        Tax_Properties_updateTaxProperties_Response_200: {
            data?: components["schemas"]["Property"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * ProductTaxPropertyTaxProperties
         * @description A simple key-value pairing. The tax property must be defined to associate a value. These values will be sent to the active tax provider during Tax Provider API operations whenever the associated product is included in the operation.
         */
        ProductTaxPropertyTaxProperties: Record<string, unknown>;
        /**
         * ProductTaxProperty
         * @description A collection of tax property values associated with a product.
         */
        ProductTaxProperty: {
            /** @description A reference to the product that the product tax properties are associated with. */
            product_id: number;
            /** @description A simple key-value pairing. The tax property must be defined to associate a value. These values will be sent to the active tax provider during Tax Provider API operations whenever the associated product is included in the operation. */
            tax_properties: components["schemas"]["ProductTaxPropertyTaxProperties"];
        };
        /** Product Tax Properties_getProductsTaxProperties_Response_200 */
        Product_Tax_Properties_getProductsTaxProperties_Response_200: {
            data?: components["schemas"]["ProductTaxProperty"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Product Tax Properties_updateProductTaxProperties_Response_200 */
        Product_Tax_Properties_updateProductTaxProperties_Response_200: {
            data?: components["schemas"]["ProductTaxProperty"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * TaxZonePriceDisplaySettings
         * @description Settings that describe how a store displays prices to shoppers matched with this tax zone.
         */
        TaxZonePriceDisplaySettings: {
            /** @description Indicates whether to show prices as tax inclusive or tax exclusive to shoppers matched with this tax zone. */
            show_inclusive?: boolean;
            /** @description Indicates whether to show both tax inclusive and tax exclusive prices when viewing product detail; for example, on product pages. This view applies to shoppers matched with this tax zone. */
            show_both_on_detail_view?: boolean;
            /** @description Indicates whether to show both tax inclusive and tax exclusive prices when viewing a list of products; for example, on category and brand pages. This view applies to shoppers matched with this tax zone. */
            show_both_on_list_view?: boolean;
        };
        /** TaxZoneShopperTargetSettingsLocationsItems */
        TaxZoneShopperTargetSettingsLocationsItems: {
            /** @description Two-letter ISO 3166-1 country code */
            country_code?: string;
            /** @description Three-letter ISO 3166-2 subdivision code */
            subdivision_codes?: string[];
            postal_codes?: string[];
        };
        /**
         * TaxZoneShopperTargetSettings
         * @description Settings that describe which shoppers match this tax zone and help determine the most appropriate target for a shopper. You cannot define shopper target settings for the default tax zone because it must accommodate all shoppers who donʼt qualify for any other zone.
         */
        TaxZoneShopperTargetSettings: {
            /** @description A tax zone may target shoppers in one or more locations. */
            locations?: components["schemas"]["TaxZoneShopperTargetSettingsLocationsItems"][];
            /** @description One or more customer groups that a tax zone targets. Empty array if zone applies to all customers. */
            customer_groups?: number[];
        };
        /** Tax_Zone */
        Tax_Zone: {
            /** @description Tax Zone ID. Internal identifier used to get, update, or delete a specific tax zone. */
            id?: number;
            /** @description The human-readable name for this tax zone. The name appears in the store control panel. */
            name?: string;
            /**
             * @description Indicates whether a tax zone is enabled. Tax operations are only for enabled zones.
             * @default true
             */
            enabled?: boolean;
            /** @description Settings that describe how a store displays prices to shoppers matched with this tax zone. */
            price_display_settings?: components["schemas"]["TaxZonePriceDisplaySettings"];
            /** @description Settings that describe which shoppers match this tax zone and help determine the most appropriate target for a shopper. You cannot define shopper target settings for the default tax zone because it must accommodate all shoppers who donʼt qualify for any other zone. */
            shopper_target_settings?: components["schemas"]["TaxZoneShopperTargetSettings"];
        };
        /** Tax Zones_getTaxZones_Response_200 */
        Tax_Zones_getTaxZones_Response_200: {
            data?: components["schemas"]["Tax_Zone"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * TaxZonePostPriceDisplaySettings
         * @description Settings that describe how a store displays prices to shoppers matched with this tax zone.
         */
        TaxZonePostPriceDisplaySettings: {
            /** @description Indicates whether to show prices as tax inclusive or tax exclusive to shoppers matched with this tax zone. */
            show_inclusive: boolean;
            /**
             * @description Indicates whether to show both tax inclusive and tax exclusive prices when viewing product detail; for example, on product pages. This view applies to shoppers matched with this tax zone.
             * @default false
             */
            show_both_on_detail_view?: boolean;
            /**
             * @description Indicates whether to show both tax inclusive and tax exclusive prices when viewing a list of products; for example, on category and brand pages. This view applies to shoppers matched with this tax zone.
             * @default false
             */
            show_both_on_list_view?: boolean;
        };
        /** TaxZonePostShopperTargetSettingsLocationsItems */
        TaxZonePostShopperTargetSettingsLocationsItems: {
            /** @description Two-letter ISO 3166-1 country code */
            country_code?: string;
            /** @description Three-letter ISO 3166-2 subdivision code */
            subdivision_codes?: string[];
            postal_codes?: string[];
        };
        /**
         * TaxZonePostShopperTargetSettings
         * @description Settings that describe which shoppers match this tax zone and help determine the most appropriate target for a shopper.
         */
        TaxZonePostShopperTargetSettings: {
            /** @description A tax zone may target shoppers in one or more locations. */
            locations: components["schemas"]["TaxZonePostShopperTargetSettingsLocationsItems"][];
            /** @description One or more customer groups that a tax zone targets. Empty array if zone applies to all customers. */
            customer_groups?: number[];
        };
        /** Tax_ZonePOST */
        Tax_ZonePOST: {
            /** @description The human-readable name for this tax zone. The name appears in the store control panel. */
            name: string;
            /**
             * @description Indicates whether a tax zone is enabled. Tax operations are only for enabled zones.
             * @default true
             */
            enabled?: boolean;
            /** @description Settings that describe how a store displays prices to shoppers matched with this tax zone. */
            price_display_settings?: components["schemas"]["TaxZonePostPriceDisplaySettings"];
            /** @description Settings that describe which shoppers match this tax zone and help determine the most appropriate target for a shopper. */
            shopper_target_settings?: components["schemas"]["TaxZonePostShopperTargetSettings"];
        };
        /** Tax Zones_createTaxZones_Response_200 */
        Tax_Zones_createTaxZones_Response_200: {
            data?: components["schemas"]["Tax_Zone"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * TaxZonePutPriceDisplaySettings
         * @description Settings that describe how a store displays prices to shoppers matched with this tax zone.
         */
        TaxZonePutPriceDisplaySettings: {
            /** @description Indicates whether to show prices as tax inclusive or tax exclusive to shoppers matched with this tax zone. */
            show_inclusive?: boolean;
            /** @description Indicates whether to show both tax inclusive and tax exclusive prices when viewing product detail; for example, on product pages. This view applies to shoppers matched with this tax zone. */
            show_both_on_detail_view?: boolean;
            /** @description Indicates whether to show both tax inclusive and tax exclusive prices when viewing a list of products; for example, on category and brand pages. This view applies to shoppers matched with this tax zone. */
            show_both_on_list_view?: boolean;
        };
        /** TaxZonePutShopperTargetSettingsLocationsItems */
        TaxZonePutShopperTargetSettingsLocationsItems: {
            /** @description Two-letter ISO 3166-1 country code */
            country_code?: string;
            /** @description Three-letter ISO 3166-2 subdivision code */
            subdivision_codes?: string[];
            postal_codes?: string[];
        };
        /**
         * TaxZonePutShopperTargetSettings
         * @description Settings that describe which shoppers match this tax zone and help determine the most appropriate target for a shopper. You cannot define shopper target settings for the default tax zone because it must accommodate all shoppers who donʼt qualify for any other zone.
         */
        TaxZonePutShopperTargetSettings: {
            /** @description A tax zone may target shoppers in one or more locations. */
            locations?: components["schemas"]["TaxZonePutShopperTargetSettingsLocationsItems"][];
            /** @description One or more customer groups that a tax zone targets. Empty array if zone applies to all customers. */
            customer_groups?: number[];
        };
        /** Tax_ZonePUT */
        Tax_ZonePUT: {
            /** @description Tax Zone ID. Internal identifier used to get, update, or delete a specific tax zone. */
            id: number;
            /** @description The human-readable name for this tax zone. The name appears in the store control panel. */
            name?: string;
            /**
             * @description Indicates whether a tax zone is enabled. Tax operations are only for enabled zones.
             * @default true
             */
            enabled?: boolean;
            /** @description Settings that describe how a store displays prices to shoppers matched with this tax zone. */
            price_display_settings?: components["schemas"]["TaxZonePutPriceDisplaySettings"];
            /** @description Settings that describe which shoppers match this tax zone and help determine the most appropriate target for a shopper. You cannot define shopper target settings for the default tax zone because it must accommodate all shoppers who donʼt qualify for any other zone. */
            shopper_target_settings?: components["schemas"]["TaxZonePutShopperTargetSettings"];
        };
        /** Tax Zones_updateTaxZones_Response_200 */
        Tax_Zones_updateTaxZones_Response_200: {
            data?: components["schemas"]["Tax_Zone"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** TaxRateClassRatesItems */
        TaxRateClassRatesItems: {
            /**
             * Format: double
             * @description The tax rate that you apply to the items in a tax class.
             */
            rate?: number;
            /** @description ID of a tax class. You must associate a tax rate with a tax class. The rate will apply to all the items in this tax class. */
            tax_class_id?: number;
        };
        /** Tax_Rate */
        Tax_Rate: {
            /** @description Tax rates for tax classes. You must assign at least one tax rate for each tax class defined on a store. */
            class_rates?: components["schemas"]["TaxRateClassRatesItems"][];
            /**
             * @description Indicates whether a tax rate is enabled. Tax operations are only for enabled zones.
             * @default true
             */
            enabled?: boolean;
            /** @description Tax Rate ID. Internal identifier to update and delete a specific tax rate. */
            id?: number;
            /** @description The human-readable name for this tax zone. The name appears in the store control panel and may be visible to shoppers, depending on store tax settings. */
            name?: string;
            /**
             * @description Allows for compounding tax rates, common in certain jurisdictions.
             * @default 1
             */
            priority?: number;
            /** @description ID of an associated tax zone. You must associate a tax rate with a tax zone. */
            tax_zone_id?: number;
        };
        /** MetaPaginationLinks */
        MetaPaginationLinks: {
            current?: string;
        };
        /** MetaPagination */
        MetaPagination: {
            total?: number;
            count?: number;
            per_page?: number;
            current_page?: number;
            total_pages?: number;
            links?: components["schemas"]["MetaPaginationLinks"];
        };
        /** Meta */
        Meta: {
            pagination?: components["schemas"]["MetaPagination"];
        };
        /** Tax Rates_getTaxRates_Response_200 */
        Tax_Rates_getTaxRates_Response_200: {
            data?: components["schemas"]["Tax_Rate"][];
            meta?: components["schemas"]["Meta"];
        };
        /** TaxRatePostClassRatesItems */
        TaxRatePostClassRatesItems: {
            /**
             * Format: double
             * @description The tax rate that you apply to the items in a tax class.
             */
            rate: number;
            /** @description ID of a tax class. You must associate a tax rate with a tax class. The rate will apply to all items in this tax class. */
            tax_class_id: number;
        };
        /** Tax_RatePOST */
        Tax_RatePOST: {
            /** @description Tax rates for tax classes. You must assign at least one tax rate for each tax class defined on a store. */
            class_rates: components["schemas"]["TaxRatePostClassRatesItems"][];
            /**
             * @description Indicates whether a tax rate is enabled. Tax operations are only for enabled zones.
             * @default true
             */
            enabled?: boolean;
            /** @description The human-readable name for this tax zone. The name appears in the store control panel and may be visible to shoppers, depending on store tax settings. */
            name: string;
            /**
             * @description Allows for compounding tax rates, common in certain jurisdictions.
             * @default 1
             */
            priority?: number;
            /** @description ID of an associated tax zone. You must associate a tax rate with a tax zone. */
            tax_zone_id: number;
        };
        /** Tax Rates_createTaxRates_Response_200 */
        Tax_Rates_createTaxRates_Response_200: {
            data?: components["schemas"]["Tax_Rate"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** TaxRatePutClassRatesItems */
        TaxRatePutClassRatesItems: {
            /**
             * Format: double
             * @description The tax rate that you apply to the items in a tax class.
             */
            rate?: number;
            /** @description ID of a tax class. You must associate a tax rate with a tax class. The rate will apply to all the items in this tax class. */
            tax_class_id?: number;
        };
        /** Tax_RatePUT */
        Tax_RatePUT: {
            /** @description Tax rates for tax classes. You must assign at least one tax rate for each tax class defined on a store. */
            class_rates?: components["schemas"]["TaxRatePutClassRatesItems"][];
            /**
             * @description Indicates whether a tax rate is enabled. Tax operations are only for enabled zones.
             * @default true
             */
            enabled?: boolean;
            /** @description Tax Rate ID. Internal identifier to update and delete a specific tax rate. */
            id: number;
            /** @description The human-readable name for this tax zone. The name appears in the store control panel and may be visible to shoppers, depending on store tax settings. */
            name?: string;
            /**
             * @description Allows for compounding tax rates, common in certain jurisdictions.
             * @default 1
             */
            priority?: number;
            /** @description ID of an associated tax zone. You must associate a tax rate with a tax zone. */
            tax_zone_id?: number;
        };
        /** Tax Rates_updateTaxRates_Response_200 */
        Tax_Rates_updateTaxRates_Response_200: {
            data?: components["schemas"]["Tax_Rate"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * TaxSettingsPriceDisplaySettingsControlPanelPriceDisplayStrategy
         * @description Whether to show prices as tax inclusive or tax exclusive in the BigCommerce control panel, or use the order's tax zone for price display.
         * @enum {string}
         */
        TaxSettingsPriceDisplaySettingsControlPanelPriceDisplayStrategy: "ZONE" | "INCLUSIVE" | "EXCLUSIVE";
        /**
         * TaxSettingsPriceDisplaySettingsInvoicePriceDisplayStrategy
         * @description Whether to show prices as tax inclusive or tax exclusive across all invoices, or use the shopperʼs tax zone for price display on invoices.
         * @default ZONE
         * @enum {string}
         */
        TaxSettingsPriceDisplaySettingsInvoicePriceDisplayStrategy: "ZONE" | "INCLUSIVE" | "EXCLUSIVE";
        /**
         * TaxSettingsPriceDisplaySettings
         * @description Settings that describe how prices display at the global level.
         */
        TaxSettingsPriceDisplaySettings: {
            /** @description Whether to show prices as tax inclusive or tax exclusive in the BigCommerce control panel, or use the order's tax zone for price display. */
            control_panel_price_display_strategy?: components["schemas"]["TaxSettingsPriceDisplaySettingsControlPanelPriceDisplayStrategy"];
            /**
             * @description Whether to show prices as tax inclusive or tax exclusive across all invoices, or use the shopperʼs tax zone for price display on invoices.
             * @default ZONE
             */
            invoice_price_display_strategy?: components["schemas"]["TaxSettingsPriceDisplaySettingsInvoicePriceDisplayStrategy"];
        };
        /**
         * TaxSettingsFallbackStrategy
         * @description Describes the fallback behavior that applies when a tax provider produces an error. A merchant may decide to use a flat 10% fallback tax rate, their basic tax settings, or to block the transaction until they achieve a successful result.
         * @default FIXED
         * @enum {string}
         */
        TaxSettingsFallbackStrategy: "FIXED" | "BASIC" | "DISABLE";
        /**
         * TaxSettingsDocumentSubmissionStrategy
         * @description This setting determines whether BigCommerce submits tax documents to third-party tax providers when orders are created or when payments are captured online.
         * @default ON_PAYMENT_CAPTURE
         * @enum {string}
         */
        TaxSettingsDocumentSubmissionStrategy: "ON_PAYMENT_CAPTURE" | "ON_ORDER_CREATION";
        /**
         * TaxSettingsRoundingStrategy
         * @description This setting affects the rounding behavior of tax amounts calculated by the basic tax provider. The NO_ROUNDING option offers a high accuracy total tax amount for orders. The RATE_RESULT_ROUNDING option means every resulting tax rate amount has been rounded based on the active currency's precision settings. The UNIT_LEVEL_ROUNDING option means we calculate the rounded amount per unit, and then multiply this amount by the line item quantity. Note that tax is always calculated on the line item amount after discounts.
         * @default RATE_RESULT_ROUNDING
         * @enum {string}
         */
        TaxSettingsRoundingStrategy: "NO_ROUNDING" | "RATE_RESULT_ROUNDING" | "UNIT_LEVEL_ROUNDING";
        /** Tax_Settings */
        Tax_Settings: {
            /** @description Whether prices entered on this store include a tax component or not. */
            tax_entered_with_prices?: boolean;
            /** @description Settings that describe how prices display at the global level. */
            price_display_settings?: components["schemas"]["TaxSettingsPriceDisplaySettings"];
            /**
             * @description Describes the fallback behavior that applies when a tax provider produces an error. A merchant may decide to use a flat 10% fallback tax rate, their basic tax settings, or to block the transaction until they achieve a successful result.
             * @default FIXED
             */
            fallback_strategy?: components["schemas"]["TaxSettingsFallbackStrategy"];
            /**
             * @description This setting applies only if a merchant enters tax-inclusive prices. When enabled, the store subtracts the itemʼs store tax rate before calculating tax using the shopperʼs tax zone. The tax-exclusive amount will be the same across all tax zones. When disabled, the tax-inclusive price remains the same across all tax zones; only the tax amount will vary based on the shopperʼs location. The tax-exclusive amount may vary among tax zones. These calculations are relevant for tax pricing and tax quotations that use basic tax.
             * @default true
             */
            should_subtract_store_tax?: boolean;
            /**
             * @description This setting determines which tax zone a store uses to estimate tax for guest shoppers. When enabled, the store identifies a country-level tax zone based on the geolocation of a guest shopper. The store then applies the corresponding tax zone to estimate taxes. When disabled, the store identifies the zone using the provided `guest_shopper_tax_zone_id` field instead. Only the tax zones you configure can be matched to the guest shopper's geolocation.
             * @default false
             */
            should_use_geolocation_to_determine_guest_shopper_tax_zone?: boolean;
            /**
             * @description ID for the tax zone a store uses when estimating tax for guest shoppers. The store uses this zone if you disable `should_use_geolocation_to_determine_guest_shopper_tax_zone`. The store also uses this zone if there is no matching country-level tax zone for the geolocation.
             * @default 1
             */
            guest_shopper_tax_zone_id?: number;
            /**
             * @description ID for the tax zone a store uses when subtracting store tax. This setting applies only if a merchant enters tax-inclusive prices and subtracts store tax before tax calculation.
             * @default 1
             */
            store_tax_zone_id?: number;
            /**
             * @description This setting determines whether BigCommerce submits tax documents to third-party tax providers when orders are created or when payments are captured online.
             * @default ON_PAYMENT_CAPTURE
             */
            document_submission_strategy?: components["schemas"]["TaxSettingsDocumentSubmissionStrategy"];
            /**
             * @description This setting affects the rounding behavior of tax amounts calculated by the basic tax provider. The NO_ROUNDING option offers a high accuracy total tax amount for orders. The RATE_RESULT_ROUNDING option means every resulting tax rate amount has been rounded based on the active currency's precision settings. The UNIT_LEVEL_ROUNDING option means we calculate the rounded amount per unit, and then multiply this amount by the line item quantity. Note that tax is always calculated on the line item amount after discounts.
             * @default RATE_RESULT_ROUNDING
             */
            rounding_strategy?: components["schemas"]["TaxSettingsRoundingStrategy"];
        };
        /** Tax Settings_getTaxSettings_Response_200 */
        Tax_Settings_getTaxSettings_Response_200: {
            data?: components["schemas"]["Tax_Settings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Tax Settings_updateTaxSettings_Response_200 */
        Tax_Settings_updateTaxSettings_Response_200: {
            data?: components["schemas"]["Tax_Settings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** ZoneCheck */
        ZoneCheck: {
            /** @description Two-letter ISO 3166-1 country code. */
            country_code: string;
            /** @description ISO 3166-2 subdivision code, up to three alphanumeric characters. */
            subdivision_code?: string;
            /** @description Postal code. */
            postal_code?: string;
            /** @description Customer Group ID to which the customer is belongs. */
            customer_group_id?: number;
        };
        /** TaxZone */
        TaxZone: {
            /** @description Tax Zone ID. Internal identifier used to get, update, or delete a specific tax zone. */
            id?: number;
            /** @description The human-readable name for this tax zone. The name displays on the merchant's control panel. */
            name?: string;
            /**
             * @description Indicates whether a tax zone is enabled. Tax operations are only for enabled zones.
             * @default true
             */
            enabled?: boolean;
            /** @description Settings that describe how a store displays prices to shoppers matched with this tax zone. */
            price_display_settings?: components["schemas"]["TaxZonePriceDisplaySettings"];
            /** @description Settings that describe which shoppers match this tax zone and help determine the most appropriate target for a shopper. You cannot define shopper target settings for the default tax zone because it must accommodate all shoppers who donʼt qualify for any other zone. */
            shopper_target_settings?: components["schemas"]["TaxZoneShopperTargetSettings"];
        };
        /** Tax Zone Check_zone-check_Response_200 */
        "Tax_Zone_Check_zone-check_Response_200": {
            data?: components["schemas"]["TaxZone"][];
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
    taxCustomers_getTaxCustomers: {
        parameters: {
            query: {
                /** @description ID of customer. To target multiple customers, provide a comma-separated list of IDs such as `12,34,56`. */
                "customer_id:in": number[];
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
                    "application/json": components["schemas"]["Tax_Customers_getTaxCustomers_Response_200"];
                };
            };
            /** @description Request parameters invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxCustomers_updateTaxCustomers: {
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
                "application/json": components["schemas"]["TaxCustomer"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Customers_updateTaxCustomers_Response_200"];
                };
            };
            /** @description The request body does not meet specifications. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxCustomers_deleteTaxCustomers: {
        parameters: {
            query?: {
                /** @description ID of customer. To target multiple customers, provide a comma-separated list of IDs such as `12,34,56`. */
                "customer_id:in"?: number[];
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
            /** @description Request parameters invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxProperties_getTaxProperties: {
        parameters: {
            query?: {
                /** @description ID of tax property. To target multiple tax properties, provide a comma-separated list of IDs such as `12,34,56`. */
                "id:in"?: number[];
                /** @description Filter result by the type of tax property. To target multiple types, provide a comma-separated list of types such as `customer,product`. */
                "type:in"?: string[];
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
                    "application/json": components["schemas"]["Tax_Properties_getTaxProperties_Response_200"];
                };
            };
            /** @description Request parameters invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxProperties_updateTaxProperties: {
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
                "application/json": components["schemas"]["PropertyPUT"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Properties_updateTaxProperties_Response_200"];
                };
            };
            /** @description The request body does not meet specifications. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxProperties_createTaxProperties: {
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
                "application/json": components["schemas"]["PropertyPOST"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Properties_createTaxProperties_Response_200"];
                };
            };
            /** @description The request body does not meet specifications. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxProperties_deleteTaxProperties: {
        parameters: {
            query: {
                /** @description ID of tax property. To target multiple tax properties, provide a comma-separated list of IDs such as `12,34,56`. */
                "id:in": number[];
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
            /** @description Request parameters invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Tax Property is in use and cannot be deleted. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    productTaxProperties_getProductsTaxProperties: {
        parameters: {
            query: {
                /** @description ID of product. To target multiple products, provide a comma-separated list of IDs such as `12,34,56`. */
                "product_id:in": number[];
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
                    "application/json": components["schemas"]["Product_Tax_Properties_getProductsTaxProperties_Response_200"];
                };
            };
            /** @description Request parameters invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    productTaxProperties_updateProductTaxProperties: {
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
                "application/json": components["schemas"]["ProductTaxProperty"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product_Tax_Properties_updateProductTaxProperties_Response_200"];
                };
            };
            /** @description The request body does not meet specifications. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    productTaxProperties_deleteProductTaxProperties: {
        parameters: {
            query: {
                /** @description ID of product. To target multiple products, provide a comma-separated list of IDs such as `12,34,56`. */
                "product_id:in": number[];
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
            /** @description Request parameters invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    taxZones_getTaxZones: {
        parameters: {
            query?: {
                /** @description Filter by tax zone `id`. Use a comma-separated CSV string of IDs for multiple tax zones. For example, `5` or `12,34,56`. */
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
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Zones_getTaxZones_Response_200"];
                };
            };
        };
    };
    taxZones_updateTaxZones: {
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
                "application/json": components["schemas"]["Tax_ZonePUT"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Zones_updateTaxZones_Response_200"];
                };
            };
        };
    };
    taxZones_createTaxZones: {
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
                "application/json": components["schemas"]["Tax_ZonePOST"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Zones_createTaxZones_Response_200"];
                };
            };
        };
    };
    taxZones_deleteTaxZones: {
        parameters: {
            query?: {
                /** @description Filter by tax zone `id`. Use a comma-separated CSV string of IDs for multiple tax zones. For example, `5` or `12,34,56`. */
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
    taxRates_getTaxRates: {
        parameters: {
            query?: {
                /** @description Filter by tax rate `id`. Use a comma-separated CSV string of IDs for multiple tax rates. For example, `5` or `12,34,56`. */
                "id:in"?: number[];
                /** @description Filter by tax zone `id`. Use a comma-separated CSV string of IDs for multiple tax zones. For example, `5` or `12,34,56`. */
                "tax_zone_id:in"?: number[];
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
                    "application/json": components["schemas"]["Tax_Rates_getTaxRates_Response_200"];
                };
            };
        };
    };
    taxRates_updateTaxRates: {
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
                "application/json": components["schemas"]["Tax_RatePUT"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Rates_updateTaxRates_Response_200"];
                };
            };
        };
    };
    taxRates_createTaxRates: {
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
                "application/json": components["schemas"]["Tax_RatePOST"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Rates_createTaxRates_Response_200"];
                };
            };
        };
    };
    taxRates_deleteTaxRates: {
        parameters: {
            query?: {
                /** @description Filter by tax rate `id`. Use a comma-separated CSV string of IDs for multiple tax rates. For example, `5` or `12,34,56`. */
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
    taxSettings_getTaxSettings: {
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
                    "application/json": components["schemas"]["Tax_Settings_getTaxSettings_Response_200"];
                };
            };
        };
    };
    taxSettings_updateTaxSettings: {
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
                "application/json": components["schemas"]["Tax_Settings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Settings_updateTaxSettings_Response_200"];
                };
            };
            /** @description The request body does not meet the specification. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    "taxZoneCheck_zone-check": {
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
                "application/json": components["schemas"]["ZoneCheck"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tax_Zone_Check_zone-check_Response_200"];
                };
            };
            /** @description The request body does not meet specifications. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
}
