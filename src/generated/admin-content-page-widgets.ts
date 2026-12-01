// Generated from https://docs.bigcommerce.com/openapi/admin-content-page-widgets.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/content/page-widgets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Page Snapshot
         * @description Get a snapshot of all the page widget regions for a given channel, template file, or entity.
         */
        get: operations["pageWidgets_getPageWidgets"];
        put?: never;
        /**
         * Publish or Overwrite Page Content
         * @description Publish or overwrite the content of a page that uses page widgets.
         */
        post: operations["pageWidgets_createPageWidgets"];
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
         * LayoutConfiguration
         * @description JSON object of necessary configuration to construct a layout.
         */
        LayoutConfiguration: Record<string, unknown>;
        /**
         * DropzoneConfiguration
         * @description JSON object of necessary configuration to construct a dropzone.
         */
        DropzoneConfiguration: Record<string, unknown>;
        /**
         * WidgetConfiguration
         * @description JSON object of necessary configuration to construct a widget.
         */
        WidgetConfiguration: Record<string, unknown>;
        /**
         * WidgetStorefrontApiQueryParams
         * @description A set of parameters used to query the GraphQL Storefront API. Used when the parent widget template is configured to request data directly from the GraphQL Storefront API; in this case, the parent widget template has the `storefront_api_query` property.
         */
        WidgetStorefrontApiQueryParams: Record<string, unknown>;
        /**
         * WidgetType
         * @enum {string}
         */
        WidgetType: "widget";
        /** widget */
        widget: {
            /**
             * Format: uuid
             * @description The unique identifier of the parent widget template; set by the store or channel where the widget template originated.
             */
            widget_template_uuid?: string;
            /** @description JSON object of necessary configuration to construct a widget. */
            configuration?: components["schemas"]["WidgetConfiguration"];
            /** @description A set of parameters used to query the GraphQL Storefront API. Used when the parent widget template is configured to request data directly from the GraphQL Storefront API; in this case, the parent widget template has the `storefront_api_query` property. */
            storefront_api_query_params?: components["schemas"]["WidgetStorefrontApiQueryParams"];
            /** @description A human-readable label for the widget. Retrievable using either the [Get a widget](/developer/api-reference/rest/admin/content/widgets/widget/get-widget) or the [Get all widgets](/developer/api-reference/rest/admin/content/widgets/widget/get-widgets) endpoint. */
            name?: string;
            /** @description A description of the widget. Retrievable using either the [Get a widget](/developer/api-reference/rest/admin/content/widgets/widget/get-widget) or the [Get all widgets](/developer/api-reference/rest/admin/content/widgets/widget/get-widgets) endpoint. */
            description?: string;
            /**
             * Format: uuid
             * @description The unique identifier of the widget template version this widget was built against. Set by BigCommerce; matches the `version_uuid` returned by the [Widgets API](/developer/api-reference/rest/admin/content/widgets). Empty when the widget has no template version. Ignored when publishing a page.
             */
            version_uuid?: string;
            type?: components["schemas"]["WidgetType"];
        };
        /** dropzone */
        dropzone: {
            /** @description JSON object of necessary configuration to construct a dropzone. */
            configuration?: components["schemas"]["DropzoneConfiguration"];
            /** @description Consists of [widget](#widgets) objects. */
            widgets?: components["schemas"]["widget"][];
        };
        /**
         * LayoutType
         * @enum {string}
         */
        LayoutType: "layout";
        /** layout */
        layout: {
            /**
             * Format: uuid
             * @description Set by BigCommerce. Read-only.
             */
            layout_template_uuid?: string;
            /** @description JSON object of necessary configuration to construct a layout. */
            configuration?: components["schemas"]["LayoutConfiguration"];
            /** @description A human-readable label for the layout; displays in Page Builder. */
            name?: string;
            /** @description Consists of dropzone objects. */
            dropzones?: components["schemas"]["dropzone"][];
            type?: components["schemas"]["LayoutType"];
        };
        /** RegionChildrenItems */
        RegionChildrenItems: components["schemas"]["layout"] | components["schemas"]["widget"];
        /** region */
        region: {
            /** @description Matches the name specified as `{{{region_name="..."}}}` in a theme template file. */
            name?: string;
            /** @description Consists of layout and widget objects. */
            children?: components["schemas"]["RegionChildrenItems"][];
        };
        /** ContentPageWidgetsGetResponsesContentApplicationJsonSchemaData */
        ContentPageWidgetsGetResponsesContentApplicationJsonSchemaData: {
            regions?: components["schemas"]["region"][];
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
        /** Page Widgets_getPageWidgets_Response_200 */
        Page_Widgets_getPageWidgets_Response_200: {
            data?: components["schemas"]["ContentPageWidgetsGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaCollection"];
        };
        /** DetailedErrors */
        DetailedErrors: Record<string, unknown>;
        /**
         * ErrorResponse
         * @description Error payload for the BigCommerce API.
         */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["DetailedErrors"];
        };
        /** publish */
        publish: {
            regions: components["schemas"]["region"][];
            /** @description The template file that you would like to target. Leave it empty if the request is for Global regions. */
            template_file?: string;
            /** @description The identifier of a page you would like to target. For product pages, choose product ID. For category pages, choose category ID. Home page does not support `entity_id`. Leave it empty if the request is for Global regions. */
            entity_id?: string;
            /** @description The id of the channel on which to create this placement. Defaults to the first channel created on the store. */
            channel_id?: number;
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
    pageWidgets_getPageWidgets: {
        parameters: {
            query?: {
                /** @description The ID of the channel for which you want to retrieve page widgets. Defaults to the first channel created on the store. */
                channel_id?: number;
                /** @description The template file that you would like to target. Leave it empty if the request is for Global regions. */
                template_file?: string;
                /** @description The identifier of a page you would like to target. For product pages, choose product ID. For category pages, choose category ID. Home page does not support `entity_id`. Leave empty if the request is for global regions. */
                entity_id?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
                /** @description An identifier unique to a set of related requests. For use on headless storefronts, excluding BigCommerce for WordPress. For more information, see [Best Practices](/developer/docs/storefront/headless#correlating-requests) or the [Headless Guide](/developer/docs/storefront/headless#correlating-requests). */
                "X-Correlation-Id"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The page snapshot. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Page_Widgets_getPageWidgets_Response_200"];
                };
            };
            /** @description Failure due to an invalid query parameter */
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
    pageWidgets_createPageWidgets: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
                /** @description An identifier unique to a set of related requests. For use on headless storefronts, excluding BigCommerce for WordPress. For more information, see [Best Practices](/developer/docs/storefront/headless#correlating-requests) or the [Headless Guide](/developer/docs/storefront/headless#correlating-requests). */
                "X-Correlation-Id"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["publish"];
            };
        };
        responses: {
            /** @description The request was successful. No response body is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The request payload was invalid. */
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
}
