// Generated from https://docs.bigcommerce.com/openapi/admin-content-themes.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/themes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Themes
         * @description Returns a list of store *Themes*.
         */
        get: operations["themes_getStoreThemes"];
        put?: never;
        /**
         * Upload Theme
         * @description Uploads a new *Theme* to your BigCommerce store.
         *
         *     **Required Fields**
         *     * file
         */
        post: operations["themes_uploadStoreTheme"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/themes/{uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Theme
         * @description Returns a store *Theme*. The theme variation is not available at this endpoint.
         */
        get: operations["themes_getStoreTheme"];
        put?: never;
        post?: never;
        /**
         * Delete Theme
         * @description Deletes a store *Theme*.
         *     Theme variations can not be deleted using this endpoint. This will delete the theme and all variations.
         */
        delete: operations["themes_deleteStoreTheme"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/themes/{uuid}/actions/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Download Theme
         * @description Downloads a stores *Theme*.
         */
        post: operations["themeActions_downloadStoreTheme"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/themes/actions/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Activate Theme
         * @description Actives a store *Theme*.
         *
         *     This returns a 204 response upon success.
         */
        post: operations["themeActions_activateStoreTheme"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/themes/{uuid}/configurations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Theme Configuration
         * @description Returns a list of theme's configurations.
         *
         *     **Usage Notes**:
         *     * At least one filter must be provided.
         */
        get: operations["themeConfigurations_getThemeConfiguration"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/themes/{uuid}/configurations/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Validate Theme Configuration
         * @description Validates a theme configuration against the theme's schema without creating it. Useful for testing schemas before creation.
         */
        post: operations["themeConfigurations_validateThemeConfiguration"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/themes/custom-templates/{version_uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Custom Templates
         * @description Enumerate available custom templates for in the theme files in a specific theme version for each supported entity type.
         */
        get: operations["themeCustomTemplates_getThemeCustomTemplates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/themes/jobs/{job_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Theme Job
         * @description Returns a theme *Job*. When the job is complete, the results array provides a generated link to access the theme. The link is active for 60 seconds.
         */
        get: operations["themeJobs_getStoreThemeJob"];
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
        /**
         * ThemesCollectionResponseDataItemsVariationsItems
         * @description A variation.
         */
        ThemesCollectionResponseDataItemsVariationsItems: {
            /** @description The description. */
            description?: string;
            /** @description The external identifier. */
            external_id?: string;
            /** @description The name. */
            name?: string;
            /** @description The identifier. */
            uuid?: string;
        };
        /**
         * ThemesCollectionResponseDataItems
         * @description A theme.
         */
        ThemesCollectionResponseDataItems: {
            /** @description The variations. */
            variations?: components["schemas"]["ThemesCollectionResponseDataItemsVariationsItems"][];
            /** @description The identifier. */
            uuid?: string;
            /** @description The theme name identifier. */
            name?: string;
            /** @description Flag to identify private themes. */
            is_private?: boolean;
            /** @description Indicates whether this theme is active on the storefront. */
            is_active?: boolean;
            /** @description The date-time of the last theme update. */
            updated_at?: string;
        };
        /**
         * ThemesCollectionResponseMeta
         * @description Response metadata.
         */
        ThemesCollectionResponseMeta: Record<string, unknown>;
        /**
         * ThemesCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        ThemesCollectionResponse: {
            data?: components["schemas"]["ThemesCollectionResponseDataItems"][];
            /** @description Response metadata. */
            meta?: components["schemas"]["ThemesCollectionResponseMeta"];
        };
        /**
         * JobId
         * @description The job identifier for theme upload or download.
         */
        JobId: {
            /** @description The job identifier. */
            job_id?: string;
        };
        /**
         * ThemeVariationsItems
         * @description A variation.
         */
        ThemeVariationsItems: {
            /** @description The description. */
            description?: string;
            /** @description The external identifier. */
            external_id?: string;
            /** @description The name. */
            name?: string;
            /** @description The identifier. */
            uuid?: string;
        };
        /**
         * Theme
         * @description A theme.
         */
        Theme: {
            /** @description The variations. */
            variations?: components["schemas"]["ThemeVariationsItems"][];
            /** @description The identifier. */
            uuid?: string;
            /** @description The theme name identifier. */
            name?: string;
            /** @description Flag to identify private themes. */
            is_private?: boolean;
            /** @description Indicates whether this theme is active on the storefront. */
            is_active?: boolean;
            /** @description The date-time of the last theme update. */
            updated_at?: string;
        };
        /**
         * CollectionMeta
         * @description Response metadata.
         */
        CollectionMeta: Record<string, unknown>;
        /**
         * ThemeResponse
         * @description Response payload for the BigCommerce API.
         */
        ThemeResponse: {
            data?: components["schemas"]["Theme"];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /**
         * WhichThemeToDownloadWhich
         * @description Which revision to use.
         * @enum {string}
         */
        WhichThemeToDownloadWhich: "original" | "last_activated" | "last_created";
        /**
         * WhichThemeToDownload
         * @description An object specifying which theme to download. One of: `original`: the original Marketplace or uploaded custom theme; `last_activated`: the theme version most recently applied to the store; `last_created`: the theme version most recently created. If `which` is missing or invalid in the request, its value will default to `last_activated`.
         */
        WhichThemeToDownload: {
            /** @description Which revision to use. */
            which?: components["schemas"]["WhichThemeToDownloadWhich"];
        };
        /**
         * ActivateWhich
         * @description Which configuration to use.
         * @enum {string}
         */
        ActivateWhich: "original" | "last_activated" | "last_created";
        /**
         * Activate
         * @description Request definition for activation endpoint.
         */
        Activate: {
            /** @description The identifier for the variation to activate. */
            variation_id: string;
            /** @description Which configuration to use. */
            which?: components["schemas"]["ActivateWhich"];
        };
        /**
         * ThemeConfigurationFullSettings
         * @description The content of the configuration, which is a JSON object which will vary in structure from theme to theme.
         */
        ThemeConfigurationFullSettings: Record<string, unknown>;
        /**
         * themeConfiguration_Full
         * @description A theme.
         */
        themeConfiguration_Full: {
            uuid?: string;
            /** @description The Theme to which the Configuration belongs. */
            theme_uuid?: string;
            /** @description The Variation to which the Configuration belongs. */
            variation_id?: string;
            /** @description The content of the configuration, which is a JSON object which will vary in structure from theme to theme. */
            settings?: components["schemas"]["ThemeConfigurationFullSettings"];
            date_created?: string;
            /** @description Site ID to which this configuration belongs. Will be 0 for the original configuration for a Theme. */
            site_id?: number;
        };
        /**
         * ThemesCollectionMeta
         * @description Response metadata.
         */
        ThemesCollectionMeta: Record<string, unknown>;
        /**
         * Theme Configurations_getThemeConfiguration_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Theme_Configurations_getThemeConfiguration_Response_200: {
            data?: components["schemas"]["themeConfiguration_Full"][];
            meta?: components["schemas"]["ThemesCollectionMeta"];
        };
        /**
         * ThemeConfigurationWriteSettings
         * @description The content of the configuration, which is a JSON object which will vary in structure from theme to theme.
         */
        ThemeConfigurationWriteSettings: Record<string, unknown>;
        /**
         * themeConfiguration_Write
         * @description A theme.
         */
        themeConfiguration_Write: {
            /** @description The Variation to which the Configuration belongs. */
            variation_id?: string;
            /** @description The content of the configuration, which is a JSON object which will vary in structure from theme to theme. */
            settings?: components["schemas"]["ThemeConfigurationWriteSettings"];
        };
        /** Theme Configurations_validateThemeConfiguration_Response_200 */
        Theme_Configurations_validateThemeConfiguration_Response_200: Record<string, unknown>;
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /** ThemesCustomTemplatesVersionUuidGetResponsesContentApplicationJsonSchemaData */
        ThemesCustomTemplatesVersionUuidGetResponsesContentApplicationJsonSchemaData: {
            product?: string[];
            category?: string[];
            brand?: string[];
            page?: string[];
        };
        /**
         * OpenMeta
         * @description Response metadata.
         */
        OpenMeta: Record<string, unknown>;
        /** Theme Custom Templates_getThemeCustomTemplates_Response_200 */
        Theme_Custom_Templates_getThemeCustomTemplates_Response_200: {
            data?: components["schemas"]["ThemesCustomTemplatesVersionUuidGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["OpenMeta"];
        };
        /** JobResponseDataErrorsItems */
        JobResponseDataErrorsItems: {
            /** @description The error. */
            error?: string;
            /** @description The message. */
            message?: string;
        };
        /**
         * JobResponseDataResult
         * @description The result.
         */
        JobResponseDataResult: Record<string, unknown>;
        /**
         * JobResponseDataStatus
         * @description The status.
         * @enum {string}
         */
        JobResponseDataStatus: "COMPLETED" | "QUEUED" | "WORKING" | "FAILED";
        /** JobResponseDataWarningsItems */
        JobResponseDataWarningsItems: {
            /** @description The message. */
            message?: string;
            /** @description The warning. */
            warning?: string;
        };
        /**
         * JobResponseData
         * @description The job for theme upload or download
         */
        JobResponseData: {
            /** @description The errors. */
            errors?: components["schemas"]["JobResponseDataErrorsItems"][];
            /** @description The identifier. */
            id?: string;
            /**
             * Format: double
             * @description The percent complete.
             */
            percent_complete?: number;
            /** @description The result. */
            result?: components["schemas"]["JobResponseDataResult"];
            /** @description The status. */
            status?: components["schemas"]["JobResponseDataStatus"];
            /**
             * Format: date-time
             * @description The time.
             */
            time?: string;
            /** @description The warnings. */
            warnings?: components["schemas"]["JobResponseDataWarningsItems"][];
        };
        /**
         * JobResponse
         * @description Response for /GET Jobs by Id.
         */
        JobResponse: {
            /** @description The job for theme upload or download */
            data?: components["schemas"]["JobResponseData"];
            meta?: components["schemas"]["OpenMeta"];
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
    themes_getStoreThemes: {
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
                    "application/json": components["schemas"]["ThemesCollectionResponse"];
                };
            };
        };
    };
    themes_uploadStoreTheme: {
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
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description The file.
                     */
                    file: Blob;
                };
            };
        };
        responses: {
            /** @description Job ID for the background job processing the theme upload. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["JobId"];
                };
            };
        };
    };
    themes_getStoreTheme: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The theme identifier. */
                uuid: string;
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
                    "application/json": components["schemas"]["ThemeResponse"];
                };
            };
        };
    };
    themes_deleteStoreTheme: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The theme identifier. */
                uuid: string;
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
    themeActions_downloadStoreTheme: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The theme identifier. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["WhichThemeToDownload"];
            };
        };
        responses: {
            /** @description Job ID for the background job processing the download. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["JobId"];
                };
            };
        };
    };
    themeActions_activateStoreTheme: {
        parameters: {
            query?: {
                /** @description The ID for the channel where you want to activate the theme. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /** @description Request parameters. */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Activate"];
            };
        };
        responses: {
            /** @description This returns when the request is successful. */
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
    themeConfigurations_getThemeConfiguration: {
        parameters: {
            query?: {
                /** @description Filter configurations by passing a comma-separated list of configuration UUIDs. */
                "uuid:in"?: string[];
                /** @description Filter configurations by passing a comma-separated list of channel IDs. */
                "channel_id:in"?: number[];
                /** @description Specifies the page number in a limited (paginated) list. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter configurations by a variation_uuid. */
                variation_uuid?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The theme identifier. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of theme configurations. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Theme_Configurations_getThemeConfiguration_Response_200"];
                };
            };
        };
    };
    themeConfigurations_validateThemeConfiguration: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The theme identifier. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["themeConfiguration_Write"];
            };
        };
        responses: {
            /** @description Theme passes validation. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Theme_Configurations_validateThemeConfiguration_Response_200"];
                };
            };
            /** @description Theme failed validation, detailed errors in response. */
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
    themeCustomTemplates_getThemeCustomTemplates: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The UUID of the theme version. */
                version_uuid: string;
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
                    "application/json": components["schemas"]["Theme_Custom_Templates_getThemeCustomTemplates_Response_200"];
                };
            };
        };
    };
    themeJobs_getStoreThemeJob: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The job identifier. */
                job_id: string;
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
                    "application/json": components["schemas"]["JobResponse"];
                };
            };
        };
    };
}
