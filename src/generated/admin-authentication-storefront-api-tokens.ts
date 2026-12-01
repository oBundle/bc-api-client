// Generated from https://docs.bigcommerce.com/openapi/admin-authentication-storefront-api-tokens.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/storefront/api-token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List tokens
         * @description Returns a paginated list of the storefront API tokens your API account has issued. The token's JWT string is never returned; each entry includes a `jti` identifier that you use to revoke the token, as well as `is_revoked` and `is_expired` flags. Revoked and expired tokens are included in the list.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         *
         *     > NOTE: This endpoint only returns tokens issued by the API account making the request, and only tokens of the family named in its path segment. Tokens issued by another API account are never returned. Customer impersonation tokens require the `Storefront API Customer Impersonation Tokens` scope and are never returned here.
         */
        get: operations["apiToken_listTokens"];
        put?: never;
        /**
         * Create a token
         * @description Creates a Storefront API token. This endpoint creates storefront tokens that support CORS via `allowed_cors_origins` and are intended for browser-based applications.
         *
         *     For server-to-server integrations, you must use the [private token endpoint](/developer/api-reference/rest/admin/authentication-apis/storefront-api-tokens/private-api-token/create-private-token) instead.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         *
         *     > NOTE: While neither `channel_id` nor `channel_ids` is labelled as required, one must be included in the request body. Including neither will throw an error, and including both will result in unexpected behaviors.
         */
        post: operations["apiToken_createToken"];
        /**
         * Revoke a token
         * @description Revoke access for a storefront API token or a private API token. Only revoke compromised tokens under emergency situations. Let uncompromised short-lived tokens expire naturally, as you do not need to revoke these.
         */
        delete: operations["apiToken_revokeToken"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token/{jti}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Revoke a token by ID
         * @description Revokes a single storefront API token identified by its `jti`. You do not need the token's JWT string to revoke it - only the `jti` returned by the [List tokens](#operation/listTokens) endpoint.
         *
         *     You can only revoke tokens that your own API account issued through this token family. Supplying a `jti` issued by a different API account, or belonging to a different token family, returns `404 Not Found`.
         *
         *     Each store can hold a limited number of revoked tokens that have not yet expired. Once that limit is reached, this endpoint returns `422 Unprocessable Entity` until some revoked tokens expire. The revoke-all endpoint is not subject to this limit.
         *
         *     Revocation can take up to approximately 60 seconds to fully propagate because revoked identifiers are held in a short-lived cache, so a revoked token may briefly continue to authenticate.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         */
        delete: operations["apiToken_revokeTokenByJti"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token/revoke-all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revoke all tokens
         * @description Revokes every active storefront API token that your API account has issued. Only tokens issued by the API account making the request are revoked, and only tokens in this family (matching the path segment); tokens issued by another API account and tokens of other families are unaffected.
         *
         *     Revocation can take up to approximately 60 seconds to fully propagate because revoked identifiers are held in a short-lived cache, so a revoked token may briefly continue to authenticate.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         */
        post: operations["apiToken_revokeAllTokens"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token-customer-impersonation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List customer impersonation tokens
         * @description Returns a paginated list of the customer impersonation tokens your API account has issued. The token's JWT string is never returned; each entry includes a `jti` identifier that you use to revoke the token, as well as `is_revoked` and `is_expired` flags. Revoked and expired tokens are included in the list.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Customer Impersonation Tokens`
         *
         *     > NOTE: This endpoint only returns customer impersonation tokens issued by the API account making the request. Tokens issued by another API account are never returned. Storefront and private tokens require the `Storefront API Tokens` scope and are never returned here.
         */
        get: operations["customerImpersonationToken_listCustomerImpersonationTokens"];
        put?: never;
        /**
         * Create a token
         * @description Returns a Storefront API token that allows your application to impersonate customers when making GraphQL `POST` requests. For more information on how to use the returned token, see [customer impersonation tokens](/developer/docs/storefront/guides/graphql-storefront-api/authentication#customer-impersonation-tokens).
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Customer Impersonation Tokens`
         *
         *     > NOTE: While neither `channel_id` nor `channel_ids` is labelled as required, one must be included in the request body. Including neither will throw an error, and including both will result in unexpected behaviors.
         */
        post: operations["customerImpersonationToken_createTokenWithCustomerImpersonation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token-customer-impersonation/{jti}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Revoke a customer impersonation token by ID
         * @description Revokes a single customer impersonation token identified by its `jti`. You do not need the token's JWT string to revoke it - only the `jti` returned by the [List customer impersonation tokens](#operation/listCustomerImpersonationTokens) endpoint.
         *
         *     You can only revoke tokens that your own API account issued through this token family. Supplying a `jti` issued by a different API account, or belonging to a different token family, returns `404 Not Found`.
         *
         *     Each store can hold a limited number of revoked tokens that have not yet expired. Once that limit is reached, this endpoint returns `422 Unprocessable Entity` until some revoked tokens expire. The revoke-all endpoint is not subject to this limit.
         *
         *     Revocation can take up to approximately 60 seconds to fully propagate because revoked identifiers are held in a short-lived cache, so a revoked token may briefly continue to authenticate.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Customer Impersonation Tokens`
         */
        delete: operations["customerImpersonationToken_revokeCustomerImpersonationTokenByJti"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token-customer-impersonation/revoke-all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revoke all customer impersonation tokens
         * @description Revokes every active customer impersonation token that your API account has issued. Only tokens issued by the API account making the request are revoked, and only tokens in this family (matching the path segment); tokens issued by another API account and tokens of other families are unaffected.
         *
         *     Revocation can take up to approximately 60 seconds to fully propagate because revoked identifiers are held in a short-lived cache, so a revoked token may briefly continue to authenticate.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Customer Impersonation Tokens`
         */
        post: operations["customerImpersonationToken_revokeAllCustomerImpersonationTokens"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token-private": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List private tokens
         * @description Returns a paginated list of the private API tokens your API account has issued. The token's JWT string is never returned; each entry includes a `jti` identifier that you use to revoke the token, as well as `is_revoked` and `is_expired` flags. Revoked and expired tokens are included in the list.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         *
         *     > NOTE: This endpoint only returns tokens issued by the API account making the request, and only tokens of the family named in its path segment. Tokens issued by another API account are never returned. Customer impersonation tokens require the `Storefront API Customer Impersonation Tokens` scope and are never returned here.
         */
        get: operations["privateApiToken_listPrivateTokens"];
        put?: never;
        /**
         * Create a private API token
         * @description Creates a private token for server-to-server integrations. Private tokens are always stateless (no session required) and provide better performance for server-to-server use cases. The API will reject private token-authenticated requests that originate from web browsers.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         *
         *     > NOTE: While neither `channel_id` nor `channel_ids` is labelled as required, one must be included in the request body. Including neither will throw an error, and including both will result in unexpected behaviors.
         */
        post: operations["privateApiToken_createPrivateToken"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token-private/{jti}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Revoke a private token by ID
         * @description Revokes a single private API token identified by its `jti`. You do not need the token's JWT string to revoke it - only the `jti` returned by the [List private tokens](#operation/listPrivateTokens) endpoint.
         *
         *     You can only revoke tokens that your own API account issued through this token family. Supplying a `jti` issued by a different API account, or belonging to a different token family, returns `404 Not Found`.
         *
         *     Each store can hold a limited number of revoked tokens that have not yet expired. Once that limit is reached, this endpoint returns `422 Unprocessable Entity` until some revoked tokens expire. The revoke-all endpoint is not subject to this limit.
         *
         *     Revocation can take up to approximately 60 seconds to fully propagate because revoked identifiers are held in a short-lived cache, so a revoked token may briefly continue to authenticate.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         */
        delete: operations["privateApiToken_revokePrivateTokenByJti"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/storefront/api-token-private/revoke-all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revoke all private tokens
         * @description Revokes every active private API token that your API account has issued. Only tokens issued by the API account making the request are revoked, and only tokens in this family (matching the path segment); tokens issued by another API account and tokens of other families are unaffected.
         *
         *     Revocation can take up to approximately 60 seconds to fully propagate because revoked identifiers are held in a short-lived cache, so a revoked token may briefly continue to authenticate.
         *
         *     **Required Scopes**
         *     * `Manage` `Storefront API Tokens`
         */
        post: operations["privateApiToken_revokeAllPrivateTokens"];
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
         * StorefrontApiTokenGetParametersSort
         * @default issued_at
         * @enum {string}
         */
        StorefrontApiTokenGetParametersSort: "issued_at" | "expires_at";
        /**
         * StorefrontApiTokenGetParametersDirection
         * @default asc
         * @enum {string}
         */
        StorefrontApiTokenGetParametersDirection: "asc" | "desc";
        /**
         * IssuedTokenType
         * @description The token family.
         * @enum {string}
         */
        IssuedTokenType: "simple" | "private" | "customer_impersonation";
        /**
         * IssuedTokenScopesItems
         * @enum {string}
         */
        IssuedTokenScopesItems: "Unauthenticated" | "Customer" | "B2B";
        /**
         * IssuedTokenPrincipal
         * @description The identity that created the token. Only present when available.
         */
        IssuedTokenPrincipal: {
            /** @description ID of the principal that created the token. For an API account, this is the client ID. */
            id?: string;
            /** @description Type of the principal that created the token. */
            type?: string;
        };
        /**
         * IssuedToken
         * @description A storefront API token issued by the requesting API account. The JWT string is never returned; use the `jti` to revoke the token.
         */
        IssuedToken: {
            /** @description Unique token identifier (the JWT `jti` claim). Use this value to revoke the token. */
            jti: string;
            /** @description The token family. */
            type: components["schemas"]["IssuedTokenType"];
            /** @description Optional label set by the store owner. Only present when set. Never included in the JWT. */
            name?: string;
            /** @description Channel IDs the token is valid for. */
            channel_ids: number[];
            /** @description Allowed CORS origins for the token. Empty for private and customer impersonation tokens. */
            allowed_cors_origins: string[];
            /** @description Access scopes granted to the token. Populated for private tokens; empty for other token types. */
            scopes: components["schemas"]["IssuedTokenScopesItems"][];
            /** @description Whether the token has been revoked. */
            is_revoked: boolean;
            /** @description Whether the token has expired, evaluated against the server clock when the request is served. A token counts as expired from its `expires_at` second onward, matching the JWT `exp` semantics. Independent of `is_revoked`. */
            is_expired: boolean;
            /** @description The identity that created the token. Only present when available. */
            principal?: components["schemas"]["IssuedTokenPrincipal"];
            /**
             * Format: int64
             * @description Unix timestamp (UTC, seconds) when the token was issued. Only present when available.
             */
            issued_at?: number;
            /**
             * Format: int64
             * @description Unix timestamp (UTC, seconds) when the token expires. Only present when set.
             */
            expires_at?: number;
            /**
             * Format: int64
             * @description Unix timestamp (UTC, seconds) when the token was revoked. Only present for revoked tokens.
             */
            revoked_at?: number;
        };
        /** MetaPaginationObjectPagination */
        MetaPaginationObjectPagination: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Number of items returned in the current page. */
            count?: number;
            /** @description Number of items returned per page. */
            per_page?: number;
            /** @description The current page number. */
            current_page?: number;
            /** @description Total number of pages in the result set. */
            total_pages?: number;
        };
        /**
         * MetaPaginationObject
         * @description Data about the response, including pagination.
         */
        MetaPaginationObject: {
            pagination?: components["schemas"]["MetaPaginationObjectPagination"];
        };
        /** IssuedTokens_Response */
        IssuedTokens_Response: {
            data?: components["schemas"]["IssuedToken"][];
            meta?: components["schemas"]["MetaPaginationObject"];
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
            errors?: components["schemas"]["DetailedErrors"];
        };
        /** Token_Base */
        Token_Base: {
            /** @description JWT Token for accessing the Storefront API */
            token?: string;
        };
        /**
         * TokenFullMeta
         * @description Response metadata.
         */
        TokenFullMeta: Record<string, unknown>;
        /** Token_Full */
        Token_Full: {
            data?: components["schemas"]["Token_Base"];
            /** @description Response metadata. */
            meta?: components["schemas"]["TokenFullMeta"];
        };
        /**
         * API Token_revokeToken_Response_200
         * @description Empty response body
         */
        API_Token_revokeToken_Response_200: Record<string, unknown>;
        /**
         * StorefrontApiTokenCustomerImpersonationGetParametersSort
         * @default issued_at
         * @enum {string}
         */
        StorefrontApiTokenCustomerImpersonationGetParametersSort: "issued_at" | "expires_at";
        /**
         * StorefrontApiTokenCustomerImpersonationGetParametersDirection
         * @default asc
         * @enum {string}
         */
        StorefrontApiTokenCustomerImpersonationGetParametersDirection: "asc" | "desc";
        /** TokenPostImpersonation */
        TokenPostImpersonation: {
            /** @description A list of channel IDs that are valid for the requested token. Use this field for one or more channel IDs. One of `channel_id` or `channel_ids` is required; including neither returns an error, and including both results in unexpected behavior. */
            channel_ids?: number[];
            /** @description Channel ID that is valid for the requested token. Use this field to enter a single channel ID. We support this field for backwards compatibility, but `channel_ids` is preferred. One of `channel_id` or `channel_ids` is required; including neither returns an error, and including both results in unexpected behavior. */
            channel_id?: number;
            /** @description Unix timestamp (UTC time) defining when the token should expire. Supports seconds, but does not support milliseconds, microseconds, or nanoseconds. */
            expires_at: number;
            /** @description Optional label for the token. Surfaced by the list endpoints to help you identify tokens. Trimmed server-side and never included in the JWT. Must not contain 4-byte characters such as emoji. */
            name?: string;
        };
        /**
         * StorefrontApiTokenPrivateGetParametersSort
         * @default issued_at
         * @enum {string}
         */
        StorefrontApiTokenPrivateGetParametersSort: "issued_at" | "expires_at";
        /**
         * StorefrontApiTokenPrivateGetParametersDirection
         * @default asc
         * @enum {string}
         */
        StorefrontApiTokenPrivateGetParametersDirection: "asc" | "desc";
        /**
         * TokenPostPrivateScopesItems
         * @enum {string}
         */
        TokenPostPrivateScopesItems: "Unauthenticated" | "Customer" | "B2B";
        /** TokenPostPrivate */
        TokenPostPrivate: {
            /** @description Unix timestamp (UTC time) defining when the token should expire. Supports seconds, but does not support milliseconds, microseconds, or nanoseconds. */
            expires_at: number;
            /** @description Optional label for the token. Surfaced by the list endpoints to help you identify tokens. Trimmed server-side and never included in the JWT. Must not contain 4-byte characters such as emoji. */
            name?: string;
            /** @description A list of channel IDs that are valid for the requested token. Use this field for one or more channel IDs. One of `channel_id` or `channel_ids` is required; including neither returns an error, and including both results in unexpected behavior. */
            channel_ids?: number[];
            /** @description Channel ID that is valid for the requested token. Use this field to enter a single channel ID. We support this field for backwards compatibility, but `channel_ids` is preferred. One of `channel_id` or `channel_ids` is required; including neither returns an error, and including both results in unexpected behavior. */
            channel_id?: number;
            /** @description Access scope identifiers. Required for private tokens. Include all scopes required by the GraphQL fields you need. */
            scopes: components["schemas"]["TokenPostPrivateScopesItems"][];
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
    apiToken_listTokens: {
        parameters: {
            query?: {
                /** @description The page of results to return. */
                page?: number;
                /** @description The number of results to return per page. Values above 250 are capped at 250. */
                limit?: number;
                /** @description The field to sort the results by. */
                sort?: components["schemas"]["StorefrontApiTokenGetParametersSort"];
                /** @description The direction to sort the results by. */
                direction?: components["schemas"]["StorefrontApiTokenGetParametersDirection"];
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
            /** @description A paginated list of issued tokens. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IssuedTokens_Response"];
                };
            };
            /** @description Unrecognized `sort` field, `direction` value, or query parameter. */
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
    apiToken_createToken: {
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
                "application/json": {
                    /** @description List of allowed domains for Cross-Origin Request Sharing. Currently accepts a maximum of two domains per created token. */
                    allowed_cors_origins?: string[];
                    /** @description Unix timestamp (UTC time) defining when the token should expire. Supports seconds, but does not support milliseconds, microseconds, or nanoseconds. */
                    expires_at: number;
                    /** @description Optional label for the token. Surfaced by the list endpoints to help you identify tokens. Trimmed server-side and never included in the JWT. Must not contain 4-byte characters such as emoji. */
                    name?: string;
                    /** @description A list of channel IDs that are valid for the requested token. Use this field for one or more channel IDs. One of `channel_id` or `channel_ids` is required; including neither returns an error, and including both results in unexpected behavior. */
                    channel_ids?: number[];
                    /** @description Channel ID that is valid for the requested token. Use this field to enter a single channel ID. We support this field for backwards compatibility, but `channel_ids` is preferred. One of `channel_id` or `channel_ids` is required; including neither returns an error, and including both results in unexpected behavior. */
                    channel_id?: number;
                };
            };
        };
        responses: {
            /** @description The newly created storefront API token. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Token_Full"];
                };
            };
        };
    };
    apiToken_revokeToken: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
                /** @description An existing JWT token that you want to revoke. */
                "Sf-Api-Token": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A storefront API token or private API token revocation has been scheduled. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["API_Token_revokeToken_Response_200"];
                };
            };
            /**
             * @description One of the following:
             *     * The `Sf-Api-Token` header is missing (`Sf-Api-Token header has to be provided.`).
             *     * The supplied JWT is invalid.
             *     * The supplied token was issued by a different API account (`The token doesn't belong to the client`).
             *     * The store has reached its limit of revoked tokens (`Store cannot revoke more tokens. Limit # of revoked tokens already reached.`).
             */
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
    apiToken_revokeTokenByJti: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier (the JWT `jti` claim) of the token to revoke. */
                jti: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The token has been revoked. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The `jti` path parameter is blank (`jti cannot be blank`). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description No token with the supplied `jti` was issued by this API account in this token family (`No token found for the supplied jti.`). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The store has reached its limit of revoked tokens that have not yet expired (`Store cannot revoke more tokens. Limit # of revoked jtis already reached.`). */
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
    apiToken_revokeAllTokens: {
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
            /** @description All storefront API tokens issued by this API account have been revoked. */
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
    customerImpersonationToken_listCustomerImpersonationTokens: {
        parameters: {
            query?: {
                /** @description The page of results to return. */
                page?: number;
                /** @description The number of results to return per page. Values above 250 are capped at 250. */
                limit?: number;
                /** @description The field to sort the results by. */
                sort?: components["schemas"]["StorefrontApiTokenCustomerImpersonationGetParametersSort"];
                /** @description The direction to sort the results by. */
                direction?: components["schemas"]["StorefrontApiTokenCustomerImpersonationGetParametersDirection"];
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
            /** @description A paginated list of issued tokens. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IssuedTokens_Response"];
                };
            };
            /** @description Unrecognized `sort` field, `direction` value, or query parameter. */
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
    customerImpersonationToken_createTokenWithCustomerImpersonation: {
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
                "application/json": components["schemas"]["TokenPostImpersonation"];
            };
        };
        responses: {
            /** @description The newly created customer impersonation token. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Token_Full"];
                };
            };
        };
    };
    customerImpersonationToken_revokeCustomerImpersonationTokenByJti: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier (the JWT `jti` claim) of the token to revoke. */
                jti: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The token has been revoked. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The `jti` path parameter is blank (`jti cannot be blank`). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description No token with the supplied `jti` was issued by this API account in this token family (`No token found for the supplied jti.`). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The store has reached its limit of revoked tokens that have not yet expired (`Store cannot revoke more tokens. Limit # of revoked jtis already reached.`). */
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
    customerImpersonationToken_revokeAllCustomerImpersonationTokens: {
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
            /** @description All customer impersonation tokens issued by this API account have been revoked. */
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
    privateApiToken_listPrivateTokens: {
        parameters: {
            query?: {
                /** @description The page of results to return. */
                page?: number;
                /** @description The number of results to return per page. Values above 250 are capped at 250. */
                limit?: number;
                /** @description The field to sort the results by. */
                sort?: components["schemas"]["StorefrontApiTokenPrivateGetParametersSort"];
                /** @description The direction to sort the results by. */
                direction?: components["schemas"]["StorefrontApiTokenPrivateGetParametersDirection"];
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
            /** @description A paginated list of issued tokens. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IssuedTokens_Response"];
                };
            };
            /** @description Unrecognized `sort` field, `direction` value, or query parameter. */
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
    privateApiToken_createPrivateToken: {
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
                "application/json": components["schemas"]["TokenPostPrivate"];
            };
        };
        responses: {
            /** @description The newly created private storefront API token. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Token_Full"];
                };
            };
        };
    };
    privateApiToken_revokePrivateTokenByJti: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique identifier (the JWT `jti` claim) of the token to revoke. */
                jti: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The token has been revoked. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The `jti` path parameter is blank (`jti cannot be blank`). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description No token with the supplied `jti` was issued by this API account in this token family (`No token found for the supplied jti.`). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The store has reached its limit of revoked tokens that have not yet expired (`Store cannot revoke more tokens. Limit # of revoked jtis already reached.`). */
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
    privateApiToken_revokeAllPrivateTokens: {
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
            /** @description All private API tokens issued by this API account have been revoked. */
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
