// Generated from https://docs.bigcommerce.com/openapi/admin-content-widgets.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/content/placements": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Placements
         * @description Returns a list of **Placements**.
         */
        get: operations["placement_getPlacements"];
        put?: never;
        /**
         * Create Placement
         * @description Creates a **Placement**.
         *
         *     **Template Files**
         *
         *     To view the list of values accepted by the `template_file` property, including **custom** templates, see [Placements](/developer/docs/admin/widgets-and-scripts#placements).
         */
        post: operations["placement_createPlacement"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/placements/{uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Placement
         * @description Returns a single **Placement**.
         */
        get: operations["placement_getPlacement"];
        /**
         * Update Placement
         * @description Updates a **Placement**.
         */
        put: operations["placement_updatePlacement"];
        post?: never;
        /**
         * Delete Placement
         * @description Deletes a **Placement**.
         */
        delete: operations["placement_deletePlacement"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/regions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Theme Regions
         * @description Returns a list of unique **Theme Regions** in a file.
         */
        get: operations["regions_getContentRegions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/widgets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Widgets
         * @description Returns a list of **Widgets**. Optional parameters can be passed in.
         */
        get: operations["widget_getWidgets"];
        put?: never;
        /**
         * Create Widget
         * @description Creates a **Widget**.
         *
         *     **Note:** There is a limit of 100,000 widgets per store and 150 widgets per page. For more information, see [Store Limits](https://support.bigcommerce.com/s/article/Platform-Limits#storelimits).
         */
        post: operations["widget_createWidget"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/widgets/{uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Widget
         * @description Returns a single **Widget**.
         */
        get: operations["widget_getWidget"];
        /**
         * Update Widget
         * @description Updates a **Widget**.
         */
        put: operations["widget_updateWidget"];
        post?: never;
        /**
         * Delete Widget
         * @description Deletes a **Widget**.
         */
        delete: operations["widget_deleteWidget"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/widget-templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Widget Templates
         * @description Returns a list of **Widget Templates**.
         */
        get: operations["widgetTemplate_getWidgetTemplates"];
        put?: never;
        /**
         * Create Widget Template
         * @description Creates a **Widget Template**.
         *
         *     ***Note:*** *There is a limit of 1000 custom widget templates per channel, and a limit of 5000 across all channels.*
         *
         *     **Required Fields**
         *     * name
         *     * template
         */
        post: operations["widgetTemplate_createWidgetTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/widget-templates/{uuid}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Render Widget Template
         * @description Render a widget template and return the widget html.
         */
        post: operations["widgetTemplate_previewWidget"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/widget-templates/{uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Widget Template
         * @description Returns a single **Widget Template**.
         */
        get: operations["widgetTemplate_getWidgetTemplate"];
        /**
         * Update Widget Template
         * @description Updates a **Widget Template**.
         */
        put: operations["widgetTemplate_updateWidgetTemplate"];
        post?: never;
        /**
         * Delete Widget Template
         * @description Deletes a **Widget Template**.
         */
        delete: operations["widgetTemplate_deleteWidgetTemplate"];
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
         * PlacementBaseStatus
         * @description Sets the placement as either inactive or active.
         * @default inactive
         * @enum {string}
         */
        PlacementBaseStatus: "inactive" | "active";
        /**
         * WidgetBaseWidgetConfiguration
         * @description The JSON data that populates the template.
         */
        WidgetBaseWidgetConfiguration: Record<string, unknown>;
        /**
         * WidgetSchemaTabType
         * @description The type of setting component to display.
         * @enum {string}
         */
        WidgetSchemaTabType: "tab";
        /**
         * WidgetSchemaTabSectionsItemsSettingsItemsType
         * @description The type of setting component to display. You can view the list of elements below to discover which are available to use.
         *
         *     For examples of each type of setting, see [Page Builder > Schema Settings](/developer/docs/admin/widgets-and-scripts/input-reference/schema#alignment) in Theme Docs.
         * @enum {string}
         */
        WidgetSchemaTabSectionsItemsSettingsItemsType: "alignment" | "boolean" | "boxModel" | "code" | "color" | "imageManager" | "input" | "number" | "productId" | "productImage" | "range" | "regexInput" | "select" | "text" | "toggle" | "element";
        /** WidgetSchemaTabSectionsItemsSettingsItemsTypeMetaSelectOptionsItems */
        WidgetSchemaTabSectionsItemsSettingsItemsTypeMetaSelectOptionsItems: {
            label?: string;
            value?: string;
        };
        /**
         * WidgetSchemaTabSectionsItemsSettingsItemsTypeMeta
         * @description Additional information needed based on the selected setting type.
         */
        WidgetSchemaTabSectionsItemsSettingsItemsTypeMeta: {
            selectOptions?: components["schemas"]["WidgetSchemaTabSectionsItemsSettingsItemsTypeMetaSelectOptionsItems"][];
        };
        /**
         * WidgetSchemaTabSectionsItemsSettingsItemsConditional
         * @description An optional property that can be added to each setting to control whether it should be displayed to the user while editing in Page Builder. This does not clear the value in the setting, just controls the display of the setting.
         */
        WidgetSchemaTabSectionsItemsSettingsItemsConditional: {
            /** @description The ID of the `settings` object the conditional attribute is related to. The key must be defined within the same settings array as the conditional property. This ensures the conditional logic is scoped to the relevant settings group. */
            key?: string;
            /** @description Specifies the operation used to determine whether to display the setting. The `IN` operator is currently the only supported operator. The setting will be displayed if the conditional’s `value` property is equal to the selected value of the `selectOptions`. */
            operator?: string;
            /** @description A single-object array containing a value from the `typeMeta`'s `selectOptions`. */
            value?: unknown[];
        };
        /**
         * WidgetSchemaTabSectionsItemsSettingsItems
         * @description For examples of each type of setting, see [Page Builder > Schema Settings](/developer/docs/admin/widgets-and-scripts/input-reference/schema#alignment) in Theme Docs.
         */
        WidgetSchemaTabSectionsItemsSettingsItems: {
            /**
             * @description The type of setting component to display. You can view the list of elements below to discover which are available to use.
             *
             *     For examples of each type of setting, see [Page Builder > Schema Settings](/developer/docs/admin/widgets-and-scripts/input-reference/schema#alignment) in Theme Docs.
             */
            type?: components["schemas"]["WidgetSchemaTabSectionsItemsSettingsItemsType"];
            /** @description The user friendly message to inform the user how this setting will be used. */
            label?: string;
            /** @description The variable name where the setting value will be available in the widget template. */
            id?: string;
            /** @description The default value to use when rendering the widget for the first time. Make sure to set sensible defaults to make your widget easier to use. */
            default?: unknown;
            /** @description Additional information needed based on the selected setting type. */
            typeMeta?: components["schemas"]["WidgetSchemaTabSectionsItemsSettingsItemsTypeMeta"];
            /** @description An optional property that can be added to each setting to control whether it should be displayed to the user while editing in Page Builder. This does not clear the value in the setting, just controls the display of the setting. */
            conditional?: components["schemas"]["WidgetSchemaTabSectionsItemsSettingsItemsConditional"];
        };
        /** WidgetSchemaTabSectionsItems */
        WidgetSchemaTabSectionsItems: {
            /** @description The user-friendly message to inform the user how this setting will be used. */
            label?: string;
            /** @description For examples of schema settings, see [Widget UI Input Types](/developer/docs/admin/widgets-and-scripts/input-reference/schema). */
            settings?: components["schemas"]["WidgetSchemaTabSectionsItemsSettingsItems"][];
        };
        /**
         * widgetSchemaTab
         * @description **Tab.** Use the **tab** settings type to create settings visible in Page Builder.
         */
        widgetSchemaTab: {
            /** @description The type of setting component to display. */
            type?: components["schemas"]["WidgetSchemaTabType"];
            /** @description The user-friendly message to inform the user how this setting will be used. */
            label?: string;
            /** @description Groups of related settings. */
            sections?: components["schemas"]["WidgetSchemaTabSectionsItems"][];
        };
        /**
         * WidgetSchemaArrayType
         * @enum {string}
         */
        WidgetSchemaArrayType: "array";
        /**
         * WidgetSchemaArrayThumbnail
         * @description used to display an image stored at the specified attribute name
         */
        WidgetSchemaArrayThumbnail: {
            type?: string;
            valueKey?: string;
        };
        /**
         * WidgetSchemaHiddenType
         * @enum {string}
         */
        WidgetSchemaHiddenType: "hidden";
        /**
         * WidgetSchemaHiddenSettingsItemsType
         * @description The type of setting component to display. You can view the list of elements below to discover which are available to use.
         *
         *     For examples of each type of setting, see [Page Builder > Schema Settings](/developer/docs/admin/widgets-and-scripts/input-reference/schema#alignment) in Theme Docs.
         * @enum {string}
         */
        WidgetSchemaHiddenSettingsItemsType: "alignment" | "boolean" | "boxModel" | "code" | "color" | "imageManager" | "input" | "number" | "productId" | "productImage" | "range" | "regexInput" | "select" | "text" | "toggle" | "element";
        /** WidgetSchemaHiddenSettingsItemsTypeMetaSelectOptionsItems */
        WidgetSchemaHiddenSettingsItemsTypeMetaSelectOptionsItems: {
            label?: string;
            value?: string;
        };
        /**
         * WidgetSchemaHiddenSettingsItemsTypeMeta
         * @description Additional information needed based on the selected setting type.
         */
        WidgetSchemaHiddenSettingsItemsTypeMeta: {
            selectOptions?: components["schemas"]["WidgetSchemaHiddenSettingsItemsTypeMetaSelectOptionsItems"][];
        };
        /**
         * WidgetSchemaHiddenSettingsItemsConditional
         * @description An optional property that can be added to each setting to control whether it should be displayed to the user while editing in Page Builder. This does not clear the value in the setting, just controls the display of the setting.
         */
        WidgetSchemaHiddenSettingsItemsConditional: {
            /** @description The ID of the `settings` object the conditional attribute is related to. You must define the key within the same settings array as the conditional property to scope the conditional logic to the relevant settings group. */
            key?: string;
            /** @description Specifies the operation used to determine whether to display the setting. The `IN` operator is currently the only supported operator. The setting will be displayed if the conditional’s `value` property is equal to the selected value of the `selectOptions`. */
            operator?: string;
            /** @description A single-object array containing a value from the `typeMeta`'s `selectOptions`. */
            value?: unknown[];
        };
        /**
         * WidgetSchemaHiddenSettingsItems
         * @description For examples of each type of setting, see [Page Builder > Schema Settings](/developer/docs/admin/widgets-and-scripts/input-reference/schema#alignment) in Theme Docs.
         */
        WidgetSchemaHiddenSettingsItems: {
            /**
             * @description The type of setting component to display. You can view the list of elements below to discover which are available to use.
             *
             *     For examples of each type of setting, see [Page Builder > Schema Settings](/developer/docs/admin/widgets-and-scripts/input-reference/schema#alignment) in Theme Docs.
             */
            type?: components["schemas"]["WidgetSchemaHiddenSettingsItemsType"];
            /** @description The user friendly message to inform the user how this setting will be used. */
            label?: string;
            /** @description The variable name where the setting value will be available in the widget template. */
            id?: string;
            /** @description The default value to use when rendering the widget for the first time. Make sure to set sensible defaults to make your widget easier to use. */
            default?: unknown;
            /** @description Additional information needed based on the selected setting type. */
            typeMeta?: components["schemas"]["WidgetSchemaHiddenSettingsItemsTypeMeta"];
            /** @description An optional property that can be added to each setting to control whether it should be displayed to the user while editing in Page Builder. This does not clear the value in the setting, just controls the display of the setting. */
            conditional?: components["schemas"]["WidgetSchemaHiddenSettingsItemsConditional"];
        };
        /**
         * widgetSchemaHidden
         * @description **Hidden.** Use the **hidden** settings type to create controls that have no user interface drawn in Page Builder. Hidden settings are not grouped into any other tabs or arrays.
         */
        widgetSchemaHidden: {
            type?: components["schemas"]["WidgetSchemaHiddenType"];
            settings?: components["schemas"]["WidgetSchemaHiddenSettingsItems"][];
        };
        /** WidgetSchemaArraySchemaItems */
        WidgetSchemaArraySchemaItems: components["schemas"]["widgetSchemaHidden"] | components["schemas"]["widgetSchemaTab"];
        /**
         * widgetSchemaArray
         * @description **Array.** Use the **array** settings type to build collections of elements within the widget. Each element in the array can contain tabs, sections, and an entire schema.
         */
        widgetSchemaArray: {
            type?: components["schemas"]["WidgetSchemaArrayType"];
            label?: string;
            id?: string;
            /** @description number of elements in the list to display by default. */
            defaultCount?: number;
            /** @description name for each element in the list */
            entryLabel?: string;
            /** @description used to display an image stored at the specified attribute name */
            thumbnail?: components["schemas"]["WidgetSchemaArrayThumbnail"] | string;
            /** @description The schema used for each element in the array. */
            schema?: components["schemas"]["WidgetSchemaArraySchemaItems"][];
        };
        /** WidgetSchemaItems */
        WidgetSchemaItems: components["schemas"]["widgetSchemaTab"] | components["schemas"]["widgetSchemaArray"] | components["schemas"]["widgetSchemaHidden"];
        /**
         * widgetSchema
         * @description The schema for the widget’s merchant-facing UI. For more information on the available schema settings, see [Widget UI Schema](/developer/docs/admin/widgets-and-scripts/input-reference/schema).
         */
        widgetSchema: components["schemas"]["WidgetSchemaItems"][];
        /** widgetTemplate_Full */
        widgetTemplate_Full: {
            /** @description The user-friendly name. */
            name?: string;
            schema?: components["schemas"]["widgetSchema"];
            /**
             * Format: html
             * @description The widget template HTML. Supports Handlebars and Paper helpers.
             */
            template?: string;
            /** @description The GraphQL Storefront API query that provides widget data. */
            storefront_api_query?: string;
            /**
             * Format: uuid
             * @description The primary identifier.
             */
            uuid?: string;
            /** @description The kind of widget template. */
            kind?: string;
            /**
             * Format: date-time
             * @description The date on which this object was initially created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which this object was last updated.
             */
            date_modified?: string;
            /** @description The identifier to the current version of this widget template. */
            current_version_uuid?: string;
            /**
             * @description A read-only value. Do not attempt to set or modify this value in a POST or PUT operation.
             * @default default
             */
            icon_name?: string;
        };
        /** widget_Full */
        widget_Full: {
            /** @description The user-friendly name. */
            name?: string;
            /** @description The user-friendly description. */
            description?: string;
            /** @description The JSON data that populates the template. */
            widget_configuration?: components["schemas"]["WidgetBaseWidgetConfiguration"];
            /**
             * Format: uuid
             * @description The primary identifier.
             */
            uuid?: string;
            widget_template?: components["schemas"]["widgetTemplate_Full"];
            /**
             * Format: date-time
             * @description The date on which this object was initially created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which this object was last updated.
             */
            date_modified?: string;
            /** @description The identifier of the widget template version associated with this widget. */
            version_uuid?: string;
            /** @description The ID of the channel on which this widget exists. */
            channel_id?: number;
        };
        /** placement_Full */
        placement_Full: {
            /** @description The identifier of a page you would like to target. For product pages, choose product ID. For category pages, choose category ID. Home page does not support `entity_id`. */
            entity_id?: string;
            /** @description The sort order to control the position of a content widget in a region. */
            sort_order?: number;
            /** @description The name of the region in which to insert content widgets. */
            region?: string;
            /**
             * @description Sets the placement as either inactive or active.
             * @default inactive
             */
            status?: components["schemas"]["PlacementBaseStatus"];
            /**
             * Format: uuid
             * @description The primary identifier.
             */
            uuid?: string;
            /** @description The template file that you would like to target. */
            template_file?: string;
            /**
             * Format: date-time
             * @description The date on which this object was initially created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date on which this object was last updated.
             */
            date_modified?: string;
            /** @description The ID of the channel on which this placement exists. */
            channel_id?: number;
            widget?: components["schemas"]["widget_Full"];
        };
        /**
         * PaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        PaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * pagination
         * @description Data about the response, including pagination and collection totals.
         */
        pagination: {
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
            links?: components["schemas"]["PaginationLinks"];
        };
        /**
         * metaCollection
         * @description Data about the response, including pagination and collection totals.
         */
        metaCollection: {
            pagination?: components["schemas"]["pagination"];
        };
        /** Placement_getPlacements_Response_200 */
        Placement_getPlacements_Response_200: {
            data?: components["schemas"]["placement_Full"][];
            meta?: components["schemas"]["metaCollection"];
        };
        /** ErrorBaseErrors */
        ErrorBaseErrors: Record<string, unknown>;
        /**
         * error_Base
         * @description Error payload for the BigCommerce API.
         */
        error_Base: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorBaseErrors"];
        };
        /** placement_Post */
        placement_Post: {
            /** @description The identifier of a page you would like to target. For product pages, choose product ID. For category pages, choose category ID. Home page does not support `entity_id`. */
            entity_id?: string;
            /** @description The sort order to control the position of a content widget in a region. */
            sort_order?: number;
            /** @description The name of the region in which to insert content widgets. */
            region?: string;
            /**
             * @description Sets the placement as either inactive or active.
             * @default inactive
             */
            status?: components["schemas"]["PlacementBaseStatus"];
            /** @description A widget identifier. */
            widget_uuid: string;
            /** @description The template file that you would like to target. */
            template_file: string;
            /** @description The id of the channel on which to create this placement. Defaults to the first channel created on the store. */
            channel_id?: number;
        };
        /**
         * Meta
         * @description Response metadata.
         */
        Meta: Record<string, unknown>;
        /** Placement_createPlacement_Response_200 */
        Placement_createPlacement_Response_200: {
            data?: components["schemas"]["placement_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /** Placement_getPlacement_Response_200 */
        Placement_getPlacement_Response_200: {
            data?: components["schemas"]["placement_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /** placement_Put */
        placement_Put: {
            /** @description The identifier of a page you would like to target. For product pages, choose product ID. For category pages, choose category ID. Home page does not support `entity_id`. */
            entity_id?: string;
            /** @description The sort order to control the position of a content widget in a region. */
            sort_order?: number;
            /** @description The name of the region in which to insert content widgets. */
            region?: string;
            /**
             * @description Sets the placement as either inactive or active.
             * @default inactive
             */
            status?: components["schemas"]["PlacementBaseStatus"];
            /** @description The template file that you would like to target. */
            template_file?: string;
            /** @description A widget identifier. */
            widget_uuid?: string;
            /** @description The ID of the channel on which this placement exists. */
            channel_id?: number;
        };
        /** Placement_updatePlacement_Response_200 */
        Placement_updatePlacement_Response_200: {
            data?: components["schemas"]["placement_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /** themeRegion */
        themeRegion: {
            /** @description The region name. */
            name?: string;
        };
        /** Regions_getContentRegions_Response_200 */
        Regions_getContentRegions_Response_200: {
            data?: components["schemas"]["themeRegion"][];
            meta?: components["schemas"]["Meta"];
        };
        /** Widget_getWidgets_Response_200 */
        Widget_getWidgets_Response_200: {
            data?: components["schemas"]["widget_Full"][];
            meta?: components["schemas"]["metaCollection"];
        };
        /**
         * WidgetPostWidgetConfiguration
         * @description The JSON data that populates the template.
         */
        WidgetPostWidgetConfiguration: Record<string, unknown>;
        /** widget_Post */
        widget_Post: {
            /** @description User friendly name. */
            name: string;
            /** @description The user-friendly description. */
            description?: string;
            /** @description The JSON data that populates the template. */
            widget_configuration?: components["schemas"]["WidgetPostWidgetConfiguration"];
            /** @description The widget template UUID. */
            widget_template_uuid: string;
            /** @description The ID of the channel on which to create this widget. Defaults to the first channel created on the store. */
            channel_id?: number;
        };
        /** Widget_createWidget_Response_200 */
        Widget_createWidget_Response_200: {
            data?: components["schemas"]["widget_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /** Widget_getWidget_Response_200 */
        Widget_getWidget_Response_200: {
            data?: components["schemas"]["widget_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /** widget_Put */
        widget_Put: {
            /** @description The user-friendly name. */
            name?: string;
            /** @description The user-friendly description. */
            description?: string;
            /** @description The JSON data that populates the template. */
            widget_configuration?: components["schemas"]["WidgetBaseWidgetConfiguration"];
            /** @description The widget template UUID. */
            widget_template_uuid?: string;
            channel_id?: number;
            /** @description Upgrade the Widget to latest version of the WidgetTemplate. */
            upgrade?: boolean;
        };
        /** Widget_updateWidget_Response_200 */
        Widget_updateWidget_Response_200: {
            data?: components["schemas"]["widget_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /** Widget Template_getWidgetTemplates_Response_200 */
        Widget_Template_getWidgetTemplates_Response_200: {
            data?: components["schemas"]["widgetTemplate_Full"][];
            meta?: components["schemas"]["metaCollection"];
        };
        /** widgetTemplate_Post */
        widgetTemplate_Post: {
            /** @description User-friendly name. */
            name: string;
            schema?: components["schemas"]["widgetSchema"];
            /**
             * Format: html
             * @description Handlebars HTML content. Also has access to Stencil Paper helpers.
             */
            template: string;
            /** @description The GraphQL Storefront API query that provides widget data. */
            storefront_api_query?: string;
            /** @description The id of the channel on which to create this template. Defaults to the first channel created on the store. */
            channel_id?: number;
        };
        /** Widget Template_createWidgetTemplate_Response_200 */
        Widget_Template_createWidgetTemplate_Response_200: {
            data?: components["schemas"]["widgetTemplate_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /**
         * WidgetTemplatePreviewWidgetConfiguration
         * @description The JSON data that populates the template.
         */
        WidgetTemplatePreviewWidgetConfiguration: Record<string, unknown>;
        /** WidgetTemplatePreview */
        WidgetTemplatePreview: {
            /** @description The JSON data that populates the template. */
            widget_configuration?: components["schemas"]["WidgetTemplatePreviewWidgetConfiguration"];
        };
        /** WidgetTemplatePreviewResponseData */
        WidgetTemplatePreviewResponseData: {
            /**
             * Format: html
             * @description The HTML render of the widget template.
             */
            html?: string;
        };
        /** WidgetTemplatePreviewResponse */
        WidgetTemplatePreviewResponse: {
            data?: components["schemas"]["WidgetTemplatePreviewResponseData"];
        };
        /** Widget Template_getWidgetTemplate_Response_200 */
        Widget_Template_getWidgetTemplate_Response_200: {
            data?: components["schemas"]["widgetTemplate_Full"];
            meta?: components["schemas"]["Meta"];
        };
        /** widgetTemplate_Put */
        widgetTemplate_Put: {
            /** @description The user-friendly name. */
            name?: string;
            schema?: components["schemas"]["widgetSchema"];
            /**
             * Format: html
             * @description The widget template HTML. Supports Handlebars and Paper helpers.
             */
            template?: string;
            /** @description The GraphQL Storefront API query that provides widget data. */
            storefront_api_query?: string;
            /** @description Can be added to create a new widget template version instead of updating the current one. */
            create_new_version?: boolean;
            /** @description The id of the channel on which to place this template. */
            channel_id?: number;
        };
        /** Widget Template_updateWidgetTemplate_Response_200 */
        Widget_Template_updateWidgetTemplate_Response_200: {
            data?: components["schemas"]["widgetTemplate_Full"];
            meta?: components["schemas"]["Meta"];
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
    placement_getPlacements: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description The kind of widget template. */
                widget_template_kind?: string;
                /** @description The template file, for example: `pages/home`. */
                template_file?: string;
                /** @description The identifier for a specific widget. */
                widget_uuid?: string;
                /** @description The identifier for a specific widget template. */
                widget_template_uuid?: string;
                /** @description A comma-separated list of channel ids to filter the results by. */
                "channel_id:in"?: number[];
                /** @description A comma-separated list of site IDs to filter the results by. */
                "site_id:in"?: number[];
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
            /** @description A list of widget placements. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Placement_getPlacements_Response_200"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    placement_createPlacement: {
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
                "application/json": components["schemas"]["placement_Post"];
            };
        };
        responses: {
            /** @description The requested widget placement. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Placement_createPlacement_Response_200"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    placement_getPlacement: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific placement. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested widget placement. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Placement_getPlacement_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    placement_updatePlacement: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific placement. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["placement_Put"];
            };
        };
        responses: {
            /** @description The requested widget placement. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Placement_updatePlacement_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    placement_deletePlacement: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific placement. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An empty response. */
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
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    regions_getContentRegions: {
        parameters: {
            query: {
                /** @description The template file, for example: `templateFile=pages/home`. */
                template_file: string;
                /** @description The channel ID. */
                channel_id?: string;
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
            /** @description The widget regions available in the active theme. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Regions_getContentRegions_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widget_getWidgets: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description The kind of widget template. */
                widget_template_kind?: string;
                /** @description The identifier for a specific widget template. */
                widget_template_uuid?: string;
                /** @description The URL-encoded name of the widget. */
                name?: string;
                /** @description Use to pass in comma-separated list of widget names. Example: `/widgets?name:in=test-widget-name,header%20images` */
                "name:in"?: string[];
                /** @description A comma-separated list of channel ids to filter the results by. */
                "channel_id:in"?: number[];
                /** @description A comma-separated list of site IDs to filter the results by. */
                "site_id:in"?: number[];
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
            /** @description A list of widgets. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_getWidgets_Response_200"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widget_createWidget: {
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
                "application/json": components["schemas"]["widget_Post"];
            };
        };
        responses: {
            /** @description The requested widget. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_createWidget_Response_200"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widget_getWidget: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific widget. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested widget. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_getWidget_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widget_updateWidget: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific widget. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["widget_Put"];
            };
        };
        responses: {
            /** @description The requested widget. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_updateWidget_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widget_deleteWidget: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific widget. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An empty response. */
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
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widgetTemplate_getWidgetTemplates: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description The kind of widget template. */
                widget_template_kind?: string;
                /** @description A comma-separated list of channel ids to filter the results by. */
                "channel_id:in"?: number[];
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
            /** @description A list of widget templates. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_Template_getWidgetTemplates_Response_200"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widgetTemplate_createWidgetTemplate: {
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
                "application/json": components["schemas"]["widgetTemplate_Post"];
            };
        };
        responses: {
            /** @description The requested widget template. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_Template_createWidgetTemplate_Response_200"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widgetTemplate_previewWidget: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The identifier for a specific template. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["WidgetTemplatePreview"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WidgetTemplatePreviewResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unprocessable Entity */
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
    widgetTemplate_getWidgetTemplate: {
        parameters: {
            query?: {
                /** @description This is an optional query parameter used to fetch a specific widget template version. */
                version_uuid?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific template. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested widget template. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_Template_getWidgetTemplate_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widgetTemplate_updateWidgetTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific template. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["widgetTemplate_Put"];
            };
        };
        responses: {
            /** @description The requested widget template. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Widget_Template_updateWidgetTemplate_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
    widgetTemplate_deleteWidgetTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier for a specific template. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An empty response. */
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
                    "application/json": components["schemas"]["error_Base"];
                };
            };
            /** @description This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Base"];
                };
            };
        };
    };
}
