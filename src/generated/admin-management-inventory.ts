// Generated from https://docs.bigcommerce.com/openapi/admin-management-inventory.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/inventory/adjustments/absolute": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Absolute Adjustment
         * @description Override the existing inventory levels for an inventory item at a location. Use absolute adjustments as the default method for updating inventory. This endpoint batches requests, making them more resource friendly than the [Catalog API](/developer/api-reference/rest/admin/catalog/products/update-products). Absolute adjustments have lower complexity than [relative adjustments](/developer/api-reference/rest/admin/management/inventory/adjustments/post-relative-adjustment), which synchronize with orders.
         *
         *     **Limits**
         *     * For maximum inventory levels, see [Inventory adjustments](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#inventory-adjustments).
         *     * Limit of 2000 items for payload length, see [Optimizing performance](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#optimizing-performance) for more information.
         */
        put: operations["adjustments_put-absolute-adjustment"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/inventory/adjustments/relative": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Relative Adjustment
         * @description Add or subtract inventory for an inventory item at a location. Use this endpoint only when you do not know absolute quantities. For example, making order-related inventory changes through a third-party may require relative adjustments. Otherwise, use the [Absolute adjustment](/developer/api-reference/rest/admin/management/inventory/adjustments/put-absolute-adjustment) endpoint for updating inventory.
         *
         *     **Limits**
         *     * For maximum inventory levels, see [Inventory adjustments](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#inventory-adjustments).
         *     * Limit of 2000 items for payload length, see [Optimizing performance](/developer/docs/admin/catalog-and-inventory/inventory-adjustments#optimizing-performance) for more information.
         */
        post: operations["adjustments_post-relative-adjustment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/inventory/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Inventory at Locations
         * @description Return a list of inventory and inventory settings for all items in all locations.
         *
         *     **Limits**
         *     * Limit of 1000 items for payload length.
         */
        get: operations["items_get-inventory-items"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/inventory/locations/{location_id}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Inventory at Location
         * @description Return a list of inventory and inventory settings for all items in a location.
         *
         *     **Limits**
         *     * Limit of 1000 items for payload length.
         */
        get: operations["items_get-location-inventory-items"];
        /**
         * Update Inventory Settings for Location
         * @description Update inventory settings for items at a location.
         *
         *     **Limits**
         *     * Limit of 2000 items for payload length.
         */
        put: operations["items_put-location-inventory-items"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/inventory/locations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Locations
         * @description List locations. You can use optional filter parameters.
         *
         *     **Limits**
         *     * Limit of 50 concurrent requests.
         *     * Limit of 1000 items for payload length.
         */
        get: operations["locations_getLocations"];
        /**
         * Update Locations
         * @description Update existing locations.
         *
         *     **Limits**
         *     * Limit of 50 concurrent requests.
         *     * Limit of 100 active locations.
         */
        put: operations["locations_updateLocations"];
        /**
         * Create Locations
         * @description Create new locations.
         *
         *     **Limits**
         *     * Limit of 50 concurrent requests.
         *     * Limit of 100 active locations.
         */
        post: operations["locations_createLocations"];
        /**
         * Delete Locations
         * @description Delete existing locations.
         *
         *     You cannot delete locations that are shipping origins or have open order transactions. The location with a `location_id` of 1 is the storeʼs default shipping origin, and you cannot change the shipping origin.
         *
         *     You can delete locations assigned to pickup methods.
         *
         *     > Warning:
         *     >
         *     > Deleting locations that have inventory also deletes its stock.
         */
        delete: operations["locations_deleteLocations"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/inventory/locations/{location_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Metafields
         * @description Retrieve metafields for a location.
         */
        get: operations["metafields_getLocationMetafields"];
        put?: never;
        /**
         * Create Metafield
         * @description Create a location metafield.
         */
        post: operations["metafields_createLocationMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/inventory/locations/{location_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Metafield
         * @description Get a metafield by location.
         */
        get: operations["metafields_getLocationMetafield"];
        /**
         * Update Metafield
         * @description Update a metafield.
         */
        put: operations["metafields_updateLocationMetafield"];
        post?: never;
        /**
         * Delete Metafield
         * @description Delete a metafield.
         */
        delete: operations["metafields_deleteLocationMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/inventory/locations/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Metafields
         * @description Get all location metafields.
         */
        get: operations["batchMetafields_getLocationsMetafields"];
        /**
         * Update Multiple Metafields
         * @description Create multiple metafields.
         */
        put: operations["batchMetafields_updateLocationsMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createLocationsMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all location metafields.
         */
        delete: operations["batchMetafields_deleteLocationsMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** AdjustmentsAbsoluteRequestItemsItems0 */
        AdjustmentsAbsoluteRequestItemsItems0: {
            /** @description ID of location. This is empty in the case of the default allotment. */
            location_id: number;
            /** @description "Stock keeping unit" identifier of an item. */
            sku: string;
            /** @description Amount of items that will be moved. */
            quantity: number;
        };
        /** AdjustmentsAbsoluteRequestItemsItems1 */
        AdjustmentsAbsoluteRequestItemsItems1: {
            /** @description ID of location. This is empty in the case of the default allotment. */
            location_id: number;
            /** @description variant_id identifier of item. */
            variant_id: number;
            /** @description Amount of items that will be moved. */
            quantity: number;
        };
        /** AdjustmentsAbsoluteRequestItemsItems2 */
        AdjustmentsAbsoluteRequestItemsItems2: {
            /** @description ID of location. This is empty in the case of the default allotment. */
            location_id: number;
            /** @description product_id identifier of item. */
            product_id: number;
            /** @description Amount of items that will be moved. */
            quantity: number;
        };
        /** AdjustmentsAbsoluteRequestItemsItems */
        AdjustmentsAbsoluteRequestItemsItems: components["schemas"]["AdjustmentsAbsoluteRequestItemsItems0"] | components["schemas"]["AdjustmentsAbsoluteRequestItemsItems1"] | components["schemas"]["AdjustmentsAbsoluteRequestItemsItems2"];
        /** AdjustmentsAbsoluteRequest */
        AdjustmentsAbsoluteRequest: {
            /** @description Reason for the adjustment operation. */
            reason?: string;
            /** @description One of the `sku`, `product_id`, or `variant_id` is required to identify the item. */
            items: components["schemas"]["AdjustmentsAbsoluteRequestItemsItems"][];
        };
        /** SimpleTransactionResponse */
        SimpleTransactionResponse: {
            /** @description Unique identifier of performed action. */
            transaction_id?: string;
        };
        /**
         * ErrorResponseErrors
         * @description The detailed summary describing the particular error.
         */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            /** @description The HTTP status code generated by the origin server for this occurrence of the problem. */
            status?: number;
            /** @description Human readable error message. */
            title?: string;
            /** @description URL identifying the error type. Dereferencing the URL leads to documentation about the error type. */
            type?: string;
            /** @description The detailed summary describing the particular error. */
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /** AdjustmentsRelativeRequestItemsItems0 */
        AdjustmentsRelativeRequestItemsItems0: {
            /** @description ID of location. This is empty in the case of the default allotment. */
            location_id: number;
            /** @description "Stock keeping unit" identifier of an item. */
            sku: string;
            /** @description Amount of items that will be moved. */
            quantity: number;
        };
        /** AdjustmentsRelativeRequestItemsItems1 */
        AdjustmentsRelativeRequestItemsItems1: {
            /** @description ID of location. This is empty in the case of the default allotment. */
            location_id: number;
            /** @description ID of variant. */
            variant_id: number;
            /** @description Amount of items that will be moved. */
            quantity: number;
        };
        /** AdjustmentsRelativeRequestItemsItems2 */
        AdjustmentsRelativeRequestItemsItems2: {
            /** @description ID of location. This is empty in the case of the default allotment. */
            location_id: number;
            /** @description ID of product. */
            product_id: number;
            /** @description Amount of items that will be moved. */
            quantity: number;
        };
        /** AdjustmentsRelativeRequestItemsItems */
        AdjustmentsRelativeRequestItemsItems: components["schemas"]["AdjustmentsRelativeRequestItemsItems0"] | components["schemas"]["AdjustmentsRelativeRequestItemsItems1"] | components["schemas"]["AdjustmentsRelativeRequestItemsItems2"];
        /** AdjustmentsRelativeRequest */
        AdjustmentsRelativeRequest: {
            /** @description Reason for the adjustment operation. */
            reason?: string;
            /** @description One of the `sku`, `product_id`, or `variant_id` is required to identify the item. */
            items: components["schemas"]["AdjustmentsRelativeRequestItemsItems"][];
        };
        /** ItemResponseIdentity */
        ItemResponseIdentity: {
            /** @description "Stock keeping unit" identifier of an item. */
            sku?: string;
            /** @description ID of variant. */
            variant_id?: number;
            /** @description ID of product. */
            product_id?: number;
            /** @description Read-only reference to Catalog V2 API's SKU ID. `null` if the item is a base variant. */
            sku_id?: number | null;
        };
        /**
         * ItemResponseLocationsItemsSettingsBackorderMessage
         * @description The backorder message assigned to this item at this location.
         */
        ItemResponseLocationsItemsSettingsBackorderMessage: {
            id?: number;
            name?: string;
            /** @description The shopper-facing backorder message text. */
            message?: string;
            is_default?: boolean;
            /** Format: date-time */
            created_at?: string;
            /** Format: date-time */
            updated_at?: string;
        };
        /** ItemResponseLocationsItemsSettings */
        ItemResponseLocationsItemsSettings: {
            /** @description Decreases the amount available for selling items at that amount. */
            safety_stock?: number;
            /** @description Shows whether an item is available for purchase independent of quantity. */
            is_in_stock?: boolean;
            /** @description Inventory warning level for the product. The store owner will be informed when the product inventory level drops below the warning level. */
            warning_level?: number;
            /** @description Warehouse location identifier; bin picking number for the item. */
            bin_picking_number?: string;
            /** @description Maximum quantity that can be backordered for this item at this location. `null` means unlimited backorder. */
            backorder_limit?: number | null;
            /** @description The backorder message assigned to this item at this location. */
            backorder_message?: components["schemas"]["ItemResponseLocationsItemsSettingsBackorderMessage"] | null;
        };
        /** ItemResponseLocationsItems */
        ItemResponseLocationsItems: {
            /** @description ID of location. */
            location_id?: number;
            /** @description Code of location. */
            location_code?: string;
            /** @description Name of location. */
            location_name?: string;
            /** @description Available to sell. Total inventory on hand minus the safety stock. */
            available_to_sell?: number;
            /** @description Total inventory on hand. */
            total_inventory_onhand?: number;
            /** @description Current quantity of this item on backorder at this location. */
            qty_backordered?: number;
            /** @description Status of the location. Indicates whether a location is enabled. */
            location_enabled?: boolean;
            settings?: components["schemas"]["ItemResponseLocationsItemsSettings"];
        };
        /** ItemResponse */
        ItemResponse: {
            identity?: components["schemas"]["ItemResponseIdentity"];
            locations?: components["schemas"]["ItemResponseLocationsItems"][];
        };
        /**
         * MetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        MetaPaginationLinks: {
            /** @description The link to the previous page is returned in the response. */
            previous?: string;
            /** @description A link to the current page is returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /** MetaPagination */
        MetaPagination: {
            /** @description The total number of items in the result set. */
            total?: number;
            /** @description The total number of items in the collection on current page. */
            count?: number;
            /** @description The number of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description The page you are currently on within the collection. */
            current_page?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            /** @description Pagination links for the previous and next parts of the whole collection. */
            links?: components["schemas"]["MetaPaginationLinks"];
        };
        /** Meta */
        Meta: {
            pagination?: components["schemas"]["MetaPagination"];
        };
        /** Items_get-inventory-items_Response_200 */
        "Items_get-inventory-items_Response_200": {
            data?: components["schemas"]["ItemResponse"][];
            meta?: components["schemas"]["Meta"];
        };
        /** LocationItemsResponseIdentity */
        LocationItemsResponseIdentity: {
            /** @description "Stock keeping unit" identifier of item. */
            sku?: string;
            /** @description ID of variant. */
            variant_id?: number;
            /** @description ID of product. */
            product_id?: number;
        };
        /**
         * LocationItemsResponseSettingsBackorderMessage
         * @description The backorder message assigned to this item.
         */
        LocationItemsResponseSettingsBackorderMessage: {
            id?: number;
            name?: string;
            /** @description The shopper-facing backorder message text. */
            message?: string;
            is_default?: boolean;
            /** Format: date-time */
            created_at?: string;
            /** Format: date-time */
            updated_at?: string;
        };
        /** LocationItemsResponseSettings */
        LocationItemsResponseSettings: {
            /**
             * @description Safety stock. Decreases the amount available for selling an item. If missing, the value will remain the same.
             * @default 0
             */
            safety_stock?: number;
            /**
             * @description Shows whether an item is available for purchase independent of quantity.
             * @default true
             */
            is_in_stock?: boolean;
            /**
             * @description Inventory warning level for the product. The store owner will be informed when the product's inventory level drops below the warning level. If missing, the value will remain the same.
             * @default 0
             */
            warning_level?: number;
            /** @description Warehouse location identifier; bin picking number for the item. */
            bin_picking_number?: string;
            /** @description Maximum quantity that can be backordered for this item. `null` means unlimited backorder. */
            backorder_limit?: number | null;
            /** @description The backorder message assigned to this item. */
            backorder_message?: components["schemas"]["LocationItemsResponseSettingsBackorderMessage"] | null;
        };
        /** LocationItemsResponse */
        LocationItemsResponse: {
            identity?: components["schemas"]["LocationItemsResponseIdentity"];
            /** @description Amount of available items. */
            available_to_sell?: number;
            /** @description Amount of available items on hand minus `safety_stock`. */
            total_inventory_onhand?: number;
            /** @description Current quantity of this item on backorder. */
            qty_backordered?: number;
            settings?: components["schemas"]["LocationItemsResponseSettings"];
        };
        /** Items_get-location-inventory-items_Response_200 */
        "Items_get-location-inventory-items_Response_200": {
            data?: components["schemas"]["LocationItemsResponse"][];
            meta?: components["schemas"]["Meta"];
        };
        /** LocationItemsSettingsRequestSettingsItemsIdentity0 */
        LocationItemsSettingsRequestSettingsItemsIdentity0: {
            /** @description "Stock keeping unit" identifier of an item. */
            sku?: string;
        };
        /** LocationItemsSettingsRequestSettingsItemsIdentity1 */
        LocationItemsSettingsRequestSettingsItemsIdentity1: {
            /** @description ID of variant. */
            variant_id?: number;
        };
        /** LocationItemsSettingsRequestSettingsItemsIdentity2 */
        LocationItemsSettingsRequestSettingsItemsIdentity2: {
            /** @description ID of product. */
            product_id?: number;
        };
        /**
         * LocationItemsSettingsRequestSettingsItemsIdentity
         * @description One of the `sku`, `product_id`, or `variant_id` is required to identify the item.
         */
        LocationItemsSettingsRequestSettingsItemsIdentity: components["schemas"]["LocationItemsSettingsRequestSettingsItemsIdentity0"] | components["schemas"]["LocationItemsSettingsRequestSettingsItemsIdentity1"] | components["schemas"]["LocationItemsSettingsRequestSettingsItemsIdentity2"];
        /** LocationItemsSettingsRequestSettingsItems */
        LocationItemsSettingsRequestSettingsItems: {
            /** @description One of the `sku`, `product_id`, or `variant_id` is required to identify the item. */
            identity?: components["schemas"]["LocationItemsSettingsRequestSettingsItemsIdentity"];
            /** @description Safety stock. Decreases the amount available for selling items at that amount. If missing, the value will remain the same. */
            safety_stock?: number;
            /** @description Shows whether an item is available for purchase independent of quantity. If missing, the value will remain the same. */
            is_in_stock?: boolean;
            /** @description Inventory warning level for the product. The store owner will be informed when the product's inventory level drops below the warning level. If missing, the value will remain the same. */
            warning_level?: number;
            /** @description Warehouse location identifier; bin picking number for the item. */
            bin_picking_number?: string;
            /** @description Maximum quantity that can be backordered for this item. If missing, the value will remain the same. `null` means unlimited backorder. */
            backorder_limit?: number | null;
        };
        /** LocationItemsSettingsRequest */
        LocationItemsSettingsRequest: {
            settings: components["schemas"]["LocationItemsSettingsRequestSettingsItems"][];
        };
        /**
         * LocationsCreateRequestItemsTypeId
         * @description Describe type of given location.
         * @default PHYSICAL
         * @enum {string}
         */
        LocationsCreateRequestItemsTypeId: "PHYSICAL" | "VIRTUAL";
        /** OperatingHoursForDay */
        OperatingHoursForDay: {
            /**
             * @description Boolean variable that defines if the location is open or not.
             * @default false
             */
            open?: boolean;
            /**
             * Format: string
             * @description Opening time.
             */
            opening?: string;
            /**
             * Format: string
             * @description Closing time.
             */
            closing?: string;
        };
        /**
         * OperatingHours
         * @description Schedule with opening and closing hours for each day of the week.
         */
        OperatingHours: {
            sunday?: components["schemas"]["OperatingHoursForDay"];
            monday?: components["schemas"]["OperatingHoursForDay"];
            tuesday?: components["schemas"]["OperatingHoursForDay"];
            wednesday?: components["schemas"]["OperatingHoursForDay"];
            thursday?: components["schemas"]["OperatingHoursForDay"];
            friday?: components["schemas"]["OperatingHoursForDay"];
            saturday?: components["schemas"]["OperatingHoursForDay"];
        };
        /**
         * LocationsCreateRequestItemsAddressGeoCoordinates
         * @description Object with latitude and longitude that points at the location.
         */
        LocationsCreateRequestItemsAddressGeoCoordinates: {
            /** @description Latitude. */
            latitude: number;
            /** @description Longitude. */
            longitude: number;
        };
        /**
         * LocationsCreateRequestItemsAddress
         * @description Address is required if the locationʼs `type_id` is `PHYSICAL`.
         */
        LocationsCreateRequestItemsAddress: {
            /** @description Main address information. */
            address1: string;
            /** @description Additional address information. */
            address2?: string;
            /** @description The city where the location is located. */
            city: string;
            /**
             * Format: enum
             * @description The state where the location is located.
             */
            state: string;
            /** @description Zip code of the location. */
            zip: string;
            /**
             * Format: email
             * @description Email of the location.
             */
            email: string;
            /** @description Phone number of the location. */
            phone?: string;
            /** @description Object with latitude and longitude that points at the location. */
            geo_coordinates: components["schemas"]["LocationsCreateRequestItemsAddressGeoCoordinates"];
            /**
             * Format: enum
             * @description ISO 3166-1 alpha-3 code.
             */
            country_code: string;
        };
        /** BlackoutHoursItems */
        BlackoutHoursItems: {
            label: string;
            /** Format: date */
            date: string;
            open: boolean;
            /**
             * Format: string
             * @default 00:00
             */
            opening?: string;
            /**
             * Format: string
             * @default 00:00
             */
            closing?: string;
            /** @default false */
            all_day?: boolean;
            /** @default false */
            annual?: boolean;
        };
        /** BlackoutHours */
        BlackoutHours: components["schemas"]["BlackoutHoursItems"][];
        /** LocationsCreateRequestItems */
        LocationsCreateRequestItems: {
            /** @description Location user-defined unique identifier. */
            code?: string;
            /** @description Location label. */
            label?: string;
            /** @description Description of location. This field can be returned by the GraphQL Storefront API so that additional details can be exposed to customers on the storefront (customer-facing). */
            description?: string;
            /**
             * @description Indicates if the third-party system is the source of truth for inventory values. If set to true, manually editing inventory in the BigCommerce control panel will be disabled.
             * @default false
             */
            managed_by_external_source?: boolean;
            /**
             * @description Describe type of given location.
             * @default PHYSICAL
             */
            type_id?: components["schemas"]["LocationsCreateRequestItemsTypeId"];
            /** @default true */
            enabled?: boolean;
            operating_hours?: components["schemas"]["OperatingHours"];
            /** @description Time zone of location. For a list of valid time zones, please view: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones. */
            time_zone?: string;
            /** @description Address is required if the locationʼs `type_id` is `PHYSICAL`. */
            address?: components["schemas"]["LocationsCreateRequestItemsAddress"];
            /** @default true */
            storefront_visibility?: boolean;
            special_hours?: components["schemas"]["BlackoutHours"];
        };
        /** LocationsCreateRequest */
        LocationsCreateRequest: components["schemas"]["LocationsCreateRequestItems"][];
        /**
         * LocationResponseTypeId
         * @description Describe type of given location.
         * @default PHYSICAL
         * @enum {string}
         */
        LocationResponseTypeId: "PHYSICAL" | "VIRTUAL";
        /**
         * LocationResponseAddressGeoCoordinates
         * @description Object with latitude and longitude that points at the location.
         */
        LocationResponseAddressGeoCoordinates: {
            /** @description Latitude. */
            latitude?: number | null;
            /** @description Longitude. */
            longitude?: number | null;
        };
        /** LocationResponseAddress */
        LocationResponseAddress: {
            /** @description Main address information. */
            address1?: string;
            /** @description Additional address information. */
            address2?: string;
            /** @description The city where the location is located. */
            city?: string;
            /** @description The state where the location is located. */
            state?: string;
            /** @description Zip code of the location. */
            zip?: string;
            /**
             * Format: email
             * @description Email of the location.
             */
            email?: string;
            /** @description Phone number of the location. */
            phone?: string;
            /** @description Object with latitude and longitude that points at the location. */
            geo_coordinates?: components["schemas"]["LocationResponseAddressGeoCoordinates"];
            /** @description ISO 3166-1 alpha-3 code. */
            country_code?: string;
        };
        /** LocationResponseSpecialHoursItems */
        LocationResponseSpecialHoursItems: {
            label?: string;
            /** Format: date */
            date?: string;
            open?: boolean;
            /**
             * Format: string
             * @default 00:00
             */
            opening?: string;
            /**
             * Format: string
             * @default 00:00
             */
            closing?: string;
            /** @default false */
            all_day?: boolean;
            /** @default false */
            annual?: boolean;
        };
        /** LocationResponse */
        LocationResponse: {
            /** @description Location immutable unique identifier. */
            id?: number;
            /** @description Location user-defined unique identifier. */
            code?: string;
            /** @description Location label. */
            label?: string;
            /** @description Description of location. */
            description?: string | null;
            /**
             * @description Indicates if the third-party system is the source of truth for inventory values. If set to true, manually editing inventory in the BigCommerce control panel will be disabled.
             * @default false
             */
            managed_by_external_source?: boolean;
            /**
             * @description Describe type of given location.
             * @default PHYSICAL
             */
            type_id?: components["schemas"]["LocationResponseTypeId"];
            /**
             * @description Indicator of accessibility of the location.
             * @default true
             */
            enabled?: boolean;
            operating_hours?: components["schemas"]["OperatingHours"] | null;
            /** @description Time zone of location. */
            time_zone?: string | null;
            /**
             * Format: date-time
             * @description Time when location was created.
             */
            created_at?: string;
            /**
             * Format: date-time
             * @description Time of last update of the location.
             */
            updated_at?: string;
            address?: components["schemas"]["LocationResponseAddress"];
            /**
             * @description Indicator of accessibility of location on the storefront.
             * @default true
             */
            storefront_visibility?: boolean;
            special_hours?: components["schemas"]["LocationResponseSpecialHoursItems"][];
        };
        /** Locations_getLocations_Response_200 */
        Locations_getLocations_Response_200: {
            data?: components["schemas"]["LocationResponse"][];
            meta?: components["schemas"]["Meta"];
        };
        /**
         * LocationsUpdateRequestItemsTypeId
         * @description Describe type of given location.
         * @default PHYSICAL
         * @enum {string}
         */
        LocationsUpdateRequestItemsTypeId: "PHYSICAL" | "VIRTUAL";
        /**
         * LocationsUpdateRequestItemsAddressGeoCoordinates
         * @description Object with latitude and longitude that points at the location.
         */
        LocationsUpdateRequestItemsAddressGeoCoordinates: {
            /** @description Latitude. */
            latitude: number;
            /** @description Longitude. */
            longitude: number;
        };
        /**
         * LocationsUpdateRequestItemsAddressCountryCode
         * @description ISO 3166-1 alpha-3 code.
         * @default US
         * @enum {string}
         */
        LocationsUpdateRequestItemsAddressCountryCode: "US";
        /** LocationsUpdateRequestItemsAddress */
        LocationsUpdateRequestItemsAddress: {
            /** @description Main address information. */
            address1?: string;
            /** @description Additional address information. */
            address2?: string;
            /** @description The city where the location is located. */
            city?: string;
            /** @description The state where the location is located. */
            state?: string;
            /** @description Zip code of the location. */
            zip?: string;
            /**
             * Format: email
             * @description Email of the location.
             */
            email?: string;
            /** @description Phone number of the location. */
            phone?: string;
            /** @description Object with latitude and longitude that points at the location. */
            geo_coordinates?: components["schemas"]["LocationsUpdateRequestItemsAddressGeoCoordinates"];
            /** @description ISO 3166-1 alpha-3 code. */
            country_code: components["schemas"]["LocationsUpdateRequestItemsAddressCountryCode"];
        };
        /**
         * LocationsUpdateRequestItems
         * @description A request to update an existing locations.
         */
        LocationsUpdateRequestItems: {
            /** @description Location immutable unique identifier. */
            id: number;
            /** @description Location user-defined unique identifier. */
            code?: string;
            /** @description Location label. */
            label?: string;
            /** @description Description of location. */
            description?: string;
            /**
             * @description Indicates if the third-party system is the source of truth for inventory values. If set to true, manually editing inventory in the BigCommerce control panel will be disabled.
             * @default false
             */
            managed_by_external_source?: boolean;
            /**
             * @description Describe type of given location.
             * @default PHYSICAL
             */
            type_id?: components["schemas"]["LocationsUpdateRequestItemsTypeId"];
            /**
             * @description Indicator of accessibility of the location.
             * @default true
             */
            enabled?: boolean;
            operating_hours?: components["schemas"]["OperatingHours"];
            /** @description Time zone of location. */
            time_zone?: string;
            address?: components["schemas"]["LocationsUpdateRequestItemsAddress"];
            /**
             * @description Indicator of accessibility of location on the storefront.
             * @default true
             */
            storefront_visibility?: boolean;
            special_hours?: components["schemas"]["BlackoutHours"];
        };
        /** LocationsUpdateRequest */
        LocationsUpdateRequest: components["schemas"]["LocationsUpdateRequestItems"][];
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
        MetafieldResourceType: "location";
        /**
         * Metafield
         * @description Allows app partners to write custom data to various resources in the API.
         */
        Metafield: {
            /** @description Unique ID for the metafield. */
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
            /** @description Description for the metafields. */
            description?: string;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldResourceType"];
            /** @description The unique identifier for the resource with which the metafield is associated. */
            resource_id?: number;
            /**
             * Format: date-time
             * @description Date and time when the metafield was created.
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
         * InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMetaPaginationLinks
         * @description Pagination links for parts of the whole collection.
         */
        InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMetaPaginationLinks: {
            /** @description A link to the current page is returned in the response. */
            current?: string;
        };
        /** InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMetaPagination */
        InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMetaPagination: {
            /** @description The total number of items in the result set. */
            total?: number;
            /** @description The total number of items in the collection on current page. */
            count?: number;
            /** @description The number of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description The page you are currently on within the collection. */
            current_page?: number;
            /** @description The total number of pages in the collection. */
            total_pages?: number;
            /** @description Pagination links for parts of the whole collection. */
            links?: components["schemas"]["InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMetaPaginationLinks"];
        };
        /** InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMeta */
        InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMeta: {
            pagination?: components["schemas"]["InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMetaPagination"];
        };
        /** Metafields_getLocationMetafields_Response_200 */
        Metafields_getLocationMetafields_Response_200: {
            data?: components["schemas"]["Metafield"][];
            meta?: components["schemas"]["InventoryLocationsLocationIdMetafieldsGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * MetafieldBasePermissionSet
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
        MetafieldBasePermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldBase
         * @description Common metafield properties.
         */
        MetafieldBase: {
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
            permission_set?: components["schemas"]["MetafieldBasePermissionSet"];
            /** @description Description for the metafields. */
            description?: string;
        };
        /** InventoryLocationsLocationIdMetafieldsPostResponsesContentApplicationJsonSchemaMeta */
        InventoryLocationsLocationIdMetafieldsPostResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Metafields_createLocationMetafield_Response_200 */
        Metafields_createLocationMetafield_Response_200: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["InventoryLocationsLocationIdMetafieldsPostResponsesContentApplicationJsonSchemaMeta"];
        };
        /** CreateLocationMetafieldRequestBadRequestError */
        CreateLocationMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** CreateLocationMetafieldRequestConflictError */
        CreateLocationMetafieldRequestConflictError: {
            /** @description The HTTP status code generated by the origin server for this occurrence of the problem. */
            status?: number;
            /** @description Human readable error message. */
            title?: string;
            /** @description URL identifying the error type. Dereferencing the URL leads to documentation about the error type. */
            type?: string;
        };
        /** InventoryLocationsLocationIdMetafieldsMetafieldIdGetResponsesContentApplicationJsonSchemaMeta */
        InventoryLocationsLocationIdMetafieldsMetafieldIdGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Metafields_getLocationMetafield_Response_200 */
        Metafields_getLocationMetafield_Response_200: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["InventoryLocationsLocationIdMetafieldsMetafieldIdGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** InventoryLocationsLocationIdMetafieldsMetafieldIdPutResponsesContentApplicationJsonSchemaMeta */
        InventoryLocationsLocationIdMetafieldsMetafieldIdPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Metafields_updateLocationMetafield_Response_200 */
        Metafields_updateLocationMetafield_Response_200: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["InventoryLocationsLocationIdMetafieldsMetafieldIdPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /** UpdateLocationMetafieldRequestBadRequestError */
        UpdateLocationMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * InventoryLocationsMetafieldsGetParametersDirection
         * @enum {string}
         */
        InventoryLocationsMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * InventoryLocationsMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        InventoryLocationsMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date modified";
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
         * InventoryLocationsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        InventoryLocationsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * InventoryLocationsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        InventoryLocationsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set: components["schemas"]["InventoryLocationsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID of the location with which the metafield is associated. */
            resource_id: number;
        };
        /**
         * MetaFieldCollectionResponsePostPutMeta
         * @description Batch outcome counts for the write request.
         */
        MetaFieldCollectionResponsePostPutMeta: {
            /** @description Total number of metafields in the request. */
            total?: number;
            /** @description Number of metafields written successfully. */
            success?: number;
            /** @description Number of metafields that failed. Always 0 for a 200 response. */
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
            /** @description Batch outcome counts for the write request. */
            meta?: components["schemas"]["MetaFieldCollectionResponsePostPutMeta"];
        };
        /** CreateLocationsMetafieldsRequestBadRequestError */
        CreateLocationsMetafieldsRequestBadRequestError: {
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
         * InventoryLocationsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        InventoryLocationsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * InventoryLocationsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        InventoryLocationsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set?: components["schemas"]["InventoryLocationsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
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
        /** UpdateLocationsMetafieldsRequestBadRequestError */
        UpdateLocationsMetafieldsRequestBadRequestError: {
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
    "adjustments_put-absolute-adjustment": {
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
                "application/json": components["schemas"]["AdjustmentsAbsoluteRequest"];
            };
        };
        responses: {
            /** @description Request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SimpleTransactionResponse"];
                };
            };
            /** @description Incorrect entity. */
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
    "adjustments_post-relative-adjustment": {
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
                "application/json": components["schemas"]["AdjustmentsRelativeRequest"];
            };
        };
        responses: {
            /** @description Request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SimpleTransactionResponse"];
                };
            };
            /** @description Incorrect entity. The adjustment was not valid. This is the result of missing required fields or invalid data. See the response for more details. */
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
    "items_get-inventory-items": {
        parameters: {
            query?: {
                /** @description List of `sku` separated by comma. */
                "sku:in"?: string;
                /** @description List of `variant_id` separated by comma. */
                "variant_id:in"?: number;
                /** @description List of `product_id` separated by comma. */
                "product_id:in"?: number;
                /** @description Comma separated list of `location_id`. */
                "location_id:in"?: number;
                /** @description Comma separated list of `location_code`. */
                "location_code:in"?: string;
                /** @description Specifies the page number in a limited (paginated) list. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list. */
                limit?: number;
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
            /** @description Request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Items_get-inventory-items_Response_200"];
                };
            };
        };
    };
    "items_get-location-inventory-items": {
        parameters: {
            query?: {
                /** @description List of `variant_id` separated by comma. */
                "variant_id:in"?: number;
                /** @description List of `product_id` separated by comma. */
                "product_id:in"?: number;
                /** @description List of `sku` separated by comma. */
                "sku:in"?: string;
                /** @description Specifies the page number in a limited (paginated) list. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier for a location. */
                location_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Items_get-location-inventory-items_Response_200"];
                };
            };
            /** @description Request has been rejected due to resource not being found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    "items_put-location-inventory-items": {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier for a location. */
                location_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["LocationItemsSettingsRequest"];
            };
        };
        responses: {
            /** @description Request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SimpleTransactionResponse"];
                };
            };
            /** @description Incorrect entity. Item was not valid due to missing required fields or invalid data. See the response for more details. */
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
    locations_getLocations: {
        parameters: {
            query?: {
                /** @description Comma separated list of `location_id`. */
                "location_id:in"?: number;
                /** @description Comma separated list of `location_code`. */
                "location_code:in"?: string;
                /** @description Comma separated list of locations type codes. */
                "type_id:in"?: string;
                /** @description Filter whether an external source manages location inventory levels. */
                managed_by_external_source?: boolean;
                /** @description Filter by active locations flag; return both if not specified. */
                is_active?: boolean;
                /** @description Filter by storefront_visibility flag; return both if not specified. */
                storefront_visibility?: boolean;
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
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
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Locations_getLocations_Response_200"];
                };
            };
        };
    };
    locations_updateLocations: {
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
                "application/json": components["schemas"]["LocationsUpdateRequest"];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SimpleTransactionResponse"];
                };
            };
            /** @description Incorrect entity. Locations were not valid. This results from missing required fields, invalid data, or partial error. See the response for more details. */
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
    locations_createLocations: {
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
                "application/json": components["schemas"]["LocationsCreateRequest"];
            };
        };
        responses: {
            /** @description Locations have been successfully created. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SimpleTransactionResponse"];
                };
            };
            /** @description Incorrect entity. Locations were not valid. This results from missing required fields, invalid data, or partial error. See the response for more details. */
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
    locations_deleteLocations: {
        parameters: {
            query: {
                /** @description Comma separated list of `location_id`. */
                "location_id:in": number;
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
            /** @description The locations were deleted. The response has no body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Request has been rejected due to resource not being found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Incorrect entity. The location is not valid. This error is the result of missing required fields or  invalid data. See the response for more details. */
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
    metafields_getLocationMetafields: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier for a location. */
                location_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_getLocationMetafields_Response_200"];
                };
            };
        };
    };
    metafields_createLocationMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier for a location. */
                location_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldBase"];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_createLocationMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Metafield is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateLocationMetafieldRequestBadRequestError"];
                };
            };
            /** @description The `Metafield` conflicted with another `Metafield`. This can result from duplicate unique key combinations of the appʼs client id, namespace, key, resource_type, and resource_id. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateLocationMetafieldRequestConflictError"];
                };
            };
            /** @description The `Metafield` was not valid. This is the result of missing required fields or invalid data. See the response for more details. */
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
    metafields_getLocationMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier for a location. */
                location_id: number;
                /** @description Unique identifier for a metafield. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_getLocationMetafield_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    metafields_updateLocationMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier for a location. */
                location_id: number;
                /** @description Unique identifier for a metafield. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldBase"];
            };
        };
        responses: {
            /** @description The request has been successfully processed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_updateLocationMetafield_Response_200"];
                };
            };
            /** @description Bad Request. Metafield is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateLocationMetafieldRequestBadRequestError"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    metafields_deleteLocationMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier for a location. */
                location_id: number;
                /** @description Unique identifier for a metafield. */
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
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    batchMetafields_getLocationsMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on comma-separated metafieldʼs keys. Could be used with vanilla 'key' query parameter. */
                "key:in"?: string[];
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Filter based on comma-separated metafieldʼs namespaces. Could be used with vanilla 'namespace' query parameter. */
                "namespace:in"?: string[];
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["InventoryLocationsMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["InventoryLocationsMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description 'Query parameter that lets you filter by the minimum date modified, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified after this date.' */
                "date_modified:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date modified, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified before this date.' */
                "date_modified:max"?: string;
                /** @description 'Query parameter that lets you filter by the minimum date created, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created after this date.' */
                "date_created:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date created, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created before this date.' */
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
    batchMetafields_updateLocationsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["InventoryLocationsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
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
            /** @description Bad Request. Metafield is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateLocationsMetafieldsRequestBadRequestError"];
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
    batchMetafields_createLocationsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["InventoryLocationsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description List of created `Metafield` objects. # TODO */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_POST_PUT"];
                };
            };
            /** @description Bad Request. Metafield is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateLocationsMetafieldsRequestBadRequestError"];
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
    batchMetafields_deleteLocationsMetafields: {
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
