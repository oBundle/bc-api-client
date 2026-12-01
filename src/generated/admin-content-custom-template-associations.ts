// Generated from https://docs.bigcommerce.com/openapi/admin-content-custom-template-associations.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/storefront/custom-template-associations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Custom Template Associations
         * @description Get a collection of the storeʼs custom template associations across all storefronts.
         */
        get: operations["customTemplateAssociations_getCustomTemplateAssociations"];
        /**
         * Upsert Custom Template Associations
         * @description Upsert new custom template associations data across all storefronts. If an existing record is found for the combination of channel ID, entity ID, and type, the existing record will be overwritten with the new template.
         */
        put: operations["customTemplateAssociations_upsertCustomTemplateAssociations"];
        post?: never;
        /**
         * Delete Custom Template Associations
         * @description Delete custom template associations. At least one query parameter must be used.
         */
        delete: operations["customTemplateAssociations_deleteCustomTemplateAssociations"];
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
         * StorefrontCustomTemplateAssociationsGetParametersType
         * @enum {string}
         */
        StorefrontCustomTemplateAssociationsGetParametersType: "product" | "category" | "brand" | "page";
        /**
         * CustomTemplateAssociationEntityType
         * @enum {string}
         */
        CustomTemplateAssociationEntityType: "product" | "category" | "brand" | "page";
        /** CustomTemplateAssociation */
        CustomTemplateAssociation: {
            id?: number;
            channel_id?: number;
            entity_type?: components["schemas"]["CustomTemplateAssociationEntityType"];
            entity_id?: number;
            file_name?: string;
            /** @description An invalid file name does not match with an existing custom layout file in the currently active theme for the channel. When an association is invalid the store will fallback to using the default for that entity type. */
            is_valid?: boolean;
            date_created?: string;
            date_modified?: string;
        };
        /** MetaPaginationObjectPaginationLinks */
        MetaPaginationObjectPaginationLinks: {
            next?: string;
            current?: string;
        };
        /** MetaPaginationObjectPagination */
        MetaPaginationObjectPagination: {
            total?: number;
            count?: number;
            per_page?: number;
            current_page?: number;
            total_pages?: number;
            links?: components["schemas"]["MetaPaginationObjectPaginationLinks"];
        };
        /** MetaPaginationObject */
        MetaPaginationObject: {
            pagination?: components["schemas"]["MetaPaginationObjectPagination"];
        };
        /** Custom Template Associations_getCustomTemplateAssociations_Response_200 */
        Custom_Template_Associations_getCustomTemplateAssociations_Response_200: {
            data?: components["schemas"]["CustomTemplateAssociation"][];
            meta?: components["schemas"]["MetaPaginationObject"];
        };
        /**
         * CustomTemplateAssociationUpsertEntityType
         * @enum {string}
         */
        CustomTemplateAssociationUpsertEntityType: "product" | "category" | "brand" | "page";
        /** CustomTemplateAssociationUpsert */
        CustomTemplateAssociationUpsert: {
            channel_id: number;
            entity_type: components["schemas"]["CustomTemplateAssociationUpsertEntityType"];
            entity_id: number;
            file_name: string;
        };
        /** Custom Template Associations_upsertCustomTemplateAssociations_Response_200 */
        Custom_Template_Associations_upsertCustomTemplateAssociations_Response_200: Record<string, unknown>;
        /** DetailedErrors */
        DetailedErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["DetailedErrors"];
        };
        /**
         * StorefrontCustomTemplateAssociationsDeleteParametersType
         * @enum {string}
         */
        StorefrontCustomTemplateAssociationsDeleteParametersType: "product" | "category" | "brand" | "page";
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    customTemplateAssociations_getCustomTemplateAssociations: {
        parameters: {
            query?: {
                /** @description Return results or act upon only template associations in the specified channel. */
                channel_id?: number;
                /** @description A comma-separated list of entity IDs to return or act upon. Must be used together with the `type` filter. Currently, all supported entities have integer-type IDs. */
                "entity_id:in"?: number[];
                /** @description Filter associations by type. */
                type?: components["schemas"]["StorefrontCustomTemplateAssociationsGetParametersType"];
                /** @description Number of results to return per page. */
                limit?: number;
                /** @description Which page number to return, based on the limit value. Used to paginate large collections. */
                page?: number;
                /** @description Optional toggle to filter for exclusively valid or invalid associations entries. An invalid entry is one where its file name does not match up to an existing custom layout file in the currently active theme for the channel. */
                is_valid?: boolean;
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
                    "application/json": components["schemas"]["Custom_Template_Associations_getCustomTemplateAssociations_Response_200"];
                };
            };
        };
    };
    customTemplateAssociations_upsertCustomTemplateAssociations: {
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
                "application/json": components["schemas"]["CustomTemplateAssociationUpsert"][];
            };
        };
        responses: {
            /** @description Success response for batch upsert of custom template associations */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Custom_Template_Associations_upsertCustomTemplateAssociations_Response_200"];
                };
            };
            /** @description Error response for batch PUT of Custom template associations. Includes the errors for each reference ID. */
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
    customTemplateAssociations_deleteCustomTemplateAssociations: {
        parameters: {
            query?: {
                /** @description A comma-separated string that specifies a list of association IDs to delete. */
                "id:in"?: number[];
                /** @description Return results or act upon only template associations in the specified channel. */
                channel_id?: number;
                /** @description Filter associations by type. */
                type?: components["schemas"]["StorefrontCustomTemplateAssociationsDeleteParametersType"];
                /** @description A comma-separated list of entity IDs to return or act upon. Must be used together with the `type` filter. Currently, all supported entities have integer-type IDs. */
                "entity_id:in"?: number[];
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
}
