// Generated from https://docs.bigcommerce.com/openapi/integrations-webhooks.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/hooks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Webhooks
         * @description Returns a list of all webhooks on a store associated to the `client_id` used to authenticate the request.
         *
         *     *Note: BigCommerce determines the `client_id` from the `access_token`.*
         */
        get: operations["manageWebhooks_getWebhooks"];
        put?: never;
        /**
         * Create Webhook
         * @description Creates a webhook. Only one webhook at a time can be created. Custom headers can be added. Destination URL must be served on port 443 (custom ports are not currently supported).
         */
        post: operations["manageWebhooks_createWebhooks"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/hooks/{webhook_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Webhook
         * @description Return a webhook by ID.
         */
        get: operations["manageWebhooks_getWebhook"];
        /**
         * Update Webhook
         * @description Updates a webhook. You can add custom headers. At least one field is required to perform an update.
         */
        put: operations["manageWebhooks_updateWebhook"];
        post?: never;
        /**
         * Delete Webhook
         * @description Deletes a webhook. Only one webhook at a time can be deleted. When a webhook is deleted, it is returned in the response as a 200 OK.
         */
        delete: operations["manageWebhooks_deleteWebhook"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/hooks/admin": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Admin Info
         * @description List all notification emails, webhooks, and denylisted domains associated with the API account.
         */
        get: operations["manageWebhooks_getHooksAdmin"];
        /**
         * Upsert Email Notifications
         * @description Update email addresses that are sent notification emails when any domain associated with the API account is denylisted or when a webhook is deactivated. Supports `upsert` functionality in the case that no email address exists yet.
         */
        put: operations["manageWebhooks_updateHooksAdmin"];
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
        /** HooksGetResponsesContentApplicationJsonSchemaDataItemsHeaders */
        HooksGetResponsesContentApplicationJsonSchemaDataItemsHeaders: Record<string, unknown>;
        /** HooksGetResponsesContentApplicationJsonSchemaDataItems */
        HooksGetResponsesContentApplicationJsonSchemaDataItems: {
            id?: number;
            client_id?: string;
            store_hash?: string;
            scope?: string;
            destination?: string;
            headers?: components["schemas"]["HooksGetResponsesContentApplicationJsonSchemaDataItemsHeaders"] | null;
            is_active?: boolean;
            /** @description The time the webhook was created, represented in UNIX epoch time. */
            created_at?: number;
            /** @description The time the webhook was most recently updated, represented in UNIX epoch time. */
            updated_at?: number;
        };
        /** PaginationLinks */
        PaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * Pagination
         * @description Data about the response, including pagination and collection totals.
         */
        Pagination: {
            /** @description Total number of returned items across all pages. */
            total?: number;
            /** @description Number of items on current page. */
            count?: number;
            /** @description Maximum number of items per page. */
            per_page?: number;
            /** @description Current page number. */
            current_page?: number;
            /** @description Total number of pages. */
            total_pages?: number;
            links?: components["schemas"]["PaginationLinks"];
        };
        /** HooksGetResponsesContentApplicationJsonSchemaMeta */
        HooksGetResponsesContentApplicationJsonSchemaMeta: {
            pagination?: components["schemas"]["Pagination"];
        };
        /** Manage Webhooks_getWebhooks_Response_200 */
        Manage_Webhooks_getWebhooks_Response_200: {
            data?: components["schemas"]["HooksGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["HooksGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** error_Full */
        error_Full: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description This value is typically a link to BigCommerce API Status codes. */
            type?: string;
        };
        /**
         * WebhookBaseHeaders
         * @description Headers used to validate that webhooks are active. You can pass in any number of custom headers to validate webhooks are being returned.
         */
        WebhookBaseHeaders: Record<string, unknown>;
        /** webhook_Base */
        webhook_Base: {
            /** @description Event you subscribe to. */
            scope: string;
            /** @description URL must be active, return a 200 response, and be served on port 443. Custom ports arenʼt currently supported. */
            destination: string;
            /** @description Boolean value that indicates whether the webhook is active or not. A webhook subscription becomes deactivated after 90 days of inactivity. */
            is_active?: boolean;
            /** @description Headers used to validate that webhooks are active. You can pass in any number of custom headers to validate webhooks are being returned. */
            headers?: components["schemas"]["WebhookBaseHeaders"] | null;
        };
        /**
         * WebhookFullHeaders
         * @description Headers used to validate that webhooks are active. You can pass in any number of custom headers to validate webhooks are being returned.
         */
        WebhookFullHeaders: Record<string, unknown>;
        /** webhook_Full */
        webhook_Full: {
            /** @description ID of the webhook. */
            id?: number;
            /** @description Client ID, unique to the store or app. */
            client_id?: string;
            /** @description Permanent ID of the BigCommerce store. */
            store_hash?: string;
            /** @description The time the webhook was created, represented in UNIX epoch time. */
            created_at?: number;
            /** @description The time the webhook was most recently updated, represented in UNIX epoch time. */
            updated_at?: number;
            /** @description Event you subscribe to. */
            scope: string;
            /** @description URL must be active, return a 200 response, and be served on port 443. Custom ports arenʼt currently supported. */
            destination: string;
            /** @description Boolean value that indicates whether the webhook is active or not. A webhook subscription becomes deactivated after 90 days of inactivity. */
            is_active?: boolean;
            /** @description Headers used to validate that webhooks are active. You can pass in any number of custom headers to validate webhooks are being returned. */
            headers?: components["schemas"]["WebhookFullHeaders"] | null;
        };
        /** Manage Webhooks_createWebhooks_Response_200 */
        Manage_Webhooks_createWebhooks_Response_200: {
            data?: components["schemas"]["webhook_Full"];
            /** @description Any type */
            meta?: unknown;
        };
        /** errorDetailed_Full */
        errorDetailed_Full: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description Typically a link to BigCommerce API Status codes */
            type?: string;
            /** @description Any type */
            errors?: unknown;
        };
        /** HooksWebhookIdGetResponsesContentApplicationJsonSchemaDataHeaders */
        HooksWebhookIdGetResponsesContentApplicationJsonSchemaDataHeaders: Record<string, unknown>;
        /** HooksWebhookIdGetResponsesContentApplicationJsonSchemaData */
        HooksWebhookIdGetResponsesContentApplicationJsonSchemaData: {
            id?: number;
            client_id?: string;
            store_hash?: string;
            scope?: string;
            destination?: string;
            headers?: components["schemas"]["HooksWebhookIdGetResponsesContentApplicationJsonSchemaDataHeaders"] | null;
            is_active?: boolean;
            /** @description The time the webhook was created, represented in UNIX epoch time. */
            created_at?: number;
            /** @description The time the webhook was most recently updated, represented in UNIX epoch time. */
            updated_at?: number;
        };
        /** Manage Webhooks_getWebhook_Response_200 */
        Manage_Webhooks_getWebhook_Response_200: {
            data?: components["schemas"]["HooksWebhookIdGetResponsesContentApplicationJsonSchemaData"];
            /** @description Any type */
            meta?: unknown;
        };
        /**
         * WebhookPutHeaders
         * @description Headers used to validate that webhooks are active. You can pass in any number of custom headers to validate webhooks are being returned.
         */
        WebhookPutHeaders: Record<string, unknown>;
        /** webhook_Put */
        webhook_Put: {
            /** @description Event you subscribe to. */
            scope?: string;
            /** @description URL must be active, return a 200 response, and be served on port 443. Custom ports arenʼt currently supported. */
            destination?: string;
            /** @description Boolean value that indicates whether the webhook is active or not. */
            is_active?: boolean;
            /** @description Headers used to validate that webhooks are active. You can pass in any number of custom headers to validate webhooks are being returned. */
            headers?: components["schemas"]["WebhookPutHeaders"] | null;
        };
        /** HooksWebhookIdPutResponsesContentApplicationJsonSchemaDataHeaders */
        HooksWebhookIdPutResponsesContentApplicationJsonSchemaDataHeaders: Record<string, unknown>;
        /** HooksWebhookIdPutResponsesContentApplicationJsonSchemaData */
        HooksWebhookIdPutResponsesContentApplicationJsonSchemaData: {
            id?: number;
            client_id?: string;
            store_hash?: string;
            scope?: string;
            destination?: string;
            headers?: components["schemas"]["HooksWebhookIdPutResponsesContentApplicationJsonSchemaDataHeaders"] | null;
            is_active?: boolean;
            /** @description The time the webhook was created, represented in UNIX epoch time. */
            created_at?: number;
            /** @description The time the webhook was most recently updated, represented in UNIX epoch time. */
            updated_at?: number;
        };
        /** Manage Webhooks_updateWebhook_Response_200 */
        Manage_Webhooks_updateWebhook_Response_200: {
            data?: components["schemas"]["HooksWebhookIdPutResponsesContentApplicationJsonSchemaData"];
            /** @description Any type */
            meta?: unknown;
        };
        /** HooksWebhookIdDeleteResponsesContentApplicationJsonSchemaDataHeaders */
        HooksWebhookIdDeleteResponsesContentApplicationJsonSchemaDataHeaders: Record<string, unknown>;
        /** HooksWebhookIdDeleteResponsesContentApplicationJsonSchemaData */
        HooksWebhookIdDeleteResponsesContentApplicationJsonSchemaData: {
            id?: number;
            client_id?: string;
            store_hash?: string;
            scope?: string;
            destination?: string;
            headers?: components["schemas"]["HooksWebhookIdDeleteResponsesContentApplicationJsonSchemaDataHeaders"] | null;
            is_active?: boolean;
            /** @description The time the webhook was created, represented in UNIX epoch time. */
            created_at?: number;
            /** @description The time the webhook was most recently updated, represented in UNIX epoch time. */
            updated_at?: number;
        };
        /** Manage Webhooks_deleteWebhook_Response_200 */
        Manage_Webhooks_deleteWebhook_Response_200: {
            data?: components["schemas"]["HooksWebhookIdDeleteResponsesContentApplicationJsonSchemaData"];
            /** @description Any type */
            meta?: unknown;
        };
        /**
         * HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItemsHeaders
         * @description You can pass in any number of custom headers to validate webhooks being returned.
         */
        HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItemsHeaders: Record<string, unknown>;
        /**
         * HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItemsStatus
         * @description The webhook status.
         * @enum {string}
         */
        HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItemsStatus: "inactive" | "active" | "deactivated";
        /** HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItems */
        HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItems: {
            /** @description ID of the webhook */
            id?: number;
            /** @description Client ID, unique to the store or app. */
            client_id?: string;
            /** @description Permanent ID of the BigCommerce store. */
            store_hash?: string;
            /** @description Event you subscribe to */
            scope?: string;
            /** @description URL must be active, return a 200 response, and be served on port 443. Custom ports arenʼt currently supported. */
            destination?: string;
            /** @description You can pass in any number of custom headers to validate webhooks being returned. */
            headers?: components["schemas"]["HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItemsHeaders"] | null;
            /**
             * @description If the webhook is active or not. A webhook subscription becomes deactivated after 90 days of inactivity.
             * @default true
             */
            is_active?: boolean;
            /** @description The time the webhook was created, represented in UNIX epoch time. */
            created_at?: number;
            /** @description The time the webhook was most recently updated, represented in UNIX epoch time. */
            updated_at?: number;
            /** @description The webhook status. */
            status?: components["schemas"]["HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItemsStatus"];
        };
        /** HooksAdminGetResponsesContentApplicationJsonSchemaDataBlockedDomainsItemsReasonsItems */
        HooksAdminGetResponsesContentApplicationJsonSchemaDataBlockedDomainsItemsReasonsItems: {
            failure_description?: string;
            count?: number;
            /**
             * Format: int64
             * @description UTC timestamp in seconds that the events was created
             */
            timestamp?: number;
        };
        /** HooksAdminGetResponsesContentApplicationJsonSchemaDataBlockedDomainsItems */
        HooksAdminGetResponsesContentApplicationJsonSchemaDataBlockedDomainsItems: {
            /**
             * Format: url
             * @description Domain URL to which webhooks are sent.
             */
            destination?: string;
            /** @description Remaining time in seconds that the domain is on the denylist. */
            time_left?: number;
            reasons?: components["schemas"]["HooksAdminGetResponsesContentApplicationJsonSchemaDataBlockedDomainsItemsReasonsItems"][];
        };
        /** HooksAdminGetResponsesContentApplicationJsonSchemaData */
        HooksAdminGetResponsesContentApplicationJsonSchemaData: {
            /** @description Email addresses to be sent notifications. */
            emails?: string[];
            /** @description List of all the webhooks associated with the provider API account, filtered by the `active` parameter. */
            hooks_list?: components["schemas"]["HooksAdminGetResponsesContentApplicationJsonSchemaDataHooksListItems"][];
            /** @description List of domains (destinations) that are currently on the denylist and are not being sent webhooks. */
            blocked_domains?: components["schemas"]["HooksAdminGetResponsesContentApplicationJsonSchemaDataBlockedDomainsItems"][];
        };
        /** HooksAdminGetResponsesContentApplicationJsonSchemaMeta */
        HooksAdminGetResponsesContentApplicationJsonSchemaMeta: {
            pagination?: components["schemas"]["Pagination"];
        };
        /** Manage Webhooks_getHooksAdmin_Response_200 */
        Manage_Webhooks_getHooksAdmin_Response_200: {
            data?: components["schemas"]["HooksAdminGetResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["HooksAdminGetResponsesContentApplicationJsonSchemaMeta"];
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
    manageWebhooks_getWebhooks: {
        parameters: {
            query?: {
                /** @description Page number. */
                page?: number;
                /** @description Items count per page. */
                limit?: number;
                /** @description Enables user to filter for webhooks that are active or not. A webhook subscription becomes deactivated after 90 days of inactivity. */
                is_active?: boolean;
                /** @description Enables user to filter for webhooks by scope. */
                scope?: string;
                /** @description Enables user to filter for webhooks by destination. */
                destination?: string;
            };
            header?: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested webhook. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Manage_Webhooks_getWebhooks_Response_200"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
        };
    };
    manageWebhooks_createWebhooks: {
        parameters: {
            query?: never;
            header?: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["webhook_Base"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Manage_Webhooks_createWebhooks_Response_200"];
                };
            };
            /** @description Malformed request syntax. Typically need to fix the JSON request body to resend successfully. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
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
        };
    };
    manageWebhooks_getWebhook: {
        parameters: {
            query?: never;
            header?: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept?: string;
            };
            path: {
                /** @description The ID of a Webhook. */
                webhook_id: number;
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
                    "application/json": components["schemas"]["Manage_Webhooks_getWebhook_Response_200"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description If the requested webhook is not found, return a 404 Not Found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
        };
    };
    manageWebhooks_updateWebhook: {
        parameters: {
            query?: never;
            header?: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept?: string;
            };
            path: {
                /** @description The ID of a Webhook. */
                webhook_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["webhook_Put"];
            };
        };
        responses: {
            /** @description Example response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Manage_Webhooks_updateWebhook_Response_200"];
                };
            };
        };
    };
    manageWebhooks_deleteWebhook: {
        parameters: {
            query?: never;
            header?: {
                /** @description The MIME type of the response body that the client accepts. Typically `application/json`. */
                Accept?: string;
            };
            path: {
                /** @description The ID of a Webhook. */
                webhook_id: number;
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
                    "application/json": components["schemas"]["Manage_Webhooks_deleteWebhook_Response_200"];
                };
            };
        };
    };
    manageWebhooks_getHooksAdmin: {
        parameters: {
            query?: {
                /** @description Enables user to filter for webhooks that are active or not. A webhook subscription becomes deactivated after 90 days of inactivity. */
                is_active?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful operation. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Manage_Webhooks_getHooksAdmin_Response_200"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
        };
    };
    manageWebhooks_updateHooksAdmin: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List of notification emails. */
        requestBody?: {
            content: {
                "application/json": {
                    emails?: string[];
                };
            };
        };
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
            /** @description Malformed request syntax. Typically need to fix the JSON request body to resend successfully. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["error_Full"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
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
        };
    };
}
