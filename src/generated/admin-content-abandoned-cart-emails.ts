// Generated from https://docs.bigcommerce.com/openapi/admin-content-abandoned-cart-emails.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/marketing/abandoned-cart-emails": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Abandoned Cart Email Templates
         * @description An array of abandoned cart emails pertaining to a store.
         */
        get: operations["abandonedCartEmails_getAbandonedCartEmailTemplates"];
        put?: never;
        /**
         * Create Abandoned Cart Email Template
         * @description Create an Abandoned Cart Email template.
         */
        post: operations["abandonedCartEmails_createAbandonedCartEmailTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/marketing/abandoned-cart-emails/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Email Template
         * @description Get a single Abandoned Cart Email template.
         */
        get: operations["abandonedCartEmails_getAbandonedCartEmailTemplate"];
        /**
         * Update Email Template
         * @description Update an email template.
         */
        put: operations["abandonedCartEmails_updateAbandonedCartEmailTemplate"];
        post?: never;
        /**
         * Delete Email Template
         * @description Delete Abandoned Cart Email template.
         */
        delete: operations["abandonedCartEmails_deleteAbandonedCartEmailTemplate"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/marketing/abandoned-cart-emails/default": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Default Email Template
         * @description Return default Abandoned Cart Email template.
         */
        get: operations["abandonedCartEmails_getDefaultAbandonedCartEmailTemplate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/marketing/abandoned-cart-emails/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Email Template Settings
         * @description Read Abandoned Cart Email Template settings.
         */
        get: operations["templateSettings_getAbandonedCartEmailTemplateSettings"];
        /**
         * Update Email Template Settings
         * @description Update Abandoned Cart Email template settings.
         */
        put: operations["templateSettings_updateAbandonedCartEmailTemplateSettings"];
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
         * NotifyAtMinutes
         * @description Describes when this email will be sent, in minutes. Only supports certain intervals described in the enum.
         * @enum {string}
         */
        NotifyAtMinutes: "60" | "120" | "180" | "240" | "300" | "360" | "420" | "480" | "540" | "600" | "660" | "720" | "780" | "840" | "900" | "960" | "1020" | "1080" | "1140" | "1200" | "1260" | "1320" | "1380" | "1440" | "2880" | "4320" | "5760" | "7200" | "8640" | "10080" | "11520" | "12960" | "14400";
        /** CouponCode */
        CouponCode: string;
        /**
         * TranslationDefinitionKeys
         * @description Language keys for the template. User-defined. Should match any language keys used in the template.
         */
        TranslationDefinitionKeys: Record<string, unknown>;
        /** TranslationDefinition */
        TranslationDefinition: {
            /** @description Locale code for this language, such as 'en', 'en-us', 'fr-ca'. */
            locale: string;
            /** @description Language keys for the template. User-defined. Should match any language keys used in the template. */
            keys: components["schemas"]["TranslationDefinitionKeys"];
        };
        /** Template */
        Template: {
            subject: string;
            body: string;
            translations: components["schemas"]["TranslationDefinition"][];
        };
        /** AbandondedCartEmail */
        AbandondedCartEmail: {
            id?: number;
            /**
             * @description Describes when this email will be sent, in minutes. Only supports certain intervals described in the enum.
             * @enum {integer}
             */
            notify_at_minutes?: 60 | 120 | 180 | 240 | 300 | 360 | 420 | 480 | 540 | 600 | 660 | 720 | 780 | 840 | 900 | 960 | 1020 | 1080 | 1140 | 1200 | 1260 | 1320 | 1380 | 1440 | 2880 | 4320 | 5760 | 7200 | 8640 | 10080 | 11520 | 12960 | 14400;
            coupon_code?: components["schemas"]["CouponCode"];
            template?: components["schemas"]["Template"];
            is_active?: boolean;
            sent_num?: number;
        };
        /**
         * metaCollection_open
         * @description Response metadata.
         */
        metaCollection_open: Record<string, unknown>;
        /** Abandoned Cart Emails_getAbandonedCartEmailTemplates_Response_200 */
        Abandoned_Cart_Emails_getAbandonedCartEmailTemplates_Response_200: {
            data?: components["schemas"]["AbandondedCartEmail"][];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** AbandondedCartEmailPayload */
        AbandondedCartEmailPayload: {
            is_active?: boolean;
            coupon_code?: components["schemas"]["CouponCode"];
            notify_at_minutes?: components["schemas"]["NotifyAtMinutes"];
            template?: components["schemas"]["Template"];
        };
        /** Abandoned Cart Emails_createAbandonedCartEmailTemplate_Response_200 */
        Abandoned_Cart_Emails_createAbandonedCartEmailTemplate_Response_200: {
            data?: components["schemas"]["AbandondedCartEmail"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** SaveError */
        SaveError: {
            status?: number;
            title?: string;
            type?: string;
            errors?: string[];
        };
        /** Abandoned Cart Emails_getAbandonedCartEmailTemplate_Response_200 */
        Abandoned_Cart_Emails_getAbandonedCartEmailTemplate_Response_200: {
            data?: components["schemas"]["AbandondedCartEmail"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** Abandoned Cart Emails_updateAbandonedCartEmailTemplate_Response_200 */
        Abandoned_Cart_Emails_updateAbandonedCartEmailTemplate_Response_200: {
            data?: components["schemas"]["AbandondedCartEmail"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** MarketingAbandonedCartEmailsDefaultGetResponsesContentApplicationJsonSchemaTranslationsItemsKeys */
        MarketingAbandonedCartEmailsDefaultGetResponsesContentApplicationJsonSchemaTranslationsItemsKeys: {
            hello_phrase?: string;
        };
        /** MarketingAbandonedCartEmailsDefaultGetResponsesContentApplicationJsonSchemaTranslationsItems */
        MarketingAbandonedCartEmailsDefaultGetResponsesContentApplicationJsonSchemaTranslationsItems: {
            locale: string;
            keys: components["schemas"]["MarketingAbandonedCartEmailsDefaultGetResponsesContentApplicationJsonSchemaTranslationsItemsKeys"];
        };
        /** Abandoned Cart Emails_getDefaultAbandonedCartEmailTemplate_Response_200 */
        Abandoned_Cart_Emails_getDefaultAbandonedCartEmailTemplate_Response_200: {
            subject: string;
            body: string;
            translations: components["schemas"]["MarketingAbandonedCartEmailsDefaultGetResponsesContentApplicationJsonSchemaTranslationsItems"][];
        };
        /** AbandonedCartSettings */
        AbandonedCartSettings: {
            /** @description Boolean value that specifies the inheritance state. */
            use_global: boolean;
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
    abandonedCartEmails_getAbandonedCartEmailTemplates: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-level data. */
                channel_id?: number;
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
                    "application/json": components["schemas"]["Abandoned_Cart_Emails_getAbandonedCartEmailTemplates_Response_200"];
                };
            };
        };
    };
    abandonedCartEmails_createAbandonedCartEmailTemplate: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-level data. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AbandondedCartEmailPayload"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Abandoned_Cart_Emails_createAbandonedCartEmailTemplate_Response_200"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SaveError"];
                };
            };
        };
    };
    abandonedCartEmails_getAbandonedCartEmailTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Abandoned Cart Email template. */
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
                    "application/json": components["schemas"]["Abandoned_Cart_Emails_getAbandonedCartEmailTemplate_Response_200"];
                };
            };
        };
    };
    abandonedCartEmails_updateAbandonedCartEmailTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Abandoned Cart Email template. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AbandondedCartEmailPayload"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Abandoned_Cart_Emails_updateAbandonedCartEmailTemplate_Response_200"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SaveError"];
                };
            };
        };
    };
    abandonedCartEmails_deleteAbandonedCartEmailTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the Abandoned Cart Email template. */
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
    abandonedCartEmails_getDefaultAbandonedCartEmailTemplate: {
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
                    "application/json": {
                        data?: components["schemas"]["Abandoned_Cart_Emails_getDefaultAbandonedCartEmailTemplate_Response_200"];
                        meta?: Record<string, unknown>;
                    };
                };
            };
        };
    };
    templateSettings_getAbandonedCartEmailTemplateSettings: {
        parameters: {
            query: {
                /** @description Channel ID to use for channel-specific settings. */
                channel_id: number;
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
                    "application/json": components["schemas"]["AbandonedCartSettings"];
                };
            };
        };
    };
    templateSettings_updateAbandonedCartEmailTemplateSettings: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-level data. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AbandonedCartSettings"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AbandonedCartSettings"];
                };
            };
        };
    };
}
