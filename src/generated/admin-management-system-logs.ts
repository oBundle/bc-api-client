// Generated from https://docs.bigcommerce.com/openapi/admin-management-system-logs.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/store/systemlogs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List System Logs
         * @description Get system logs
         */
        get: operations["systemLogs_getStoreSystemLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/store/stafflogs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Staff Action Logs
         * @description Get staff action logs, which record actions that staff users take in the store's control panel. Results are filtered by a required time window of up to 90 days.
         */
        get: operations["staffActionLogs_getStoreStaffActionLogs"];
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
         * StoreSystemlogsGetParametersType
         * @enum {string}
         */
        StoreSystemlogsGetParametersType: "general" | "payment" | "shipping" | "tax" | "notification" | "emailintegration" | "ordersettings" | "design";
        /**
         * StoreSystemlogsGetParametersModule
         * @enum {string}
         */
        StoreSystemlogsGetParametersModule: "export+only" | "email+message" | "theme+download" | "order+status" | "optimized+checkout";
        /**
         * StoreSystemlogsGetParametersSeverity
         * @enum {string}
         */
        StoreSystemlogsGetParametersSeverity: "1" | "2" | "3" | "4";
        /**
         * StoreSystemlogsGetParametersSort
         * @enum {string}
         */
        StoreSystemlogsGetParametersSort: "date_created" | "type";
        /**
         * StoreSystemlogsGetParametersDirection
         * @enum {string}
         */
        StoreSystemlogsGetParametersDirection: "asc" | "desc";
        /** SystemLog */
        SystemLog: {
            id?: number;
            type?: string;
            module?: string;
            severity?: string;
            summary?: string;
            message?: string;
            /** Format: date-time */
            date_created?: string;
        };
        /** IndexMetaPaginationLinks */
        IndexMetaPaginationLinks: {
            previous?: string;
            current?: string;
            next?: string;
        };
        /** IndexMetaPagination */
        IndexMetaPagination: {
            total?: number;
            count?: number;
            per_page?: number;
            current_page?: number;
            total_pages?: number;
            links?: components["schemas"]["IndexMetaPaginationLinks"];
        };
        /**
         * IndexMeta
         * @description BigCommerce meta payload for collection-type responses.
         */
        IndexMeta: {
            pagination?: components["schemas"]["IndexMetaPagination"];
        };
        /** System Logs_getStoreSystemLogs_Response_200 */
        System_Logs_getStoreSystemLogs_Response_200: {
            data?: components["schemas"]["SystemLog"][];
            meta?: components["schemas"]["IndexMeta"];
        };
        /**
         * StoreStafflogsGetParametersSort
         * @enum {string}
         */
        StoreStafflogsGetParametersSort: "id" | "userid" | "ipaddress" | "timestamp" | "summary" | "service_name";
        /**
         * StoreStafflogsGetParametersDirection
         * @enum {string}
         */
        StoreStafflogsGetParametersDirection: "asc" | "desc";
        /** StaffActionLog */
        StaffActionLog: {
            id?: number;
            /** @description ID of the staff user who performed the action. */
            userid?: number;
            /** @description Username of the staff user who performed the action. Actions by Commerce staff are returned as `Commerce staff`. */
            staff_username?: string;
            /** @description Name of the service that recorded the action. */
            service_name?: string;
            /** @description IP address from which the action was performed. */
            ipaddress?: string;
            /**
             * Format: int64
             * @description When the action occurred, as a Unix timestamp in seconds.
             */
            timestamp?: number;
            summary?: string;
            /** @description Additional details about the action. The shape varies by action. */
            data?: {
                [key: string]: unknown;
            };
        };
        /** Staff Action Logs_getStoreStaffActionLogs_Response_200 */
        Staff_Action_Logs_getStoreStaffActionLogs_Response_200: {
            data?: components["schemas"]["StaffActionLog"][];
            meta?: components["schemas"]["IndexMeta"];
        };
        /** ErrorResponse */
        ErrorResponse: {
            status?: number;
            title?: string;
            errors?: {
                [key: string]: string[];
            };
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
    systemLogs_getStoreSystemLogs: {
        parameters: {
            query?: {
                /** @description Query parameter that lets you return the number of results displayed per page. */
                limit?: number;
                /** @description Query parameter that lets you specify the starting page in which results are returned. */
                page?: number;
                /** @description Query parameter that lets you filter the results by log type. */
                type?: components["schemas"]["StoreSystemlogsGetParametersType"];
                /** @description Query parameter that lets you exclude a log type from the results. */
                "type:not"?: string;
                /** @description Query parameter that lets you filter the results by module. */
                module?: components["schemas"]["StoreSystemlogsGetParametersModule"];
                /** @description Query parameter that lets you exclude a log module from the results. */
                "module:not"?: string;
                /** @description Query parameter that lets you filter results by severity level, as an integer. The following values are possible: Success = 1, Notice = 2, Warning = 3, Error = 4 */
                severity?: components["schemas"]["StoreSystemlogsGetParametersSeverity"];
                /** @description Query parameter that lets you filter by minimum severity, as an integer. */
                "severity:min"?: number;
                /** @description Query parameter that lets you filter by maximum severity, as an integer. */
                "severity:max"?: number;
                /** @description A comma-separated list of log IDs by which to filter. For example, `?id:in=3,4,6`. */
                "id:in"?: number[];
                /** @description The log key by which to sort results. If left blank, results will be reported in order of creation. This parameter is case-sensitive. */
                sort?: components["schemas"]["StoreSystemlogsGetParametersSort"];
                /** @description The direction in which to sort results. Defaults to ascending (`asc`). This parameter is case-sensitive. */
                direction?: components["schemas"]["StoreSystemlogsGetParametersDirection"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request completed successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["System_Logs_getStoreSystemLogs_Response_200"];
                };
            };
        };
    };
    staffActionLogs_getStoreStaffActionLogs: {
        parameters: {
            query: {
                /** @description Start of the time window, as a Unix timestamp in seconds. Required. */
                "timestamp:min": number;
                /** @description End of the time window, as a Unix timestamp in seconds. Defaults to the current time. Must not precede `timestamp:min`, and the window between the two must not exceed 90 days (7,776,000 seconds). */
                "timestamp:max"?: number;
                /** @description Filter results by the name of the service that recorded the action. */
                service_name?: string;
                /** @description Filter results by the action summary. */
                summary?: string;
                /** @description Filter results by the IP address from which the action was performed. */
                ipaddress?: string;
                /** @description Filter results by the ID of the staff user who performed the action. */
                userid?: number;
                /** @description Query parameter that lets you return the number of results displayed per page. */
                limit?: number;
                /** @description Query parameter that lets you specify the starting page in which results are returned. */
                page?: number;
                /** @description The log key by which to sort results. This parameter is case-sensitive. */
                sort?: components["schemas"]["StoreStafflogsGetParametersSort"];
                /** @description The direction in which to sort results. This parameter is case-sensitive. */
                direction?: components["schemas"]["StoreStafflogsGetParametersDirection"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request completed successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Staff_Action_Logs_getStoreStaffActionLogs_Response_200"];
                };
            };
            /** @description The access token lacks the `store_logs_read_only` scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description The route is not found. Only `GET` is supported on this path. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description The request is invalid. For example, `timestamp:min` is missing, `timestamp:max` precedes `timestamp:min`, the window exceeds 90 days, a timestamp is not numeric, or a filter value is invalid. */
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
