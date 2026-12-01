// Generated from https://docs.bigcommerce.com/openapi/admin-content-email-templates.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/marketing/email-templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Email Templates
         * @description Get a list of email templates.
         */
        get: operations["emailTemplates_getEmailTemplates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/marketing/email-templates/{template-name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Email Template
         * @description Get a single global email template or a channel-specific email template override.
         */
        get: operations["emailTemplates_getEmailTemplate"];
        /**
         * Update Template
         * @description Update a global template or create a channel-specific email template override.
         */
        put: operations["emailTemplates_updateEmailTemplate"];
        post?: never;
        /**
         * Delete Email Template Override
         * @description Removes a channel-specific email template override.
         */
        delete: operations["emailTemplates_deleteEmailTemplateOverride"];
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
         * EmailTemplateTypeId
         * @enum {string}
         */
        EmailTemplateTypeId: "abandoned_cart_email" | "account_details_changed_email" | "combined_order_status_email" | "createaccount_email" | "createguestaccount_email" | "giftcertificate_email" | "invoice_email" | "ordermessage_notification" | "return_confirmation_email" | "return_statuschange_email" | "product_review_email" | "account_reset_password_email" | "passwordless_login_email" | "order_ready_for_pickup" | "guest_order_access_email";
        /**
         * LocaleObjectKeys
         * @description Language keys for the template. User-defined. Should match any lang keys used in the template.
         */
        LocaleObjectKeys: Record<string, unknown>;
        /**
         * LocaleObject
         * @description A particular localeʼs translations.
         */
        LocaleObject: {
            /** @description Locale code for this language, such as "en", "en-us", "fr-ca". A regional locale without its own translation falls back to its base language ("fr-ca" to "fr") before falling back to English. */
            locale?: string;
            /** @description Language keys for the template. User-defined. Should match any lang keys used in the template. */
            keys?: components["schemas"]["LocaleObjectKeys"];
        };
        /**
         * LocaleCollection
         * @description A collection of locale translations for the static language. Each email template supports translations for up to 20 locales per channel. Regional locales without their own entry resolve to the base language entry when one exists.
         */
        LocaleCollection: components["schemas"]["LocaleObject"][];
        /**
         * EmailTemplate
         * @description Data for a particular email template
         */
        EmailTemplate: {
            type_id?: components["schemas"]["EmailTemplateTypeId"];
            body?: string;
            translations?: components["schemas"]["LocaleCollection"];
            subject?: string;
        };
        /**
         * EmailTemplatesCollection
         * @description A collection of all email templates.
         */
        EmailTemplatesCollection: components["schemas"]["EmailTemplate"][];
        /**
         * MarketingEmailTemplatesGetResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        MarketingEmailTemplatesGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Email Templates_getEmailTemplates_Response_200 */
        Email_Templates_getEmailTemplates_Response_200: {
            data?: components["schemas"]["EmailTemplatesCollection"];
            /** @description Response metadata. */
            meta?: components["schemas"]["MarketingEmailTemplatesGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * MarketingEmailTemplatesTemplateNameGetResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        MarketingEmailTemplatesTemplateNameGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Email Templates_getEmailTemplate_Response_200 */
        Email_Templates_getEmailTemplate_Response_200: {
            data?: components["schemas"]["EmailTemplate"];
            /** @description Response metadata. */
            meta?: components["schemas"]["MarketingEmailTemplatesTemplateNameGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * EmailTemplateUpdate
         * @description Data for updated template
         */
        EmailTemplateUpdate: {
            body: string;
            translations?: components["schemas"]["LocaleCollection"];
            subject: string;
        };
        /**
         * MarketingEmailTemplatesTemplateNamePutResponsesContentApplicationJsonSchemaMeta
         * @description Response metadata.
         */
        MarketingEmailTemplatesTemplateNamePutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Email Templates_updateEmailTemplate_Response_200 */
        Email_Templates_updateEmailTemplate_Response_200: {
            data?: components["schemas"]["EmailTemplate"];
            /** @description Response metadata. */
            meta?: components["schemas"]["MarketingEmailTemplatesTemplateNamePutResponsesContentApplicationJsonSchemaMeta"];
        };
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
         * Email Templates_deleteEmailTemplateOverride_Response_200
         * @description Empty response body
         */
        Email_Templates_deleteEmailTemplateOverride_Response_200: Record<string, unknown>;
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    emailTemplates_getEmailTemplates: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global setting only. */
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
            /** @description An array of email templates on the store */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Email_Templates_getEmailTemplates_Response_200"];
                };
            };
        };
    };
    emailTemplates_getEmailTemplate: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global setting only. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The name of the email template. */
                "template-name": string;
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
                    "application/json": components["schemas"]["Email_Templates_getEmailTemplate_Response_200"];
                };
            };
        };
    };
    emailTemplates_updateEmailTemplate: {
        parameters: {
            query?: {
                /** @description Channel ID to use for channel-specific settings. If omitted, you will interact with the global setting only. */
                channel_id?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The name of the email template. */
                "template-name": string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["EmailTemplateUpdate"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Email_Templates_updateEmailTemplate_Response_200"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    emailTemplates_deleteEmailTemplateOverride: {
        parameters: {
            query: {
                /** @description Required Channel ID. This delete operation will delete overridden settings for this channel, thus restoring them to the global defaults. */
                channel_id: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The name of the email template. */
                "template-name": string;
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
                    "application/json": components["schemas"]["Email_Templates_deleteEmailTemplateOverride_Response_200"];
                };
            };
        };
    };
}
