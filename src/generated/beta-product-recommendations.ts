// Generated from https://docs.bigcommerce.com/openapi/beta-product-recommendations.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/data-solutions/google-ai": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update Google Vertex Ai Settings
         * @description Update your connection to Google Vertex AI.
         */
        post: operations["productRecommendations_updateGoogleVertexAISettings"];
        /**
         * Delete Google Vertex Ai Settings
         * @description Remove your connection to Google Vertex AI.
         */
        delete: operations["productRecommendations_deleteGoogleVertexAISettings"];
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
         * Product recommendations_updateGoogleVertexAISettings_Response_200
         * @description Empty response body
         */
        Product_recommendations_updateGoogleVertexAISettings_Response_200: Record<string, unknown>;
        /** UpdateGoogleVertexAISettingsRequestBadRequestError */
        UpdateGoogleVertexAISettingsRequestBadRequestError: {
            /** @description Describes whether the request was successful. */
            success?: boolean;
            /** @description Message describing the error, for example, unauthorized access to your GCP account. */
            message?: string;
        };
        /**
         * Product recommendations_deleteGoogleVertexAISettings_Response_200
         * @description Empty response body
         */
        Product_recommendations_deleteGoogleVertexAISettings_Response_200: Record<string, unknown>;
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    productRecommendations_updateGoogleVertexAISettings: {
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
                    /** @description Project ID in your GCP account. */
                    project_id?: string;
                    /** @description Channel ID. */
                    channel_id?: number;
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
                    "application/json": components["schemas"]["Product_recommendations_updateGoogleVertexAISettings_Response_200"];
                };
            };
            /** @description Bad request. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateGoogleVertexAISettingsRequestBadRequestError"];
                };
            };
        };
    };
    productRecommendations_deleteGoogleVertexAISettings: {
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
                    channel_id?: number;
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
                    "application/json": components["schemas"]["Product_recommendations_deleteGoogleVertexAISettings_Response_200"];
                };
            };
        };
    };
}
