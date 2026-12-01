// Generated from https://docs.bigcommerce.com/openapi/admin-management-subscribers.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/customers/subscribers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Subscribers
         * @description Returns a list of *Subscribers*. Optional filter parameters can be passed in.
         */
        get: operations["subscribers_getSubscribers"];
        put?: never;
        /**
         * Create Subscriber
         * @description Creates a *Subscriber*.
         *
         *     **Required Fields**
         *     * email
         *
         *     **Read Only Fields**
         *     * id
         */
        post: operations["subscribers_createSubscriber"];
        /**
         * Delete Subscribers
         * @description By default, it deletes all subscribers. Use a filter to avoid deleting all subscribers in a store.
         */
        delete: operations["subscribers_deleteSubscribers"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/subscribers/{subscriber_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Subscriber
         * @description Returns a *Subscriber*.
         */
        get: operations["subscribers_getSubscriber"];
        /**
         * Update Subscriber
         * @description Updates a *Subscriber*.
         *
         *     **Read Only Fields**
         *     * id
         */
        put: operations["subscribers_updateSubscriber"];
        post?: never;
        /**
         * Delete Subscriber
         * @description Deletes a *Subscriber*.
         */
        delete: operations["subscribers_deleteSubscriber"];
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
         * CustomersSubscribersGetParametersSort
         * @enum {string}
         */
        CustomersSubscribersGetParametersSort: "id" | "email" | "first_name" | "last_name" | "source" | "order_id" | "date_created" | "date_modified";
        /**
         * CustomersSubscribersGetParametersDirection
         * @enum {string}
         */
        CustomersSubscribersGetParametersDirection: "asc" | "desc";
        /**
         * SubscriberBaseConsentsItems
         * @enum {string}
         */
        SubscriberBaseConsentsItems: "marketing_newsletter" | "abandoned_cart";
        /**
         * SubscriberFullConsentsItems
         * @enum {string}
         */
        SubscriberFullConsentsItems: "marketing_newsletter" | "abandoned_cart";
        /**
         * subscriber_Full
         * @description Full subscriber object returned in responses.
         */
        subscriber_Full: {
            /** @description The email of the subscriber. Must be unique. */
            email?: string;
            /** @description The first name of the subscriber. */
            first_name?: string;
            /** @description The last name of the subscriber. */
            last_name?: string;
            /** @description The source of the subscriber. Values are: `storefront`, `order`, or `custom`. */
            source?: string;
            /** @description The ID of the source order, if source was an order. */
            order_id?: number | null;
            /** @description The channel ID where the subscriber was created. */
            channel_id?: number;
            /** @description Shows the active subscriptions a shopper may have. If the consents array is empty, the user has unsubscribed or didn’t enable the newsletter subscription checkbox during checkout. The array will contain consent types like 'marketing_newsletter' and 'abandoned_cart'. */
            consents?: components["schemas"]["SubscriberFullConsentsItems"][];
            /** @description The unique numeric ID of the subscriber; increments sequentially. */
            id?: number;
            /**
             * Format: date-time
             * @description The date on which the subscriber was modified.
             */
            date_modified?: string;
            /**
             * Format: date-time
             * @description The date of which the subscriber was created.
             */
            date_created?: string;
        };
        /**
         * CollectionMetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        CollectionMetaPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * CollectionMetaPagination
         * @description Data about the response, including pagination and collection totals.
         */
        CollectionMetaPagination: {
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
            links?: components["schemas"]["CollectionMetaPaginationLinks"];
        };
        /**
         * CollectionMeta
         * @description Data about the response, including pagination and collection totals.
         */
        CollectionMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["CollectionMetaPagination"];
        };
        /**
         * Subscribers_getSubscribers_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Subscribers_getSubscribers_Response_200: {
            data?: components["schemas"]["subscriber_Full"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /** GetSubscribersRequestUnprocessableEntityError */
        GetSubscribersRequestUnprocessableEntityError: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /**
         * subscriber_Post
         * @description The model for a POST to create a subscriber.
         */
        subscriber_Post: {
            /** @description The email of the subscriber. Must be unique. */
            email?: string;
            /** @description The first name of the subscriber. */
            first_name?: string;
            /** @description The last name of the subscriber. */
            last_name?: string;
            /** @description The source of the subscriber. Values are: `storefront`, `order`, or `custom`. */
            source?: string;
            /** @description The ID of the source order, if source was an order. */
            order_id?: number | null;
            /** @description The channel ID where the subscriber was created. */
            channel_id?: number;
            /** @description Shows the active subscriptions a shopper may have. If the consents array is empty, the user has unsubscribed or didn’t enable the newsletter subscription checkbox during checkout. The array will contain consent types like 'marketing_newsletter' and 'abandoned_cart'. */
            consents?: components["schemas"]["SubscriberBaseConsentsItems"][];
        };
        /**
         * OpenMeta
         * @description Response metadata.
         */
        OpenMeta: Record<string, unknown>;
        /** Subscribers_createSubscriber_Response_200 */
        Subscribers_createSubscriber_Response_200: {
            data?: components["schemas"]["subscriber_Full"];
            meta?: components["schemas"]["OpenMeta"];
        };
        /** CustomersSubscribersPostResponsesContentApplicationJsonSchemaErrors */
        CustomersSubscribersPostResponsesContentApplicationJsonSchemaErrors: Record<string, unknown>;
        /** CreateSubscriberRequestConflictError */
        CreateSubscriberRequestConflictError: {
            errors?: components["schemas"]["CustomersSubscribersPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** CreateSubscriberRequestUnprocessableEntityError */
        CreateSubscriberRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CustomersSubscribersPostResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** Subscribers_getSubscriber_Response_200 */
        Subscribers_getSubscriber_Response_200: {
            data?: components["schemas"]["subscriber_Full"];
            meta?: components["schemas"]["OpenMeta"];
        };
        /**
         * GetSubscriberRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        GetSubscriberRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * subscriber_Put
         * @description The model for a PUT to update a subscriber.
         */
        subscriber_Put: {
            /** @description The email of the subscriber. Must be unique. */
            email?: string;
            /** @description The first name of the subscriber. */
            first_name?: string;
            /** @description The last name of the subscriber. */
            last_name?: string;
            /** @description The source of the subscriber. Values are: `storefront`, `order`, or `custom`. */
            source?: string;
            /** @description The ID of the source order, if source was an order. */
            order_id?: number | null;
            /** @description The channel ID where the subscriber was created. */
            channel_id?: number;
            /** @description Shows the active subscriptions a shopper may have. If the consents array is empty, the user has unsubscribed or didn’t enable the newsletter subscription checkbox during checkout. The array will contain consent types like 'marketing_newsletter' and 'abandoned_cart'. */
            consents?: components["schemas"]["SubscriberBaseConsentsItems"][];
        };
        /** Subscribers_updateSubscriber_Response_200 */
        Subscribers_updateSubscriber_Response_200: {
            data?: components["schemas"]["subscriber_Full"];
            meta?: components["schemas"]["OpenMeta"];
        };
        /**
         * UpdateSubscriberRequestNotFoundError
         * @description Error payload for the BigCommerce API.
         */
        UpdateSubscriberRequestNotFoundError: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /** CustomersSubscribersSubscriberIdPutResponsesContentApplicationJsonSchemaErrors */
        CustomersSubscribersSubscriberIdPutResponsesContentApplicationJsonSchemaErrors: {
            additionalProperties?: string;
        };
        /** UpdateSubscriberRequestConflictError */
        UpdateSubscriberRequestConflictError: {
            errors?: components["schemas"]["CustomersSubscribersSubscriberIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** UpdateSubscriberRequestUnprocessableEntityError */
        UpdateSubscriberRequestUnprocessableEntityError: {
            errors?: components["schemas"]["CustomersSubscribersSubscriberIdPutResponsesContentApplicationJsonSchemaErrors"];
            instance?: string;
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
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
    subscribers_getSubscribers: {
        parameters: {
            query: {
                /** @description Filter items by email. */
                email?: string;
                /** @description Filter items by first_name. */
                first_name?: string;
                /** @description Filter items by last_name. */
                last_name?: string;
                /** @description Filter items by source. */
                source?: string;
                /** @description Filter items by order_id. */
                order_id?: number;
                /** @description Filter items by date_created. */
                date_created?: string;
                /** @description Filter items by minimum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by maximum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created before this date. */
                "date_created:max"?: string;
                /** @description Filter items by date_modified. For example `v3/catalog/products?date_last_imported:min=2018-06-15` */
                date_modified?: string;
                /** @description Filter items by minimum date modified, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified after this date. */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date modified, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified before this date. */
                "date_modified:max"?: string;
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Field to sort by. Defaults to `id`. */
                sort?: components["schemas"]["CustomersSubscribersGetParametersSort"];
                /** @description Sort direction. Defaults to `asc`. */
                direction?: components["schemas"]["CustomersSubscribersGetParametersDirection"];
                /** @description Filter items by ID. */
                id: number;
                /**
                 * @description Filter items by ID.
                 *     `id:in=4,5,6`
                 */
                "id:in"?: number[];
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
                    "application/json": components["schemas"]["Subscribers_getSubscribers_Response_200"];
                };
            };
            /** @description The `sort` field or `direction` value is not valid. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetSubscribersRequestUnprocessableEntityError"];
                };
            };
        };
    };
    subscribers_createSubscriber: {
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
                "application/json": components["schemas"]["subscriber_Post"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Subscribers_createSubscriber_Response_200"];
                };
            };
            /** @description The `Subscriber` was in conflict with another subscriber. This is the result of duplicate unique values, such as email. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateSubscriberRequestConflictError"];
                };
            };
            /** @description The `Subscriber` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateSubscriberRequestUnprocessableEntityError"];
                };
            };
        };
    };
    subscribers_deleteSubscribers: {
        parameters: {
            query?: {
                /** @description Filter items by email. */
                email?: string;
                /** @description Filter items by first_name. */
                first_name?: string;
                /** @description Filter items by last_name. */
                last_name?: string;
                /** @description Filter items by source. */
                source?: string;
                /** @description Filter items by order_id. */
                order_id?: number;
                /** @description Filter items by date_created. */
                date_created?: string;
                /** @description Filter items by date_modified. For example `v3/catalog/products?date_last_imported:min=2018-06-15` */
                date_modified?: string;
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
    subscribers_getSubscriber: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Subscriber` requested. */
                subscriber_id: number;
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
                    "application/json": components["schemas"]["Subscribers_getSubscriber_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetSubscriberRequestNotFoundError"];
                };
            };
        };
    };
    subscribers_updateSubscriber: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Subscriber` requested. */
                subscriber_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["subscriber_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Subscribers_updateSubscriber_Response_200"];
                };
            };
            /** @description The resource was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateSubscriberRequestNotFoundError"];
                };
            };
            /** @description The `Subscriber` was in conflict with another subscriber. This is the result of duplicate unique values, such as `email`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateSubscriberRequestConflictError"];
                };
            };
            /** @description The `Subscriber` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateSubscriberRequestUnprocessableEntityError"];
                };
            };
        };
    };
    subscribers_deleteSubscriber: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Subscriber` requested. */
                subscriber_id: number;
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
