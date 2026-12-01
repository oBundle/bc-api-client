// Generated from https://docs.bigcommerce.com/openapi/admin-management-channels.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/channels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Channels
         * @description Returns a list of *Channels*.
         *
         *     Will always return the default BigCommerce storefront with an ID of `1`. This storefront is created by default when you provision a BigCommerce store.
         */
        get: operations["channels_getChannels"];
        put?: never;
        /**
         * Create Channel
         * @description Creates a *Channel*.
         */
        post: operations["channels_createChannel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel
         * @description Returns a *Channel*. Channel ID `1` returns the default BigCommerce storefront.
         */
        get: operations["channels_getChannel"];
        /**
         * Update Channel
         * @description Updates a *Channel*.
         *
         *     ## Updatable Fields
         *
         *     The following fields can be updated.
         *     * `name`
         *     * `external_id`
         *     * `status`
         *     * `is_listable_from_ui`
         *     * `is_visible`
         *
         *
         *     > #### Note
         *     > * Partial updates are supported. In most cases, if a field that *cannot* be updated is passed in, the API **will not** respond with an error. It returns a 200 response with the object, in which you will see the field(s) were not updated.
         *     > * `platform` and `type` cannot be updated after a channel is created.
         *     > * A channel with status `deleted` or `terminated` cannot be updated.
         */
        put: operations["channels_updateChannel"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/active-theme": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel Active Theme
         * @description Returns details of the theme active on the specified channel.
         *     Does not support active Blueprint (legacy) themes.
         */
        get: operations["activeTheme_getChannelActiveTheme"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Channel Metafields
         * @description Get all channel metafields.
         */
        get: operations["batchMetafields_getChannelsMetafields"];
        /**
         * Update Multiple Metafields
         * @description Update multiple metafields.
         */
        put: operations["batchMetafields_updateChannelsMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createChannelsMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all channel metafields.
         */
        delete: operations["batchMetafields_deleteChannelsMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/currency-assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Channels Currency Assignments
         * @description Returns a list of currency assignments for all channels.
         */
        get: operations["currencyAssignments_getAllCurrencyAssignments"];
        /**
         * Update Multiple Channels Currency Assignments
         * @description Updates enabled currencies and default currency for multiple channels. Note that currencies must be added first in the **Settings > Setup > Currencies** settings from an active MSF-enabled BigCommerce store control panel before the currencies can be assigned to a channel.
         */
        put: operations["currencyAssignments_updateMultipleChannelsCurrencyAssignments"];
        /**
         * Create Multiple Channels Currency Assignments
         * @description Sets enabled currencies and default currency for multiple channels. Note that currencies must be added first in the **Settings > Setup > Currencies** settings from an active MSF-enabled BigCommerce store control panel before the currencies can be assigned to a channel.
         */
        post: operations["currencyAssignments_createMultipleChannelsCurrencyAssignments"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/currency-assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Channel Currency Assignments
         * @description Returns a list of currency assignments for a specific channel.
         */
        get: operations["currencyAssignments_getSingleChannelCurrencyAssignments"];
        /**
         * Update Channel Currency Assignments
         * @description Updates enabled currencies and default currency for a specific channel. Note that currencies must be added first in the **Settings > Setup > Currencies** settings from an active MSF-enabled BigCommerce store control panel before the currencies can be assigned to a channel.
         */
        put: operations["currencyAssignments_updateSingleChannelCurrencyAssignments"];
        /**
         * Create Channel Currency Assignments
         * @description Sets enabled currencies and default currency for a specific channel. Note that currencies must be added first in the **Settings > Setup > Currencies** settings from an active MSF-enabled BigCommerce store control panel before the currencies can be assigned to a channel.
         */
        post: operations["currencyAssignments_createSingleChannelCurrencyAssignments"];
        /**
         * Delete Channel Currency Assignments
         * @description Deletes currency assignments for a specific channel. Once done, this channel will inherit the store’s currency settings.
         */
        delete: operations["currencyAssignments_deleteSingleChannelCurrencyAssignments"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/listings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Channel Listings
         * @description Returns a list of all *Channel Listings* for a specific channel. We recommend using this endpoint for non-storefront channels like marketplaces, marketing channels, and point of sale (POS) channels. Note that if the *Channel* is not found or there is no listing associated with the *Channel*, it will return a 200 response with empty data.
         */
        get: operations["listings_getChannelListings"];
        /**
         * Update Channel Listings
         * @description Updates one or more *Channel Listings* for a specific channel. We recommend using this endpoint for non-storefront channels like marketplaces, marketing channels, and point of sale (POS) channels.
         *
         *     > #### Note
         *     > * Partial updates are supported. In most cases, if a field that *cannot* be updated is passed in, the API **will not** respond with an error. It returns a 200 response with the object, in which you will see the field(s) were not updated.
         *     > * If a new variant is provided, the API will append the variant to the list. If a variant already exists, the API will update the existing variant. Other variants that are not provided in the payload remains unchanged.
         *     > * If `listing_id` does not exist, the API will return a 200 response with empty data.
         *     > * `listing_id` is required and cannot be less than or equal to zero.
         *     > * `product_id` cannot be updated after a channel listing is created.
         *     > * `product_id` of a variant must match the `product_id` of the channel listing.
         */
        put: operations["listings_updateChannelListings"];
        /**
         * Create Channel Listings
         * @description Creates one or more *Channel Listings* for a specific channel. We recommend using this endpoint for non-storefront channels like marketplaces, marketing channels, and point of sale (POS) channels.
         */
        post: operations["listings_createChannelListings"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/listings/{listing_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel Listing
         * @description Returns a *Channel Listing* for a specific channel. We recommend using this endpoint for non-storefront channels like marketplaces, marketing channels, and point of sale (POS) channels.
         */
        get: operations["listings_getChannelListing"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/channel-menus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Channel Menus
         * @description Returns a list of control panel side navigation menus for a channel.
         */
        get: operations["menus_getChannelMenus"];
        put?: never;
        /**
         * Create Channel Menus
         * @description Creates or replaces the list of control panel side navigation menus for a channel.
         */
        post: operations["menus_createChannelMenus"];
        /**
         * Delete Channel Menus
         * @description Deletes control panel side navigation menus for a channel.
         */
        delete: operations["menus_deleteChannelMenus"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Channel Metafields
         * @description Returns a list of metafields on a channel. Optional filter parameters can be passed in.
         */
        get: operations["metafields_getChannelMetafields"];
        put?: never;
        /**
         * Create Channel Metafield
         * @description Creates a channel metafield.
         *
         *     **Note:** The maxiumum number of metafields allowed on each order, product, category, variant, channel, or brand is 250 per client ID. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        post: operations["metafields_createChannelMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel Metafield
         * @description Returns a single channel metafield.
         */
        get: operations["metafields_getChannelMetafield"];
        /**
         * Update Channel Metafield
         * @description Updates a single channel metafield.
         *
         *     **Usage Notes**
         *     * Attempting to modify `namespace`, `key`, and `permission_set` fields using a client ID different from the one used to create those metafields will result in a `403` error message.
         */
        put: operations["metafields_updateChannelMetafield"];
        post?: never;
        /**
         * Delete Channel Metafield
         * @description Deletes a single channel metafield.
         */
        delete: operations["metafields_deleteChannelMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/site": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel Site
         * @description Alias of `GET /sites?channel_id=channel_id`
         *
         *     Returns site data for the specified channel.
         *
         *     <Callout type="info">
         *       For the "urls" object, we no longer modify the `www` prefix of the primary URL. The API returns URLs exactly as the customer enters them, similar to the "url" field.
         *
         *         * If the customer saves a URL with `www`, the API returns it with `www`.
         *         * If the customer saves a URL without `www`, the API returns it without `www`.
         *     </Callout>
         */
        get: operations["site_getChannelSite"];
        /**
         * Update Channel Site
         * @description Updates a site for provided channel.
         *
         *       <Callout type="info">
         *         For the "urls" object, we no longer modify the `www` prefix of the primary URL. The API returns URLs exactly as the customer enters them, similar to the "url" field.
         *
         *           * If the customer saves a URL with `www`, the API returns it with `www`.
         *           * If the customer saves a URL without `www`, the API returns it without `www`.
         *       </Callout>
         */
        put: operations["site_updateChannelSite"];
        /**
         * Create Channel Site
         * @description Alias of POST `/sites`. Creates a site for provided channel.
         *
         *      <Callout type="info">
         *         For the "urls" object, we no longer modify the `www` prefix of the primary URL. The API returns URLs exactly as the customer enters them, similar to the "url" field.
         *
         *           * If the customer saves a URL with `www`, the API returns it with `www`.
         *           * If the customer saves a URL without `www`, the API returns it without `www`.
         *       </Callout>
         */
        post: operations["site_createChannelSite"];
        /**
         * Delete Channel Site
         * @description Deletes the Channelʼs site.
         */
        delete: operations["site_deleteChannelSite"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/channels/{channel_id}/site/checkout-url": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Upsert Siteʼs Checkout URL
         * @description Creates or updates (upserts) a siteʼs checkout URL
         *
         *     <Callout type="info">
         *         For the "urls" object, we no longer modify the `www` prefix of the primary URL. The API returns URLs exactly as the customer enters them, similar to the "url" field.
         *
         *           * If the customer saves a URL with `www`, the API returns it with `www`.
         *           * If the customer saves a URL without `www`, the API returns it without `www`.
         *       </Callout>
         */
        put: operations["siteCheckoutUrl_updateCheckoutUrl"];
        post?: never;
        /**
         * Delete Siteʼs Checkout URL
         * @description Deletes a siteʼs checkout URL. After deletion, a shared checkout URL is used.
         */
        delete: operations["siteCheckoutUrl_deleteCheckoutUrl"];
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
         * ChannelsGetParametersInclude
         * @enum {string}
         */
        ChannelsGetParametersInclude: "currencies";
        /**
         * ChannelsGetParametersStatusInSchemaItems
         * @enum {string}
         */
        ChannelsGetParametersStatusInSchemaItems: "prelaunch" | "active" | "inactive" | "connected" | "disconnected" | "archived" | "deleted" | "terminated" | "requires_action";
        /**
         * ChannelsGetParametersTypeInSchemaItems
         * @enum {string}
         */
        ChannelsGetParametersTypeInSchemaItems: "marketplace" | "marketing" | "pos" | "storefront";
        /**
         * ChannelId
         * Format: int64
         * @description The ID of the channel.
         */
        ChannelId: number;
        /**
         * ExternalId
         * @description Associated ID within a system / platform outside of BC.
         */
        ExternalId: string;
        /**
         * IsListableFromUI
         * @description Indicates if a channel can create listings from the BigCommerce UI. Default value for this field is based on the channel type and platform combination if not specified on create.
         */
        IsListableFromUI: boolean;
        /**
         * IsVisible
         * @description Indicates if a channel is visible in the BigCommerce control panel. If `false`, the channel will not show in Channel Manager or in channels dropdowns elsewhere in the UI. Default value for this field is `true` if not specified on create.
         */
        IsVisible: boolean;
        /**
         * ChannelStatus
         * @description The status of the channel; channel `type`, `platform`, and `status` must be a [valid combination](/developer/api-reference/rest/admin/management/channels#status). `terminated` is not valid for `PUT` or `POST` requests. `deleted` is not valid for `POST` requests. `prelaunch` is not valid for `PUT` requests.
         * @enum {string}
         */
        ChannelStatus: "active" | "prelaunch" | "inactive" | "connected" | "disconnected" | "archived" | "deleted" | "terminated" | "requires_action";
        /**
         * ChannelName
         * @description Name of the channel as it will appear in the store control panel. The only characters it can include are Latin alphabet letters, Arabic numerals, dashes, and underscores.
         */
        ChannelName: string;
        /**
         * ChannelType
         * @description The type of channel; channel `platform` and `type` must be a [valid combination](/developer/api-reference/rest/admin/management/channels#status).
         * @enum {string}
         */
        ChannelType: "pos" | "marketplace" | "storefront" | "marketing";
        /**
         * ChannelPlatform
         * @description The name of the platform for the channel; channel `platform` and `type` must be a [valid combination](/developer/api-reference/rest/admin/management/channels#status).
         */
        ChannelPlatform: string;
        /**
         * ChannelDateCreated
         * Format: date-time
         * @description Date on which the channel was first created.
         */
        ChannelDateCreated: string;
        /**
         * ChannelDateModified
         * Format: date-time
         * @description Date on which the channel was most recently changed.
         */
        ChannelDateModified: string;
        /**
         * IconUrl
         * Format: url
         * @description Link to the platform icon.
         */
        IconUrl: string;
        /** ChannelWithoutCurrencies */
        ChannelWithoutCurrencies: {
            id: components["schemas"]["ChannelId"];
            external_id?: components["schemas"]["ExternalId"];
            is_listable_from_ui?: components["schemas"]["IsListableFromUI"];
            /**
             * @deprecated
             * @description This deprecated field was originally used to enable or disable a channel. Use the `status` field instead of `is_enabled`. If the channel status is `prelaunch`, `active`, or `connected`, then `is_enabled` will be `true`. If the status is `inactive`, `disconnected`, `archived`, `deleted`, `terminated`, or `requires_action`, then `is_enabled` will be false.
             */
            is_enabled?: boolean;
            is_visible?: components["schemas"]["IsVisible"];
            status?: components["schemas"]["ChannelStatus"];
            name: components["schemas"]["ChannelName"];
            type?: components["schemas"]["ChannelType"];
            platform?: components["schemas"]["ChannelPlatform"];
            date_created?: components["schemas"]["ChannelDateCreated"];
            date_modified?: components["schemas"]["ChannelDateModified"];
            icon_url?: components["schemas"]["IconUrl"];
        };
        /**
         * PaginationFullLinks
         * @description Pagination links for the previous, current, or next parts of the whole collection.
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
         * @description Data about the pagination.
         */
        pagination_Full: {
            /** @description The maximum number of items per page. */
            per_page?: number;
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            /** @description The current page number. */
            current_page?: number;
            /** @description Pagination links for the previous, current, or next parts of the whole collection. */
            links?: components["schemas"]["PaginationFullLinks"];
        };
        /**
         * MetaWithFullPagination
         * @description Data about the response, including pagination.
         */
        MetaWithFullPagination: {
            pagination?: components["schemas"]["pagination_Full"];
        };
        /** Channels_getChannels_Response_200 */
        Channels_getChannels_Response_200: {
            data: components["schemas"]["ChannelWithoutCurrencies"][];
            meta: components["schemas"]["MetaWithFullPagination"];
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
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description The error type. */
            type?: string;
            errors?: components["schemas"]["ErrorDetail"];
        };
        /** CreateChannelReq */
        CreateChannelReq: {
            external_id?: components["schemas"]["ExternalId"];
            is_listable_from_ui?: components["schemas"]["IsListableFromUI"];
            is_visible?: components["schemas"]["IsVisible"];
            status?: components["schemas"]["ChannelStatus"];
            name: components["schemas"]["ChannelName"];
            type: components["schemas"]["ChannelType"];
            platform: components["schemas"]["ChannelPlatform"];
        };
        /**
         * EmptyMeta
         * @description Response metadata.
         */
        EmptyMeta: Record<string, unknown>;
        /** Channels_createChannel_Response_200 */
        Channels_createChannel_Response_200: {
            data?: components["schemas"]["ChannelWithoutCurrencies"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * ChannelsChannelIdGetParametersInclude
         * @enum {string}
         */
        ChannelsChannelIdGetParametersInclude: "currencies";
        /**
         * EnabledCurrencies
         * @description Currencies that are enabled for the specified channel in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three character alphabetic format.
         */
        EnabledCurrencies: string[];
        /**
         * DefaultCurrency
         * @description Default currency for the channel in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three character alphabetic format. Will be used on storefront when other currencies cannot.
         */
        DefaultCurrency: string;
        /**
         * CurrencyNotRequiredWithChannelId
         * @description Details about currency assignments for a specific channel.
         */
        CurrencyNotRequiredWithChannelId: {
            channel_id?: components["schemas"]["ChannelId"];
            enabled_currencies?: components["schemas"]["EnabledCurrencies"];
            default_currency?: components["schemas"]["DefaultCurrency"];
        };
        /** ChannelWithCurrencies */
        ChannelWithCurrencies: {
            id?: components["schemas"]["ChannelId"];
            external_id?: components["schemas"]["ExternalId"];
            is_listable_from_ui?: components["schemas"]["IsListableFromUI"];
            /**
             * @deprecated
             * @description This deprecated field was originally used to enable or disable a channel. Use the `status` field instead of `is_enabled`. If the channel status is `prelaunch`, `active`, or `connected`, then `is_enabled` will be `true`. If the status is `inactive`, `disconnected`, `archived`, `deleted`, `terminated`, or `requires_action`, then `is_enabled` will be `false`.
             */
            is_enabled?: boolean;
            is_visible?: components["schemas"]["IsVisible"];
            status?: components["schemas"]["ChannelStatus"];
            name?: components["schemas"]["ChannelName"];
            type?: components["schemas"]["ChannelType"];
            platform?: components["schemas"]["ChannelPlatform"];
            date_created?: components["schemas"]["ChannelDateCreated"];
            date_modified?: components["schemas"]["ChannelDateModified"];
            icon_url?: components["schemas"]["IconUrl"];
            currencies?: components["schemas"]["CurrencyNotRequiredWithChannelId"];
        };
        /** Channels_getChannel_Response_200 */
        Channels_getChannel_Response_200: {
            data?: components["schemas"]["ChannelWithCurrencies"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** UpdateChannelReq */
        UpdateChannelReq: {
            external_id?: components["schemas"]["ExternalId"];
            is_listable_from_ui?: components["schemas"]["IsListableFromUI"];
            is_visible?: components["schemas"]["IsVisible"];
            name?: components["schemas"]["ChannelName"];
            status?: components["schemas"]["ChannelStatus"];
        };
        /** Channels_updateChannel_Response_200 */
        Channels_updateChannel_Response_200: {
            data?: components["schemas"]["ChannelWithoutCurrencies"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * ActiveTheme
         * @description Details about the Channelʼs relationship to Themes.
         */
        ActiveTheme: {
            /** @description The UUID of the currently active Theme on the Channel. */
            active_theme_uuid?: string;
            /** @description The UUID of the currently active Theme Configuration on the Channel. */
            active_theme_configuration_uuid?: string;
            /** @description The UUID of the currently active Theme Version on the Channel. Needed to look up the available Custom Templates for the Theme. */
            active_theme_version_uuid?: string;
            /** @description The UUID of the most recently saved Theme Configuration. If this is different from the active Theme Configuration UUID, this indicates that some changes have been saved in the control panel Theme Editor that have not yet been published. */
            saved_theme_configuration_uuid?: string;
        };
        /** Active Theme_getChannelActiveTheme_Response_200 */
        Active_Theme_getChannelActiveTheme_Response_200: {
            data?: components["schemas"]["ActiveTheme"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * ChannelsMetafieldsGetParametersDirection
         * @enum {string}
         */
        ChannelsMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * ChannelsMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        ChannelsMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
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
         * MetafieldBasePostPermissionSet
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
        MetafieldBasePostPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldPost
         * @description The model for a POST to create metafield.
         */
        MetafieldPost: {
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
            permission_set: components["schemas"]["MetafieldBasePostPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the resource with which the metafield is associated. */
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
        /** CreateChannelsMetafieldsRequestBadRequestError */
        CreateChannelsMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            status?: number;
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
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
         * MetafieldPut
         * @description The model for a PUT to create metafield.
         */
        MetafieldPut: {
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
            /** @description The ID of metafield to update. */
            id: number;
        };
        /** UpdateChannelsMetafieldsRequestBadRequestError */
        UpdateChannelsMetafieldsRequestBadRequestError: {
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
        /** DeleteChannelsMetafieldsRequestBadRequestError */
        DeleteChannelsMetafieldsRequestBadRequestError: {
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
        /** Currency Assignments_getAllCurrencyAssignments_Response_200 */
        Currency_Assignments_getAllCurrencyAssignments_Response_200: {
            data?: components["schemas"]["CurrencyNotRequiredWithChannelId"][];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * CurrencyRequiredWithChannelId
         * @description Details about currency assignments for a specific channel.
         */
        CurrencyRequiredWithChannelId: {
            channel_id: components["schemas"]["ChannelId"];
            enabled_currencies: components["schemas"]["EnabledCurrencies"];
            default_currency: components["schemas"]["DefaultCurrency"];
        };
        /** UpsertMultipleChannelsCurrencyAssignmentsReq */
        UpsertMultipleChannelsCurrencyAssignmentsReq: components["schemas"]["CurrencyRequiredWithChannelId"][];
        /** Currency Assignments_createMultipleChannelsCurrencyAssignments_Response_200 */
        Currency_Assignments_createMultipleChannelsCurrencyAssignments_Response_200: {
            data?: components["schemas"]["CurrencyNotRequiredWithChannelId"][];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** Currency Assignments_updateMultipleChannelsCurrencyAssignments_Response_200 */
        Currency_Assignments_updateMultipleChannelsCurrencyAssignments_Response_200: {
            data?: components["schemas"]["CurrencyNotRequiredWithChannelId"][];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** Currency Assignments_getSingleChannelCurrencyAssignments_Response_200 */
        Currency_Assignments_getSingleChannelCurrencyAssignments_Response_200: {
            data?: components["schemas"]["CurrencyNotRequiredWithChannelId"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * CurrencyRequiredWithoutChannelId
         * @description Details about currency assignments for a specific channel.
         */
        CurrencyRequiredWithoutChannelId: {
            enabled_currencies: components["schemas"]["EnabledCurrencies"];
            default_currency: components["schemas"]["DefaultCurrency"];
        };
        /** Currency Assignments_createSingleChannelCurrencyAssignments_Response_200 */
        Currency_Assignments_createSingleChannelCurrencyAssignments_Response_200: {
            data?: components["schemas"]["CurrencyNotRequiredWithChannelId"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** Currency Assignments_updateSingleChannelCurrencyAssignments_Response_200 */
        Currency_Assignments_updateSingleChannelCurrencyAssignments_Response_200: {
            data?: components["schemas"]["CurrencyNotRequiredWithChannelId"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** Currency Assignments_deleteSingleChannelCurrencyAssignments_Response_200 */
        Currency_Assignments_deleteSingleChannelCurrencyAssignments_Response_200: {
            data?: components["schemas"]["ChannelId"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * ChannelIdForListing
         * Format: int64
         * @description The ID of the channel associated with this channel listing.
         */
        ChannelIdForListing: number;
        /**
         * ListingId
         * Format: int64
         * @description The ID of the channel listing that has been created, returned, or updated. In a 422 error, you may receive a response that references the `group_id`. The `group_id` in the Invalid Listing ID example refers to the `listing_id`. Please use `listing_id` instead of `group_id` in the request payload.
         */
        ListingId: number;
        /**
         * ProductId
         * Format: int64
         * @description The ID of the product associated with this channel listing.
         */
        ProductId: number;
        /**
         * ListingState
         * @description The state of the product assignment or channel listing.
         * @enum {string}
         */
        ListingState: "active" | "disabled" | "error" | "pending" | "pending_disable" | "pending_delete" | "partially_rejected" | "queued" | "rejected" | "submitted" | "deleted";
        /**
         * ChannelProductName
         * @description Name of the product for this channel listing specifically. This is an optional field that can be used to override the product name in the catalog.
         */
        ChannelProductName: string;
        /**
         * ChannelProductDescription
         * @description Description of the product for this channel listing specifically. This is an optional field that can be used to override the product description in the catalog.
         */
        ChannelProductDescription: string;
        /**
         * ChannelListingDateCreated
         * Format: date-time
         * @description Date on which the channel listing was first created.
         */
        ChannelListingDateCreated: string;
        /**
         * ChannelListingDateModified
         * Format: date-time
         * @description Date on which the channel listing was most recently changed.
         */
        ChannelListingDateModified: string;
        /**
         * VariantId
         * Format: int64
         * @description The ID of the product variant associated with this channel listing.
         */
        VariantId: number;
        /**
         * VariantState
         * @description The state of the channel listing variant.
         * @enum {string}
         */
        VariantState: "active" | "disabled" | "error" | "pending" | "pending_disable" | "pending_delete" | "queued" | "rejected" | "submitted" | "deleted";
        /**
         * ChannelProductVariantName
         * @description Name of the product variant for this channel listing specifically. This is an optional field that can be used to override the name of the product variant in the catalog.
         */
        ChannelProductVariantName: string;
        /**
         * ChannelProductVariantDescription
         * @description Description of the product variant for this channel listing specifically. This is an optional field that can be used to override the description of the product variant in the catalog.
         */
        ChannelProductVariantDescription: string;
        /**
         * ChannelListingVariantDateCreated
         * Format: date-time
         * @description Date on which the channel listing variant was first created.
         */
        ChannelListingVariantDateCreated: string;
        /**
         * ChannelListingVariantDateModified
         * Format: date-time
         * @description Date on which the channel listing variant was most recently changed.
         */
        ChannelListingVariantDateModified: string;
        /**
         * ChannelProductVariantFull
         * @description Details about a variant of the product for this channel listing.
         */
        ChannelProductVariantFull: {
            channel_id?: components["schemas"]["ChannelIdForListing"];
            product_id?: components["schemas"]["ProductId"];
            variant_id?: components["schemas"]["VariantId"];
            external_id?: components["schemas"]["ExternalId"];
            state?: components["schemas"]["VariantState"];
            name?: components["schemas"]["ChannelProductVariantName"];
            description?: components["schemas"]["ChannelProductVariantDescription"];
            date_created?: components["schemas"]["ChannelListingVariantDateCreated"];
            date_modified?: components["schemas"]["ChannelListingVariantDateModified"];
        };
        /** Listing */
        Listing: {
            channel_id?: components["schemas"]["ChannelIdForListing"];
            listing_id?: components["schemas"]["ListingId"];
            external_id?: components["schemas"]["ExternalId"];
            product_id?: components["schemas"]["ProductId"];
            state?: components["schemas"]["ListingState"];
            name?: components["schemas"]["ChannelProductName"];
            description?: components["schemas"]["ChannelProductDescription"];
            date_created?: components["schemas"]["ChannelListingDateCreated"];
            date_modified?: components["schemas"]["ChannelListingDateModified"];
            variants?: components["schemas"]["ChannelProductVariantFull"][];
        };
        /**
         * PaginationPartialLinks
         * @description Pagination links for the previous, current, or next parts of the whole collection.
         */
        PaginationPartialLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * pagination_Partial
         * @description Data about the pagination.
         */
        pagination_Partial: {
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Pagination links for the previous, current, or next parts of the whole collection. */
            links?: components["schemas"]["PaginationPartialLinks"];
            /** @description The total number of pages in the collection. */
            total_pages?: number;
        };
        /**
         * MetaWithPartialPagination
         * @description Data about the response, including pagination.
         */
        MetaWithPartialPagination: {
            pagination?: components["schemas"]["pagination_Partial"];
        };
        /** Listings_getChannelListings_Response_200 */
        Listings_getChannelListings_Response_200: {
            data?: components["schemas"]["Listing"][];
            meta?: components["schemas"]["MetaWithPartialPagination"];
        };
        /**
         * ChannelProductVariantPartial
         * @description Details about a variant of the product for this channel listing.
         */
        ChannelProductVariantPartial: {
            product_id: components["schemas"]["ProductId"];
            variant_id: components["schemas"]["VariantId"];
            external_id?: components["schemas"]["ExternalId"];
            state: components["schemas"]["VariantState"];
            name?: components["schemas"]["ChannelProductVariantName"];
            description?: components["schemas"]["ChannelProductVariantDescription"];
        };
        /** ChannelProductMultipleVariants */
        ChannelProductMultipleVariants: components["schemas"]["ChannelProductVariantPartial"][];
        /**
         * UpsertListingWithoutListingIdReq
         * @description Details about assigning a product to a specific channel.
         */
        UpsertListingWithoutListingIdReq: {
            product_id: components["schemas"]["ProductId"];
            external_id?: components["schemas"]["ExternalId"];
            state: components["schemas"]["ListingState"];
            name?: components["schemas"]["ChannelProductName"];
            description?: components["schemas"]["ChannelProductDescription"];
            variants: components["schemas"]["ChannelProductMultipleVariants"];
        };
        /** CreateMultipleListingsReq */
        CreateMultipleListingsReq: components["schemas"]["UpsertListingWithoutListingIdReq"][];
        /** Listings_createChannelListings_Response_200 */
        Listings_createChannelListings_Response_200: {
            data?: components["schemas"]["Listing"][];
            meta?: components["schemas"]["MetaWithPartialPagination"];
        };
        /**
         * UpsertListingWithListingIdReq
         * @description Details about assigning a product to a specific channel.
         */
        UpsertListingWithListingIdReq: {
            listing_id: components["schemas"]["ListingId"];
            product_id: components["schemas"]["ProductId"];
            external_id?: components["schemas"]["ExternalId"];
            state: components["schemas"]["ListingState"];
            name?: components["schemas"]["ChannelProductName"];
            description?: components["schemas"]["ChannelProductDescription"];
            variants: components["schemas"]["ChannelProductMultipleVariants"];
        };
        /** UpdateMultipleListingsReq */
        UpdateMultipleListingsReq: components["schemas"]["UpsertListingWithListingIdReq"][];
        /** Listings_updateChannelListings_Response_200 */
        Listings_updateChannelListings_Response_200: {
            data?: components["schemas"]["Listing"][];
            meta?: components["schemas"]["MetaWithPartialPagination"];
        };
        /** Listings_getChannelListing_Response_200 */
        Listings_getChannelListing_Response_200: {
            data?: components["schemas"]["Listing"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * BigCommerceProtectedAppSectionsItems
         * @enum {string}
         */
        BigCommerceProtectedAppSectionsItems: "overview" | "storefront_settings" | "localization" | "carousel" | "script_manager" | "currencies" | "payments" | "checkout" | "domains" | "notifications" | "social" | "pages" | "data_solutions";
        /**
         * BigCommerceProtectedAppSections
         * @description List of channel-specific control panel menu navigation items and corresponding settings pages an app developer can choose to enable for the subject channel. Protected settings override any settings set in those UI sections at the storewide level. Learn more in the [Building Storefront Channels](/developer/docs/integrations/channels/guide/building-storefront-channels#protected-ui-sections) tutorial.
         */
        BigCommerceProtectedAppSections: components["schemas"]["BigCommerceProtectedAppSectionsItems"][];
        /** CustomAppSectionsItems */
        CustomAppSectionsItems: {
            /** @description Text displayed to the merchant. */
            title?: string;
            /** @description Value used in the `section` query param. */
            query_path?: string;
        };
        /** CustomAppSections */
        CustomAppSections: components["schemas"]["CustomAppSectionsItems"][];
        /** ChannelsChannelIdChannelMenusGetResponsesContentApplicationJsonSchemaData */
        ChannelsChannelIdChannelMenusGetResponsesContentApplicationJsonSchemaData: {
            bigcommerce_protected_app_sections?: components["schemas"]["BigCommerceProtectedAppSections"];
            custom_app_sections?: components["schemas"]["CustomAppSections"];
        };
        /** Menus_getChannelMenus_Response_200 */
        Menus_getChannelMenus_Response_200: {
            data?: components["schemas"]["ChannelsChannelIdChannelMenusGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** channel_menus_Post */
        channel_menus_Post: {
            bigcommerce_protected_app_sections?: components["schemas"]["BigCommerceProtectedAppSections"];
            custom_app_sections?: components["schemas"]["CustomAppSections"];
        };
        /** ChannelsChannelIdChannelMenusPostResponsesContentApplicationJsonSchemaData */
        ChannelsChannelIdChannelMenusPostResponsesContentApplicationJsonSchemaData: {
            bigcommerce_protected_app_sections?: components["schemas"]["BigCommerceProtectedAppSections"];
            custom_app_sections?: components["schemas"]["CustomAppSections"];
        };
        /** Menus_createChannelMenus_Response_200 */
        Menus_createChannelMenus_Response_200: {
            data?: components["schemas"]["ChannelsChannelIdChannelMenusPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** Menus_deleteChannelMenus_Response_200 */
        Menus_deleteChannelMenus_Response_200: {
            data?: number;
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * ChannelsChannelIdMetafieldsGetParametersDirection
         * @enum {string}
         */
        ChannelsChannelIdMetafieldsGetParametersDirection: "asc" | "desc";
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
         * MetafieldBaseResourceType
         * @description The type of resource with which the metafield is associated.
         * @enum {string}
         */
        MetafieldBaseResourceType: "category" | "brand" | "product" | "variant";
        /** metafield_Base */
        metafield_Base: {
            /** @description Unique ID of the *Metafield*. */
            id?: number;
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
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field. */
            value?: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldBaseResourceType"];
            /** @description The ID for the resource with which the metafield is associated. */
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
        /** Metafields_getChannelMetafields_Response_200 */
        Metafields_getChannelMetafields_Response_200: {
            data?: components["schemas"]["metafield_Base"][];
            meta?: components["schemas"]["MetaWithFullPagination"];
        };
        /**
         * MetafieldPostPermissionSet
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
        MetafieldPostPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * metafield_Post
         * @description Metafield for products, categories, variants, and brands. The max number of metafields allowed on each product, category, variant, or brand is 250. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        metafield_Post: {
            /** @description Namespace for the metafield, for organizational purposes. This is set by the developer. */
            namespace: string;
            /** @description The name of the field. */
            key: string;
            /** @description The value of the field. */
            value: string;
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
            permission_set: components["schemas"]["MetafieldPostPermissionSet"];
            /** @description Description for the metafield. */
            description?: string;
        };
        /**
         * Metafields_createChannelMetafield_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Metafields_createChannelMetafield_Response_200: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** CreateChannelMetafieldRequestBadRequestError */
        CreateChannelMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * Metafields_getChannelMetafield_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Metafields_getChannelMetafield_Response_200: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * NotFound
         * @description Error payload for the BigCommerce API.
         */
        NotFound: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * MetafieldPutPermissionSet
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
        MetafieldPutPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * metafield_Put
         * @description Metafield for products, categories, variants, and brands. The max number of metafields allowed on each product, category, variant, or brand 250. For more information, see [Platform Limits](https://support.bigcommerce.com/s/article/Platform-Limits) in the Help Center.
         */
        metafield_Put: {
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field. */
            key?: string;
            /** @description The value of the field. */
            value?: string;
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
            permission_set?: components["schemas"]["MetafieldPutPermissionSet"];
            /** @description Description for the metafield. */
            description?: string;
        };
        /**
         * Metafields_updateChannelMetafield_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Metafields_updateChannelMetafield_Response_200: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** UpdateChannelMetafieldRequestBadRequestError */
        UpdateChannelMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * SiteSslStatus
         * @description Indicates if a private/dedicated SSL is installed on this site, or if itʼs using shared SSL.
         * @enum {string}
         */
        SiteSslStatus: "dedicated" | "shared";
        /**
         * UrlType
         * @description URL type
         * @enum {string}
         */
        UrlType: "checkout" | "primary" | "canonical";
        /** Url */
        Url: {
            /** @description URL of site */
            url?: string;
            /** @description URL type */
            type?: components["schemas"]["UrlType"];
            /**
             * Format: date-time
             * @description The date-time that this URL was created, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description The date-time that this URL was last updated, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string.
             */
            updated_at?: string;
        };
        /** Site */
        Site: {
            /** @description The ID of the site. */
            id?: number;
            /** @description The fully qualified URL (including host and scheme) where this site is hosted. All URLs generated for this site will be appended to this. */
            url?: string;
            /** @description The channel to which this site is attached. Each site belongs to a single channel, and each channel can have either zero or more sites. */
            channel_id?: number;
            /**
             * Format: date-time
             * @description The date-time that this site was created, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description The date-time that this site was last updated, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string.
             */
            updated_at?: string;
            /** @description Indicates if a private/dedicated SSL is installed on this site, or if itʼs using shared SSL. */
            ssl_status?: components["schemas"]["SiteSslStatus"];
            /** @description All URLs that belong to the site, including `primary`, `canonical`, and `checkout` URLs. */
            urls?: components["schemas"]["Url"][];
            /** @description Indicates whether the channel uses a custom checkout domain. When `false`, the checkout domain falls back to the default channel’s primary URL. */
            is_checkout_url_customized?: boolean;
        };
        /** Site_getChannelSite_Response_200 */
        Site_getChannelSite_Response_200: {
            data?: components["schemas"]["Site"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** site_Post */
        site_Post: {
            /** @description The Fully Qualified URL (including host and scheme) where this site is hosted. All URLs generated for this site will be appended to this. */
            url?: string;
            /** @description The channel this site is attached to. Each site belongs to a single channel, and each channel can have either zero or one sites. */
            channel_id?: number;
        };
        /** Site_createChannelSite_Response_200 */
        Site_createChannelSite_Response_200: {
            data?: components["schemas"]["Site"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** site_Put */
        site_Put: {
            /** @description The Fully Qualified URL (including host and scheme) where this site is hosted. All URLs generated for this site will be appended to this. */
            url?: string;
        };
        /** Site_updateChannelSite_Response_200 */
        Site_updateChannelSite_Response_200: {
            data?: components["schemas"]["Site"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** Site_deleteChannelSite_Response_200 */
        Site_deleteChannelSite_Response_200: Record<string, unknown>;
        /** PutCheckoutUrl */
        PutCheckoutUrl: {
            /**
             * Format: uri
             * @description Unique site checkout URL. It must be valid and a sub-domain of the primary channel URL. Note: The API will change all URLs using the HTTP protocol to HTTPS.
             */
            url?: string;
        };
        /** ChannelsChannelIdSiteCheckoutUrlPutResponsesContentApplicationJsonSchemaErrors */
        ChannelsChannelIdSiteCheckoutUrlPutResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** UpdateCheckoutUrlRequestUnprocessableEntityError */
        UpdateCheckoutUrlRequestUnprocessableEntityError: {
            /** @default 422 */
            status?: number;
            title?: string;
            /** @default /developer/api-reference/rest/overview#rest-http-status-codes */
            type?: string;
            errors?: components["schemas"]["ChannelsChannelIdSiteCheckoutUrlPutResponsesContentApplicationJsonSchemaErrors"];
        };
        /** ChannelsChannelIdSiteCheckoutUrlDeleteResponsesContentApplicationJsonSchemaData */
        ChannelsChannelIdSiteCheckoutUrlDeleteResponsesContentApplicationJsonSchemaData: Record<string, unknown>;
        /** Site Checkout URL_deleteCheckoutUrl_Response_200 */
        Site_Checkout_URL_deleteCheckoutUrl_Response_200: {
            data?: components["schemas"]["ChannelsChannelIdSiteCheckoutUrlDeleteResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["EmptyMeta"];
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
    channels_getChannels: {
        parameters: {
            query?: {
                /** @description Channels subresources that can be included in the response. */
                include?: components["schemas"]["ChannelsGetParametersInclude"];
                /** @description Filter items based on whether the channel is currently available for integration. Setting this query parameter to `true` will return channels with the status of `prelaunch`, `active` , `inactive`, `connected`, and `requires_action`. Setting this query parameter to `false` will return channels with the status of `disconnected`, `archived`, `deleted`, and `terminated`. */
                available?: boolean;
                /** @description Filter items by a comma-separated list of statuses. */
                "status:in"?: components["schemas"]["ChannelsGetParametersStatusInSchemaItems"][];
                /** @description Filter items by a comma-separated list of types. */
                "type:in"?: components["schemas"]["ChannelsGetParametersTypeInSchemaItems"][];
                /** @description Filter items by a comma-separated list of platforms. For a list of supported platforms, see [Platform](/developer/api-reference/rest/admin/management/channels#platform). */
                "platform:in"?: string[];
                /** @description Filter items by date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. */
                date_created?: string;
                /** @description Filter items by minimum date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by maximum date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields created before this date. */
                "date_created:max"?: string;
                /** @description Filter items by date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. */
                date_modified?: string;
                /** @description Filter items by minimum date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields modified after this date. */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields modified before this date. */
                "date_modified:max"?: string;
                /** @description Controls the number of items per page for paginated responses. */
                limit?: number;
                /** @description Specifies the page number for a paginated response. */
                page?: number;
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
            /** @description A list of channels. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Channels_getChannels_Response_200"];
                };
            };
            /** @description Invalid value is provided to the query parameter(s). */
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
    channels_createChannel: {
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
                "application/json": components["schemas"]["CreateChannelReq"];
            };
        };
        responses: {
            /** @description The requested channel. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Channels_createChannel_Response_200"];
                };
            };
            /** @description The request is missing one or more required fields or invalid data is submitted. Commonly, an invalid combination of `type` and `platform` was provided. */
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
    channels_getChannel: {
        parameters: {
            query?: {
                /** @description Channels subresources that can be included in the response. */
                include?: components["schemas"]["ChannelsChannelIdGetParametersInclude"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested channel, including its currency assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Channels_getChannel_Response_200"];
                };
            };
            /** @description A *Channel* with the provided ID was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    channels_updateChannel: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateChannelReq"];
            };
        };
        responses: {
            /** @description The requested channel. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Channels_updateChannel_Response_200"];
                };
            };
            /** @description A *Channel* with the provided ID was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description A *Channel* with the same combination of `name`, `platform`, and `type` already exists. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description When an invalid value or invalid field is submitted, a 422 response will be sent. Note that attempt to update a deleted or terminated channel will also result in 422 response. */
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
    activeTheme_getChannelActiveTheme: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The channel's active theme. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Active_Theme_getChannelActiveTheme_Response_200"];
                };
            };
            /** @description Active Theme of the *Channel* was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    batchMetafields_getChannelsMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on comma-separated metafieldʼs keys. Could be used with vanilla `key` query parameter. */
                "key:in"?: string[];
                /** @description Filter based on a metafieldʼs namespace. */
                namespace?: string;
                /** @description Filter based on comma-separated metafieldʼs namespaces. Could be used with vanilla `namespace` query parameter. */
                "namespace:in"?: string[];
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["ChannelsMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["ChannelsMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description Filter items by minimum date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields modified after this date. */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields modified before this date. */
                "date_modified:max"?: string;
                /** @description Filter items by minimum date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by maximum date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields created before this date. */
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
    batchMetafields_updateChannelsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldPut"][];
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
                    "application/json": components["schemas"]["UpdateChannelsMetafieldsRequestBadRequestError"];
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
    batchMetafields_createChannelsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldPost"][];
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
                    "application/json": components["schemas"]["CreateChannelsMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Unprocessable entity (The following fields are invalid.) */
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
    batchMetafields_deleteChannelsMetafields: {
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
                    "application/json": components["schemas"]["DeleteChannelsMetafieldsRequestBadRequestError"];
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
    currencyAssignments_getAllCurrencyAssignments: {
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
            /** @description A list of channel currency assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Currency_Assignments_getAllCurrencyAssignments_Response_200"];
                };
            };
        };
    };
    currencyAssignments_updateMultipleChannelsCurrencyAssignments: {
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
                "application/json": components["schemas"]["UpsertMultipleChannelsCurrencyAssignmentsReq"];
            };
        };
        responses: {
            /** @description A list of channel currency assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Currency_Assignments_updateMultipleChannelsCurrencyAssignments_Response_200"];
                };
            };
            /** @description The request is missing one or more required fields or invalid data is submitted. */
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
    currencyAssignments_createMultipleChannelsCurrencyAssignments: {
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
                "application/json": components["schemas"]["UpsertMultipleChannelsCurrencyAssignmentsReq"];
            };
        };
        responses: {
            /** @description A list of channel currency assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Currency_Assignments_createMultipleChannelsCurrencyAssignments_Response_200"];
                };
            };
            /** @description The request is missing one or more required fields or invalid data is submitted. */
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
    currencyAssignments_getSingleChannelCurrencyAssignments: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The channel's currency assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Currency_Assignments_getSingleChannelCurrencyAssignments_Response_200"];
                };
            };
            /** @description A *Channel* with the provided ID was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    currencyAssignments_updateSingleChannelCurrencyAssignments: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CurrencyRequiredWithoutChannelId"];
            };
        };
        responses: {
            /** @description The channel's currency assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Currency_Assignments_updateSingleChannelCurrencyAssignments_Response_200"];
                };
            };
            /** @description The request is missing one or more required fields or invalid data is submitted. */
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
    currencyAssignments_createSingleChannelCurrencyAssignments: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CurrencyRequiredWithoutChannelId"];
            };
        };
        responses: {
            /** @description The channel's currency assignments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Currency_Assignments_createSingleChannelCurrencyAssignments_Response_200"];
                };
            };
            /** @description The request is missing one or more required fields or invalid data is submitted. */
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
    currencyAssignments_deleteSingleChannelCurrencyAssignments: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The channel's currency assignments were deleted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Currency_Assignments_deleteSingleChannelCurrencyAssignments_Response_200"];
                };
            };
            /** @description A *Channel* with the provided ID was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listings_getChannelListings: {
        parameters: {
            query?: {
                /** @description Controls the number of items per page for paginated responses. */
                limit?: number;
                /** @description Specifies the prior listing ID in a limited (paginated) list of listings. */
                after?: number;
                /** @description Filter items by a comma-separated list of product IDs. */
                "product_id:in"?: number[];
                /** @description Filter items by date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. */
                date_created?: string;
                /** @description Filter items by minimum date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by maximum date created. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields created before this date. */
                "date_created:max"?: string;
                /** @description Filter items by date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. */
                date_modified?: string;
                /** @description Filter items by minimum date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields modified after this date. */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date modified. For example, `date_created=2024-05-14T09:34:00` or `date_created=2024-05-14`. Returns metafields modified before this date. */
                "date_modified:max"?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One or more channel listings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Listings_getChannelListings_Response_200"];
                };
            };
            /** @description Invalid channel ID is provided. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description When an invalid value or invalid query parameter is submitted, a 422 response will be sent. */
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
    listings_updateChannelListings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateMultipleListingsReq"];
            };
        };
        responses: {
            /** @description One or more channel listings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Listings_updateChannelListings_Response_200"];
                };
            };
            /** @description The request is missing one or more required fields or invalid data is submitted. Note that the `group_id` in the Invalid Listing ID example refers to `listing_id`. Please use `listing_id` instead of `group_id` in the request payload. */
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
    listings_createChannelListings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CreateMultipleListingsReq"];
            };
        };
        responses: {
            /** @description One or more channel listings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Listings_createChannelListings_Response_200"];
                };
            };
            /** @description The request is missing one or more required fields or invalid data is submitted. */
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
    listings_getChannelListing: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
                /** @description The ID of a channel listing. */
                listing_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested channel listing. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Listings_getChannelListing_Response_200"];
                };
            };
            /** @description A *Channel Listing* with the provided channel ID and listing ID was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    menus_getChannelMenus: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The channel's control-panel menus. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Menus_getChannelMenus_Response_200"];
                };
            };
        };
    };
    menus_createChannelMenus: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["channel_menus_Post"];
            };
        };
        responses: {
            /** @description The channel's control-panel menus. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Menus_createChannelMenus_Response_200"];
                };
            };
            /** @description Unprocessable entity (The following fields are invalid.) */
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
    menus_deleteChannelMenus: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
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
                    "application/json": components["schemas"]["Menus_deleteChannelMenus_Response_200"];
                };
            };
        };
    };
    metafields_getChannelMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs namespace. */
                namespace?: string;
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["ChannelsChannelIdMetafieldsGetParametersDirection"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Example response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_getChannelMetafields_Response_200"];
                };
            };
        };
    };
    metafields_createChannelMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["metafield_Post"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_createChannelMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateChannelMetafieldRequestBadRequestError"];
                };
            };
            /** @description The `Metafield` conflicts with another `Metafield`. This can result from duplicate unique key combinations of the appʼs client id, namespace, key, resource_type, and resource_id. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The `Metafield` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    metafields_getChannelMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
                /** @description The ID of the metafield. */
                metafield_id: string;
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
                    "application/json": components["schemas"]["Metafields_getChannelMetafield_Response_200"];
                };
            };
            /** @description Not found (A metafield was not found with this query). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    metafields_updateChannelMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
                /** @description The ID of the metafield. */
                metafield_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["metafield_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_updateChannelMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateChannelMetafieldRequestBadRequestError"];
                };
            };
            /** @description Not found (A metafield was not found with this query). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    metafields_deleteChannelMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
                /** @description The ID of the metafield. */
                metafield_id: string;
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
            /** @description Not found (A metafield was not found with this query). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    site_getChannelSite: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The site associated with the channel. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site_getChannelSite_Response_200"];
                };
            };
        };
    };
    site_updateChannelSite: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["site_Put"];
            };
        };
        responses: {
            /** @description The site associated with the channel. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site_updateChannelSite_Response_200"];
                };
            };
        };
    };
    site_createChannelSite: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["site_Post"];
            };
        };
        responses: {
            /** @description The site associated with the channel. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site_createChannelSite_Response_200"];
                };
            };
        };
    };
    site_deleteChannelSite: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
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
                    "application/json": components["schemas"]["Site_deleteChannelSite_Response_200"];
                };
            };
        };
    };
    siteCheckoutUrl_updateCheckoutUrl: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["PutCheckoutUrl"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site"];
                };
            };
            /** @description Unprocessable Entity. Your checkout and storefront must be within the same main domain like `example.com` and `subdomain.example.com` */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCheckoutUrlRequestUnprocessableEntityError"];
                };
            };
        };
    };
    siteCheckoutUrl_deleteCheckoutUrl: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of a channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK. `data` and `meta` are empty objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site_Checkout_URL_deleteCheckoutUrl_Response_200"];
                };
            };
        };
    };
}
