// Generated from https://docs.bigcommerce.com/openapi/admin-management-store-information-v2.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Store Information
         * @description Returns metadata about the global settings for a store. Some of these values are independently configurable on a per-storefront or per-channel basis. For channel overrides, see [Store Settings](/developer/api-reference/rest/admin/management/settings).
         */
        get: operations["storeInformation_getStoreInformation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/time": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get System Timestamp
         * @description Returns the system timestamp at the time of the request. The time resource is useful for validating API authentication details and testing client connections.
         */
        get: operations["timeZone_getSystemTimestamp"];
        put?: never;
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
        /** DateFormat */
        DateFormat: {
            /** @description A string that defines dates’ display format, in the pattern `M jS Y`. */
            display?: string;
            /** @description A string that defines the CSV export format for orders, customers, and products, in the pattern `M jS Y`. */
            export?: string;
            /** @description A string that defines dates’ extended-display format, in the pattern `M jS Y @ g:i A`. */
            extended_display?: string;
        };
        /** Timezone */
        Timezone: {
            /** @description A string identifying the time zone, in the format `Continent/City`. */
            name?: string;
            /** @description A negative or positive number, identifying the offset from UTC/GMT, in seconds, during winter/standard time. */
            raw_offset?: number;
            /** @description A negative or positive number, identifying the offset from UTC/GMT, in seconds, during summer/daylight saving time. */
            dst_offset?: number;
            /** @description A boolean indicating whether this time zone observes daylight saving time. */
            dst_correction?: boolean;
            date_format?: components["schemas"]["DateFormat"];
        };
        /** StoreInformationLogo0 */
        StoreInformationLogo0: {
            url?: string;
        };
        /**
         * StoreInformationLogo
         * @description Either an object describing the logo image, or an empty array.
         */
        StoreInformationLogo: components["schemas"]["StoreInformationLogo0"] | unknown[];
        /**
         * StoreInformationFeaturesCheckoutType
         * @description What type of checkout is enabled on the store. Possible values returned are optimized, single (one page), single_customizable (one page for developers), klarna.
         * @enum {string}
         */
        StoreInformationFeaturesCheckoutType: "optimized" | "single" | "single_customizable" | "klarna" | "custom";
        /** StoreInformationFeaturesStorefrontLimits */
        StoreInformationFeaturesStorefrontLimits: {
            /**
             * @description Describes the number of storefronts active on the store. If `multi_storefront_enabled` is `false`, this value is `1`.
             * @default 1
             */
            active?: number;
            /**
             * @description Describes the total number of storefronts associated with the store, including both active and inactive storefronts. The default varies based on store plan.
             * @default 1
             */
            total_including_inactive?: number;
        };
        /**
         * StoreInformationFeatures
         * @description Describes some aspects of the storeʼs tech stack and configuration settings that affect the features available for the store to use.
         */
        StoreInformationFeatures: {
            /**
             * @description Indicates whether a store is using a Stencil theme.
             * @default true
             */
            stencil_enabled?: boolean;
            /** @description Indicates whether there is site-wide https. */
            sitewidehttps_enabled?: boolean;
            /** @description The ID of the Facebook by Meta catalog. If there is none, this endpoint returns an empty string. */
            facebook_catalog_id?: string;
            /** @description What type of checkout is enabled on the store. Possible values returned are optimized, single (one page), single_customizable (one page for developers), klarna. */
            checkout_type?: components["schemas"]["StoreInformationFeaturesCheckoutType"];
            wishlists_enabled?: boolean;
            /**
             * @description Describes whether you can use the [GraphQL Storefront API](/developer/docs/storefront/guides/graphql-storefront-api/overview) on this store.
             * @default true
             */
            graphql_storefront_api_enabled?: boolean;
            /** @description Indicates whether the store is tracking the values of the cookie and privacy consent settings that the shopper consented to and configured. */
            shopper_consent_tracking_enabled?: boolean;
            /**
             * @description Indicates whether the storeʼs plan provides the possibility of using more than one storefront or sales channel. Internally, this value indicates whether the store has the MSF feature flag enabled.
             * @default false
             */
            multi_storefront_enabled?: boolean;
            storefront_limits?: components["schemas"]["StoreInformationFeaturesStorefrontLimits"];
        };
        /** StoreInformation */
        StoreInformation: {
            /** @description The store hash, a unique store identifier. */
            id?: string;
            /**
             * Format: uuid
             * @description The UUID of the account to which the store belongs.
             */
            account_uuid?: string;
            /** @description Primary domain name. */
            domain?: string;
            /** @description Store’s current HTTPS URL. */
            secure_url?: string;
            /** @description The secure hostname of the control panel. */
            control_panel_base_url?: string;
            /** @description The status of the store. */
            status?: string;
            /** @description Store’s name. */
            name?: string;
            /** @description Primary contact’s first name (as defined during the store sign-up process). */
            first_name?: string;
            /** @description Primary contact’s last name (as defined during the store sign-up process). */
            last_name?: string;
            /** @description Display address. */
            address?: string;
            /** @description Country where the store is located (as defined during the store sign-up process). */
            country?: string;
            /** @description Two-letter ISO 3166-1 country code */
            country_code?: string;
            /** @description The infrastructure region where the store is located. Use this to determine where to place supporting infrastructure for minimum latency to the store. Compare against GCP regions on https://cloud.google.com/compute/docs/regions-zones */
            infrastructure_region?: string;
            /** @description Display phone number. */
            phone?: string;
            /** @description Email address of the store administrator/owner. */
            admin_email?: string;
            /** @description Email address for orders and fulfillment. */
            order_email?: string;
            /** @description The URL of the favicon image associated with the website. This should be a valid URL pointing to an `.ico` or other supported icon format file. */
            favicon_url?: string;
            timezone?: components["schemas"]["Timezone"];
            /** @description Default language code. */
            language?: string;
            /** @description Default currency code. */
            currency?: string;
            /** @description Default symbol for values in the currency. */
            currency_symbol?: string;
            /** @description Default decimal separator for values in the currency. */
            decimal_separator?: string;
            /** @description Default thousands separator for values in the currency. */
            thousands_separator?: string;
            /** @description Default decimal places for values in the currency. */
            decimal_places?: number;
            /** @description Default position of the currency symbol (left or right). */
            currency_symbol_location?: string;
            /** @description Default weight units (metric or imperial). */
            weight_units?: string;
            /** @description Default dimension units (metric or imperial). */
            dimension_units?: string;
            /** @description The number of decimal places. */
            dimension_decimal_places?: number;
            /** @description The symbol that separates the whole numbers from the decimal points. */
            dimension_decimal_token?: string;
            /** @description The symbol used to denote thousands. */
            dimension_thousands_token?: string;
            /** @description Name of the BigCommerce plan to which this store is subscribed. */
            plan_name?: string;
            /** @description Level of the BigCommerce plan to which this store is subscribed. */
            plan_level?: string;
            /** @description Whether the payment plan associated with the store is still in the trial phase. */
            plan_is_trial?: boolean;
            /** @description Industry, or vertical category, in which the business operates. (As selected from drop-down list during the store sign-up process.) */
            industry?: string;
            /** @description Either an object describing the logo image, or an empty array. */
            logo?: components["schemas"]["StoreInformationLogo"];
            /** @description A Boolean value that indicates whether or not prices are entered with tax. */
            is_price_entered_with_tax?: boolean;
            /** @description The numeric ID of the store. This is a different unique ID than the store hash. */
            store_id?: number;
            /**
             * @description The ID of the default channel. The ID of the first hosted storefront created on the store is `1`.
             * @default 1
             */
            default_channel_id?: number;
            /** @description The BigCommerce ID of the website associated with the default storefront. */
            default_site_id?: number;
            active_comparison_modules?: unknown[];
            /** @description Describes some aspects of the storeʼs tech stack and configuration settings that affect the features available for the store to use. */
            features?: components["schemas"]["StoreInformationFeatures"];
        };
        /**
         * timeStamp_Full
         * @description Store Time in Unix format.
         */
        timeStamp_Full: {
            /** Format: int64 */
            time?: number;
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
    storeInformation_getStoreInformation: {
        parameters: {
            query?: never;
            header?: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept?: string;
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
                    "application/json": components["schemas"]["StoreInformation"];
                };
            };
        };
    };
    timeZone_getSystemTimestamp: {
        parameters: {
            query?: never;
            header?: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept?: string;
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
                    "application/json": components["schemas"]["timeStamp_Full"];
                };
            };
        };
    };
}
