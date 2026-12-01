// Generated from https://docs.bigcommerce.com/openapi/admin-management-settings.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/settings/analytics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Web Analytics Providers
         * @description Returns a list of web analytics providers.
         */
        get: operations["analytics_getAnalyticsProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/analytics/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Web Analytics Provider
         * @description Returns a single web analytics provider data for a default channel.
         */
        get: operations["analytics_getAnalyticsProvider"];
        /**
         * Update Web Analytics Provider
         * @description Updates a single web analytics provider data for a default channel.
         */
        put: operations["analytics_updateAnalyticsProvider"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Catalog Settings
         * @description Returns catalog settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["catalog_getSettingsCatalog"];
        /**
         * Update Catalog Settings
         * @description Updates catalog settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["catalog_updateSettingsCatalog"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/email-statuses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Transactional Email Settings
         * @description Get global transactional email settings or channel specific overrides by `channel_id`.
         */
        get: operations["emailStatuses_getSettingsEmailStatuses"];
        /**
         * Update Transactional Email Settings
         * @description Update global transactional email settings or create channel specific overrides by `channel_id`.
         */
        put: operations["emailStatuses_updateSettingsEmailStatuses"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/favicon/image": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Favicon Image
         * @description Uploads an image file to use as the storefront favicon. Supported MIME types include GIF, JPEG, and PNG.
         *
         *       - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *       - The uploaded image can be up to 10 MB. Larger files result in an error.
         */
        post: operations["faviconImage_createSettingsFaviconImage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/inventory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Inventory Settings
         * @description Get Inventory Settings
         */
        get: operations["inventory_getSettingsInventory"];
        /**
         * Update Inventory Settings
         * @description Update inventory settings
         */
        put: operations["inventory_updateSettingsInventory"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/inventory/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Inventory Notifications Settings
         * @description Returns inventory notification settings.
         *     * `channel_id` can be used as a query parameter to get inventory notification settings per channel. If omitted, you will interact with the global settings only.
         */
        get: operations["inventoryNotifications_getSettingsInventoryNotifications"];
        /**
         * Update Inventory Notifications Settings
         * @description Updates inventory notification settings.
         *     * `channel_id` can be used as a query parameter to get inventory notification settings per channel. If omitted, you will interact with the global settings only.
         *     * Supplying `null` settings values per channel will delete overrides per given channel and values will be inherited from global level.
         *     * Partial updates are not supported within the given endpoint. In order to delete overrides per channel, `null` should be supplied for all the settings within the given endpoint.
         */
        put: operations["inventoryNotifications_updateSettingsInventoryNotifications"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/logo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Store Logo Settings
         * @description Returns store logo settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["logo_getSettingsLogo"];
        /**
         * Update Store Logo Settings
         * @description Updates the logo type and logo text for a textual logo. To upload new images, use the dedicated image POST endpoints.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["logo_updateSettingsLogo"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/logo/image": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Logo Image
         * @description Uploads an image file to use as the storefront logo. Supported MIME types include GIF, JPEG, and PNG.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         */
        post: operations["logoImage_createSettingsLogoImage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/search/filters": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Enabled Filters
         * @description Returns a list of enabled default [Product Filtering](https://support.bigcommerce.com/s/article/Product-Filtering-Settings) filters. These filters will be used if a store does not have contextual overrides.
         */
        get: operations["searchFilters_getSettingsEnabledSearchFilters"];
        /**
         * Update Enabled Filters
         * @description Updates enabled default [Product Filtering](https://support.bigcommerce.com/s/article/Product-Filtering-Settings) filters.
         */
        put: operations["searchFilters_updateSettingsEnabledSearchFilters"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/search/filters/available": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Available Filters
         * @description Returns a list of filters available to power [Product Filtering](https://support.bigcommerce.com/s/article/Product-Filtering-Settings).
         */
        get: operations["searchFilters_getSettingsAvailableFilters"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/search/filters/contexts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Contextual Filters
         * @description Returns a list of contextual filters enabled for a particular channel or category.
         *
         *     **Usage Notes**
         *
         *     Contextual filters allow you to configure the enabled filters per channel or category, so that shoppers can filter by the most relevant criteria.
         *
         *     The order of the returned filters will match the sort order of the filters on the storefront.
         */
        get: operations["searchFilters_getSettingsFiltersContexts"];
        /**
         * Upsert Contextual Filters
         * @description Upserts contextual filters for a particular channel or category.
         *
         *     **Usage Notes**
         *
         *     Contextual filters allow you to configure the enabled filters per channel or category, so that shoppers can filter by the most relevant criteria.
         *
         *     You can change the order of the filters on the live site by changing the order of the filters you send.
         */
        put: operations["searchFilters_upsertSettingsFiltersContexts"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/store/locale": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Locale Settings
         * @description Returns global locale settings.
         *
         *     For stores with Catalyst channels, the `shopper_language_selection_method` field is deprecated. Using this endpoint on those stores will return a warning about the deprecation. For additional information, refer to [Locale Configuration](/developer/docs/admin/store-configuration/settings/locales-configuration).
         */
        get: operations["storeLocale_getSettingsLocale"];
        /**
         * Update Locale Settings
         * @description Updates global locale settings.
         *
         *     For stores with Catalyst channels, the `shopper_language_selection_method` field is deprecated. Using this endpoint on those stores will return a warning about the deprecation. For additional information, refer to [Locale Configuration](/developer/docs/admin/store-configuration/settings/locales-configuration).
         */
        put: operations["storeLocale_updateSettingsLocale"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/store/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Store Profile Settings
         * @description Returns store profile settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storeProfile_getSettingsStoreProfile"];
        /**
         * Update Store Profile Settings
         * @description Updates store profile settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["storeProfile_updateSettingsStoreProfile"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/storefront/category": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Storefront Category Settings
         * @description Returns category settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storefrontCategory_getSettingsStorefrontCategory"];
        /**
         * Update Storefront Category Settings
         * @description Updates category settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["storefrontCategory_updateSettingsStorefrontCategory"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/storefront/product": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Storefront Product Settings
         * @description Returns product settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storefrontProduct_getSettingsStorefrontProduct"];
        /**
         * Update Storefront Product Settings
         * @description Updates product settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["storefrontProduct_updateSettingsStorefrontProduct"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/storefront/robotstxt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Robots.txt Settings
         * @description Returns Robots.txt settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storefrontRobotstxt_getSettingsRobotsTxt"];
        /**
         * Update Robots.txt Settings
         * @description Updates Robots.txt settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["storefrontRobotstxt_updateSettingsRobotsTxt"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/storefront/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Storefront Search Settings
         * @description Returns search settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storefrontSearch_getSettingsStorefrontSearch"];
        /**
         * Update Storefront Search Settings
         * @description Updates search settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["storefrontSearch_updateSettingsStorefrontSearch"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/storefront/security": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Storefront Security Settings
         * @description Returns security settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storefrontSecurity_getSettingsStorefrontSecurity"];
        /**
         * Update Storefront Security Settings
         * @description Updates security settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["storefrontSecurity_updateSettingsStorefrontSecurity"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/storefront/seo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Storefront SEO Settings
         * @description Returns SEO settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storefrontSeo_getSettingsStorefrontSeo"];
        /**
         * Update Storefront SEO Settings
         * @description Updates SEO settings.
         *
         *      - You can use `channel_id` as a query parameter to update channel-specific settings. If omitted, you will only interact with the global settings.
         *
         *      - You can use `channel_id` in the request body of a headless channel of this endpoint to control the `www_redirect` settings for the headless channel's unique checkout URL.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from a global level.
         */
        put: operations["storefrontSeo_updateSettingsStorefrontSeo"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/storefront/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Storefront Status
         * @description Returns storefront status-related settings.
         *
         *      - Channel ID can be used as a query parameter for getting channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested and values are inherited from global level.
         */
        get: operations["storefrontStatus_getSettingsStorefrontStatus"];
        /**
         * Update Storefront Status
         * @description Updates storefront status-related settings.
         *
         *      - Channel ID can be used as a query parameter for updating channel-specific settings. If omitted, you will interact with the global settings only.
         *
         *      - `null` should be supplied to delete overrides per given channel and to inherit values from global level. Partial updates are not supported and all settings should be supplied with `null` value in order to delete overrides per channel.
         */
        put: operations["storefrontStatus_updateSettingsStorefrontStatus"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/settings/store/units-of-measurement": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Units of Measurement Settings
         * @description Get settings for [units of measurements](https://support.bigcommerce.com/s/article/Store-Settings?language=en_US#physical).
         */
        get: operations["unitsOfMeasurement_getSettingsMeasurementUnits"];
        /**
         * Update Units of Measurement Settings
         * @description Update settings for [units of measurements](https://support.bigcommerce.com/s/article/Store-Settings?language=en_US#physical).
         *
         *     The endpoint does not support partial updates. Provide all fields to update global or channel-level settings.
         *
         *     Create channel-level settings, or overrides for a channel, using the `channel_id`  query parameter.
         *
         *     To delete overrides for a channel, supply `null` as a value for all fields. A channel then inherits global values.
         *
         *     The endpoint does not support 'null' as a value for global-level settings.
         */
        put: operations["unitsOfMeasurement_updateSettingsMeasurementUnits"];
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
        /** AnalyticsProvider */
        AnalyticsProvider: {
            /** @description Web Analytics Provider ID. */
            id?: number;
            /** @description Channels ID */
            channel_id?: number;
            /** @description Web Analytics Provider title. */
            name?: string;
            /** @description Web Analytics Provider code. */
            code?: string;
            /** @description Flag indicates if Web Analytics Provider is enabled or not. */
            enabled?: boolean;
            data_tag_enabled?: boolean;
            /** Format: double */
            version?: number;
            api_secret?: string;
        };
        /** AnalyticsProviders */
        AnalyticsProviders: components["schemas"]["AnalyticsProvider"][];
        /**
         * MetaOpen
         * @description Response metadata.
         */
        MetaOpen: Record<string, unknown>;
        /** Analytics_getAnalyticsProviders_Response_200 */
        Analytics_getAnalyticsProviders_Response_200: {
            data?: components["schemas"]["AnalyticsProviders"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * Error
         * @description A standard error object.
         */
        Error: {
            code: string;
            message?: string;
        };
        /** ErrorResponse400 */
        ErrorResponse400: {
            schema?: components["schemas"]["Error"];
        };
        /** ErrorResponse404 */
        ErrorResponse404: {
            schema?: components["schemas"]["Error"];
        };
        /** ErrorResponse409 */
        ErrorResponse409: {
            schema?: components["schemas"]["Error"];
        };
        /** ErrorResponse422 */
        ErrorResponse422: {
            schema?: components["schemas"]["Error"];
        };
        /** CatalogSettings */
        CatalogSettings: {
            auto_approve_reviews?: boolean;
            enable_product_comparisons?: boolean;
        };
        /** Catalog_getSettingsCatalog_Response_200 */
        Catalog_getSettingsCatalog_Response_200: {
            data?: components["schemas"]["CatalogSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Catalog_updateSettingsCatalog_Response_200 */
        Catalog_updateSettingsCatalog_Response_200: {
            data?: components["schemas"]["CatalogSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** EnabledTransactionalEmails */
        EnabledTransactionalEmails: {
            abandoned_cart_email?: boolean;
            account_details_changed_email?: boolean;
            combined_order_status_email?: boolean;
            create_account_email?: boolean;
            create_guest_account_email?: boolean;
            gift_certificate_email?: boolean;
            invoice_email?: boolean;
            order_message_notification_email?: boolean;
            product_review_email?: boolean;
            return_confirmation_email?: boolean;
            return_statuschange_email?: boolean;
        };
        /** Email Statuses_getSettingsEmailStatuses_Response_200 */
        Email_Statuses_getSettingsEmailStatuses_Response_200: {
            data?: components["schemas"]["EnabledTransactionalEmails"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Email Statuses_updateSettingsEmailStatuses_Response_200 */
        Email_Statuses_updateSettingsEmailStatuses_Response_200: {
            data?: components["schemas"]["EnabledTransactionalEmails"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * InventorySettingsProductOutOfStockBehavior
         * @description Describes storefront behavior when product is out of stock.
         * @enum {string}
         */
        InventorySettingsProductOutOfStockBehavior: "do_nothing" | "hide_product" | "hide_product_and_accessible" | "hide_product_and_redirect";
        /**
         * InventorySettingsOptionOutOfStockBehavior
         * @description Describes storefront behavior when variant is out of stock.
         * @enum {string}
         */
        InventorySettingsOptionOutOfStockBehavior: "do_nothing" | "hide_option" | "label_option";
        /**
         * InventorySettingsUpdateStockBehavior
         * @description Describes when stock levels are updated.
         *
         *     Global settings apply when inventory changes through a [manual order](https://support.bigcommerce.com/s/article/Creating-a-Manual-Order?language=en_US). Settings for a channel apply when inventory changes through an order in a channel. These settings affect webhooks that trigger from order-related events, including [product](/developer/docs/integrations/webhooks/event-reference#products), [SKU](/developer/docs/integrations/webhooks/event-reference#skus), and [inventory](/developer/docs/integrations/webhooks/event-reference/inventory-and-location-events#inventory) webhooks.
         * @enum {string}
         */
        InventorySettingsUpdateStockBehavior: "order_placed" | "order_completed_or_shipped";
        /**
         * InventorySettingsStockLevelDisplay
         * @description Describes whether a storefront displays stock levels.
         * @enum {string}
         */
        InventorySettingsStockLevelDisplay: "dont_show" | "show" | "show_when_low";
        /** InventorySettings */
        InventorySettings: {
            /** @description Describes storefront behavior when product is out of stock. */
            product_out_of_stock_behavior?: components["schemas"]["InventorySettingsProductOutOfStockBehavior"];
            /** @description Describes storefront behavior when variant is out of stock. */
            option_out_of_stock_behavior?: components["schemas"]["InventorySettingsOptionOutOfStockBehavior"];
            /**
             * @description Describes when stock levels are updated.
             *
             *     Global settings apply when inventory changes through a [manual order](https://support.bigcommerce.com/s/article/Creating-a-Manual-Order?language=en_US). Settings for a channel apply when inventory changes through an order in a channel. These settings affect webhooks that trigger from order-related events, including [product](/developer/docs/integrations/webhooks/event-reference#products), [SKU](/developer/docs/integrations/webhooks/event-reference#skus), and [inventory](/developer/docs/integrations/webhooks/event-reference/inventory-and-location-events#inventory) webhooks.
             */
            update_stock_behavior?: components["schemas"]["InventorySettingsUpdateStockBehavior"];
            /**
             * @description Describes whether stock levels automatically adjust when you edit an order.
             *
             *     Global settings apply when inventory changes through a [manual order](https://support.bigcommerce.com/s/article/Creating-a-Manual-Order?language=en_US). Settings for a channel apply when inventory changes through an order in a channel. These settings affect webhooks that trigger from order-related events, including [product](/developer/docs/integrations/webhooks/event-reference#products), [SKU](/developer/docs/integrations/webhooks/event-reference#skus), and [inventory](/developer/docs/integrations/webhooks/event-reference/inventory-and-location-events#inventory) webhooks.
             */
            edit_order_stock_adjustment?: boolean;
            /**
             * @description Describes whether stock levels automatically adjust when you refund or cancel an order.
             *
             *     Global settings apply when inventory changes through a [manual order](https://support.bigcommerce.com/s/article/Creating-a-Manual-Order?language=en_US). Settings for a channel apply when inventory changes through an order in a channel. These settings affect webhooks that trigger from order-related events, including [product](/developer/docs/integrations/webhooks/event-reference#products), [SKU](/developer/docs/integrations/webhooks/event-reference#skus), and [inventory](/developer/docs/integrations/webhooks/event-reference/inventory-and-location-events#inventory) webhooks.
             */
            refund_order_stock_adjustment?: boolean;
            /** @description Describes whether a storefront displays stock levels. */
            stock_level_display?: components["schemas"]["InventorySettingsStockLevelDisplay"];
            /** @description Out of stock message displayed to shoppers. */
            default_out_of_stock_message?: string;
            /** @description Describes whether an option is hidden in product filtering. Applies when `option_out_of_stock_behavior` is set to `label_option`. */
            hide_in_product_filtering?: boolean;
            /**
             * @description Describes whether pre-order stock levels are shown.
             * @default false
             */
            show_pre_order_stock_levels?: boolean;
            /**
             * @description Describes whether out-of-stock messages are shown on product listing pages.
             * @default false
             */
            show_out_of_stock_message?: boolean;
            /**
             * @description Shows the quantity of an item that will be backordered, on the product detail page and in cart line items.
             *
             *     Backorder display settings are omitted from the response entirely when the store's backorder feature is not enabled. See [Backorders](/developer/docs/admin/catalog-and-inventory/backorders).
             * @default false
             */
            show_quantity_on_backorder?: boolean;
            /**
             * @description Shows the quantity of an item that is ready to ship, in cart line items.
             * @default false
             */
            show_quantity_on_hand?: boolean;
            /**
             * @description Shows the per-variant backorder message on the product detail page, cart, and product cards.
             * @default false
             */
            show_backorder_message?: boolean;
            /**
             * @description Shows the availability prompt next to the stock level on the product detail page.
             * @default false
             */
            show_backorder_availability_prompt?: boolean;
            /**
             * @description Text of the availability prompt shown on the product detail page. Only shown when `show_backorder_availability_prompt` is `true`.
             * @default More available for backorder
             */
            backorder_availability_prompt?: string;
            /**
             * @description Shows the shipping expectation message in cart totals when any item in the cart is backordered.
             * @default false
             */
            show_default_shipping_expectation_prompt?: boolean;
            /**
             * @description Text of the shipping expectation message shown in cart totals. Only shown when `show_default_shipping_expectation_prompt` is `true`.
             * @default We ship available items right away, and backordered items as soon as they're in stock
             */
            default_shipping_expectation_prompt?: string;
        };
        /** Inventory_getSettingsInventory_Response_200 */
        Inventory_getSettingsInventory_Response_200: {
            data?: components["schemas"]["InventorySettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** DetailedErrors */
        DetailedErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: components["schemas"]["DetailedErrors"];
        };
        /** Inventory_updateSettingsInventory_Response_200 */
        Inventory_updateSettingsInventory_Response_200: {
            data?: components["schemas"]["InventorySettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** InventoryNotificationsSettings */
        InventoryNotificationsSettings: {
            low_stock_notification_address?: string[];
            out_of_stock_notification_address?: string[];
        };
        /** Inventory Notifications_getSettingsInventoryNotifications_Response_200 */
        Inventory_Notifications_getSettingsInventoryNotifications_Response_200: {
            data?: components["schemas"]["InventoryNotificationsSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * Inventory Notifications_updateSettingsInventoryNotifications_Response_200
         * @description Empty response body
         */
        Inventory_Notifications_updateSettingsInventoryNotifications_Response_200: Record<string, unknown>;
        /**
         * LogoSettingsType
         * @enum {string}
         */
        LogoSettingsType: "image" | "text";
        /** LogoSettings */
        LogoSettings: {
            favicon_url?: string;
            logo_image_url?: string;
            logo_text?: string;
            type?: components["schemas"]["LogoSettingsType"];
        };
        /** Logo_getSettingsLogo_Response_200 */
        Logo_getSettingsLogo_Response_200: {
            data?: components["schemas"]["LogoSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * LogoSettingsUpdateType
         * @enum {string}
         */
        LogoSettingsUpdateType: "image" | "text";
        /** LogoSettingsUpdate */
        LogoSettingsUpdate: {
            logo_text?: string;
            type?: components["schemas"]["LogoSettingsUpdateType"];
            /** @description URL of the logo image; send the current one to keep it. */
            logo_image_url: string;
            /** @description URL of the favicon; send the current one to keep it. */
            favicon_url: string;
        };
        /** Logo_updateSettingsLogo_Response_200 */
        Logo_updateSettingsLogo_Response_200: {
            data?: components["schemas"]["LogoSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * EnabledProductFilterItemsToShow
         * @enum {string}
         */
        EnabledProductFilterItemsToShow: "5" | "10" | "15";
        /**
         * EnabledProductFilterSortBy
         * @enum {string}
         */
        EnabledProductFilterSortBy: "alpha" | "option_values" | "item_count";
        /**
         * EnabledProductFilterType
         * @enum {string}
         */
        EnabledProductFilterType: "product";
        /**
         * EnabledProductFilter
         * @description A filter that uses product options and custom field data.
         */
        EnabledProductFilter: {
            collapsed_by_default?: boolean;
            display_name?: string;
            display_product_count?: boolean;
            /** @description The ID of the filter. */
            id?: string;
            is_enabled?: boolean;
            /** @enum {integer} */
            items_to_show?: 5 | 10 | 15;
            sort_by?: components["schemas"]["EnabledProductFilterSortBy"];
            type?: components["schemas"]["EnabledProductFilterType"];
        };
        /**
         * EnabledPriceFilterType
         * @enum {string}
         */
        EnabledPriceFilterType: "price";
        /**
         * EnabledPriceFilter
         * @description A filter based on the product’s price, shown as a price range on the storefront.
         */
        EnabledPriceFilter: {
            collapsed_by_default?: boolean;
            display_name?: string;
            /** @description The ID of the filter. */
            id?: string;
            is_enabled?: boolean;
            type?: components["schemas"]["EnabledPriceFilterType"];
        };
        /**
         * EnabledCategoryFilterItemsToShow
         * @enum {string}
         */
        EnabledCategoryFilterItemsToShow: "5" | "10" | "15";
        /**
         * EnabledCategoryFilterType
         * @enum {string}
         */
        EnabledCategoryFilterType: "category";
        /**
         * EnabledCategoryFilter
         * @description A storefront filter for product category
         */
        EnabledCategoryFilter: {
            collapsed_by_default?: boolean;
            display_name?: string;
            display_product_count?: boolean;
            /** @description The ID of the filter. */
            id?: string;
            is_enabled?: boolean;
            /** @enum {integer} */
            items_to_show?: 5 | 10 | 15;
            type?: components["schemas"]["EnabledCategoryFilterType"];
        };
        /**
         * EnabledBrandFilterItemsToShow
         * @enum {string}
         */
        EnabledBrandFilterItemsToShow: "5" | "10" | "15";
        /**
         * EnabledBrandFilterSortBy
         * @enum {string}
         */
        EnabledBrandFilterSortBy: "alpha" | "item_count";
        /**
         * EnabledBrandFilterType
         * @enum {string}
         */
        EnabledBrandFilterType: "brand";
        /**
         * EnabledBrandFilter
         * @description A storefront filter for product brand
         */
        EnabledBrandFilter: {
            collapsed_by_default?: boolean;
            display_name?: string;
            display_product_count?: boolean;
            /** @description The ID of the filter. */
            id?: string;
            is_enabled?: boolean;
            /** @enum {integer} */
            items_to_show?: 5 | 10 | 15;
            sort_by?: components["schemas"]["EnabledBrandFilterSortBy"];
            type?: components["schemas"]["EnabledBrandFilterType"];
        };
        /**
         * EnabledRatingFilterType
         * @enum {string}
         */
        EnabledRatingFilterType: "rating";
        /**
         * EnabledRatingFilter
         * @description A filter based on product review ratings.
         */
        EnabledRatingFilter: {
            collapsed_by_default?: boolean;
            display_name?: string;
            /** @description The ID of the filter. */
            id?: string;
            is_enabled?: boolean;
            type?: components["schemas"]["EnabledRatingFilterType"];
        };
        /**
         * EnabledMiscFilterType
         * @enum {string}
         */
        EnabledMiscFilterType: "other";
        /**
         * EnabledMiscFilter
         * @description Miscellaneous filters which appear as a group.
         */
        EnabledMiscFilter: {
            collapsed_by_default?: boolean;
            display_name?: string;
            display_product_count?: boolean;
            /** @description The ID of the filter. */
            id?: string;
            is_enabled?: boolean;
            show_free_shipping_filter?: boolean;
            show_in_stock_filter?: boolean;
            show_is_featured_filter?: boolean;
            show_product_count?: boolean;
            type?: components["schemas"]["EnabledMiscFilterType"];
        };
        /** ConfiguredFilter */
        ConfiguredFilter: components["schemas"]["EnabledProductFilter"] | components["schemas"]["EnabledPriceFilter"] | components["schemas"]["EnabledCategoryFilter"] | components["schemas"]["EnabledBrandFilter"] | components["schemas"]["EnabledRatingFilter"] | components["schemas"]["EnabledMiscFilter"];
        /** ConfiguredFilters */
        ConfiguredFilters: components["schemas"]["ConfiguredFilter"][];
        /** Search Filters_getSettingsEnabledSearchFilters_Response_200 */
        Search_Filters_getSettingsEnabledSearchFilters_Response_200: {
            data?: components["schemas"]["ConfiguredFilters"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Search Filters_updateSettingsEnabledSearchFilters_Response_200 */
        Search_Filters_updateSettingsEnabledSearchFilters_Response_200: {
            data?: components["schemas"]["ConfiguredFilters"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * AvailableNormalFilterType
         * @enum {string}
         */
        AvailableNormalFilterType: "category" | "brand" | "rating" | "product";
        /** AvailableNormalFilter */
        AvailableNormalFilter: {
            id?: string;
            name?: string;
            product_count?: number;
            type?: components["schemas"]["AvailableNormalFilterType"];
        };
        /**
         * AvailablePriceFilterType
         * @enum {string}
         */
        AvailablePriceFilterType: "price";
        /** AvailablePriceFilter */
        AvailablePriceFilter: {
            id?: string;
            name?: string;
            /** Format: double */
            price_range_max?: number;
            /** Format: double */
            price_range_min?: number;
            type?: components["schemas"]["AvailablePriceFilterType"];
        };
        /**
         * AvailableOtherFilterType
         * @enum {string}
         */
        AvailableOtherFilterType: "other";
        /** AvailableOtherFilter */
        AvailableOtherFilter: {
            id?: string;
            name?: string;
            type?: components["schemas"]["AvailableOtherFilterType"];
        };
        /** AvailableFilter */
        AvailableFilter: components["schemas"]["AvailableNormalFilter"] | components["schemas"]["AvailablePriceFilter"] | components["schemas"]["AvailableOtherFilter"];
        /** Search Filters_getSettingsAvailableFilters_Response_200 */
        Search_Filters_getSettingsAvailableFilters_Response_200: {
            data?: components["schemas"]["AvailableFilter"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** SearchFilterOverrideContextIdentifier */
        SearchFilterOverrideContextIdentifier: {
            category_id?: number;
            channel_id?: number;
        };
        /**
         * ConfiguredFiltersOverride
         * @description A new set of enabled Product Filtering filters which should display in a particular context, such as on a particular Channel, or while viewing a particular Category. Array order indicates the display order on the storefront.
         */
        ConfiguredFiltersOverride: {
            context?: components["schemas"]["SearchFilterOverrideContextIdentifier"];
            data?: components["schemas"]["ConfiguredFilters"];
        };
        /** MetaPaginationObjectPaginationLinks */
        MetaPaginationObjectPaginationLinks: {
            current?: string;
            next?: string;
        };
        /** MetaPaginationObjectPagination */
        MetaPaginationObjectPagination: {
            count?: number;
            current_page?: number;
            links?: components["schemas"]["MetaPaginationObjectPaginationLinks"];
            per_page?: number;
            total?: number;
            total_pages?: number;
        };
        /** MetaPaginationObject */
        MetaPaginationObject: {
            pagination?: components["schemas"]["MetaPaginationObjectPagination"];
        };
        /** Search Filters_getSettingsFiltersContexts_Response_200 */
        Search_Filters_getSettingsFiltersContexts_Response_200: {
            data?: components["schemas"]["ConfiguredFiltersOverride"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /** Search Filters_upsertSettingsFiltersContexts_Response_200 */
        Search_Filters_upsertSettingsFiltersContexts_Response_200: {
            data?: components["schemas"]["ConfiguredFiltersOverride"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * LocaleShopperLanguageSelectionMethod
         * @description Determines whether to display the storefront content in the shopperʼs browser language or the shopperʼs selected default language.
         *
         *     Available values:
         *     * `browser` - language updates automatically based on the shopper browser language. Multiple languages are supported.
         *     * `default_shopper_language` - content is displayed in a single language based on the set `default_shopper_language`. Only the selected language is supported.
         * @default default_shopper_language
         * @enum {string}
         */
        LocaleShopperLanguageSelectionMethod: "browser" | "default_shopper_language";
        /**
         * Locale
         * @description The basic locale settings for a store, used to give shopper information about languages, countries, etc.
         */
        Locale: {
            /** @default en */
            default_shopper_language: string;
            /**
             * @description Determines whether to display the storefront content in the shopperʼs browser language or the shopperʼs selected default language.
             *
             *     Available values:
             *     * `browser` - language updates automatically based on the shopper browser language. Multiple languages are supported.
             *     * `default_shopper_language` - content is displayed in a single language based on the set `default_shopper_language`. Only the selected language is supported.
             * @default default_shopper_language
             */
            shopper_language_selection_method?: components["schemas"]["LocaleShopperLanguageSelectionMethod"];
            /** @default United States */
            store_country?: string;
        };
        /** Store Locale_getSettingsLocale_Response_200 */
        Store_Locale_getSettingsLocale_Response_200: {
            data?: components["schemas"]["Locale"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Store Locale_updateSettingsLocale_Response_200 */
        Store_Locale_updateSettingsLocale_Response_200: {
            data?: components["schemas"]["Locale"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * AddressTypeEnumValues
         * @description Only supports manipulation on a global level.
         * @default Home Office
         * @enum {string}
         */
        AddressTypeEnumValues: "Home Office" | "Commercial Office" | "Retail" | "Warehouse";
        /**
         * StoreProfile
         * @description The basic profile settings for a store, used to give the shopper information about the business from which they are purchasing.
         */
        StoreProfile: {
            store_address?: string;
            /** @default Home Office */
            store_address_type?: components["schemas"]["AddressTypeEnumValues"];
            store_email?: string;
            store_name?: string;
            store_phone?: string;
        };
        /** Store Profile_getSettingsStoreProfile_Response_200 */
        Store_Profile_getSettingsStoreProfile_Response_200: {
            data?: components["schemas"]["StoreProfile"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Store Profile_updateSettingsStoreProfile_Response_200 */
        Store_Profile_updateSettingsStoreProfile_Response_200: {
            data?: components["schemas"]["StoreProfile"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * ProductSortEnumValues
         * @description The available sorts for PLP pages.
         * @default bestselling
         * @enum {string}
         */
        ProductSortEnumValues: "featured" | "bestselling" | "newest" | "alphaasc" | "alphadesc" | "pricedesc" | "priceasc" | "avgcustomerreview" | "relevance" | "highestprice";
        /**
         * CategoryListingModeEnumValues
         * @enum {string}
         */
        CategoryListingModeEnumValues: "current_category_only" | "child_categories" | "child_categories_if_category_empty";
        /** StorefrontCategorySettings */
        StorefrontCategorySettings: {
            category_tree_depth?: number;
            /** @default bestselling */
            default_product_sort?: components["schemas"]["ProductSortEnumValues"];
            listing_mode?: components["schemas"]["CategoryListingModeEnumValues"];
        };
        /** Storefront Category_getSettingsStorefrontCategory_Response_200 */
        Storefront_Category_getSettingsStorefrontCategory_Response_200: {
            data?: components["schemas"]["StorefrontCategorySettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Storefront Category_updateSettingsStorefrontCategory_Response_200 */
        Storefront_Category_updateSettingsStorefrontCategory_Response_200: {
            data?: components["schemas"]["StorefrontCategorySettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** SettingsStorefrontCategoryPutResponsesContentApplicationJsonSchemaErrors */
        SettingsStorefrontCategoryPutResponsesContentApplicationJsonSchemaErrors: {
            ""?: string;
        };
        /** UpdateSettingsStorefrontCategoryRequestUnprocessableEntityError */
        UpdateSettingsStorefrontCategoryRequestUnprocessableEntityError: {
            errors?: components["schemas"]["SettingsStorefrontCategoryPutResponsesContentApplicationJsonSchemaErrors"];
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
        };
        /**
         * StorefrontProductSettingsShowBreadcrumbsProductPages
         * @enum {string}
         */
        StorefrontProductSettingsShowBreadcrumbsProductPages: "show_one" | "show_none";
        /** StorefrontProductSettings */
        StorefrontProductSettings: {
            /** @description Determines the visibility of the product price. */
            show_product_price?: boolean;
            /** @description Determines the visibility of the product SKU. */
            show_product_sku?: boolean;
            /** @description Determines the visibility of the productʼs weight. */
            show_product_weight?: boolean;
            /** @description Determines the visibility of the productʼs brand. */
            show_product_brand?: boolean;
            /** @description Determines the visibility of the productʼs shipping option. */
            show_product_shipping?: boolean;
            /** @description Determines the visibility of the productʼs rating. */
            show_product_rating?: boolean;
            /** @description Determines the visibility of the Add to Cart link. */
            show_add_to_cart_link?: boolean;
            /** @description The productʼs pre-order message. If undefined, the message defaults to the storewide setting. */
            default_preorder_message?: string;
            show_breadcrumbs_product_pages?: components["schemas"]["StorefrontProductSettingsShowBreadcrumbsProductPages"];
            /** @description Determines the visibility of the Add to Cart quantity setting. */
            show_add_to_cart_qty_box?: boolean;
            /** @description Determines the visibility of the Add to Wishlist setting. */
            show_add_to_wishlist?: boolean;
            /** @description Determines the visibility of the price. */
            hide_price_from_guests?: boolean;
        };
        /** Storefront Product_getSettingsStorefrontProduct_Response_200 */
        Storefront_Product_getSettingsStorefrontProduct_Response_200: {
            data?: components["schemas"]["StorefrontProductSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Storefront Product_updateSettingsStorefrontProduct_Response_200 */
        Storefront_Product_updateSettingsStorefrontProduct_Response_200: {
            data?: components["schemas"]["StorefrontProductSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** SettingsStorefrontProductPutResponsesContentApplicationJsonSchemaErrors */
        SettingsStorefrontProductPutResponsesContentApplicationJsonSchemaErrors: {
            ""?: string;
        };
        /** UpdateSettingsStorefrontProductRequestUnprocessableEntityError */
        UpdateSettingsStorefrontProductRequestUnprocessableEntityError: {
            errors?: components["schemas"]["SettingsStorefrontProductPutResponsesContentApplicationJsonSchemaErrors"];
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
        };
        /** RobotsTxtSettings */
        RobotsTxtSettings: {
            robots_txt_ssl?: string;
        };
        /** Storefront Robotstxt_getSettingsRobotsTxt_Response_200 */
        Storefront_Robotstxt_getSettingsRobotsTxt_Response_200: {
            data?: components["schemas"]["RobotsTxtSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Storefront Robotstxt_updateSettingsRobotsTxt_Response_200 */
        Storefront_Robotstxt_updateSettingsRobotsTxt_Response_200: {
            data?: components["schemas"]["RobotsTxtSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * ContentSortEnumValues
         * @default relevance
         * @enum {string}
         */
        ContentSortEnumValues: "relevance" | "alphaasc" | "alphadesc";
        /** StorefrontSearchSettings */
        StorefrontSearchSettings: {
            content_product_sort: components["schemas"]["ContentSortEnumValues"];
            default_product_sort: components["schemas"]["ProductSortEnumValues"];
            /** @description Controls whether Product Filtering feature is active on the storefront. Only supports manipulation on a global level. */
            product_filtering_enabled: boolean;
            search_suggest: boolean;
        };
        /** Storefront Search_getSettingsStorefrontSearch_Response_200 */
        Storefront_Search_getSettingsStorefrontSearch_Response_200: {
            data?: components["schemas"]["StorefrontSearchSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Storefront Search_updateSettingsStorefrontSearch_Response_200 */
        Storefront_Search_updateSettingsStorefrontSearch_Response_200: {
            data?: components["schemas"]["StorefrontSearchSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** StorefrontSecuritySettingsCspHeader */
        StorefrontSecuritySettingsCspHeader: {
            enabled?: boolean;
            header_value?: string;
        };
        /**
         * HSTSMaxAgeEnumValues
         * @enum {string}
         */
        HSTSMaxAgeEnumValues: "zero_seconds" | "five_minutes" | "one_year";
        /** StorefrontSecuritySettingsHsts */
        StorefrontSecuritySettingsHsts: {
            enabled?: boolean;
            include_preload?: boolean;
            include_subdomains?: boolean;
            max_age?: components["schemas"]["HSTSMaxAgeEnumValues"];
        };
        /**
         * StorefrontSecuritySettingsXFrameOptionsHeaderSetting
         * @enum {string}
         */
        StorefrontSecuritySettingsXFrameOptionsHeaderSetting: "deny" | "same_origin" | "allow_from_url";
        /** StorefrontSecuritySettingsXFrameOptionsHeader */
        StorefrontSecuritySettingsXFrameOptionsHeader: {
            allowed_url?: string;
            enabled?: boolean;
            setting?: components["schemas"]["StorefrontSecuritySettingsXFrameOptionsHeaderSetting"];
        };
        /** StorefrontSecuritySettings */
        StorefrontSecuritySettings: {
            csp_header?: components["schemas"]["StorefrontSecuritySettingsCspHeader"];
            hsts?: components["schemas"]["StorefrontSecuritySettingsHsts"];
            sitewide_https_enabled?: boolean;
            x_frame_options_header?: components["schemas"]["StorefrontSecuritySettingsXFrameOptionsHeader"];
        };
        /** Storefront Security_getSettingsStorefrontSecurity_Response_200 */
        Storefront_Security_getSettingsStorefrontSecurity_Response_200: {
            data?: components["schemas"]["StorefrontSecuritySettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Storefront Security_updateSettingsStorefrontSecurity_Response_200 */
        Storefront_Security_updateSettingsStorefrontSecurity_Response_200: {
            data?: components["schemas"]["StorefrontSecuritySettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * SeoSettingsWwwRedirect
         * @enum {string}
         */
        SeoSettingsWwwRedirect: "www" | "no-www" | "none";
        /** SEOSettings */
        SEOSettings: {
            meta_description?: string;
            meta_keywords?: string;
            page_title?: string;
            www_redirect?: components["schemas"]["SeoSettingsWwwRedirect"];
        };
        /** Storefront SEO_getSettingsStorefrontSeo_Response_200 */
        Storefront_SEO_getSettingsStorefrontSeo_Response_200: {
            data?: components["schemas"]["SEOSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Storefront SEO_updateSettingsStorefrontSeo_Response_200 */
        Storefront_SEO_updateSettingsStorefrontSeo_Response_200: {
            data?: components["schemas"]["SEOSettings"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** SettingsStorefrontSeoPutResponsesContentApplicationJsonSchemaErrors */
        SettingsStorefrontSeoPutResponsesContentApplicationJsonSchemaErrors: {
            ""?: string;
        };
        /** UpdateSettingsStorefrontSeoRequestUnprocessableEntityError */
        UpdateSettingsStorefrontSeoRequestUnprocessableEntityError: {
            errors?: components["schemas"]["SettingsStorefrontSeoPutResponsesContentApplicationJsonSchemaErrors"];
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
        };
        /** StorefrontStatus */
        StorefrontStatus: {
            down_for_maintenance_message?: string;
            prelaunch_message?: string;
            /** @description A read-only value representing the auto-generated storefront password. */
            prelaunch_password?: string;
        };
        /** Storefront Status_getSettingsStorefrontStatus_Response_200 */
        Storefront_Status_getSettingsStorefrontStatus_Response_200: {
            data?: components["schemas"]["StorefrontStatus"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Storefront Status_updateSettingsStorefrontStatus_Response_200 */
        Storefront_Status_updateSettingsStorefrontStatus_Response_200: {
            data?: components["schemas"]["StorefrontStatus"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * MeasurementUnitsSettingsWeightMeasurement
         * @enum {string}
         */
        MeasurementUnitsSettingsWeightMeasurement: "LBS" | "Ounces" | "KGS" | "Grams" | "Tonnes";
        /**
         * MeasurementUnitsSettingsLengthMeasurement
         * @enum {string}
         */
        MeasurementUnitsSettingsLengthMeasurement: "Inches" | "Centimeters";
        /**
         * MeasurementUnitsSettingsFactoringDimension
         * @enum {string}
         */
        MeasurementUnitsSettingsFactoringDimension: "depth" | "height" | "width";
        /** MeasurementUnitsSettings */
        MeasurementUnitsSettings: {
            weight_measurement?: components["schemas"]["MeasurementUnitsSettingsWeightMeasurement"];
            length_measurement?: components["schemas"]["MeasurementUnitsSettingsLengthMeasurement"];
            decimal_token?: string;
            thousands_token?: string;
            decimal_places?: number;
            factoring_dimension?: components["schemas"]["MeasurementUnitsSettingsFactoringDimension"];
        };
        /** SettingsStoreUnitsOfMeasurementGetResponsesContentApplicationJsonSchemaMeta */
        SettingsStoreUnitsOfMeasurementGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Units of Measurement_getSettingsMeasurementUnits_Response_200 */
        Units_of_Measurement_getSettingsMeasurementUnits_Response_200: {
            data?: components["schemas"]["MeasurementUnitsSettings"];
            meta?: components["schemas"]["SettingsStoreUnitsOfMeasurementGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** SettingsStoreUnitsOfMeasurementPutResponsesContentApplicationJsonSchemaMeta */
        SettingsStoreUnitsOfMeasurementPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Units of Measurement_updateSettingsMeasurementUnits_Response_200 */
        Units_of_Measurement_updateSettingsMeasurementUnits_Response_200: {
            data?: components["schemas"]["MeasurementUnitsSettings"];
            meta?: components["schemas"]["SettingsStoreUnitsOfMeasurementPutResponsesContentApplicationJsonSchemaMeta"];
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
    analytics_getAnalyticsProviders: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                    "application/json": components["schemas"]["Analytics_getAnalyticsProviders_Response_200"];
                };
            };
        };
    };
    analytics_getAnalyticsProvider: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Web Analytics Provider ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalyticsProvider"];
                };
            };
            /** @description Bad request. Authentication Required. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
            /** @description The requested resource was not found. Please specify valid Web Analytics Provider ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse404"];
                };
            };
        };
    };
    analytics_updateAnalyticsProvider: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Web Analytics Provider ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    code?: string;
                    data_tag_enabled?: boolean;
                    enabled?: boolean;
                    /** @description Any type */
                    is_oauth_connected?: unknown;
                    name?: string;
                    /** Format: double */
                    version?: number;
                };
            };
        };
        responses: {
            /** @description Successful operation. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalyticsProvider"];
                };
            };
            /** @description Bad request. Authentication Required. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse400"];
                };
            };
            /** @description The requested resource was not found. Please specify valid Web Analytics Provider ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse404"];
                };
            };
            /** @description Web Analytics Provider was in conflict with another Web Analytics Provider. This can be caused by duplicated unique values (such as ID). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse409"];
                };
            };
            /** @description Web Analytics Provider data was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse422"];
                };
            };
        };
    };
    catalog_getSettingsCatalog: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK. `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Catalog_getSettingsCatalog_Response_200"];
                };
            };
        };
    };
    catalog_updateSettingsCatalog: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description null set for a particular field removes override on a channel level and means inheritance from a global level */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CatalogSettings"];
            };
        };
        responses: {
            /** @description OK. `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Catalog_updateSettingsCatalog_Response_200"];
                };
            };
        };
    };
    emailStatuses_getSettingsEmailStatuses: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Email_Statuses_getSettingsEmailStatuses_Response_200"];
                };
            };
        };
    };
    emailStatuses_updateSettingsEmailStatuses: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["EnabledTransactionalEmails"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Email_Statuses_updateSettingsEmailStatuses_Response_200"];
                };
            };
        };
    };
    faviconImage_createSettingsFaviconImage: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "multipart/form-data": {
                    /** Format: binary */
                    FaviconFile?: Blob;
                };
            };
        };
        responses: {
            /** @description OK */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Failed to save! */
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
    inventory_getSettingsInventory: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Inventory_getSettingsInventory_Response_200"];
                };
            };
            /** @description Provided settings could not be applied for some reason - detailed errors in the response. */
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
    inventory_updateSettingsInventory: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description null set for a particular field removes override on a channel level and means inheritance from a global level */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["InventorySettings"];
            };
        };
        responses: {
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Inventory_updateSettingsInventory_Response_200"];
                };
            };
        };
    };
    inventoryNotifications_getSettingsInventoryNotifications: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK. `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Inventory_Notifications_getSettingsInventoryNotifications_Response_200"];
                };
            };
        };
    };
    inventoryNotifications_updateSettingsInventoryNotifications: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description null set for a particular field removes override on a channel level and means inheritance from a global level */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["InventoryNotificationsSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Inventory_Notifications_updateSettingsInventoryNotifications_Response_200"];
                };
            };
        };
    };
    logo_getSettingsLogo: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Logo_getSettingsLogo_Response_200"];
                };
            };
        };
    };
    logo_updateSettingsLogo: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["LogoSettingsUpdate"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Logo_updateSettingsLogo_Response_200"];
                };
            };
        };
    };
    logoImage_createSettingsLogoImage: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "multipart/form-data": {
                    /** Format: binary */
                    LogoFile?: Blob;
                };
            };
        };
        responses: {
            /** @description OK */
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
    searchFilters_getSettingsEnabledSearchFilters: {
        parameters: {
            query?: never;
            header?: never;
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
                    "application/json": components["schemas"]["Search_Filters_getSettingsEnabledSearchFilters_Response_200"];
                };
            };
        };
    };
    searchFilters_updateSettingsEnabledSearchFilters: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ConfiguredFilters"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Search_Filters_updateSettingsEnabledSearchFilters_Response_200"];
                };
            };
        };
    };
    searchFilters_getSettingsAvailableFilters: {
        parameters: {
            query?: {
                /** @description Narrows the list of available filters based on channel ID. Only products currently assigned to the given Channel will be considered. */
                channel_id?: number;
                /** @description Narrows the list of available filters based on category ID. You can display settings to show products from the provided category, subcategories only, or both the category and its child categories. */
                category_id?: number;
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
                    "application/json": components["schemas"]["Search_Filters_getSettingsAvailableFilters_Response_200"];
                };
            };
        };
    };
    searchFilters_getSettingsFiltersContexts: {
        parameters: {
            query?: {
                /** @description Only return contextual overrides related to a particular Channel. */
                channel_id?: number;
                /** @description Only return contextual overrides related to a particular Category. */
                category_id?: number;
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
                    "application/json": components["schemas"]["Search_Filters_getSettingsFiltersContexts_Response_200"];
                };
            };
        };
    };
    searchFilters_upsertSettingsFiltersContexts: {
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
                "application/json": components["schemas"]["ConfiguredFiltersOverride"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Search_Filters_upsertSettingsFiltersContexts_Response_200"];
                };
            };
        };
    };
    storeLocale_getSettingsLocale: {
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
                    "application/json": components["schemas"]["Store_Locale_getSettingsLocale_Response_200"];
                };
            };
        };
    };
    storeLocale_updateSettingsLocale: {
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
                "application/json": components["schemas"]["Locale"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Store_Locale_updateSettingsLocale_Response_200"];
                };
            };
            /** @description Provided settings could not be applied for some reason - detailed errors in the response. */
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
    storeProfile_getSettingsStoreProfile: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK. `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Store_Profile_getSettingsStoreProfile_Response_200"];
                };
            };
        };
    };
    storeProfile_updateSettingsStoreProfile: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["StoreProfile"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Store_Profile_updateSettingsStoreProfile_Response_200"];
                };
            };
            /** @description Provided settings could not be applied for some reason - detailed errors in the response. */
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
    storefrontCategory_getSettingsStorefrontCategory: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK. `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Category_getSettingsStorefrontCategory_Response_200"];
                };
            };
        };
    };
    storefrontCategory_updateSettingsStorefrontCategory: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["StorefrontCategorySettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Category_updateSettingsStorefrontCategory_Response_200"];
                };
            };
            /** @description `422 Unprocessable Entity` Provided settings could not be applied for some reason - detailed errors in the response. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateSettingsStorefrontCategoryRequestUnprocessableEntityError"];
                };
            };
        };
    };
    storefrontProduct_getSettingsStorefrontProduct: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK. `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Product_getSettingsStorefrontProduct_Response_200"];
                };
            };
        };
    };
    storefrontProduct_updateSettingsStorefrontProduct: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["StorefrontProductSettings"];
            };
        };
        responses: {
            /** @description OK. `null` indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Product_updateSettingsStorefrontProduct_Response_200"];
                };
            };
            /** @description `422 Unprocessable Entity` Provided settings could not be applied for some reason - detailed errors in the response. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateSettingsStorefrontProductRequestUnprocessableEntityError"];
                };
            };
        };
    };
    storefrontRobotstxt_getSettingsRobotsTxt: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Robotstxt_getSettingsRobotsTxt_Response_200"];
                };
            };
        };
    };
    storefrontRobotstxt_updateSettingsRobotsTxt: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["RobotsTxtSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Robotstxt_updateSettingsRobotsTxt_Response_200"];
                };
            };
        };
    };
    storefrontSearch_getSettingsStorefrontSearch: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Search_getSettingsStorefrontSearch_Response_200"];
                };
            };
        };
    };
    storefrontSearch_updateSettingsStorefrontSearch: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["StorefrontSearchSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Search_updateSettingsStorefrontSearch_Response_200"];
                };
            };
        };
    };
    storefrontSecurity_getSettingsStorefrontSecurity: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Security_getSettingsStorefrontSecurity_Response_200"];
                };
            };
        };
    };
    storefrontSecurity_updateSettingsStorefrontSecurity: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["StorefrontSecuritySettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Security_updateSettingsStorefrontSecurity_Response_200"];
                };
            };
        };
    };
    storefrontSeo_getSettingsStorefrontSeo: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_SEO_getSettingsStorefrontSeo_Response_200"];
                };
            };
        };
    };
    storefrontSeo_updateSettingsStorefrontSeo: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["SEOSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_SEO_updateSettingsStorefrontSeo_Response_200"];
                };
            };
            /** @description `422 Unprocessable Entity` Provided settings could not be applied for some reason - detailed errors in the response. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateSettingsStorefrontSeoRequestUnprocessableEntityError"];
                };
            };
        };
    };
    storefrontStatus_getSettingsStorefrontStatus: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
            /** @description OK, null indicates that a particular field has not been overridden on a channel level when channel level settings are requested */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Status_getSettingsStorefrontStatus_Response_200"];
                };
            };
        };
    };
    storefrontStatus_updateSettingsStorefrontStatus: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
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
                "application/json": components["schemas"]["StorefrontStatus"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Storefront_Status_updateSettingsStorefrontStatus_Response_200"];
                };
            };
        };
    };
    unitsOfMeasurement_getSettingsMeasurementUnits: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK. When you request channel-level settings, `null` indicates that a channel does not have overrides. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Units_of_Measurement_getSettingsMeasurementUnits_Response_200"];
                };
            };
            /** @description The provided settings could not be applied. See detailed errors in the response. */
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
    unitsOfMeasurement_updateSettingsMeasurementUnits: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global settings only. */
                channel_id?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MeasurementUnitsSettings"];
            };
        };
        responses: {
            /** @description OK. When you request channel-level settings, `null` indicates that a channel does not have overrides. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Units_of_Measurement_updateSettingsMeasurementUnits_Response_200"];
                };
            };
        };
    };
}
