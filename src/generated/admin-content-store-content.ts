// Generated from https://docs.bigcommerce.com/openapi/admin-content-store-content.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/blog/posts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Blog Posts
         * @description Returns all *Blog Posts*. Default sorting is by published_date, beginning with the most recent post.
         */
        get: operations["blogPosts_getBlogPosts"];
        put?: never;
        /**
         * Create Blog Post
         * @description Creates a *Blog Post*.
         *
         *     **Required Fields**
         *     *   `title`
         *     *   `body`
         *
         *     **Notes**
         *
         *     * When including `published_date` in a request, supply it as a flat date string (not an object) in valid <a href="http://tools.ietf.org/html/rfc2822#section-3.3" target="_blank">RFC 2822</a>. The following example request includes a `published_date` in RFC 2822 format.
         *     * Blog posts default to draft status. To publish blog posts to the storefront, set the `is_published` property to `true`.
         *     * If a custom URL is not provided, the post’s URL will be generated based on the value of `title`.
         */
        post: operations["blogPosts_createBlogPosts"];
        /**
         * Delete Blog Posts
         * @description Deletes a page of `Blog Posts`.
         */
        delete: operations["blogPosts_deleteBlogPosts"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/blog/posts/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Blog Post
         * @description Returns a single *Blog Post*.
         */
        get: operations["blogPosts_getBlogPost"];
        /**
         * Update Blog Post
         * @description Updates a *Blog Post*.
         *
         *     **Notes**
         *
         *     * To include `published_date` in a request, provide a flat date string (not an object) in valid <a href="http://tools.ietf.org/html/rfc2822#section-3.3" target="_blank">RFC 2822</a>. The following example request includes a `published_date` in RFC 2822 format.
         *
         *     * Blog posts default to draft status. To publish blog posts to the storefront, set the `is_published` property to `true`.
         */
        put: operations["blogPosts_updateBlogPost"];
        post?: never;
        /**
         * Delete Blog Post
         * @description Deletes a *Blog Post*.
         */
        delete: operations["blogPosts_deleteBlogPost"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/blog/posts/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Blog Posts
         * @description Returns a count of all *Blog Posts*.
         */
        get: operations["blogPosts_getBlogPostsCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/blog/tags": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Blog Tags
         * @description Returns a list of *Blog Tags*.
         */
        get: operations["blogTags_getBlogTags"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/pages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Pages (deprecated)
         * @deprecated
         * @description Returns a list of *Pages*. Default sorting is by auto-generated ID from oldest to newest.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To get one or more pages, use Pages V3ʼs [Get pages](/developer/api-reference/rest/admin/content/pages/get-pages) endpoint. To get a single page, use Pages V3ʼs [Get a page](/developer/api-reference/rest/admin/content/pages/get-page) endpoint.
         */
        get: operations["pages_getPages"];
        put?: never;
        /**
         * Create Page (deprecated)
         * @deprecated
         * @description Creates a *Page*. The request payload limit is 1MB.
         *
         *     **Required Fields**
         *     *   `type`
         *     *   `name`
         *     *   `link` (for a page of `type: link`)
         *     *   `body` (for a page of `type: raw`)
         *
         *     **Read Only Fields**
         *     *   `id`
         *
         *     ## Content Type
         *
         *     The default value for `content_type` is `text/html`; however, if `page_type` is set to `raw`, `content_type` can be changed to `text/javascript` or `application/json`. Updating this field lets you place a JavaScript or a JSON file in the root directory.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To create one or more pages, use Pages V3ʼs [Create pages](/developer/api-reference/rest/admin/content/pages/create-pages) endpoint.
         */
        post: operations["pages_createPage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/pages/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Page (deprecated)
         * @deprecated
         * @description Returns a *Page*.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To get a single page, use Pages V3ʼs [Get a page](/developer/api-reference/rest/admin/content/pages/get-page) endpoint.
         */
        get: operations["pages_getPage"];
        /**
         * Update Page (deprecated)
         * @deprecated
         * @description Updates a *Page*. The request payload limit is 1MB.
         *
         *
         *     **Read Only Fields**
         *     * id
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To update multiple pages, use Pages V3ʼs [Update pages](/developer/api-reference/rest/admin/content/pages/update-pages) endpoint. To update a single page, use Pages V3ʼs [Update a page](/developer/api-reference/rest/admin/content/pages/update-page) endpoint.
         *     > * Updating the channel ID for a page is not supported.
         */
        put: operations["pages_updatePage"];
        post?: never;
        /**
         * Delete Page (deprecated)
         * @deprecated
         * @description Deletes a *Page*.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To delete multiple pages, use Pages V3ʼs [Delete pages](/developer/api-reference/rest/admin/content/pages/delete-pages) endpoint. To delete a single page, use Pages V3ʼs [Delete a page](/developer/api-reference/rest/admin/content/pages/delete-page) endpoint.
         */
        delete: operations["pages_deletePage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/redirects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Redirects
         * @deprecated
         * @description Returns a list all *Redirect URLs*.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To get redirect URLs, use Redirects V3ʼs [Get redirects](/developer/api-reference/rest/admin/management/redirects/get-redirects) endpoint.
         */
        get: operations["redirects_getRedirects"];
        put?: never;
        /**
         * Create Redirect
         * @description Creates a *Redirect URL*.
         *
         *     **Required Fields**
         *     *   path
         *     *   forward
         *
         *     **Read Only**
         *     *   url
         *
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To upsert new redirect data, use Redirects V3ʼs [Upsert redirects](/developer/api-reference/rest/admin/management/redirects/upsert-redirects) endpoint.
         */
        post: operations["redirects_createRedirect"];
        /**
         * Delete All Redirects
         * @deprecated
         * @description By default, it deletes all *Redirect URLs* in a store.
         *
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To delete redirect URLs, use Redirects V3ʼs [Delete redirects](/developer/api-reference/rest/admin/management/redirects/delete-redirects) endpoint.
         */
        delete: operations["redirects_deleteRedirects"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/redirects/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Redirect
         * @deprecated
         * @description Returns a single *Redirect URL*.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To get a redirect URL, use Redirects V3ʼs [Get redirects](/developer/api-reference/rest/admin/management/redirects/get-redirects) endpoint.
         */
        get: operations["redirects_getRedirect"];
        /**
         * Update Redirect
         * @description Updates a *Redirect URL*.
         *
         *     **Required Fields**
         *     *   path
         *     *   forward
         *
         *     **Read Only Fields**
         *     *   url
         *
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To update redirect data, use Redirects V3ʼs [Upsert redirects](/developer/api-reference/rest/admin/management/redirects/upsert-redirects) endpoint.
         */
        put: operations["redirects_updateRedirect"];
        post?: never;
        /**
         * Delete Redirect
         * @description Deletes a *Redirect URL*.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To delete a redirect URL, use Redirects V3ʼs [Delete redirects](/developer/api-reference/rest/admin/management/redirects/delete-redirects) endpoint.
         */
        delete: operations["redirects_deleteRedirect"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/redirects/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Redirects
         * @deprecated
         * @description Gets a count of *Redirect URLs* in a store.
         *
         *     > #### Warning
         *     > **Deprecated**
         *     > * This API operation is deprecated. Avoid using this API operation if possible. It will be removed in a future version.
         *     > * To get a count of redirects, use the `meta` object data returned with the Redirects V3ʼs [Get redirects](/developer/api-reference/rest/admin/management/redirects/get-redirects) endpoint.
         */
        get: operations["redirects_getRedirectsCount"];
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
        /** publishedDate */
        publishedDate: {
            timezone_type?: number;
            /** Format: date-time */
            date?: string;
            timezone?: string;
        };
        /** blogPost_Full */
        blogPost_Full: {
            /** @description Title of this blog post. */
            title?: string;
            /** @description URL for the public blog post. */
            url?: string;
            /** @description URL to preview the blog post. READ-ONLY. */
            preview_url?: string;
            /** @description Text body of the blog post. */
            body?: string;
            /** @description Tags to characterize the blog post. */
            tags?: string[];
            /** @description Summary of the blog post. READ-ONLY. */
            summary?: string;
            /**
             * @description Whether the blog post is published. If you want the post to be or remain published following the request, you must set the field explicitly to true, even if the blog post was already published prior to the request.
             * @default false
             */
            is_published?: boolean;
            published_date?: components["schemas"]["publishedDate"];
            /** @description Published date in `ISO 8601` format. */
            published_date_iso8601?: string;
            /** @description Description text for this blog post’s `<meta/>` element. */
            meta_description?: string | null;
            /** @description Keywords for this blog post’s `<meta/>` element. */
            meta_keywords?: string | null;
            /** @description Name of the blog post’s author. */
            author?: string | null;
            /** @description Local path to a thumbnail uploaded to `/product_images/` using [WebDAV](https://support.bigcommerce.com/s/article/File-Access-WebDAV). */
            thumbnail_path?: string | null;
            /** @description ID of this blog post. READ-ONLY. */
            id?: number;
        };
        /**
         * blogPost_Base_Post
         * @description blogPost base for POST requests
         */
        blogPost_Base_Post: {
            /** @description Title of this blog post. */
            title: string;
            /** @description URL for the public blog post. */
            url?: string;
            /** @description Text body of the blog post. */
            body?: string;
            /** @description Tags to characterize the blog post. */
            tags?: string[];
            /**
             * @description Whether the blog post is published. If you want the post to be or remain published following the request, you must set the field explicitly to true, even if the blog post was already published prior to the request.
             * @default false
             */
            is_published?: boolean;
            /** @description Description text for this blog post’s `<meta/>` element. */
            meta_description?: string;
            /** @description Keywords for this blog post’s `<meta/>` element. */
            meta_keywords?: string;
            /** @description Name of the blog post’s author. */
            author?: string;
            /** @description Local path to a thumbnail uploaded to `/product_images/` using [WebDAV](https://support.bigcommerce.com/s/article/File-Access-WebDAV). */
            thumbnail_path?: string;
            published_date?: string;
        };
        /**
         * blogPost_Base_Res
         * @description blog post base response
         */
        blogPost_Base_Res: {
            /** @description Title of this blog post. */
            title?: string;
            /** @description URL for the public blog post. */
            url?: string;
            /** @description URL to preview the blog post. READ-ONLY. */
            preview_url?: string;
            /** @description Text body of the blog post. */
            body?: string;
            /** @description Tags to characterize the blog post. */
            tags?: string[];
            /** @description Summary of the blog post. READ-ONLY. */
            summary?: string;
            /**
             * @description Whether the blog post is published. If you want the post to be or remain published following the request, you must set the field explicitly to true, even if the blog post was already published prior to the request.
             * @default false
             */
            is_published?: boolean;
            published_date?: components["schemas"]["publishedDate"];
            /** @description Published date in `ISO 8601` format. */
            published_date_iso8601?: string;
            /** @description Description text for this blog post’s `<meta/>` element. */
            meta_description?: string | null;
            /** @description Keywords for this blog post’s `<meta/>` element. */
            meta_keywords?: string | null;
            /** @description Name of the blog post’s author. */
            author?: string | null;
            /** @description Local path to a thumbnail uploaded to `/product_images/` using [WebDAV](https://support.bigcommerce.com/s/article/File-Access-WebDAV). */
            thumbnail_path?: string | null;
            /** @description ID of this blog post. */
            id: number;
        };
        /** count_Response */
        count_Response: {
            /** Format: double */
            count?: number;
        };
        /** BlogTagsItems */
        BlogTagsItems: {
            tag?: string;
            post_ids?: number[];
        };
        /** blogTags */
        blogTags: components["schemas"]["BlogTagsItems"][];
        /**
         * PageBaseResType
         * @description `page`: free-text page
         *     `link`: link to another web address
         *     `contact_form`: When the store’s contact form is used
         * @enum {string}
         */
        PageBaseResType: "page" | "contact_form" | "raw" | "link" | "blog_index";
        /**
         * PageBaseResContentType
         * @enum {string}
         */
        PageBaseResContentType: "application/json" | "text/javascript" | "text/html";
        /** page_Full */
        page_Full: {
            /**
             * Format: double
             * @description Channel ID.
             */
            channel_id?: number;
            /** @description Page name, as displayed on the storefront. */
            name?: string;
            /** @description Text specified for this page's `<title>` element. If empty, the value of the name property is used. */
            meta_title?: string;
            /** @description Where the page’s type is a contact form, the email address that receives messages sent using the form. */
            email?: string;
            /** @description HTML or variable that populates this page’s `<body>` element, in default/desktop view. Required in POST if page type is `raw`. */
            body?: string;
            /** @description If true, this page appears in the storefront navigation menu. */
            is_visible?: boolean;
            /** @description ID of any parent Web page. */
            parent_id?: number;
            /** @description Order in which this page should display on the storefront. (Lower integers specify earlier display.) */
            sort_order?: number;
            /** @description Comma-separated list of SEO-relevant keywords to include in the page's `<meta/>` element. */
            meta_keywords?: string | null;
            /**
             * @description `page`: free-text page
             *     `link`: link to another web address
             *     `contact_form`: When the store’s contact form is used
             */
            type?: components["schemas"]["PageBaseResType"];
            /** @description Where the page’s type is a contact form - object whose members are the fields enabled (in the control panel) for storefront display. Possible members are:`fullname` - full name of the customer submitting the form; `phone` - customer’s phone number, as submitted on the form; `companyname`- customer’s submitted company name; `orderno`- customer’s submitted order number; `rma` - customer’s submitted RMA (Return Merchandise Authorization) number. */
            contact_fields?: string;
            /** @description Description contained within this page’s `<meta/>` element. HTML to use for this page’s body when viewed in the mobile template. */
            meta_description?: string;
            /** @description If true, this page is the storefront’s home page. */
            is_homepage?: boolean;
            /** @description Layout template for this page. This field is writable only for stores with a Blueprint theme applied. */
            layout_file?: string;
            /** @description If true, this page is for customers only. */
            is_customers_only?: boolean;
            /** @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store. */
            search_keywords?: string;
            /** @description If true, this page has a mobile version. (For Blueprint themes only) */
            has_mobile_version?: boolean;
            /** @description HTML to use for this page’s body when viewed in the mobile template (deprecated - Blueprint only). */
            mobile_body?: string | null;
            content_type?: components["schemas"]["PageBaseResContentType"];
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            /** @description If page type is `link`, this field is returned. */
            link?: string;
            /** @description ID of the page. Read-Only. */
            id?: number;
        };
        /**
         * PageBaseType
         * @description `page`: free-text page
         *     `link`: link to another web address
         *     `contact_form`: When the store’s contact form is used
         * @enum {string}
         */
        PageBaseType: "page" | "contact_form" | "raw" | "link";
        /**
         * PageBaseContentType
         * @enum {string}
         */
        PageBaseContentType: "application/json" | "text/javascript" | "text/html";
        /** page_Base */
        page_Base: {
            /**
             * Format: double
             * @description channel ID
             */
            channel_id?: number;
            /** @description Page name, as displayed on the storefront. */
            name: string;
            /** @description Text specified for this page’s `<title>` element. If empty, the value of the name property is used. */
            meta_title?: string;
            /** @description HTML or variable that populates this page’s `<body>` element, in default/desktop view. Required in POST if page type is `raw`. */
            body: string;
            /** @description If true, this page appears in the storefront’s navigation menu. */
            is_visible?: boolean;
            /** @description ID of any parent Web page. */
            parent_id?: number;
            /** @description Order in which this page should display on the storefront. (Lower integers specify earlier display.) */
            sort_order?: number;
            /** @description Comma-separated list of SEO-relevant keywords to include in the page’s `<meta/>` element. */
            meta_keywords?: string;
            /**
             * @description `page`: free-text page
             *     `link`: link to another web address
             *     `contact_form`: When the store’s contact form is used
             */
            type: components["schemas"]["PageBaseType"];
            /** @description Description contained within this page’s `<meta/>` element. */
            meta_description?: string;
            /** @description If true, this page is the storefront’s home page. */
            is_homepage?: boolean;
            /** @description If true, this page is for customers only. */
            is_customers_only?: boolean;
            /** @description Comma-separated list of keywords that shoppers can use to locate this page when searching the store. */
            search_keywords?: string;
            /** @description If true, this page has a mobile version. (For Blueprint themes only) */
            has_mobile_version?: boolean;
            /** @description HTML to use for this page’s body when viewed in the mobile template (deprecated - Blueprint themes only). */
            mobile_body?: string;
            /** @description Where the page’s type is a contact form: object whose members are the fields enabled (in the control panel) for storefront display. Possible members are:`fullname`: full name of the customer submitting the form; `phone`: customer’s phone number, as submitted on the form; `companyname`: customer’s submitted company name; `orderno`: customer’s submitted order number; `rma`: customer’s submitted RMA (Return Merchandise Authorization) number. */
            contact_fields?: string;
            /** @description Where the page’s type is a contact form, the email address that receives messages sent using the form. */
            email?: string;
            /** @description Relative URL on the storefront for this page. */
            url?: string;
            /** @description Layout template for this page. This field is writable only for stores with a Blueprint theme applied. */
            layout_file?: string;
            /** @description If page type is `link` this field is returned. Required in  POST to create a `link` page. */
            link?: string;
            content_type?: components["schemas"]["PageBaseContentType"];
        };
        /** forward */
        forward: {
            /** @description The type of redirect. If it is a `manual` redirect then type will always be manual. Dynamic redirects will have the type of the page. Such as product or category. */
            type?: string;
            /** @description Reference of the redirect. Dynamic redirects will have the category or product number. Manual redirects will have the url that is being directed to. */
            ref?: number | string;
        };
        /** redirect */
        redirect: {
            /** @description Numeric ID of the redirect. */
            id?: number;
            /** @description The path from which to redirect. */
            path: string;
            forward: components["schemas"]["forward"];
            /** @description URL of the redirect. READ-ONLY. */
            url?: string;
        };
        /** RedirectsIdPutRequestBodyContentApplicationJsonSchemaForward */
        RedirectsIdPutRequestBodyContentApplicationJsonSchemaForward: {
            /** @description The type of redirect. If it is a manual redirect then type will always be manual. Dynamic redirects will have the type of the page. Such as product or category. */
            type?: string;
            /** @description Reference of the redirect. Dynamic redirects will have the category or product number. Manual redirects will have the url that is being directed to. */
            ref?: string;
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
    blogPosts_getBlogPosts: {
        parameters: {
            query?: {
                /** @description Filter param. */
                is_published?: boolean;
                /** @description Filter param. Value must be URL encoded. */
                url?: string;
                /** @description Filter param. */
                tag?: string;
                /** @description Filter param. */
                published_date?: string;
                /** @description Filter param. */
                page?: number;
                /** @description Filter param. */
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
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["blogPost_Full"][];
                };
            };
        };
    };
    blogPosts_createBlogPosts: {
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
                "application/json": components["schemas"]["blogPost_Base_Post"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["blogPost_Base_Res"];
                };
            };
        };
    };
    blogPosts_deleteBlogPosts: {
        parameters: {
            query?: {
                /** @description Filter param. */
                page?: number;
                /** @description Filter param. */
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
    blogPosts_getBlogPost: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the blog post. */
                id: number;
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
                    "application/json": components["schemas"]["blogPost_Full"];
                };
            };
        };
    };
    blogPosts_updateBlogPost: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the blog post. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["blogPost_Base_Post"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["blogPost_Base_Res"];
                };
            };
        };
    };
    blogPosts_deleteBlogPost: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the blog post. */
                id: number;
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
    blogPosts_getBlogPostsCount: {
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
                    "application/json": components["schemas"]["count_Response"];
                };
            };
        };
    };
    blogTags_getBlogTags: {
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
                    "application/json": components["schemas"]["BlogTagsItems"][];
                };
            };
        };
    };
    pages_getPages: {
        parameters: {
            query?: {
                /** @description Filter param. */
                page?: number;
                /** @description Filter param. */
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
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["page_Full"][];
                };
            };
        };
    };
    pages_createPage: {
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
                "application/json": components["schemas"]["page_Base"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["page_Full"];
                };
            };
        };
    };
    pages_getPage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the page. */
                id: number;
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
                    "application/json": components["schemas"]["page_Full"];
                };
            };
        };
    };
    pages_updatePage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the page. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["page_Full"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["page_Full"];
                };
            };
        };
    };
    pages_deletePage: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the page. */
                id: number;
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
    redirects_getRedirects: {
        parameters: {
            query?: {
                /** @description Filter param. */
                page?: number;
                /** @description Filter param. */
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
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["redirect"][];
                };
            };
        };
    };
    redirects_createRedirect: {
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
                "application/json": components["schemas"]["redirect"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["redirect"];
                };
            };
        };
    };
    redirects_deleteRedirects: {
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
    redirects_getRedirect: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the redirect URL. */
                id: number;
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
                    "application/json": components["schemas"]["redirect"];
                };
            };
        };
    };
    redirects_updateRedirect: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the redirect URL. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Numeric ID of the redirect. */
                    id?: number;
                    /** @description The path from which to redirect. */
                    path: string;
                    forward: components["schemas"]["RedirectsIdPutRequestBodyContentApplicationJsonSchemaForward"];
                    /** @description URL of the redirect. READ-ONLY. */
                    url?: string;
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
                    "application/json": components["schemas"]["redirect"];
                };
            };
        };
    };
    redirects_deleteRedirect: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the redirect URL. */
                id: number;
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
    redirects_getRedirectsCount: {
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
                    "application/json": components["schemas"]["count_Response"];
                };
            };
        };
    };
}
