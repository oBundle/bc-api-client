// Generated from https://docs.bigcommerce.com/openapi/admin-management-sites.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/sites": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Sites
         * @description Get sites linked to a [headless storefront](/developer/docs/storefront/headless) sales channels.
         */
        get: operations["sites_getSites"];
        put?: never;
        /**
         * Create Site
         * @description Create a site that links a [headless storefront](/developer/docs/storefront/headless) to a sales [channel](/developer/api-reference/rest/admin/management/channels).
         */
        post: operations["sites_createSite"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/sites/{site_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Site
         * @description Get a site with site ID `{site_id}`.
         */
        get: operations["sites_getSite"];
        /**
         * Update Site
         * @description Update a site with site ID `{site_id}`.
         */
        put: operations["sites_updateSite"];
        post?: never;
        /**
         * Delete Site
         * @description Delete a site with site ID `{site_id}`. Remove the URL set for a given site ID.
         */
        delete: operations["sites_deleteSite"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/sites/{site_id}/certificate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Site’s SSL TLS Certificate Information
         * @description Obtain information about a site’s SSL/TLS certificate.
         */
        get: operations["siteCertificate_getSiteCertificate"];
        /**
         * Upsert Site’s SSL TLS Certificate Information
         * @description - If a value for `url` is not supplied, the saved certificate is associated with the specified site’s `primary` URL.
         *     - Use caution. Because this endpoint upserts, supplying an SSL certificate for a domain that already has a certificate connected overwrites the domain’s extant certificate.'
         */
        put: operations["siteCertificate_upsertSiteCertificate"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/sites/certificates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Site Certificates
         * @description Return all SSL certificates connected to domains within a store.
         */
        get: operations["siteCertificate_getSitesCertificates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/sites/{site_id}/routes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Site’s Routes
         * @description Get a site’s routes.
         */
        get: operations["siteRoutes_getSiteRoutes"];
        /**
         * Update Site’s Routes
         * @description Upsert routes for site with ID `{site_id}`.
         *
         *     ## Usage Notes
         *     * `id` is required when updating an existing route.
         */
        put: operations["siteRoutes_updateSiteRoutes"];
        /**
         * Create Site Route
         * @description Create routes that tell BigCommerce how to link to pages on a [headless storefront](/developer/docs/storefront/headless).
         *
         *     ## Usage Notes
         *     * For a list of supported route types, see [Route types](/developer/api-reference/rest/admin/management/sites#route-types).
         */
        post: operations["siteRoutes_createSiteRoute"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/sites/{site_id}/routes/{route_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Site Route
         * @description Get a site’s route.
         */
        get: operations["siteRoutes_getSiteRoute"];
        /**
         * Update Site Route
         * @description Update a site’s route.
         */
        put: operations["siteRoutes_updateSiteRoute"];
        post?: never;
        /**
         * Delete Site Route
         * @description Delete a site’s route.
         */
        delete: operations["siteRoutes_deleteSiteRoute"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** CertificateWrite */
        CertificateWrite: {
            /** @description The primary certificate, as a string. */
            certificate?: string;
            /** @description The private key, as a string. Is a "write-only" field, will never be returned after write. */
            private_key?: string;
            /** @description The intermediate certificate(s), as a string. */
            intermediate_certificates?: string;
        };
        /** SiteCreate */
        SiteCreate: {
            /** @description The Fully Qualified URL (including host and scheme) where this site is hosted. All URLs generated for this site will be appended to this. */
            url?: string;
            /** @description The channel this site is attached to. Each site belongs to a single channel, and each channel can have either zero or one sites. */
            channel_id?: number;
            certificate?: components["schemas"]["CertificateWrite"];
        };
        /**
         * SiteSslStatus
         * @deprecated
         * @description Indicates whether a site is using a private/dedicated SSL or a shared SSL.
         * @enum {string}
         */
        SiteSslStatus: "dedicated" | "shared";
        /**
         * UrlType
         * @description Specifies the URL type.
         * @enum {string}
         */
        UrlType: "primary" | "canonical" | "checkout";
        /** Url */
        Url: {
            /** @description URL of site. */
            url?: string;
            /** @description Specifies the URL type. */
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
        /** _site */
        _site: {
            id?: number;
            /** @description The fully qualified URL (including host and scheme) where this site is hosted. All URLs generated for this site will be appended to this. */
            url?: string;
            /** @description The channel to which this site is attached. Each site belongs to a single channel, and each channel can have either zero or more sites. */
            channel_id?: number;
            /** @description The date-time that this site was created, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string. */
            created_at?: string;
            /** @description The date-time that this site was last updated, formatted as an [RFC-3339](https://www.ietf.org/rfc/rfc3339.txt) string. */
            updated_at?: string;
            /**
             * @deprecated
             * @description Indicates whether a site is using a private/dedicated SSL or a shared SSL.
             */
            ssl_status?: components["schemas"]["SiteSslStatus"];
            /** @description All URLs that belong to the site, including `primary`, `canonical`, and `checkout` URLs. */
            urls?: components["schemas"]["Url"][];
            /** @description Indicates whether the channel uses a custom checkout domain. When `false`, the checkout domain falls back to the default channel’s primary URL. */
            is_checkout_url_customized?: boolean;
        };
        /**
         * MetaOpen
         * @description Response metadata.
         */
        MetaOpen: Record<string, unknown>;
        /** Sites_createSite_Response_201 */
        Sites_createSite_Response_201: {
            data?: components["schemas"]["_site"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** error_Full */
        error_Full: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** ErrorDetailedFullErrors */
        ErrorDetailedFullErrors: Record<string, unknown>;
        /** errorDetailed_Full */
        errorDetailed_Full: {
            errors?: components["schemas"]["ErrorDetailedFullErrors"];
        };
        /** MetaPagination */
        MetaPagination: {
            /** @description The number of items skipped before starting the set of items returned. */
            offset?: number;
            /** @description The maximum number of items returned per page. */
            limit?: number;
            /** @description The total number of items available across all pages. */
            total_items?: number;
        };
        /** Meta */
        Meta: {
            pagination?: components["schemas"]["MetaPagination"];
        };
        /** Sites_getSites_Response_200 */
        Sites_getSites_Response_200: {
            data?: components["schemas"]["_site"][];
            meta?: components["schemas"]["Meta"];
        };
        /** Sites_getSite_Response_200 */
        Sites_getSite_Response_200: {
            data?: components["schemas"]["_site"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** put_Site */
        put_Site: {
            /** @description The Fully Qualified URL (including host and scheme) where this site is hosted. All URLs generated for this site will be appended to this. */
            url?: string;
        };
        /** Sites_updateSite_Response_200 */
        Sites_updateSite_Response_200: {
            data?: components["schemas"]["_site"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * CertificateResponseDataStatus
         * @enum {string}
         */
        CertificateResponseDataStatus: "shared" | "dedicated";
        /**
         * InstalledCertificateDetail
         * @description Details about the installed certificate, including the raw certificate data, without the private key.
         */
        InstalledCertificateDetail: {
            /** @description Common Name on the TLS certificate. */
            common_name?: string;
            /** @description Subject Alternative Names for which the certificate is also valid. */
            subject_alternative_names?: string[];
            /** @description When does the validity period of this certificate begin? RFC 3339. */
            validity_not_before?: string;
            /** @description When does the validity period of this certificate end? If this date is in the past, the certificate has expired. RFC 3339. */
            validity_not_after?: string;
            /** @description Signing algorithm used to sign the certificate. */
            signing_algorithm?: string;
            issuer?: string;
            /** @description The primary certificate, as a string. */
            certificate?: string;
            /** @description The intermediate certificate(s), as a string. */
            intermediate_certificates?: string;
        };
        /** CertificateResponseData */
        CertificateResponseData: {
            status?: components["schemas"]["CertificateResponseDataStatus"];
            installed_certificate?: components["schemas"]["InstalledCertificateDetail"];
        };
        /** CertificateResponse */
        CertificateResponse: {
            data?: components["schemas"]["CertificateResponseData"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** InstallCertificateData */
        InstallCertificateData: {
            /** @description URL for the site. */
            url?: string;
            certificate?: components["schemas"]["CertificateWrite"];
        };
        /** EmptyResponseData */
        EmptyResponseData: Record<string, unknown>;
        /** EmptyResponseMeta */
        EmptyResponseMeta: Record<string, unknown>;
        /** EmptyResponse */
        EmptyResponse: {
            data?: components["schemas"]["EmptyResponseData"];
            meta?: components["schemas"]["EmptyResponseMeta"];
        };
        /** GetCertificatesResponse */
        GetCertificatesResponse: {
            data?: components["schemas"]["InstalledCertificateDetail"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * SiteRouteBaseType
         * @description The type of resource being routed to; [supported types](/developer/api-reference/rest/admin/management/sites#route-types).
         * @enum {string}
         */
        SiteRouteBaseType: "product" | "brand" | "category" | "page" | "blog" | "home" | "cart" | "checkout" | "search" | "account" | "login" | "returns" | "static";
        /**
         * siteRoute_Full
         * @description Route object used in responses.
         */
        siteRoute_Full: {
            /** @description The type of resource being routed to; [supported types](/developer/api-reference/rest/admin/management/sites#route-types). */
            type?: components["schemas"]["SiteRouteBaseType"];
            /**
             * @description Depending on the resource type, this can be an ID (matching a specific item), or a "*" wildcard (matching all items of that type).
             *
             *     For example, a route with a type: "product" and matching: "5" will be used for the product with the ID of 5.
             */
            matching?: string;
            /**
             * @description The route template that will be used to generate the URL for the requested resource.
             *
             *     Supports several tokens:
             *     - `{id}` The **ID** of the requested item.
             *     - `{slug}` The **slug** for the requested item (if available). Note: the `slug` value may contain `/` slash.
             *     - `{language}` The **language** string that the client is using.
             */
            route?: string;
            /** @description Unique ID for this route. Required when updating an existing route. */
            id?: number;
        };
        /** MetaCollectionPaginationLinks */
        MetaCollectionPaginationLinks: {
            /** @description Query string appended to the resource to return to the previous page. */
            previous?: string;
            /** @description Query string appended to the resource to proceed to the next page. */
            next?: string;
            /** @description Query string appended to the resource to show the current page. */
            current?: string;
        };
        /** MetaCollectionPagination */
        MetaCollectionPagination: {
            /** @description Total number of items returned. */
            total?: number;
            /** @description Number of items returned on per page. */
            count?: number;
            /** @description Number of items to be displayed per page. */
            per_page?: number;
            /** @description Current page number. */
            current_page?: number;
            /** @description Total number of pages. */
            total_page?: number;
            links?: components["schemas"]["MetaCollectionPaginationLinks"];
        };
        /**
         * _metaCollection
         * @description Meta data relating to pagination.
         */
        _metaCollection: {
            pagination?: components["schemas"]["MetaCollectionPagination"];
        };
        /** Site Routes_getSiteRoutes_Response_200 */
        Site_Routes_getSiteRoutes_Response_200: {
            data?: components["schemas"]["siteRoute_Full"][];
            meta?: components["schemas"]["_metaCollection"];
        };
        /** siteRoute_Base */
        siteRoute_Base: {
            /** @description The type of resource being routed to; [supported types](/developer/api-reference/rest/admin/management/sites#route-types). */
            type?: components["schemas"]["SiteRouteBaseType"];
            /**
             * @description Depending on the resource type, this can be an ID (matching a specific item), or a "*" wildcard (matching all items of that type).
             *
             *     For example, a route with a type: "product" and matching: "5" will be used for the product with the ID of 5.
             */
            matching?: string;
            /**
             * @description The route template that will be used to generate the URL for the requested resource.
             *
             *     Supports several tokens:
             *     - `{id}` The **ID** of the requested item.
             *     - `{slug}` The **slug** for the requested item (if available). Note: the `slug` value may contain `/` slash.
             *     - `{language}` The **language** string that the client is using.
             */
            route?: string;
        };
        /** Site Routes_createSiteRoute_Response_201 */
        Site_Routes_createSiteRoute_Response_201: {
            data?: components["schemas"]["siteRoute_Full"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * _errors
         * @description The keys and values in an errors object will vary depending on the error received.
         */
        _errors: Record<string, unknown>;
        /** CreateSiteRouteRequestUnprocessableEntityError */
        CreateSiteRouteRequestUnprocessableEntityError: {
            /** @description General error message */
            title?: string;
            /** @description HTTP status code */
            status?: string;
            errors?: components["schemas"]["_errors"];
            type?: string;
        };
        /** Site Routes_updateSiteRoutes_Response_200 */
        Site_Routes_updateSiteRoutes_Response_200: {
            data?: components["schemas"]["siteRoute_Full"][];
            meta?: components["schemas"]["_metaCollection"];
        };
        /**
         * _metaEmpty
         * @description Empty meta object; may be used later.
         */
        _metaEmpty: Record<string, unknown>;
        /** UpdateSiteRoutesRequestUnprocessableEntityError */
        UpdateSiteRoutesRequestUnprocessableEntityError: {
            /** @description The HTTP status code. */
            status?: number;
            title?: string;
            errors?: components["schemas"]["_errors"];
            meta?: components["schemas"]["_metaEmpty"];
            type?: string;
        };
        /** Site Routes_getSiteRoute_Response_200 */
        Site_Routes_getSiteRoute_Response_200: {
            data?: components["schemas"]["siteRoute_Full"];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * SiteRoutesRouteBaseType
         * @description The type of resource being routed to; [supported types](/developer/api-reference/rest/admin/management/sites#route-types).
         * @enum {string}
         */
        SiteRoutesRouteBaseType: "product" | "brand" | "category" | "page" | "blog" | "home" | "cart" | "checkout" | "search" | "account" | "login" | "returns" | "static";
        /** siteRoutes_Route_Base */
        siteRoutes_Route_Base: {
            /** @description The type of resource being routed to; [supported types](/developer/api-reference/rest/admin/management/sites#route-types). */
            type: components["schemas"]["SiteRoutesRouteBaseType"];
            /**
             * @description Depending on the resource type, this can be an ID (matching a specific item), or a "*" wildcard (matching all items of that type).
             *
             *     For example, a route with a type: "product" and matching: "5" will be used for the product with the ID of 5.
             */
            matching: string;
            /**
             * @description The route template that will be used to generate the URL for the requested resource.
             *
             *     Supports several tokens:
             *     - `{id}` The **ID** of the requested item.
             *     - `{slug}` The **slug** for the requested item (if available). Note: the `slug` value may contain `/` slash.
             *     - `{language}` The **language** string that the client is using.
             */
            route: string;
        };
        /** Site Routes_updateSiteRoute_Response_201 */
        Site_Routes_updateSiteRoute_Response_201: {
            data?: components["schemas"]["siteRoute_Full"];
            meta?: components["schemas"]["MetaOpen"];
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
    sites_getSites: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of items. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of items. */
                limit?: number;
                /** @description A comma-separated list that returns sites by channel ID. */
                "channel_id:in"?: number[];
                /** @description A comma-separated list that returns sites by their URL type, specified in the `data.urls` array. */
                "url_type:in"?: string[];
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
            /** @description A list of sites. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Sites_getSites_Response_200"];
                };
            };
        };
    };
    sites_createSite: {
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
                "application/json": components["schemas"]["SiteCreate"];
            };
        };
        responses: {
            /** @description The requested site. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Sites_createSite_Response_201"];
                };
            };
            /**
             * @description Malformed request syntax. Typically need to fix the JSON
             *     request body to resend successfully.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description The request lacks valid authentication credentials. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description Requested resource not founded. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description This occurs when missing or unacceptable data is passed for one or more fields. Please correct the values for the fields listed in the errors object. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorDetailed_Full"];
                };
            };
            /** @description Bad Gateway */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description If this occurs, you should retry the request. Typically retrying the request several times will result in a successful request; However, if you are unable to successfully make a request, please check the BigCommerce system status [here](https://status.bigcommerce.com/). A service is likely down and the request will need to be made again when it is back up (in several hours usually). */
            504: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
        };
    };
    sites_getSite: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested site. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Sites_getSite_Response_200"];
                };
            };
        };
    };
    sites_updateSite: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["put_Site"];
            };
        };
        responses: {
            /** @description The requested site. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Sites_updateSite_Response_200"];
                };
            };
            /** @description This occurs when missing or unacceptable data is passed for one or more fields. Please correct the values for the fields listed in the errors object. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["errorDetailed_Full"];
                };
            };
        };
    };
    sites_deleteSite: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content. */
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
    siteCertificate_getSiteCertificate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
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
                    "application/json": components["schemas"]["CertificateResponse"];
                };
            };
        };
    };
    siteCertificate_upsertSiteCertificate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["InstallCertificateData"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmptyResponse"];
                };
            };
        };
    };
    siteCertificate_getSitesCertificates: {
        parameters: {
            query?: {
                /** @description A comma-separated list that filters certificates by one or more URLs. */
                "urls:in"?: string[];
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
                    "application/json": components["schemas"]["GetCertificatesResponse"];
                };
            };
        };
    };
    siteRoutes_getSiteRoutes: {
        parameters: {
            query?: {
                /** @description Filter routes by a specified resource type. */
                type?: string;
                /** @description Specifies the page number in a limited (paginated) list of items. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of items. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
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
                    "application/json": components["schemas"]["Site_Routes_getSiteRoutes_Response_200"];
                };
            };
        };
    };
    siteRoutes_updateSiteRoutes: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["siteRoute_Full"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site_Routes_updateSiteRoutes_Response_200"];
                };
            };
            /** @description An error response for one or more items in a bulk request. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateSiteRoutesRequestUnprocessableEntityError"];
                };
            };
        };
    };
    siteRoutes_createSiteRoute: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["siteRoute_Base"];
            };
        };
        responses: {
            /** @description The requested site route. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site_Routes_createSiteRoute_Response_201"];
                };
            };
            /** @description An error response. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateSiteRouteRequestUnprocessableEntityError"];
                };
            };
            /** @description If something happens during the request that causes it to fail, a 502 response will be returned. A new request should be made; however, it could fail. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
        };
    };
    siteRoutes_getSiteRoute: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
                /** @description The ID of the site route. */
                route_id: string;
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
                    "application/json": components["schemas"]["Site_Routes_getSiteRoute_Response_200"];
                };
            };
        };
    };
    siteRoutes_updateSiteRoute: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
                /** @description The ID of the site route. */
                route_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["siteRoutes_Route_Base"];
            };
        };
        responses: {
            /** @description The requested site route. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Site_Routes_updateSiteRoute_Response_201"];
                };
            };
        };
    };
    siteRoutes_deleteSiteRoute: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the site. */
                site_id: number;
                /** @description The ID of the site route. */
                route_id: string;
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
}
