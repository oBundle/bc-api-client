// Generated from https://docs.bigcommerce.com/openapi/admin-content-makeswift.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/makeswift/channels/{channel_id}/enabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Makeswift Status for a Channel
         * @description Returns whether Makeswift is enabled for a storefront channel.
         *
         *     Makeswift is enabled channel by channel, so check each storefront channel your app works with.
         */
        get: operations["makeswift_getMakeswiftEnabledForChannel"];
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
        /** MakeswiftEnabledData */
        MakeswiftEnabledData: {
            /** @description `true` when Makeswift is enabled for the channel. `false` when it is not. */
            enabled: boolean;
        };
        /**
         * MakeswiftEnabledMeta
         * @description Empty for this endpoint.
         */
        MakeswiftEnabledMeta: Record<string, unknown>;
        /** MakeswiftEnabled */
        MakeswiftEnabled: {
            data: components["schemas"]["MakeswiftEnabledData"];
            /** @description Empty for this endpoint. */
            meta: components["schemas"]["MakeswiftEnabledMeta"];
        };
        /** MakeswiftError */
        MakeswiftError: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description A summary of the error. */
            title?: string;
            /** @description A link to the list of API status codes. */
            type?: string;
            /** @description Details about the error, keyed by field. Empty when the error has no details. */
            errors?: {
                [key: string]: string;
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
    makeswift_getMakeswiftEnabledForChannel: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The Makeswift status of the channel. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MakeswiftEnabled"];
                };
            };
            /** @description The access token does not have a Content scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MakeswiftError"];
                };
            };
        };
    };
}
