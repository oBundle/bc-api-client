// Generated from https://docs.bigcommerce.com/openapi/admin-content-pages.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/content/pages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Pages
         * @description Returns one or more content pages. This endpoint supports bulk operations.
         */
        get: operations["pagesBulk_getPages"];
        /**
         * Update Pages
         * @description Updates one or more content pages. This endpoint supports bulk operations.
         */
        put: operations["pagesBulk_updatePages"];
        /**
         * Create Pages
         * @description Creates one or more content pages. This endpoint supports bulk operations.
         *
         *     Web pages created via this endpoint are subject to the 4000 web page platform limit. Attempting to create pages over the limit will return an error. For more information on platform limits, see [Platform Limits (Help Center)](https://support.bigcommerce.com/s/article/Platform-Limits).
         */
        post: operations["pagesBulk_createPages"];
        /**
         * Delete Pages
         * @description Deletes one or more content pages. This endpoint supports bulk operations.
         */
        delete: operations["pagesBulk_deletePages"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/content/pages/{pageId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Page
         * @description Returns one content page.
         *
         *     > #### Warning
         *     > **Pay attention to query parameters**
         *     > This endpoint recognizes the same query parameters as [Get Multiple Pages](/developer/api-reference/rest/admin/content/pages/get-pages). If the requested page does not meet the query parameters you specify, you will receive a 404 response even if the requested `pageId` does exist.
         */
        get: operations["pagesSingle_getPage"];
        /**
         * Update Page
         * @description Updates one content page.
         */
        put: operations["pagesSingle_updatePage"];
        post?: never;
        /**
         * Delete Page
         * @description Deletes one content page.
         *
         *     > #### Warning
         *     > **Query parameters not recognized**
         *     > This endpoint does not recognize query parameters.
         */
        delete: operations["pagesSingle_deletePage"];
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
         * ContentPagesGetParametersIncludeSchemaItems
         * @enum {string}
         */
        ContentPagesGetParametersIncludeSchemaItems: "body";
        /**
         * TypePageType
         * @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences.
         * @enum {string}
         */
        TypePageType: "page" | "raw" | "contact_form" | "link" | "blog";
        /**
         * typePage
         * @description `type: page`. A user-defined plain-text page.
         */
        typePage: {
            id?: number;
            /** @default 1 */
            channel_id?: number;
            /** @description The name of the page. Must be unique. */
            name: string;
            /**
             * @description A boolean value that controls whether the page is available to users or visible in any navigation menus.
             * @default true
             */
            is_visible?: boolean;
            /**
             * @description ID of the parent page, if any.
             * @default 0
             */
            parent_id?: number;
            /** @description Determines the order in which the page is displayed in the parent page’s menu. Pages with lower integers display earlier. */
            sort_order?: number;
            /** @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences. */
            type: components["schemas"]["TypePageType"];
            /**
             * @description Determines whether this page loads at the siteʼs root route. For example, at `https://example.com/`.
             * @default false
             */
            is_homepage?: boolean;
            /**
             * @description When `true`, this page is visible only to logged-in customers.
             * @default false
             */
            is_customers_only?: boolean;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            meta_title?: string | null;
            /**
             * @description Comma-separated list of SEO-relevant keywords to include in the element of this page.
             * @default ""
             */
            meta_keywords?: string | null;
            /**
             * @description Description contained within the element of this page.
             * @default ""
             */
            meta_description?: string | null;
            /**
             * @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store.
             * @default ""
             */
            search_keywords?: string | null;
        };
        /**
         * TypeBlogType
         * @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences.
         * @enum {string}
         */
        TypeBlogType: "page" | "raw" | "contact_form" | "link" | "blog";
        /**
         * typeBlog
         * @description A page that contains blog posts. Use caution; `blog`-type pages can only be created in the store control panel, but you may be able to change the type of a blog page to something else with this API. Use the [blog feature of the REST Content API](/developer/api-reference/rest/admin/content/store-content/blog-posts/create-blog-posts) to work with blog posts and tags.
         */
        typeBlog: {
            id?: number;
            /** @default 1 */
            channel_id?: number;
            /** @description The name of the page. Must be unique. */
            name: string;
            /**
             * @description A boolean value that controls whether the page is available to users or visible in any navigation menus.
             * @default true
             */
            is_visible?: boolean;
            /**
             * @description ID of the parent page, if any.
             * @default 0
             */
            parent_id?: number;
            /** @description Determines the order in which the page is displayed in the parent page’s menu. Pages with lower integers display earlier. */
            sort_order?: number;
            /** @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences. */
            type: components["schemas"]["TypeBlogType"];
            /**
             * @description Determines whether this page loads at the siteʼs root route. For example, at `https://example.com/`.
             * @default false
             */
            is_homepage?: boolean;
            /**
             * @description When `true`, this page is visible only to logged-in customers.
             * @default false
             */
            is_customers_only?: boolean;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            meta_title?: string | null;
            /**
             * @description Comma-separated list of SEO-relevant keywords to include in the element of this page.
             * @default ""
             */
            meta_keywords?: string | null;
            /**
             * @description Description contained within the element of this page.
             * @default ""
             */
            meta_description?: string | null;
            /**
             * @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store.
             * @default ""
             */
            search_keywords?: string | null;
        };
        /**
         * TypeContactFormType
         * @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences.
         * @enum {string}
         */
        TypeContactFormType: "page" | "raw" | "contact_form" | "link" | "blog";
        /**
         * typeContactForm
         * @description `type: contact_form`. A user-customizable page that contains a contact form. Body content returns HTML.
         */
        typeContactForm: {
            id?: number;
            /** @default 1 */
            channel_id?: number;
            /** @description The name of the page. Must be unique. */
            name: string;
            /**
             * @description A boolean value that controls whether the page is available to users or visible in any navigation menus.
             * @default true
             */
            is_visible?: boolean;
            /**
             * @description ID of the parent page, if any.
             * @default 0
             */
            parent_id?: number;
            /** @description Determines the order in which the page is displayed in the parent page’s menu. Pages with lower integers display earlier. */
            sort_order?: number;
            /** @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences. */
            type: components["schemas"]["TypeContactFormType"];
            /**
             * @description Determines whether this page loads at the siteʼs root route. For example, at `https://example.com/`.
             * @default false
             */
            is_homepage?: boolean;
            /**
             * @description When `true`, this page is visible only to logged-in customers.
             * @default false
             */
            is_customers_only?: boolean;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            meta_title?: string | null;
            /**
             * @description Comma-separated list of SEO-relevant keywords to include in the element of this page.
             * @default ""
             */
            meta_keywords?: string | null;
            /**
             * @description Description contained within the element of this page.
             * @default ""
             */
            meta_description?: string | null;
            /**
             * @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store.
             * @default ""
             */
            search_keywords?: string | null;
            /** @description Applicable when the page type is `contact_form`: contact email address that receives messages sent using the form. Must be unique. */
            email?: string;
            /**
             * @description A comma-separated list of the contact field forms that are enabled in the store control panel for display on the subject storefront. Possible fields include:
             *
             *     | Field | Description |
             *     |:------|:------------|
             *     | `fullname` | The full name of the customer submitting the form. |
             *     | `phone` | The customer’s phone number. |
             *     | `companyname` | The customer’s company name. |
             *     | `orderno` | A field that lets customers specify a subject order number. |
             *     | `rma` | A customer’s submitted RMA (Return Merchandise Authorization) number. |
             */
            contact_fields?: string;
        };
        /**
         * TypeRawType
         * @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences.
         * @enum {string}
         */
        TypeRawType: "page" | "raw" | "contact_form" | "link" | "blog";
        /**
         * typeRaw
         * @description `type: raw`. A user-defined page with a body that contains HTML markup or other stringified code.
         */
        typeRaw: {
            id?: number;
            /** @default 1 */
            channel_id?: number;
            /** @description The name of the page. Must be unique. */
            name: string;
            /**
             * @description A boolean value that controls whether the page is available to users or visible in any navigation menus.
             * @default true
             */
            is_visible?: boolean;
            /**
             * @description ID of the parent page, if any.
             * @default 0
             */
            parent_id?: number;
            /** @description Determines the order in which the page is displayed in the parent page’s menu. Pages with lower integers display earlier. */
            sort_order?: number;
            /** @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences. */
            type: components["schemas"]["TypeRawType"];
            /**
             * @description Determines whether this page loads at the siteʼs root route. For example, at `https://example.com/`.
             * @default false
             */
            is_homepage?: boolean;
            /**
             * @description When `true`, this page is visible only to logged-in customers.
             * @default false
             */
            is_customers_only?: boolean;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            /**
             * @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store.
             * @default ""
             */
            search_keywords?: string | null;
            /** @description HTML or variable that populates the element of this page, in default/desktop view. Required in a `POST` request if the page type is `raw`. */
            body: string | null;
            /** @description The MIME type of the page body. */
            content_type?: string;
        };
        /**
         * TypeLinkType
         * @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences.
         * @enum {string}
         */
        TypeLinkType: "page" | "raw" | "contact_form" | "link" | "blog";
        /**
         * typeLink
         * @description `type: link`. A link to an external absolute URL. Displays in the menu of other pages that contain markup. Does not contain a body.
         */
        typeLink: {
            id?: number;
            /** @default 1 */
            channel_id?: number;
            /** @description The name of the page. Must be unique. */
            name: string;
            /**
             * @description A boolean value that controls whether the page is available to users or visible in any navigation menus.
             * @default true
             */
            is_visible?: boolean;
            /**
             * @description ID of the parent page, if any.
             * @default 0
             */
            parent_id?: number;
            /** @description Determines the order in which the page is displayed in the parent page’s menu. Pages with lower integers display earlier. */
            sort_order?: number;
            /** @description Determines the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences. */
            type: components["schemas"]["TypeLinkType"];
            /**
             * @description Determines whether this page loads at the siteʼs root route. For example, at `https://example.com/`.
             * @default false
             */
            is_homepage?: boolean;
            /**
             * @description When `true`, this page is visible only to logged-in customers.
             * @default false
             */
            is_customers_only?: boolean;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            /** @description The link for the page type `link`. */
            link: string;
        };
        /** PagesCollectionResponseDataItems */
        PagesCollectionResponseDataItems: components["schemas"]["typePage"] | components["schemas"]["typeBlog"] | components["schemas"]["typeContactForm"] | components["schemas"]["typeRaw"] | components["schemas"]["typeLink"];
        /**
         * ResponseMetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        ResponseMetaPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * ResponseMetaPagination
         * @description Data about the response, including pagination and collection totals.
         */
        ResponseMetaPagination: {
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
            links?: components["schemas"]["ResponseMetaPaginationLinks"];
        };
        /**
         * ResponseMeta
         * @description Data about the response, including pagination and collection totals.
         */
        ResponseMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["ResponseMetaPagination"];
        };
        /**
         * PagesCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        PagesCollectionResponse: {
            data?: components["schemas"]["PagesCollectionResponseDataItems"][];
            meta?: components["schemas"]["ResponseMeta"];
        };
        /**
         * ResponseErrorDetailed
         * @description Error payload for the BigCommerce API.
         */
        ResponseErrorDetailed: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * ResponseErrorItemized
         * @description Error payload for the BigCommerce API.
         */
        ResponseErrorItemized: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            errors?: string[];
        };
        /**
         * ContentPagesPostParametersIncludeSchemaItems
         * @enum {string}
         */
        ContentPagesPostParametersIncludeSchemaItems: "body";
        /** PagesBulkCreatePagesRequest0 */
        PagesBulkCreatePagesRequest0: components["schemas"]["typePage"] | components["schemas"]["typeBlog"] | components["schemas"]["typeContactForm"] | components["schemas"]["typeRaw"] | components["schemas"]["typeLink"];
        /** ContentPagesPostRequestBodyContentApplicationJsonSchemaOneOf1Items */
        ContentPagesPostRequestBodyContentApplicationJsonSchemaOneOf1Items: components["schemas"]["typePage"] | components["schemas"]["typeBlog"] | components["schemas"]["typeContactForm"] | components["schemas"]["typeRaw"] | components["schemas"]["typeLink"];
        /** PagesBulkCreatePagesRequest1 */
        PagesBulkCreatePagesRequest1: components["schemas"]["ContentPagesPostRequestBodyContentApplicationJsonSchemaOneOf1Items"][];
        /** Pages (Bulk)_createPages_Request */
        Pages__Bulk__createPages_Request: components["schemas"]["PagesBulkCreatePagesRequest0"] | components["schemas"]["PagesBulkCreatePagesRequest1"];
        /** ContentPagesPostResponsesContentApplicationJsonSchemaData */
        ContentPagesPostResponsesContentApplicationJsonSchemaData: components["schemas"]["typePage"] | components["schemas"]["typeBlog"] | components["schemas"]["typeContactForm"] | components["schemas"]["typeRaw"] | components["schemas"]["typeLink"];
        /** Pages (Bulk)_createPages_Response_201 */
        Pages__Bulk__createPages_Response_201: {
            data?: components["schemas"]["ContentPagesPostResponsesContentApplicationJsonSchemaData"] | components["schemas"]["ContentPagesPostResponsesContentApplicationJsonSchemaData"][];
            meta?: components["schemas"]["ResponseMeta"];
        };
        /**
         * ContentPagesPutParametersIncludeSchemaItems
         * @enum {string}
         */
        ContentPagesPutParametersIncludeSchemaItems: "body";
        /**
         * PagePutObjType
         * @description Specifies the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences.
         * @enum {string}
         */
        PagePutObjType: "page" | "raw" | "contact_form" | "link" | "blog";
        /** PagePutBulk */
        PagePutBulk: {
            /**
             * @description The ID of the channel where this page should be shown.
             * @default 1
             */
            channel_id?: number;
            /** @description The name of the page. Must be unique. */
            name?: string;
            /**
             * @description Boolean value that specifies the visibility of the page in the storefront’s navigation menu.
             *
             *     Indicates whether the page is available to users and visible in any menus.
             */
            is_visible?: boolean;
            /**
             * @description ID of any parent Web page.
             * @default 0
             */
            parent_id?: number;
            /**
             * @description Specifies the order in which the page is displayed on the storefront. (Lower integers specify earlier display.)
             * @default 0
             */
            sort_order?: number;
            /** @description Specifies the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences. */
            type?: components["schemas"]["PagePutObjType"];
            /** @description HTML or variable that populates the element of this page, in default/desktop view. Required in a `POST` request if the page type is `raw`. */
            body?: string | null;
            /** @description Boolean value that specifies whether this page is the storefront’s home page. */
            is_homepage?: boolean;
            /** @description Boolean value. When `true`, this page is visible only to logged-in customers. */
            is_customers_only?: boolean;
            /** @description Applicable when the page type is `contact_form`: contact email address that receives messages sent via the form. Must be unique. */
            email?: string;
            meta_title?: string | null;
            /** @description Required in a `POST` request to create a link if the page type is `link`. */
            link?: string;
            /**
             * @description Applicable when the page type is `contact_form`: comma-separated list of keywords representing the fields enabled in the control panel for storefront display. Possible fields include:
             *
             *     |Field|Description|
             *     |-|-|
             *     |`fullname`|Full name of the customer submitting the form|
             *     |`phone`|Customer’s phone number, as submitted on the form|
             *     |`companyname`|Customer’s submitted company name|
             *     |`orderno`|Customer’s submitted order number|
             *     |`rma`|Customer’s submitted RMA (Return Merchandise Authorization) number|
             */
            contact_fields?: string;
            /**
             * @description Comma-separated list of SEO-relevant keywords to include in the element of this page.
             * @default
             */
            meta_keywords?: string | null;
            /** @description Description contained within the element of this page. */
            meta_description?: string | null;
            /** @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store. */
            search_keywords?: string | null;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            /** @description The ID of the target page. */
            id: number;
        };
        /** PagesBulkUpdatePagesRequest1 */
        PagesBulkUpdatePagesRequest1: components["schemas"]["PagePutBulk"][];
        /** Pages (Bulk)_updatePages_Request */
        Pages__Bulk__updatePages_Request: components["schemas"]["PagePutBulk"] | components["schemas"]["PagesBulkUpdatePagesRequest1"];
        /**
         * ResponseErrorBrief
         * @description Error payload for the BigCommerce API.
         */
        ResponseErrorBrief: {
            /** @description The HTTP status code. */
            status: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * ContentPagesPageIdGetParametersIncludeSchemaItems
         * @enum {string}
         */
        ContentPagesPageIdGetParametersIncludeSchemaItems: "body";
        /** SinglePageResponseData */
        SinglePageResponseData: components["schemas"]["typePage"] | components["schemas"]["typeBlog"] | components["schemas"]["typeContactForm"] | components["schemas"]["typeRaw"] | components["schemas"]["typeLink"];
        /**
         * SinglePageResponse
         * @description Response payload for a single content page.
         */
        SinglePageResponse: {
            data?: components["schemas"]["SinglePageResponseData"];
            meta?: components["schemas"]["ResponseMeta"];
        };
        /**
         * ContentPagesPageIdPutParametersIncludeSchemaItems
         * @enum {string}
         */
        ContentPagesPageIdPutParametersIncludeSchemaItems: "body";
        /**
         * PagePutObj
         * @description Properties of the page modification request body.
         */
        PagePutObj: {
            /**
             * @description The ID of the channel where this page should be shown.
             * @default 1
             */
            channel_id?: number;
            /** @description The name of the page. Must be unique. */
            name?: string;
            /**
             * @description Boolean value that specifies the visibility of the page in the storefront’s navigation menu.
             *
             *     Indicates whether the page is available to users and visible in any menus.
             */
            is_visible?: boolean;
            /**
             * @description ID of any parent Web page.
             * @default 0
             */
            parent_id?: number;
            /**
             * @description Specifies the order in which the page is displayed on the storefront. (Lower integers specify earlier display.)
             * @default 0
             */
            sort_order?: number;
            /** @description Specifies the type of page. See [Pages V3 page types](/developer/api-reference/rest/admin/content/pages#page-types) for more about the differences. */
            type?: components["schemas"]["PagePutObjType"];
            /** @description HTML or variable that populates the element of this page, in default/desktop view. Required in a `POST` request if the page type is `raw`. */
            body?: string | null;
            /** @description Boolean value that specifies whether this page is the storefront’s home page. */
            is_homepage?: boolean;
            /** @description Boolean value. When `true`, this page is visible only to logged-in customers. */
            is_customers_only?: boolean;
            /** @description Applicable when the page type is `contact_form`: contact email address that receives messages sent via the form. Must be unique. */
            email?: string;
            meta_title?: string | null;
            /** @description Required in a `POST` request to create a link if the page type is `link`. */
            link?: string;
            /**
             * @description Applicable when the page type is `contact_form`: comma-separated list of keywords representing the fields enabled in the control panel for storefront display. Possible fields include:
             *
             *     |Field|Description|
             *     |-|-|
             *     |`fullname`|Full name of the customer submitting the form|
             *     |`phone`|Customer’s phone number, as submitted on the form|
             *     |`companyname`|Customer’s submitted company name|
             *     |`orderno`|Customer’s submitted order number|
             *     |`rma`|Customer’s submitted RMA (Return Merchandise Authorization) number|
             */
            contact_fields?: string;
            /**
             * @description Comma-separated list of SEO-relevant keywords to include in the element of this page.
             * @default
             */
            meta_keywords?: string | null;
            /** @description Description contained within the element of this page. */
            meta_description?: string | null;
            /** @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store. */
            search_keywords?: string | null;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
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
    pagesBulk_getPages: {
        parameters: {
            query?: {
                /** @description Return only pages associated with the specified channel. */
                channel_id?: number;
                /** @description A comma-separated string of page IDs to fetch. Supports bulk operations. If none of the page IDs passed exist, the query will return an empty `data` array. */
                "id:in"?: number[];
                /** @description Name of the page. */
                name?: string;
                /** @description Return only pages whose `name` or `body` contain the supplied string. */
                "name:like"?: string;
                /** @description The number of results to return per request. See `meta.pagination.per_page` in the response body. */
                limit?: number;
                /** @description The ordered grouping of results to return. See `meta.pagination.current_page` in the response body. */
                page?: number;
                /** @description Include the requested property in the response. The `body` property returns the page’s markup, text, or raw content. */
                include?: components["schemas"]["ContentPagesGetParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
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
                    "application/json": components["schemas"]["PagesCollectionResponse"];
                };
            };
            /** @description Bad Request; reasons for failure include passing query parameters that are not supported on this endpoint, but are common on other BigCommerce endpoints. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorDetailed"];
                };
            };
            /** @description Invalid input. Reasons for failure include passing supported parameters with values that have the incorrect datatype. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorItemized"];
                };
            };
        };
    };
    pagesBulk_updatePages: {
        parameters: {
            query?: {
                /** @description Include the requested property in the response. The `body` property returns the page’s markup, text, or raw content. */
                include?: components["schemas"]["ContentPagesPutParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Pages__Bulk__updatePages_Request"];
            };
        };
        responses: {
            /** @description Updated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PagesCollectionResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorBrief"];
                };
            };
            /** @description The input was not valid. This is the result of missing required fields or other invalid arguments. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorDetailed"];
                };
            };
        };
    };
    pagesBulk_createPages: {
        parameters: {
            query?: {
                /** @description Include the requested property in the response. The `body` property returns the page’s markup, text, or raw content. */
                include?: components["schemas"]["ContentPagesPostParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Pages__Bulk__createPages_Request"];
            };
        };
        responses: {
            /**
             * @description Created.
             *
             *     Response.data will inherit the data type of the request. A single entry passed as an object will return an object for the data property. Any number of entries passed in an array will return an array for the data property.
             *
             *     Properties associated with a page `type` that are not required to create an entry will be created with default values.
             *
             *     When you make bulk requests, an invalid input in any one entry will return 422. The entries that are valid will still be created.
             */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Pages__Bulk__createPages_Response_201"];
                };
            };
            /**
             * @description The input was not valid. This is the result of missing required fields or other invalid arguments. See the response for more details.
             *
             *     When making bulk requests, an invalid input in any one entry will cause the whole request to return 422. The entries that are valid will still be created.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorDetailed"];
                };
            };
        };
    };
    pagesBulk_deletePages: {
        parameters: {
            query: {
                /** @description Request deletion of multiple pages by passing a comma-separated string of corresponding page IDs. Supports bulk operations. */
                "id:in": number[];
                /**
                 * @description When you explicitly set this query parameter to `true`, deleting a parent page will recursively delete all its immediate children and their descendants.
                 *     Otherwise, if you set this query parameter to `false` or not provided, deleting a parent page will update its immediate children by setting their `parent_id` to `0` and their `is_visible` status to `false`.
                 */
                delete_children?: boolean;
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content. A 204 response with no payload indicates successful deletion of all specified pages. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Not Found. One of more of the pages specified for deletion did not exist. Specified pages that did exist were successfully deleted. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorBrief"];
                };
            };
            /** @description Invalid input. See response for details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorDetailed"];
                };
            };
        };
    };
    pagesSingle_getPage: {
        parameters: {
            query?: {
                /** @description Include the requested property in the response. The `body` property returns the page’s markup, text, or raw content. */
                include?: components["schemas"]["ContentPagesPageIdGetParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description The ID of the page to be operated on. */
                pageId: string;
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
                    "application/json": components["schemas"]["SinglePageResponse"];
                };
            };
            /** @description Not Found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorBrief"];
                };
            };
            /** @description Invalid input. One or more path parameter(s) did not have the correct datatype. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorItemized"];
                };
            };
        };
    };
    pagesSingle_updatePage: {
        parameters: {
            query?: {
                /** @description Include the requested property in the response. The `body` property returns the page’s markup, text, or raw content. */
                include?: components["schemas"]["ContentPagesPageIdPutParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description The ID of the page to be operated on. */
                pageId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["PagePutObj"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SinglePageResponse"];
                };
            };
            /** @description Bad Request; reasons for failure include invalid query parameters. See the response for more details. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorDetailed"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorBrief"];
                };
            };
            /** @description The input was not valid. This error is the result of missing required fields or other invalid arguments. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorDetailed"];
                };
            };
        };
    };
    pagesSingle_deletePage: {
        parameters: {
            query?: never;
            header: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept: string;
            };
            path: {
                /** @description The ID of the page to be operated on. */
                pageId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content. A 204 response with no payload indicates successful deletion of all specified pages. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The page specified for deletion did not exist. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResponseErrorBrief"];
                };
            };
        };
    };
}
