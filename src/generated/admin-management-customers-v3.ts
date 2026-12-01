// Generated from https://docs.bigcommerce.com/openapi/admin-management-customers-v3.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/customers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customers
         * @description Returns a list of Customers. Optional filter parameters can be passed in.
         *
         *     **Notes**
         *
         *     Attribute names are not available on the customer object.
         */
        get: operations["customers_getCustomers"];
        /**
         * Update Customers
         * @description Updates Customers. Subresource updates are not supported.
         *
         *     **Required Fields**
         *     * id -- ID of the *Customer* This must be included in the request body
         *
         *     **Read Only Fields**
         *     * id
         *     * registration_ip_address
         *     * date_created
         *     * date_modified
         *     * origin_channel_id
         *
         *     **Limits**
         *     * Limit of 10 customers per call.
         *     * Limit of 3 concurrent requests
         *
         *     **Notes**
         *
         *     * Attributes Values can not be updated using Update a Customer. Use the [Update customer attribute values](/developer/api-reference/rest/admin/management/customers/v3/attribute-values/upsert-customers-attribute-values) endpoint.
         *     * channel_ids -- Updating the list of channels a customer can access may create some side effects in a multi-storefront situation. This list determines which customer account we will use to authenticate a shopper given a channel.
         *     * origin_channel_id -- This is an immutable value set as a reference to the channel of origin when a customer is created.
         */
        put: operations["customers_updateCustomers"];
        /**
         * Create Customers
         * @description Creates Customers. Create up to 10 customers in one call.
         *
         *     **Required Fields**
         *     * last_name
         *     * first_name
         *     * email
         *
         *     **Required Fields Customer Address**
         *     * first_name
         *     * city
         *     * country_code
         *     * last_name
         *     * address1
         *
         *     **Required Fields Attributes**
         *     * Attributes must be [created](/developer/api-reference/rest/admin/management/customers/v3/attributes/create-customers-attributes) **BEFORE** creating a customer.
         *     * attribute_id
         *     * attribute_value -- This is input as a string, regardless of the [Type](/developer/api-reference/rest/admin/management/customers/v3/attributes/create-customers-attributes).
         *
         *     **Notes**
         *
         *     A customer can be created with global access or channel-specific access.
         *     * **Global access:**
         *       * Make sure the channel has `allow_global_logins` enabled. This is on by default only for the default storefront. Find more info at [Customer Settings > Channel](/developer/api-reference/rest/admin/management/customers/v3/channel-settings).
         *       * Omit `channel_ids` field, or provide `channel_ids: null`.
         *     * **Channel-specific access:**
         *       * Provide a `channel_ids` array containing the channels accessible by the customer. This array cannot be empty.
         */
        post: operations["customers_createCustomers"];
        /**
         * Delete Customers
         * @description Deletes Customers.
         *
         *     **Required Query**
         *     * id:in -- ID of the customer
         *
         *     **Notes**
         *
         *     A query is required to delete customers. If not provided, a 204 is returned, with no changes to the data.
         */
        delete: operations["customers_deleteCustomers"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/addresses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Addresses
         * @description Returns a list of Customer Addresses. Optional filter parameters can be passed in.
         */
        get: operations["addresses_getCustomersAddresses"];
        /**
         * Update Customer Address
         * @description Updates a Customer Address. Multiple customer addresses can be updated in one call.
         *
         *     **Required Fields**
         *     * **id** -- ID of the *Customer Address*
         *
         *     **Limits**
         *     * Limit of **3** concurrent requests.
         *
         *     **Notes**
         *     * A unique customer address is a combination of the following core address fields:
         *       * **first_name**
         *       * **last_name**
         *       * **company**
         *       * **phone**
         *       * **address_type**
         *       * **address1**
         *       * **address2**
         *       * **city**
         *       * **country_code**
         *       * **state_or_province**
         *       * **postal_code**
         *     * An attempt to update an address such that it becomes identical to another address that already exists will result in no change to the target address or custom form field values. The response will have an HTTP 200 return code, and the address will be absent from the response body.
         */
        put: operations["addresses_updateCustomersAddresses"];
        /**
         * Create Customer Address
         * @description Creates a Customer Address. Multiple customer addresses can be created in one call.
         *
         *     **Required Fields**
         *     * **customer_id**
         *     * **first_name**
         *     * **last_name**
         *     * **city**
         *     * **country_code**
         *     * **address1**
         *     * **state_or_province**
         *     * **postal_code**
         *
         *     **Notes**
         *     * A unique customer address is a combination of the following core address fields:
         *       * **customer_id**
         *       * **first_name**
         *       * **last_name**
         *       * **company**
         *       * **phone**
         *       * **address_type**
         *       * **address1**
         *       * **address2**
         *       * **city**
         *       * **country_code**
         *       * **state_or_province**
         *       * **postal_code**
         *     * An attempt to create an address that already exists will result in no change to the address or custom form field values, an HTTP 200 return code, and the address will be absent from the response body.
         *     * The default rate limit for this endpoint is 10 concurrent requests.
         */
        post: operations["addresses_createCustomersAddresses"];
        /**
         * Delete Customer Address
         * @description Deletes a Customer Address.
         *
         *     **Required Query**
         *     * id:in -- ID of the *Customer Address*
         */
        delete: operations["addresses_deleteCustomersAddresses"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/attribute-values": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Attribute Values
         * @description Returns a list of Customer Attribute Values. Optional filter parameters can be passed in.
         */
        get: operations["attributeValues_getCustomersAttributeValues"];
        /**
         * Upsert Customer Attribute Values
         * @description Upserts Customer Attribute Values. Updates the attribute values on the Customer. Multiple customer attribute values can be updated in one call.
         *
         *     Upsert checks for an existing record. If there is none, it creates the record, if there is a matching record, it updates that record.
         *
         *     **Limits**
         *     * Limit of 10 customers per call.
         *     * Limit of 3 concurrent requests.
         */
        put: operations["attributeValues_upsertCustomersAttributeValues"];
        post?: never;
        /**
         * Delete Customer Attribute Values
         * @description Deletes Customer Attribute Values. Deletes the attribute value from the customer.
         *
         *     **Required Query**
         *     * id:in - ID of the *Customer Attribute Value*
         */
        delete: operations["attributeValues_deleteCustomersAttributeValues"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/attributes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Attributes
         * @description Returns a list of Customer Attributes. You can pass in optional filter parameters.
         */
        get: operations["attributes_getCustomersAttributes"];
        /**
         * Update Customer Attribute
         * @description Updates a Customer Attribute. Multiple customer attributes can be updated in one call.
         *
         *     **Required Fields**
         *     * id -- ID of the *Customer Attribute*
         *
         *     Once the data type is set, it can not be changed. The attribute will need to be deleted then created again with the new data type. This will also delete it from the customer.
         *
         *     **Limits**
         *     * Limit of 3 concurrent requests.
         */
        put: operations["attributes_updateCustomersAttributes"];
        /**
         * Create Customer Attribute
         * @description Creates a Customer Attribute. Multiple customer attributes can be created in one call.
         *
         *     **Required Fields**
         *     * name
         *     * type
         *
         *     **Limits**
         *     * Limit of 3 concurrent requests.
         *
         *     **Notes**
         *
         *     Once the data type is set, it cannot be changed. The attribute will need to be deleted then created again with the new data type. This will also delete it from the customer.
         *
         *     Customer attributes are created separately from the customer. After the name and type are created, then the attributes can be added to the customer.
         *
         *     A store cannot have more than 50 customer attributes.
         */
        post: operations["attributes_createCustomersAttributes"];
        /**
         * Delete Customer Attributes
         * @description Deletes Customer Attributes from the store.
         *
         *     **Required Query**
         *     * id:in -- ID of the *Customer Attribute*
         */
        delete: operations["attributes_deleteCustomersAttributes"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/settings/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Customer Settings per Channel
         * @description Returns the customer settings per channel.
         *
         *     **Notes:**
         *
         *      * `null` value configuration indicates that there is no override provided for a given channel; thus, values are inherited from [Global Settings](/developer/api-reference/rest/admin/management/customers/v3/global-settings).
         */
        get: operations["channelSettings_getCustomersSettingsChannel"];
        /**
         * Update Customer Settings per Channel
         * @description Update the customer settings per channel
         *
         *     **Required Fields**
         *
         *     * `channel_id`: Provide a `channel_id` array containing one or more channel IDs. Customers will have access to these channels and no others. This array cannot be empty.
         *
         *     **Notes**
         *
         *     * Setting `null` will delete override per given channel, and values will be inherited from the global level. Make sure the channel has `allow_global_logins` enabled.
         */
        put: operations["channelSettings_updateCustomersSettingsChannel"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/{customerId}/consent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Customer Consent
         * @description Gets the status of a customerʼs consent to allow data collection by cookies and scripts while shopping on a storefront.
         */
        get: operations["consent_getCustomerConsent"];
        /**
         * Update Customer Consent
         * @description Updates the status of a customerʼs consent to allow data collection by cookies and scripts while shopping on a storefront.
         */
        put: operations["consent_updateCustomerConsent"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/form-field-values": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Form Field Values
         * @description Returns a list of form field values for the Customer or Customer Address object.
         *
         *     To learn about adding and managing form fields, see [Adding and Editing Fields in the Account Signup Form](https://support.bigcommerce.com/s/article/Editing-Form-Fields).
         */
        get: operations["formFieldValues_getCustomersFormFieldValues"];
        /**
         * Upsert Customer Form Field Values
         * @deprecated
         * @description This endpoint is deprecated. Use [Update a Customer Address](/developer/api-reference/rest/admin/management/customers/v3/addresses/update-customers-addresses) and [Update Customers](/developer/api-reference/rest/admin/management/customers/v3/update-customers) endpoints instead.
         *
         *     To learn more about editing form fields, see [Adding and Editing Fields in the Account Signup Form](https://support.bigcommerce.com/s/article/Editing-Form-Fields).
         *
         *     **Limits**
         *     * Limit of 10 concurrent requests.
         */
        put: operations["formFieldValues_updateCustomerFormFieldValues"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Customer Settings
         * @description Returns the global-level customer settings.
         *
         *     **Notes:**
         *     * Global customer settings don't apply on a channel when there are channel specific settings configured through [Channel Settings](/developer/api-reference/rest/admin/management/customers/v3/channel-settings).
         */
        get: operations["globalSettings_getCustomersSettings"];
        /**
         * Update Customer Settings
         * @description Updates the customer settings on the global level.
         */
        put: operations["globalSettings_updateCustomersSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/{customerId}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Metafields
         * @description Gets customer metafields by passing the `customerId` in the query parameters.
         */
        get: operations["metafields_getCustomersMetafields"];
        put?: never;
        /**
         * Create Customer Metafields
         * @description Creates Customer metafields by passing the `customerId` in the query parameters.
         */
        post: operations["metafields_createCustomerMetafields"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/{customerId}/metafields/{metafieldId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Customer Metafield
         * @description Returns a single *Customer Metafield*.
         */
        get: operations["metafields_getMetafieldsCustomerId"];
        /**
         * Update Metafield
         * @description Updates customer metafields. To update the customer metafields, use 'customerId' and 'metafield' in the query parameters.
         */
        put: operations["metafields_updateCustomerMetafield"];
        post?: never;
        /**
         * Delete Customer Metafield
         * @description Deletes a customer metafield. To delete a customer metafield, use 'customerId' and 'metafieldId' in the query parameters.
         */
        delete: operations["metafields_deleteCustomerMetafieldsId"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Metafields
         * @description Get all customer metafields.
         */
        get: operations["metafieldsBatch_getAllCustomersMetafields"];
        /**
         * Update Multiple Metafields
         * @description Create multiple metafields.
         */
        put: operations["metafieldsBatch_updateCustomersMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["metafieldsBatch_createCustomersMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all customer metafields.
         */
        delete: operations["metafieldsBatch_deleteCustomersMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/{customerId}/stored-instruments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Stored Instruments
         * @description Lists all available stored instruments for a customer. This list will include all types of stored instruments namely card, account and bank_account instruments
         */
        get: operations["storedInstruments_getCustomerStoredInstruments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/customers/validate-credentials": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Validate Customer Credentials
         * @description Validate a customer credentials - This endpoint has special rate limiting protections to protect against abuse.
         */
        post: operations["validateCredentials_validateCustomerCredentials"];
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
         * CustomersGetParametersIncludeSchemaItems
         * @enum {string}
         */
        CustomersGetParametersIncludeSchemaItems: "addresses" | "storecredit" | "attributes" | "formfields" | "shopper_profile_id" | "segment_ids";
        /**
         * CustomersGetParametersSort
         * @enum {string}
         */
        CustomersGetParametersSort: "date_created:asc" | "date_created:desc" | "last_name:asc" | "last_name:desc" | "date_modified:asc" | "date_modified:desc";
        /** CustomerFullAuthentication */
        CustomerFullAuthentication: {
            /** @description If `true`, this customer will be forced to change password on next login. */
            force_password_reset?: boolean;
        };
        /**
         * AddressFullAddressType
         * @description The address type. Residential or Commercial.
         * @enum {string}
         */
        AddressFullAddressType: "residential" | "commercial";
        /** FormFieldValueValue */
        FormFieldValueValue: string | number | string[];
        /** formFieldValue */
        formFieldValue: {
            /** @description The form field name. */
            name: string;
            value: components["schemas"]["FormFieldValueValue"];
        };
        /** address_Full */
        address_Full: {
            /** @description The first name of the customer address. */
            first_name: string;
            /** @description The last name of the customer address. */
            last_name: string;
            /** @description The company of the customer address. */
            company?: string;
            /** @description The address 1 line. */
            address1: string;
            /** @description The address 2 line. */
            address2?: string;
            /** @description The city of the customer address. */
            city: string;
            /** @description The state or province name. */
            state_or_province: string;
            /** @description The postal code of the customer address. */
            postal_code: string;
            /** @description The country code of the customer address. */
            country_code: string;
            /** @description The phone number of the customer address. */
            phone?: string;
            /** @description The address type. Residential or Commercial. */
            address_type?: components["schemas"]["AddressFullAddressType"];
            /** @description The customer ID. */
            customer_id: number;
            /** @description The unique numeric ID of the address. */
            id: number;
            /** @description The country name of the customer address. */
            country?: string;
            /** @description Array of form fields. Controlled by `formfields` parameter. */
            form_fields?: components["schemas"]["formFieldValue"][];
        };
        /** attribute_Full */
        attribute_Full: {
            /** @description Attribute ID. */
            attribute_id?: number;
            /** @description Attribute value. */
            attribute_value?: string;
            /** @description Customer ID. */
            customer_id?: number;
            /**
             * Format: date-time
             * @description The date the customer attribute was created.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date the customer attribute was modified.
             */
            date_modified?: string;
            /** @description Attribute value ID. */
            id?: number;
        };
        /** FormFieldValueCustomerValue */
        FormFieldValueCustomerValue: string | number | string[];
        /** formFieldValue_Customer */
        formFieldValue_Customer: {
            /** @description The form field name. */
            name: string;
            value: components["schemas"]["FormFieldValueCustomerValue"];
            customer_id: number;
        };
        /** CustomerStoredCreditAmountsItems */
        CustomerStoredCreditAmountsItems: {
            amount?: number;
        };
        /**
         * CustomerStoredCreditAmounts
         * @description Store credit.
         */
        CustomerStoredCreditAmounts: components["schemas"]["CustomerStoredCreditAmountsItems"][];
        /**
         * customerChannelIds
         * @description Array of channel ids the Customer has access to.
         */
        customerChannelIds: unknown[];
        /** customer_Full */
        customer_Full: {
            /** @description The email of the customer. Must be unique. */
            email?: string;
            /** @description The first name of the customer. */
            first_name?: string;
            /** @description The last name of the customer. */
            last_name?: string;
            /** @description The company of the customer. */
            company?: string;
            /** @description The phone number of the customer. */
            phone?: string;
            /** @description The IP address from which this customer was registered. */
            registration_ip_address?: string;
            /** @description The customer notes. */
            notes?: string;
            /** @description The tax exempt category code for the customer. */
            tax_exempt_category?: string;
            /** @description ID of the group which this customer belongs to. */
            customer_group_id?: number;
            /** @description The unique numeric ID of the customer. */
            id?: number;
            /**
             * Format: date-time
             * @description The date on which the customer was modified.
             */
            date_modified?: string;
            /**
             * Format: date-time
             * @description The date of which the customer was created.
             */
            date_created?: string;
            /** @description Total number of customer addresses. */
            address_count?: number;
            /** @description Total number of customer attributes. */
            attribute_count?: number;
            authentication?: components["schemas"]["CustomerFullAuthentication"];
            /** @description Array of customer addresses. Limited to 10. */
            addresses?: components["schemas"]["address_Full"][];
            /** @description Array of customer attributes. Limited to 10. */
            attributes?: components["schemas"]["attribute_Full"][];
            /** @description Array of form fields. Controlled by `formfields` parameter. */
            form_fields?: components["schemas"]["formFieldValue_Customer"][];
            store_credit_amounts?: components["schemas"]["CustomerStoredCreditAmounts"];
            /** @description Determines if the customer is signed up to receive either product review or abandoned cart emails or receive both emails. */
            accepts_product_review_abandoned_cart_emails?: boolean;
            /** @description Channel ID of the customer that has created the form. */
            origin_channel_id?: number;
            channel_ids?: components["schemas"]["customerChannelIds"] | null;
        };
        /**
         * Links
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        Links: {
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
            links?: components["schemas"]["Links"];
        };
        /**
         * CursorPagination
         * @description Data about cursor pagination.
         */
        CursorPagination: {
            /** @description Total number of items in the collection response. */
            count?: number;
            /** @description The amount of items returned in the collection per page, controlled by the limit parameter. */
            per_page?: number;
            /** @description A string representing the starting point of the current page in the collection */
            start_cursor?: string;
            /** @description A string representing the ending point of the current page in the collection. */
            end_cursor?: string;
            links?: components["schemas"]["Links"];
        };
        /**
         * _metaCollectionWithCursorPagination
         * @description Data about the response, including pagination and collection totals. Both `pagination` and `cursor_pagination` would be returned in the first page. Only `pagination` would be returned when page is greater than 1. Only `cursor_pagination` would be returned when `before` or `after` is provided in the request.
         */
        _metaCollectionWithCursorPagination: {
            pagination?: components["schemas"]["Pagination"];
            cursor_pagination?: components["schemas"]["CursorPagination"];
        };
        /** Customers_getCustomers_Response_200 */
        Customers_getCustomers_Response_200: {
            data?: components["schemas"]["customer_Full"][];
            meta?: components["schemas"]["_metaCollectionWithCursorPagination"];
        };
        /**
         * ErrorDetail
         * @description Error detail response payload for the BigCommerce API.
         */
        ErrorDetail: Record<string, unknown>;
        /**
         * Error
         * @description Error response payload for the BigCommerce API.
         */
        Error: {
            /** @description The HTTP status code for the error. */
            status?: number;
            /** @description The error title. */
            title?: string;
            /** @description The error type. */
            type?: string;
            errors?: components["schemas"]["ErrorDetail"];
        };
        /**
         * CustomerAddressesCustomerPostAddressType
         * @description The address type. Residential or Commercial.
         * @enum {string}
         */
        CustomerAddressesCustomerPostAddressType: "residential" | "commercial";
        /**
         * customerAddresses_CustomerPost
         * @description The `address` object for the `customer` objectʼs `addresses` array.
         */
        customerAddresses_CustomerPost: {
            /** @description The first name associated with the customer address. */
            first_name: string;
            /** @description The last name of the customer address. */
            last_name: string;
            /** @description The company of the customer address. */
            company?: string;
            /** @description The address 1 line. */
            address1: string;
            /** @description The address 2 line. */
            address2?: string;
            /** @description The city of the customer address. */
            city: string;
            /** @description The state or province name. Required for countries in which valid addresses must contain a state/province. */
            state_or_province?: string;
            /** @description The postal code of the customer address. Required for countries in which valid addresses must have postal codes. */
            postal_code?: string;
            /** @description The country code of the customer address. */
            country_code: string;
            /** @description The phone number of the customer address. */
            phone?: string;
            /** @description The address type. Residential or Commercial. */
            address_type?: components["schemas"]["CustomerAddressesCustomerPostAddressType"];
            /** @description Array of form fields. Controlled by `formfields` parameter. */
            form_fields?: components["schemas"]["formFieldValue"][];
        };
        /** customerAttributes_Base */
        customerAttributes_Base: {
            /** @description Attribute ID. */
            attribute_id?: number;
            /** @description Attribute value. This will always be a string, regardless of the attribute’s type. */
            attribute_value?: string;
        };
        /** customerAuthentication_PostPut */
        customerAuthentication_PostPut: {
            /** @description If `true`, this customer will be forced to change password on next login. */
            force_password_reset?: boolean;
            /** @description New password for customer. Write only field. */
            new_password?: string;
        };
        /** customer_Post */
        customer_Post: {
            /** @description The email of the customer. Must be unique. */
            email: string;
            /** @description The first name of the customer. */
            first_name: string;
            /** @description The last name of the customer. */
            last_name: string;
            /** @description The company of the customer. */
            company?: string;
            /** @description The phone number of the customer. */
            phone?: string;
            /** @description The customer notes. */
            notes?: string;
            /** @description The tax exempt category code for the customer. */
            tax_exempt_category?: string;
            /** @description ID of the group which this customer belongs to. */
            customer_group_id?: number;
            /** @description Array of customer addresses. Limited to 10. */
            addresses?: components["schemas"]["customerAddresses_CustomerPost"][];
            /** @description Array of customer attributes. Limited to 10. */
            attributes?: components["schemas"]["customerAttributes_Base"][];
            authentication?: components["schemas"]["customerAuthentication_PostPut"];
            /** @description It determines if the customer is signed up to receive either product review or abandoned cart emails or receive both emails. */
            accepts_product_review_abandoned_cart_emails?: boolean;
            store_credit_amounts?: components["schemas"]["CustomerStoredCreditAmounts"];
            /** @description Channel ID of the customer that has created the form. */
            origin_channel_id?: number;
            /** @description Array of channels the customer can access. */
            channel_ids?: number[];
            /** @description Array of form fields. Controlled by formfields parameter. */
            form_fields?: components["schemas"]["formFieldValue"][];
            /** @description Indicates whether to send a customer registered welcome email. */
            trigger_account_created_notification?: boolean;
        };
        /**
         * MetaOpen
         * @description Response metadata.
         */
        MetaOpen: Record<string, unknown>;
        /** Customers_createCustomers_Response_200 */
        Customers_createCustomers_Response_200: {
            data?: components["schemas"]["customer_Full"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            /** @description A link to a list of BigCommerce API status codes. */
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /** customer_Put */
        customer_Put: {
            /** @description The email of the customer. Must be unique. */
            email?: string;
            /** @description The first name of the customer. */
            first_name?: string;
            /** @description The last name of the customer. */
            last_name?: string;
            /** @description The company of the customer. */
            company?: string;
            /** @description The phone number of the customer. */
            phone?: string;
            /** @description The IP address from which this customer was registered. */
            registration_ip_address?: string;
            /** @description The customer notes. */
            notes?: string;
            /** @description The tax exempt category code for the customer. */
            tax_exempt_category?: string;
            /** @description ID of the group which this customer belongs to. */
            customer_group_id?: number;
            /** @description The unique numeric ID of the customer. */
            id: number;
            authentication?: components["schemas"]["customerAuthentication_PostPut"];
            /** @description It determines if the customer is signed up to receive either product review or abandoned cart emails or receive both emails. */
            accepts_product_review_abandoned_cart_emails?: boolean;
            store_credit_amounts?: components["schemas"]["CustomerStoredCreditAmounts"];
            /** @description Channel ID of the customer that has created the form. */
            origin_channel_id?: number;
            /** @description Arrays of channels the customer can access. */
            channel_ids?: number[];
            /** @description Array of form fields. Controlled by formfields parameter. */
            form_fields?: components["schemas"]["formFieldValue"][];
        };
        /** Customers_updateCustomers_Response_200 */
        Customers_updateCustomers_Response_200: {
            data?: components["schemas"]["customer_Full"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * CustomersAddressesGetParametersIncludeSchemaItems
         * @enum {string}
         */
        CustomersAddressesGetParametersIncludeSchemaItems: "formfields";
        /**
         * CustomersAddressesGetResponsesContentApplicationJsonSchemaDataItemsAddressType
         * @description The address type. Residential or Commercial.
         * @enum {string}
         */
        CustomersAddressesGetResponsesContentApplicationJsonSchemaDataItemsAddressType: "residential" | "commercial";
        /** FormFieldValueAddressValue */
        FormFieldValueAddressValue: string | number | string[];
        /** formFieldValue_Address */
        formFieldValue_Address: {
            /** @description The form field name. */
            name: string;
            value: components["schemas"]["FormFieldValueAddressValue"];
            /** @description The Customer Address ID. */
            address_id: number;
        };
        /** CustomersAddressesGetResponsesContentApplicationJsonSchemaDataItems */
        CustomersAddressesGetResponsesContentApplicationJsonSchemaDataItems: {
            /** @description The address 1 line. */
            address1: string;
            /** @description The address 2 line. */
            address2?: string;
            /** @description The address type. Residential or Commercial. */
            address_type?: components["schemas"]["CustomersAddressesGetResponsesContentApplicationJsonSchemaDataItemsAddressType"];
            /** @description The city of the customer address. */
            city: string;
            /** @description The company of the customer address. */
            company?: string;
            /** @description The country name of the customer address. */
            country?: string;
            /** @description The country code of the customer address. */
            country_code: string;
            /** @description The customer ID. */
            customer_id: number;
            /** @description The first name of the customer address. */
            first_name: string;
            /** @description The unique numeric ID of the address. */
            id: number;
            /** @description The last name of the customer address. */
            last_name: string;
            /** @description The phone number of the customer address. */
            phone?: string;
            /** @description The postal code of the customer address. */
            postal_code: string;
            /** @description The state or province name */
            state_or_province: string;
            /** @description Array of form fields. Controlled by `formfields` parameter. */
            form_fields?: components["schemas"]["formFieldValue_Address"][];
        };
        /**
         * _metaCollection
         * @description Data about the response, including pagination and collection totals.
         */
        _metaCollection: {
            pagination?: components["schemas"]["Pagination"];
        };
        /**
         * Addresses_getCustomersAddresses_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Addresses_getCustomersAddresses_Response_200: {
            data?: components["schemas"]["CustomersAddressesGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["_metaCollection"];
        };
        /**
         * AddressPostAddressType
         * @description The address type. Residential or Commercial.
         * @enum {string}
         */
        AddressPostAddressType: "residential" | "commercial";
        /** address_Post */
        address_Post: {
            /** @description The first name of the customer address. */
            first_name: string;
            /** @description The last name of the customer address. */
            last_name: string;
            /** @description The company of the customer address. */
            company?: string;
            /** @description The address 1 line. */
            address1: string;
            /** @description The address 2 line. */
            address2?: string;
            /** @description The city of the customer address. */
            city: string;
            /** @description The state or province name spelled out in full. It is required for countries that need a state/province to complete an address. State or province codes not accepted. */
            state_or_province: string;
            /** @description The postal code of the customer address. It is required for countries that need postal codes to complete an address. */
            postal_code: string;
            /** @description The country code of the customer address. */
            country_code: string;
            /** @description The phone number of the customer address. */
            phone?: string;
            /** @description The address type. Residential or Commercial. */
            address_type?: components["schemas"]["AddressPostAddressType"];
            /** @description The customer ID. */
            customer_id: number;
            /** @description The address custom form field values */
            form_fields?: components["schemas"]["formFieldValue"][];
        };
        /**
         * CustomersAddressesPostResponsesContentApplicationJsonSchemaOneOf0DataItemsAddressType
         * @description The address type. Residential or Commercial.
         * @enum {string}
         */
        CustomersAddressesPostResponsesContentApplicationJsonSchemaOneOf0DataItemsAddressType: "residential" | "commercial";
        /** formFieldValue_Full */
        formFieldValue_Full: components["schemas"]["formFieldValue_Customer"] | components["schemas"]["formFieldValue_Address"];
        /** CustomersAddressesPostResponsesContentApplicationJsonSchemaOneOf0DataItems */
        CustomersAddressesPostResponsesContentApplicationJsonSchemaOneOf0DataItems: {
            /** @description The address 1 line. */
            address1?: string;
            /** @description The address 2 line. */
            address2?: string;
            /** @description The address type. Residential or Commercial. */
            address_type?: components["schemas"]["CustomersAddressesPostResponsesContentApplicationJsonSchemaOneOf0DataItemsAddressType"];
            /** @description The city of the customer address. */
            city?: string;
            /** @description The company of the customer address. */
            company?: string;
            /** @description The country name of the customer address. */
            country?: string;
            /** @description The country code of the customer address. */
            country_code?: string;
            /** @description The customer ID. */
            customer_id?: number;
            /** @description The first name of the customer address. */
            first_name?: string;
            /** @description The unique numeric ID of the address. */
            id?: number;
            /** @description The last name of the customer address. */
            last_name?: string;
            /** @description The phone number of the customer address. */
            phone?: string;
            /** @description The postal code of the customer address. */
            postal_code?: string;
            /** @description The state or province name */
            state_or_province?: string;
            /** @description Array of form fields. Controlled by `formfields` parameter. */
            form_fields?: components["schemas"]["formFieldValue_Full"][];
        };
        /**
         * AddressesCreateCustomersAddressesResponse2000
         * @description Response payload for the BigCommerce API.
         */
        AddressesCreateCustomersAddressesResponse2000: {
            data?: components["schemas"]["CustomersAddressesPostResponsesContentApplicationJsonSchemaOneOf0DataItems"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Addresses_createCustomersAddresses_Response_200 */
        Addresses_createCustomersAddresses_Response_200: components["schemas"]["AddressesCreateCustomersAddressesResponse2000"] | {
            [key: string]: unknown;
        };
        /**
         * AddressPutAddressType
         * @description The address type. Residential or Commercial.
         * @enum {string}
         */
        AddressPutAddressType: "residential" | "commercial";
        /** address_Put */
        address_Put: {
            /** @description The first name of the customer address. */
            first_name?: string;
            /** @description The last name of the customer address. */
            last_name?: string;
            /** @description The company of the customer address. */
            company?: string;
            /** @description The address 1 line. */
            address1?: string;
            /** @description The address 2 line. */
            address2?: string;
            /** @description The city of the customer address. */
            city?: string;
            /** @description The state or province name. */
            state_or_province?: string;
            /** @description The postal code of the customer address. */
            postal_code?: string;
            /** @description The country code of the customer address. */
            country_code?: string;
            /** @description The phone number of the customer address. */
            phone?: string;
            /** @description The address type. Residential or Commercial. */
            address_type?: components["schemas"]["AddressPutAddressType"];
            /** @description The unique numeric ID of the address. */
            id: number;
            /** @description Array of form fields. Controlled by formfields parameter. */
            form_fields?: components["schemas"]["formFieldValue"][];
        };
        /**
         * CustomersAddressesPutResponsesContentApplicationJsonSchemaOneOf0DataItemsAddressType
         * @description The address type. Residential or Commercial.
         * @enum {string}
         */
        CustomersAddressesPutResponsesContentApplicationJsonSchemaOneOf0DataItemsAddressType: "residential" | "commercial";
        /** CustomersAddressesPutResponsesContentApplicationJsonSchemaOneOf0DataItems */
        CustomersAddressesPutResponsesContentApplicationJsonSchemaOneOf0DataItems: {
            /** @description The address 1 line. */
            address1?: string;
            /** @description The address 2 line. */
            address2?: string;
            /** @description The address type. Residential or Commercial. */
            address_type?: components["schemas"]["CustomersAddressesPutResponsesContentApplicationJsonSchemaOneOf0DataItemsAddressType"];
            /** @description The city of the customer address. */
            city?: string;
            /** @description The company of the customer address. */
            company?: string;
            /** @description The country name of the customer address. */
            country?: string;
            /** @description The country code of the customer address. */
            country_code?: string;
            /** @description The customer ID. */
            customer_id?: number;
            /** @description The first name of the customer address. */
            first_name?: string;
            /** @description The unique numeric ID of the address. */
            id?: number;
            /** @description The last name of the customer address. */
            last_name?: string;
            /** @description The phone number of the customer address. */
            phone?: string;
            /** @description The postal code of the customer address. */
            postal_code?: string;
            /** @description The state or province name */
            state_or_province?: string;
            /** @description Array of form fields. Controlled by `formfields` parameter. */
            form_fields?: components["schemas"]["formFieldValue_Full"][];
        };
        /**
         * AddressesUpdateCustomersAddressesResponse2000
         * @description Response payload for the BigCommerce API.
         */
        AddressesUpdateCustomersAddressesResponse2000: {
            data?: components["schemas"]["CustomersAddressesPutResponsesContentApplicationJsonSchemaOneOf0DataItems"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** Addresses_updateCustomersAddresses_Response_200 */
        Addresses_updateCustomersAddresses_Response_200: components["schemas"]["AddressesUpdateCustomersAddressesResponse2000"] | {
            [key: string]: unknown;
        };
        /** CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaDataItems */
        CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaDataItems: {
            /** @description Attribute ID. */
            attribute_id: number;
            /**
             * @description Attribute value. This will always be a string, regardless of the attributes type.
             *
             *     Corresponds to `value` used in customer attribute values `PUT` requests.
             */
            attribute_value: string;
            /** @description Attribute value ID. */
            id?: number;
            /** @description Customer ID. */
            customer_id: number;
            /**
             * Format: date-time
             * @description The date on which the customer attribute value was modified.
             */
            date_modified?: string;
            /**
             * Format: date-time
             * @description The date of which the customer attribute value was created.
             */
            date_created?: string;
        };
        /**
         * CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMetaPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMetaPagination
         * @description Data about the response, including pagination and collection totals.
         */
        CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMetaPagination: {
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
            links?: components["schemas"]["CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMetaPaginationLinks"];
        };
        /**
         * CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMeta
         * @description Data about the response, including pagination and collection totals.
         */
        CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMetaPagination"];
        };
        /**
         * Attribute Values_getCustomersAttributeValues_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Attribute_Values_getCustomersAttributeValues_Response_200: {
            data?: components["schemas"]["CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description Data about the response, including pagination and collection totals. */
            meta?: components["schemas"]["CustomersAttributeValuesGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** attributeValue_Base */
        attributeValue_Base: {
            /** @description Attribute value ID. */
            id?: number;
            /** @description Attribute ID. */
            attribute_id: number;
            /**
             * @description Attribute value. This will always be a string, regardless of the attributeʼs type.
             *
             *     Corresponds to `attribute_value` used in customer attribute values `GET` requests.
             */
            value: string;
            /** @description Customer ID. */
            customer_id: number;
        };
        /** CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaDataItems */
        CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaDataItems: {
            /** @description Attribute ID. */
            attribute_id: number;
            /**
             * @description Attribute value. This will always be a string, regardless of the attributes type.
             *
             *     Corresponds to `value` used in customer attribute values `PUT` requests.
             */
            attribute_value: string;
            /** @description Attribute value ID. */
            id?: number;
            /** @description Customer ID. */
            customer_id: number;
            /**
             * Format: date-time
             * @description The date on which the customer attribute value was modified.
             */
            date_modified?: string;
            /**
             * Format: date-time
             * @description The date of which the customer attribute value was created.
             */
            date_created?: string;
        };
        /**
         * CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMetaPaginationLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMetaPaginationLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMetaPagination
         * @description Data about the response, including pagination and collection totals.
         */
        CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMetaPagination: {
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
            links?: components["schemas"]["CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMetaPaginationLinks"];
        };
        /**
         * CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMeta
         * @description Data about the response, including pagination and collection totals.
         */
        CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMeta: {
            /** @description Data about the response, including pagination and collection totals. */
            pagination?: components["schemas"]["CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMetaPagination"];
        };
        /**
         * Attribute Values_upsertCustomersAttributeValues_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Attribute_Values_upsertCustomersAttributeValues_Response_200: {
            data?: components["schemas"]["CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaDataItems"][];
            /** @description Data about the response, including pagination and collection totals. */
            meta?: components["schemas"]["CustomersAttributeValuesPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * CustomersAttributesGetResponsesContentApplicationJsonSchemaDataItemsType
         * @description Attribute type should match one of: string, number, date.
         * @enum {string}
         */
        CustomersAttributesGetResponsesContentApplicationJsonSchemaDataItemsType: "string" | "number" | "date";
        /** CustomersAttributesGetResponsesContentApplicationJsonSchemaDataItems */
        CustomersAttributesGetResponsesContentApplicationJsonSchemaDataItems: {
            /** @description Attribute name. */
            name: string;
            /** @description Attribute type should match one of: string, number, date. */
            type: components["schemas"]["CustomersAttributesGetResponsesContentApplicationJsonSchemaDataItemsType"];
            /** @description Attribute ID. */
            id: number;
            /**
             * Format: date-time
             * @description The date on which the customer attribute was modified.
             */
            date_modified?: string;
            /**
             * Format: date-time
             * @description The date of which the customer attribute was created.
             */
            date_created?: string;
        };
        /**
         * Attributes_getCustomersAttributes_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Attributes_getCustomersAttributes_Response_200: {
            data?: components["schemas"]["CustomersAttributesGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * AttributePostType
         * @description Attribute type should match one of: string, number, date.
         * @enum {string}
         */
        AttributePostType: "string" | "number" | "date";
        /** attribute_Post */
        attribute_Post: {
            /** @description Attribute name. */
            name: string;
            /** @description Attribute type should match one of: string, number, date. */
            type: components["schemas"]["AttributePostType"];
        };
        /**
         * CustomersAttributesPostResponsesContentApplicationJsonSchemaDataItemsType
         * @description Attribute type should match one of: string, number, date.
         * @enum {string}
         */
        CustomersAttributesPostResponsesContentApplicationJsonSchemaDataItemsType: "string" | "number" | "date";
        /** CustomersAttributesPostResponsesContentApplicationJsonSchemaDataItems */
        CustomersAttributesPostResponsesContentApplicationJsonSchemaDataItems: {
            /** @description Attribute name. */
            name: string;
            /** @description Attribute type should match one of: string, number, date. */
            type: components["schemas"]["CustomersAttributesPostResponsesContentApplicationJsonSchemaDataItemsType"];
            /** @description Attribute ID. */
            id: number;
            /**
             * Format: date-time
             * @description The date on which the customer attribute was modified.
             */
            date_modified?: string;
            /**
             * Format: date-time
             * @description The date of which the customer attribute was created.
             */
            date_created?: string;
        };
        /**
         * Attributes_createCustomersAttributes_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Attributes_createCustomersAttributes_Response_200: {
            data?: components["schemas"]["CustomersAttributesPostResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * attribute_Put
         * @description Once the data type is set, it can not be changed. The attribute will need to be deleted then created again with the new data type. This will also delete it from the customer.
         */
        attribute_Put: {
            /** @description Attribute name. */
            name: string;
            /** @description Attribute ID. */
            id: number;
        };
        /**
         * CustomersAttributesPutResponsesContentApplicationJsonSchemaDataItemsType
         * @description Attribute type should match one of: string, number, date.
         * @enum {string}
         */
        CustomersAttributesPutResponsesContentApplicationJsonSchemaDataItemsType: "string" | "number" | "date";
        /** CustomersAttributesPutResponsesContentApplicationJsonSchemaDataItems */
        CustomersAttributesPutResponsesContentApplicationJsonSchemaDataItems: {
            /** @description Attribute name. */
            name: string;
            /** @description Attribute type should match one of: string, number, date. */
            type: components["schemas"]["CustomersAttributesPutResponsesContentApplicationJsonSchemaDataItemsType"];
            /** @description Attribute ID. */
            id: number;
            /**
             * Format: date-time
             * @description The date on which the customer attribute was modified.
             */
            date_modified?: string;
            /**
             * Format: date-time
             * @description The date of which the customer attribute was created.
             */
            date_created?: string;
        };
        /**
         * Attributes_updateCustomersAttributes_Response_200
         * @description Response payload for the BigCommerce API.
         */
        Attributes_updateCustomersAttributes_Response_200: {
            data?: components["schemas"]["CustomersAttributesPutResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /**
         * CustomerChannelSettingsObjectPrivacySettings
         * @description Controls the privacy settings.
         */
        CustomerChannelSettingsObjectPrivacySettings: {
            /** @description Determines if a customer requires consent for tracking privacy. */
            ask_shopper_for_tracking_consent?: boolean;
            /** @description The URL for a websiteʼs privacy policy. */
            policy_url?: string;
        };
        /**
         * CustomerChannelSettingsObjectCustomerGroupSettings
         * @description The settings for a collection of customers.
         */
        CustomerChannelSettingsObjectCustomerGroupSettings: {
            /** @description The ID for a guest customer group. */
            guest_customer_group_id?: number;
            /** @description The ID for a default customer group. */
            default_customer_group_id?: number;
        };
        /** CustomerChannelSettingsObject */
        CustomerChannelSettingsObject: {
            /** @description Controls the privacy settings. */
            privacy_settings?: components["schemas"]["CustomerChannelSettingsObjectPrivacySettings"];
            /** @description The settings for a collection of customers. */
            customer_group_settings?: components["schemas"]["CustomerChannelSettingsObjectCustomerGroupSettings"];
            /**
             * @description * Determines if a channel allows global customer to login
             *     * Determines if customers created on this channel will get global access/login
             */
            allow_global_logins?: boolean;
        };
        /** CustomersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaMeta */
        CustomersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Channel Settings_getCustomersSettingsChannel_Response_200 */
        Channel_Settings_getCustomersSettingsChannel_Response_200: {
            data?: components["schemas"]["CustomerChannelSettingsObject"];
            meta?: components["schemas"]["CustomersSettingsChannelsChannelIdGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * CustomerSettingsObjectPrivacySettings
         * @description Controls the privacy settings.
         */
        CustomerSettingsObjectPrivacySettings: {
            /** @description Determines if a customer requires consent for tracking privacy. */
            ask_shopper_for_tracking_consent?: boolean;
            /** @description The URL for a websiteʼs privacy policy. */
            policy_url?: string;
        };
        /**
         * CustomerSettingsObjectCustomerGroupSettings
         * @description The settings for a collection of customers.
         */
        CustomerSettingsObjectCustomerGroupSettings: {
            /** @description The ID for a guest customer group. */
            guest_customer_group_id?: number;
            /** @description The ID for a default customer group. */
            default_customer_group_id?: number;
        };
        /**
         * CustomerSettingsObject
         * @description Customer Settings.
         */
        CustomerSettingsObject: {
            /** @description Controls the privacy settings. */
            privacy_settings?: components["schemas"]["CustomerSettingsObjectPrivacySettings"];
            /** @description The settings for a collection of customers. */
            customer_group_settings?: components["schemas"]["CustomerSettingsObjectCustomerGroupSettings"];
        };
        /** CustomersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaMeta */
        CustomersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Channel Settings_updateCustomersSettingsChannel_Response_200 */
        Channel_Settings_updateCustomersSettingsChannel_Response_200: {
            data?: components["schemas"]["CustomerSettingsObject"];
            meta?: components["schemas"]["CustomersSettingsChannelsChannelIdPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * ConsentAllowItems
         * @enum {string}
         */
        ConsentAllowItems: "essential" | "functional" | "analytics" | "targeting";
        /** consentAllow */
        consentAllow: components["schemas"]["ConsentAllowItems"][];
        /**
         * DenyItems
         * @enum {string}
         */
        DenyItems: "essential" | "functional" | "analytics" | "targeting";
        /** Deny */
        Deny: components["schemas"]["DenyItems"][];
        /**
         * consent_Full
         * @description Response payload for the BigCommerce API.
         */
        consent_Full: {
            allow?: components["schemas"]["consentAllow"];
            deny?: components["schemas"]["Deny"];
            /**
             * Format: date-time
             * @description The date of which the customer consent was last updated.
             *
             *     > NOTE
             *     >
             *     > Currently, this field returns the time of the current API Call, not the time of last update. For PUT requests, this is typically accurate; however, it will not be accurate for GET requests.
             */
            updated_at?: string;
        };
        /**
         * DeclareCustomerConsentRequest
         * @description Request payload for the BigCommerce API.
         */
        DeclareCustomerConsentRequest: {
            allow?: components["schemas"]["consentAllow"];
            deny?: components["schemas"]["Deny"];
        };
        /**
         * CustomersFormFieldValuesGetParametersFieldType
         * @enum {string}
         */
        CustomersFormFieldValuesGetParametersFieldType: "checkboxes" | "date" | "multiline" | "numbers" | "password" | "radiobuttons" | "text" | "picklist";
        /** CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItemsOneOf0Value */
        CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItemsOneOf0Value: string | number | string[];
        /** CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems0 */
        CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems0: {
            /** @description The form field name. */
            name: string;
            value: components["schemas"]["CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItemsOneOf0Value"];
            customer_id: number;
        };
        /** CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItemsOneOf1Value */
        CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItemsOneOf1Value: string | number | string[];
        /** CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems1 */
        CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems1: {
            /** @description The form field name. */
            name: string;
            value: components["schemas"]["CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItemsOneOf1Value"];
            /** @description The Customer Address ID. */
            address_id: number;
        };
        /** CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems */
        CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems: components["schemas"]["CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems0"] | components["schemas"]["CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems1"];
        /** Form Field Values_getCustomersFormFieldValues_Response_200 */
        Form_Field_Values_getCustomersFormFieldValues_Response_200: {
            data?: components["schemas"]["CustomersFormFieldValuesGetResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["_metaCollectionWithCursorPagination"];
        };
        /** CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItemsOneOf0Value */
        CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItemsOneOf0Value: string | number | string[];
        /** CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems0 */
        CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems0: {
            /** @description The form field name. */
            name: string;
            value: components["schemas"]["CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItemsOneOf0Value"];
            customer_id: number;
        };
        /** CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItemsOneOf1Value */
        CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItemsOneOf1Value: string | number | string[];
        /** CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems1 */
        CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems1: {
            /** @description The form field name. */
            name: string;
            value: components["schemas"]["CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItemsOneOf1Value"];
            /** @description The Customer Address ID. */
            address_id: number;
        };
        /** CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems */
        CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems: components["schemas"]["CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems0"] | components["schemas"]["CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems1"];
        /** Form Field Values_updateCustomerFormFieldValues_Response_200 */
        Form_Field_Values_updateCustomerFormFieldValues_Response_200: {
            data?: components["schemas"]["CustomersFormFieldValuesPutResponsesContentApplicationJsonSchemaDataItems"][];
            meta?: components["schemas"]["MetaOpen"];
        };
        /** CustomersSettingsGetResponsesContentApplicationJsonSchemaMeta */
        CustomersSettingsGetResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Global Settings_getCustomersSettings_Response_200 */
        Global_Settings_getCustomersSettings_Response_200: {
            data?: components["schemas"]["CustomerSettingsObject"];
            meta?: components["schemas"]["CustomersSettingsGetResponsesContentApplicationJsonSchemaMeta"];
        };
        /** CustomersSettingsPutResponsesContentApplicationJsonSchemaMeta */
        CustomersSettingsPutResponsesContentApplicationJsonSchemaMeta: Record<string, unknown>;
        /** Global Settings_updateCustomersSettings_Response_200 */
        Global_Settings_updateCustomersSettings_Response_200: {
            data?: components["schemas"]["CustomerSettingsObject"];
            meta?: components["schemas"]["CustomersSettingsPutResponsesContentApplicationJsonSchemaMeta"];
        };
        /**
         * MetafieldBasePermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     |Value|Description
         *     |-|-|
         *     |`app_only`|Private to the app that owns the field|
         *     |`read`|Visible to other API consumers|
         *     |`write`|Open for reading and writing by other API consumers|
         *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
         *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
         * @enum {string}
         */
        MetafieldBasePermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldFullResourceType
         * @description The type of resource with which the metafield is associated.
         * @enum {string}
         */
        MetafieldFullResourceType: "category" | "brand" | "product" | "variant" | "customer";
        /** metafield_Full */
        metafield_Full: {
            /** @description The name of the field, for example: `location_id`, `color`. Required for POST. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. Required for POST. */
            value: string;
            /** @description Namespace for the metafield, for organizational purposes. This is set by the developer. Required for POST. */
            namespace: string;
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     |Value|Description
             *     |-|-|
             *     |`app_only`|Private to the app that owns the field|
             *     |`read`|Visible to other API consumers|
             *     |`write`|Open for reading and writing by other API consumers|
             *     |`read_and_sf_access`|Visible to other API consumers, including on storefront|
             *     |`write_and_sf_access`|Open for reading and writing by other API consumers, including on storefront|
             */
            permission_set: components["schemas"]["MetafieldBasePermissionSet"];
            /** @description Description for the metafields. */
            description?: string;
            /** @description Unique ID of the *Metafield*. Read-Only. */
            id?: number;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldFullResourceType"];
            /** @description The ID of the resource with which the metafield is associated. */
            resource_id?: number;
            /**
             * Format: date-time
             * @description Date and time of the metafieldʼs creation. Read-Only.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date and time when the metafield was last updated. Read-Only.
             */
            date_modified?: string;
        };
        /**
         * PaginationFullLinks
         * @description Pagination links for the previous and next parts of the whole collection.
         */
        PaginationFullLinks: {
            /** @description Link to the previous page returned in the response. */
            previous?: string;
            /** @description Link to the current page returned in the response. */
            current?: string;
            /** @description Link to the next page returned in the response. */
            next?: string;
        };
        /**
         * pagination_Full
         * @description Data about the response, including pagination and collection totals.
         */
        pagination_Full: {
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
            links?: components["schemas"]["PaginationFullLinks"];
        };
        /**
         * metaCollection_Full
         * @description Data about the response, including pagination and collection totals.
         */
        metaCollection_Full: {
            pagination?: components["schemas"]["pagination_Full"];
        };
        /** Metafields_getCustomersMetafields_Response_200 */
        Metafields_getCustomersMetafields_Response_200: {
            data?: components["schemas"]["metafield_Full"][];
            meta?: components["schemas"]["metaCollection_Full"];
        };
        /**
         * MetafieldBasePostPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
         * @enum {string}
         */
        MetafieldBasePostPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldBase_Post
         * @description Common Metafield properties.
         */
        MetafieldBase_Post: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     | Value | Description |
             *     | :--- | :--- |
             *     | `app_only` | Private to the app that owns the field. |
             *     | `read` | Visible to other API consumers. |
             *     | `write` | Open for reading and writing by other API consumers. |
             *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
             *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
             */
            permission_set: components["schemas"]["MetafieldBasePostPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
        };
        /**
         * MetafieldPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on storefront. |
         * @enum {string}
         */
        MetafieldPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldResourceType
         * @description The type of resource with which the metafield is associated.
         * @enum {string}
         */
        MetafieldResourceType: "brand" | "product" | "variant" | "category" | "cart" | "channel" | "location" | "order" | "customer";
        /**
         * Metafield
         * @description Common metafield properties.
         */
        Metafield: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *     | Value | Description |
             *     | :--- | :--- |
             *     | `app_only` | Private to the app that owns the field. |
             *     | `read` | Visible to other API consumers. |
             *     | `write` | Open for reading and writing by other API consumers. |
             *     | `read_and_sf_access` | Visible to other API consumers, including on storefront. |
             *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on storefront. |
             */
            permission_set: components["schemas"]["MetafieldPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description: string;
            /** @description The type of resource with which the metafield is associated. */
            resource_type: components["schemas"]["MetafieldResourceType"];
            /** @description The unique identifier for the resource with which the metafield is associated. */
            resource_id: number;
            /** @description The unique identifier for the metafield. */
            id: number;
            /**
             * Format: date-time
             * @description Date and time of the metafieldʼs creation.
             */
            date_created: string;
            /**
             * Format: date-time
             * @description Date and time when the metafield was last updated.
             */
            date_modified: string;
            /** @description Client ID for the metafieldʼs creator. */
            owner_client_id?: string;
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
         * MetaFieldCollectionPostPutResponses
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionPostPutResponses: {
            data?: components["schemas"]["Metafield"];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /** CreateCustomerMetafieldsRequestBadRequestError */
        CreateCustomerMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * metaEmpty_Full
         * @description Response metadata.
         */
        metaEmpty_Full: Record<string, unknown>;
        /** Metafields_getMetafieldsCustomerId_Response_200 */
        Metafields_getMetafieldsCustomerId_Response_200: {
            data?: components["schemas"]["metafield_Full"];
            meta?: components["schemas"]["metaEmpty_Full"];
        };
        /**
         * NotFound
         * @description Error payload for the BigCommerce API.
         */
        NotFound: {
            /** @description 404 HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
            instance?: string;
        };
        /**
         * CustomersCustomerIdMetafieldsMetafieldIdPutRequestBodyContentApplicationJsonSchemaPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
         * @enum {string}
         */
        CustomersCustomerIdMetafieldsMetafieldIdPutRequestBodyContentApplicationJsonSchemaPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /** UpdateCustomerMetafieldRequestBadRequestError */
        UpdateCustomerMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * CustomersMetafieldsGetParametersDirection
         * @enum {string}
         */
        CustomersMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * CustomersMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CustomersMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
        /**
         * MetaFieldCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse: {
            data?: components["schemas"]["Metafield"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /**
         * CustomersMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
         * @enum {string}
         */
        CustomersMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CustomersMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CustomersMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     | Value | Description |
             *     | :--- | :--- |
             *     | `app_only` | Private to the app that owns the field. |
             *     | `read` | Visible to other API consumers. |
             *     | `write` | Open for reading and writing by other API consumers. |
             *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
             *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
             */
            permission_set: components["schemas"]["CustomersMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the resource with which the metafield is associated. */
            resource_id: number;
        };
        /** CreateCustomersMetafieldsRequestBadRequestError */
        CreateCustomersMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * WriteCollectionPartialSuccessMeta
         * @description Additional data about the response.
         */
        WriteCollectionPartialSuccessMeta: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items that were successfully deleted. */
            success?: number;
            /** @description Total number of items that failed to be deleted. */
            failed?: number;
        };
        /**
         * MetaFieldCollectionResponsePartialSuccess_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponsePartialSuccess_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            errors?: components["schemas"]["Error"][];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /**
         * CustomersMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
         * @description Determines the visibility and writeability of the field by other API consumers.
         *
         *     | Value | Description |
         *     | :--- | :--- |
         *     | `app_only` | Private to the app that owns the field. |
         *     | `read` | Visible to other API consumers. |
         *     | `write` | Open for reading and writing by other API consumers. |
         *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
         *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
         * @enum {string}
         */
        CustomersMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CustomersMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CustomersMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
            /**
             * @description Determines the visibility and writeability of the field by other API consumers.
             *
             *     | Value | Description |
             *     | :--- | :--- |
             *     | `app_only` | Private to the app that owns the field. |
             *     | `read` | Visible to other API consumers. |
             *     | `write` | Open for reading and writing by other API consumers. |
             *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
             *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
             */
            permission_set?: components["schemas"]["CustomersMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID of metafield to update. */
            id: number;
        };
        /** UpdateCustomersMetafieldsRequestBadRequestError */
        UpdateCustomersMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * WriteCollectionSuccessMeta
         * @description Additional data about the response.
         */
        WriteCollectionSuccessMeta: {
            /** @description Total number of items in the result set. */
            total?: number;
            /** @description Total number of items that were successfully deleted. */
            success?: number;
            /** @description Total number of items that failed to be deleted. */
            failed?: number;
        };
        /**
         * MetaFieldCollectionDeleteResponseSuccess
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionDeleteResponseSuccess: {
            data?: number[];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["WriteCollectionSuccessMeta"];
        };
        /** DeleteCustomersMetafieldsRequestBadRequestError */
        DeleteCustomersMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * MetaFieldCollectionResponsePartialSuccess_DELETE
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponsePartialSuccess_DELETE: {
            data?: number[];
            errors?: components["schemas"]["Error"][];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /** BillingAddress */
        BillingAddress: {
            /** @description First name of the card holder. */
            first_name?: string;
            /** @description Last name of the card holder. */
            last_name?: string;
            email?: string;
            /** @description Company of the card holder. */
            company?: string;
            address1?: string;
            address2?: string;
            city?: string;
            postal_code?: string;
            /** @description Represents state or province. */
            state_or_province?: string;
            state_or_province_code?: string;
            /** @description ISO-3166-1 2 letter country code. */
            country_code?: string;
            phone?: string;
        };
        /** CustomersCustomerIdStoredInstrumentsGetResponsesContentApplicationJsonSchemaItems */
        CustomersCustomerIdStoredInstrumentsGetResponsesContentApplicationJsonSchemaItems: {
            /**
             * @description Discriminator value: stored_card
             * @enum {string}
             */
            type: "stored_card";
            /** @description An identifier representing this stored instrument. */
            token?: string;
            /** @description Identifies whether this stored instrument is default for the customer. */
            is_default?: boolean;
            /** @description Card brand. */
            brand?: string;
            /** @description Expiry month for this card. */
            expiry_month?: number;
            /** @description Expiry year for this card. */
            expiry_year?: number;
            /** @description Issuer identification number for this card. */
            issuer_identification_number?: string;
            /** @description Last four digits of this card. */
            last_4?: string;
            billing_address?: components["schemas"]["BillingAddress"];
        } | {
            /**
             * @description Discriminator value: stored_paypal_account
             * @enum {string}
             */
            type: "stored_paypal_account";
            /** @description An identifier representing this stored instrument. */
            token?: string;
            /** @description Identifies whether this stored instrument is default for the customer. */
            is_default?: boolean;
            /** @description PayPal email address. */
            email?: string;
        } | {
            /**
             * @description Discriminator value: stored_bank_account
             * @enum {string}
             */
            type: "stored_bank_account";
            /** @description An identifier representing this stored instrument. */
            token?: string;
            /** @description Identifies whether this stored instrument is default for the customer. */
            is_default?: boolean;
            /** @description A masked bank account number. */
            masked_account_number?: string;
            /** @description Issuer identifier for the account. */
            issuer?: string;
        };
        /** ValidateCustomerCredentialsObject */
        ValidateCustomerCredentialsObject: {
            /** @description Customer email address. */
            email: string;
            /** @description Customer password. */
            password: string;
            /** @description ChannelId to check the customer credentials against - If this field is empty we will use channel 1. */
            channel_id?: number;
        };
        /** ValidateCustomerCredentialsResponseObject */
        ValidateCustomerCredentialsResponseObject: {
            /** @description Returns the customer ID. */
            customer_id?: number | null;
            /** @description indicates if the provided credentials are valid. */
            is_valid?: boolean;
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
    customers_getCustomers: {
        parameters: {
            query?: {
                /** @description Page number (`page` will be ignored if you provide `before` or `after` in the request). For example `page=1`. */
                page?: number;
                /** @description Items count per page. `limit=50` */
                limit?: number;
                /**
                 * @description Filter items by ID.
                 *     `id:in=4,5,6`
                 */
                "id:in"?: number[];
                /** @description Filter items by company. `company:in=bigcommerce,commongood` */
                "company:in"?: string[];
                /** @description Filter items by customer_group_id. `customer_group_id:in=5,6` */
                "customer_group_id:in"?: string[];
                /** @description Filter items by date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. */
                date_created?: string;
                /** @description Filter items by maximum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns customers created before this date. */
                "date_created:max"?: string;
                /** @description Filter items by date created for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns customers created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by date modified, for example, `2024-05-14T09:34:00` or `2024-05-14`. */
                date_modified?: string;
                /** @description Filter items by minimum date modified, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns customers modified after this date. */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date modified, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns customers modified before this date. */
                "date_modified:max"?: string;
                /** @description Filter items by email. `email:in=janedoe@example.com` */
                "email:in"?: string[];
                /** @description Filter items by first_name and last_name. `name=james moriarty` */
                "name:in"?: string[];
                /**
                 * @description Filter items by substring in first_name and last_name.
                 *     `name:like=moriarty,sherlock`
                 *     Concatenates the first_name and last_name fields.
                 */
                "name:like"?: string[];
                /** @description Filter items by phone number. `phone:in=555-55-5555` */
                "phone:in"?: string;
                /**
                 * @description Filter items by registration_ip_address. If the customer was created using the API, then registration address is blank.
                 *     `registration_ip_address:in=12.345.6.789`
                 */
                "registration_ip_address:in"?: number[];
                /**
                 * @description Indicates whether to include customer sub-resources:
                 *      * `addresses` - customer addresses
                 *      * `storecredit` - store credit
                 *      * `attributes` - customer attributes and address attributes
                 *      * `formfields` - customer and address form fields
                 *      * `shopper_profile_id` - the ID of the shopper profile associated with the customer (Beta)
                 *      * `segment_ids`- segments the customer belongs to (Beta)
                 *
                 *      `include=addresses,storecredit,attributes,formfields,shopper_profile_id,segment_ids`
                 */
                include?: components["schemas"]["CustomersGetParametersIncludeSchemaItems"][];
                /** @description Sort items by date_created, date_modified, or last_name:* `date_created:asc` - date created, ascending* `date_created:desc` - date created, descending* `last_name:asc` - last name, ascending* `last_name:desc` - last name, descending * `date_modified:asc` - date modified, ascending* `date_modified:desc`- date modified, descending  Example: `sort=last_name:asc` */
                sort?: components["schemas"]["CustomersGetParametersSort"];
                /** @description The cursor reference of the last entry for the previous page. Use the `end_cursor` value from the last response to get the next page (`end_cursor` is only returned on the first page or when the request contains query parameter `before` or `after`). For example `after=eyJpZCI6MjA0fQ`. */
                after?: string;
                /** @description The cursor reference of the first entry for the next page. Use the `start_cursor` value from the last response to get the previous page (`start_cursor` is only returned on the first page or when the request contains query parameter `before` or `after`). For example `before=eyJpZCI6MjA1fQ`. */
                before?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Get Customer Collection Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customers_getCustomers_Response_200"];
                };
            };
            /** @description The optional filter parameter was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    customers_updateCustomers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["customer_Put"][];
            };
        };
        responses: {
            /** @description Customer Collection Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customers_updateCustomers_Response_200"];
                };
            };
            /** @description The request payload is too large. The maximum number of items allowed in the array is 10. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description The `Customer` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    customers_createCustomers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["customer_Post"][];
            };
        };
        responses: {
            /** @description Customer Collection Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customers_createCustomers_Response_200"];
                };
            };
            /** @description The request payload is too large. The maximum number of items allowed in the array is 10. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description The *Customer* was not valid. This is the result of missing required fields or trying to edit a read only field. See the response for more details. */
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
    customers_deleteCustomers: {
        parameters: {
            query: {
                /**
                 * @description Filter items by ID.
                 *     `id:in=4,5,6`
                 */
                "id:in": number[];
            };
            header?: never;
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
            /** @description The `id:in` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    addresses_getCustomersAddresses: {
        parameters: {
            query?: {
                /** @description Page number. `page=1` */
                page?: number;
                /** @description Items count per page. `limit=50` */
                limit?: number;
                /** @description Filter items by company. `company:in=bigcommerce,commongood` */
                "company:in"?: string[];
                /** @description Filter items by first_name and last_name. `name:in=James+Moriarty` */
                "name:in"?: string[];
                /** @description Filter by the ID of the customer. Also accepts comma-separated IDs to filter for multiple customers. `customer_id:in=23,24,55` */
                "customer_id:in"?: number[];
                /**
                 * @description Indicates whether to include customer address sub-resources:
                 *     * `formfields` - address form fields
                 *     `include=formfields`
                 */
                include?: components["schemas"]["CustomersAddressesGetParametersIncludeSchemaItems"][];
                /**
                 * @description Filter items by ID.
                 *     `id:in=4,5,6`
                 */
                "id:in"?: number[];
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
            /** @description A list of customer addresses. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Addresses_getCustomersAddresses_Response_200"];
                };
            };
        };
    };
    addresses_updateCustomersAddresses: {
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
                "application/json": components["schemas"]["address_Put"][];
            };
        };
        responses: {
            /** @description The created or updated customer addresses. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Addresses_updateCustomersAddresses_Response_200"];
                };
            };
            /** @description The `Address` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    addresses_createCustomersAddresses: {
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
                "application/json": components["schemas"]["address_Post"][];
            };
        };
        responses: {
            /** @description The created or updated customer addresses. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Addresses_createCustomersAddresses_Response_200"];
                };
            };
            /** @description The `Address` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    addresses_deleteCustomersAddresses: {
        parameters: {
            query: {
                /**
                 * @description Filter items by ID.
                 *     `id:in=4,5,6`
                 */
                "id:in": number[];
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
    attributeValues_getCustomersAttributeValues: {
        parameters: {
            query?: {
                /** @description Page number. `page=1` */
                page?: number;
                /** @description Items count per page. `limit=50` */
                limit?: number;
                /** @description Filter items by the customer ID. `customer_id:in=23,24,55` */
                "customer_id:in"?: number[];
                /** @description Filter items by the attribute ID. `attribute_id:in=1,2` */
                "attribute_id:in"?: number[];
                /** @description Filter items by the attribute name. `name=age` */
                name?: string;
                /** @description Filter items by `date_created`, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. */
                date_created?: string;
                /** @description Filter items by maximum `date_created`, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields created before this date. */
                "date_created:max"?: string;
                /** @description Filter items by minimum `date_created`, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields created after this date */
                "date_created:min"?: string;
                /** @description Filter items by `date_modified`, for example, `2024-05-14T09:34:00` or `2024-05-14`. */
                date_modified?: string;
                /** @description Filter items by maximum `date_modified`, for example, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields modified before this date. */
                "date_modified:max"?: string;
                /** @description Filter items by minimum `date_modified`, for example, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields modified after this date. */
                "date_modified:min"?: string;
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
            /** @description A list of customer attribute values. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Attribute_Values_getCustomersAttributeValues_Response_200"];
                };
            };
        };
    };
    attributeValues_upsertCustomersAttributeValues: {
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
                "application/json": components["schemas"]["attributeValue_Base"][];
            };
        };
        responses: {
            /** @description A list of customer attribute values. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Attribute_Values_upsertCustomersAttributeValues_Response_200"];
                };
            };
            /** @description The `CustomerAttributeValue` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    attributeValues_deleteCustomersAttributeValues: {
        parameters: {
            query: {
                /**
                 * @description Filter items by ID.
                 *     `id:in=4,5,6`
                 */
                "id:in": number[];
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
    attributes_getCustomersAttributes: {
        parameters: {
            query?: {
                /** @description Page number. `page=1` */
                page?: number;
                /** @description Items count per page. `limit=50` */
                limit?: number;
                /** @description Filter items by customer attribute name. `name=Date+Joined` */
                name?: string;
                /** @description Filter items by substring in customer attribute name. `name:like=join` */
                "name:like"?: string;
                /** @description The type of the customer attribute. */
                type?: string;
                /** @description Filter items by `date_created`, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. */
                date_created?: string;
                /** @description Filter items by maximum `date_created`, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields created before this date. */
                "date_created:max"?: string;
                /** @description Filter items by minimum `date_created`, for example, `2024-05-14T09:34:00`, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by `date_modified`, for example, `2024-05-14T09:34:00` or `2024-05-14`. */
                date_modified?: string;
                /** @description Filter items by maximum `date_modified`, for example, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields modified before this date. */
                "date_modified:max"?: string;
                /** @description Filter items by minimum `date_modified`, for example, `2024-05-14T09:34:00` or `2024-05-14`. ISO 8601 full-date is required, ISO 8601 full-time is not required. UNIX timestamp also accepted. Returns metafields modified after this date. */
                "date_modified:min"?: string;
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
            /** @description A list of customer attributes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Attributes_getCustomersAttributes_Response_200"];
                };
            };
        };
    };
    attributes_updateCustomersAttributes: {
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
                "application/json": components["schemas"]["attribute_Put"][];
            };
        };
        responses: {
            /** @description A list of customer attributes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Attributes_updateCustomersAttributes_Response_200"];
                };
            };
            /** @description The `Attribute` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    attributes_createCustomersAttributes: {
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
                "application/json": components["schemas"]["attribute_Post"][];
            };
        };
        responses: {
            /** @description A list of customer attributes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Attributes_createCustomersAttributes_Response_200"];
                };
            };
            /** @description The `Attribute` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    attributes_deleteCustomersAttributes: {
        parameters: {
            query: {
                /** @description Filter items by ID. */
                "id:in": number[];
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
    channelSettings_getCustomersSettingsChannel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Customer settings for this channel are returned. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Channel_Settings_getCustomersSettingsChannel_Response_200"];
                };
            };
        };
    };
    channelSettings_updateCustomersSettingsChannel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the channel. */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CustomerChannelSettingsObject"];
            };
        };
        responses: {
            /** @description Customer settings are returned. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Channel_Settings_updateCustomersSettingsChannel_Response_200"];
                };
            };
        };
    };
    consent_getCustomerConsent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the customer. */
                customerId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The customer's consent settings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["consent_Full"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Missing scope - the v3 Auth token is valid but does not have proper permissions to access this endpoint. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Invalid JSON request body - missing or invalid data. */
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
    consent_updateCustomerConsent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the customer. */
                customerId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["DeclareCustomerConsentRequest"];
            };
        };
        responses: {
            /** @description The customer's consent settings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["consent_Full"];
                };
            };
            /** @description Unauthorized - the v3 Auth client ID or token in the request are not a valid combination for this store. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Missing scope - the v3 Auth token is valid but does not have proper permissions to access this endpoint. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Invalid JSON request body - missing or invalid data. */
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
    formFieldValues_getCustomersFormFieldValues: {
        parameters: {
            query?: {
                /** @description Page number (`page` will be ignored if you provide `before` or `after` in the request). For example `page=1`. */
                page?: number;
                /** @description Items count per page. `limit=50` */
                limit?: number;
                /** @description Filter by the customer ID. */
                customer_id?: number;
                /** @description Filter by the ID of the customer address. */
                address_id?: number;
                /** @description Filter by the field name. */
                field_name?: string;
                /**
                 * @description Filter by the field type.
                 *      * `checkboxes` - checkboxes field
                 *      * `date` - date field
                 *      * `multiline` - multiline text field
                 *      * `numbers` - numbers only field
                 *      * `password` - password field
                 *      * `radiobuttons` - radio buttons field
                 *      * `text` - text field
                 *      * `picklist` - pick list field
                 */
                field_type?: components["schemas"]["CustomersFormFieldValuesGetParametersFieldType"];
                /** @description The cursor reference of the last entry for the previous page. Use the `end_cursor` value from the last response to get the next page (`end_cursor` is only returned on the first page or when the request contains query parameter `before` or `after`). For example `after=eyJzZXNzaW9uSWQiOjM4LCJmaWVsZElkIjo0MH0`. */
                after?: string;
                /** @description The cursor reference of the first entry for the next page. Use the `start_cursor` value from the last response to get the previous page (`start_cursor` is only returned on the first page or when the request contains query parameter `before` or `after`). For example `before=eyJzZXNzaW9uSWQiOjgsImZpZWxkSWQiOjMxfQ`. */
                before?: string;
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
            /** @description A list of form field values. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Form_Field_Values_getCustomersFormFieldValues_Response_200"];
                };
            };
            /** @description The form field value was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    formFieldValues_updateCustomerFormFieldValues: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["formFieldValue_Full"][];
            };
        };
        responses: {
            /** @description The customer's form field values. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Form_Field_Values_updateCustomerFormFieldValues_Response_200"];
                };
            };
            /** @description The form field value was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    globalSettings_getCustomersSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Returns customer settings values for global level. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Global_Settings_getCustomersSettings_Response_200"];
                };
            };
        };
    };
    globalSettings_updateCustomersSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CustomerSettingsObject"];
            };
        };
        responses: {
            /** @description Customer settings are returned on a global level. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Global_Settings_updateCustomersSettings_Response_200"];
                };
            };
        };
    };
    metafields_getCustomersMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the customer. */
                customerId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Response payload for the BigCommerce API. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metafields_getCustomersMetafields_Response_200"];
                };
            };
        };
    };
    metafields_createCustomerMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the customer. */
                customerId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldBase_Post"];
            };
        };
        responses: {
            /** @description Response payload for the BigCommerce API. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionPostPutResponses"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCustomerMetafieldsRequestBadRequestError"];
                };
            };
            /** @description The `Metafield` conflicts with another `Metafield`. This can result from duplicate unique key combinations of the appʼs client id, namespace, key, resource_type, and resource_id. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The `Metafield` was not valid. This is the result of missing required fields, or of invalid data. See the response for more details. */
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
    metafields_getMetafieldsCustomerId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID that belongs to the customer. */
                customerId: number;
                /** @description The ID that is generated for a metafield when created. */
                metafieldId: number;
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
                    "application/json": components["schemas"]["Metafields_getMetafieldsCustomerId_Response_200"];
                };
            };
            /** @description Not found (A metafield was not found with this query). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    metafields_updateCustomerMetafield: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the metafield belonging to the customer. The metafieldId is a generated response when sending a POST query to the Create a Customer Metafields endpoint. */
                metafieldId: number;
                /** @description The ID of the customer. */
                customerId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description Determines the visibility and writeability of the field by other API consumers.
                     *
                     *     | Value | Description |
                     *     | :--- | :--- |
                     *     | `app_only` | Private to the app that owns the field. |
                     *     | `read` | Visible to other API consumers. |
                     *     | `write` | Open for reading and writing by other API consumers. |
                     *     | `read_and_sf_access` | Visible to other API consumers, including on the storefront. |
                     *     | `write_and_sf_access` | Open for reading and writing by other API consumers, including on the storefront. |
                     */
                    permission_set?: components["schemas"]["CustomersCustomerIdMetafieldsMetafieldIdPutRequestBodyContentApplicationJsonSchemaPermissionSet"];
                    /** @description Namespace for the metafield, for organizational purposes. */
                    namespace?: string;
                    /** @description The name of the field, for example: `location_id`, `color`. */
                    key?: string;
                    /** @description The value of the field, for example: `1`, `blue`. */
                    value?: string;
                    /** @description Description for the metafields. */
                    description?: string;
                    /** @description The ID of metafield to update. */
                    id?: number;
                };
            };
        };
        responses: {
            /** @description Response payload for the BigCommerce API. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionPostPutResponses"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCustomerMetafieldRequestBadRequestError"];
                };
            };
            /** @description Not found (A metafield was not found with this query). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    metafields_deleteCustomerMetafieldsId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the customer. */
                customerId: number;
                /** @description The ID of the metafield belonging to the customer. The metafieldId is a generated response when sending a POST query to the Create a Customer Metafields endpoint. */
                metafieldId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Response object for customer metafields deletion with success. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Not found (A metafield was not found with this query). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    metafieldsBatch_getAllCustomersMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on comma-separated metafieldʼs keys. Could be used with vanilla 'key' query parameter. */
                "key:in"?: string[];
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Filter based on comma-separated metafieldʼs namespaces. Could be used with vanilla `namespace` query parameter. */
                "namespace:in"?: string[];
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["CustomersMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CustomersMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description Filter items by minimum date modified. For example, `date_modified:min=`2024-05-14T09:34:00` or `date_modified:min=2019-09-04`. Returns metafields modified after this date. */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date modified. For example, `date_modified:max=2019-09-04T00:00:00` or `date_modified:max=2019-09-04`. Returns metafields modified before this date. */
                "date_modified:max"?: string;
                /** @description Filter items by minimum date created. For example, `date_created:min=2019-09-04T00:00:00` or `date_created:min=2019-09-04`. Returns metafields created after this date. */
                "date_created:min"?: string;
                /** @description Filter items by maximum date created. For example, `date_created:max=`2024-05-14T09:34:00` or `date_created:max=2019-09-04`. Returns metafields created before this date. */
                "date_created:max"?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description List of `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse"];
                };
            };
        };
    };
    metafieldsBatch_updateCustomersMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CustomersMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description Response payload for the BigCommerce API. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionPostPutResponses"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCustomersMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields creation with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_POST_PUT"];
                };
            };
        };
    };
    metafieldsBatch_createCustomersMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CustomersMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description Response payload for the BigCommerce API. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionPostPutResponses"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCustomersMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields creation with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_POST_PUT"];
                };
            };
        };
    };
    metafieldsBatch_deleteCustomersMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List of metafield IDs. */
        requestBody?: {
            content: {
                "application/json": number[];
            };
        };
        responses: {
            /** @description Response object for metafields deletion with success. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionDeleteResponseSuccess"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeleteCustomersMetafieldsRequestBadRequestError"];
                };
            };
            /** @description Response object for metafields deletion with partial success. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponsePartialSuccess_DELETE"];
                };
            };
        };
    };
    storedInstruments_getCustomerStoredInstruments: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the customer. */
                customerId: number;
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
                    "application/json": components["schemas"]["CustomersCustomerIdStoredInstrumentsGetResponsesContentApplicationJsonSchemaItems"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Missing scope - the v3 Auth token is valid but does not have proper permissions to access this endpoint. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    validateCredentials_validateCustomerCredentials: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ValidateCustomerCredentialsObject"];
            };
        };
        responses: {
            /** @description Returns if the customer credentials provided are valid or not. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ValidateCustomerCredentialsResponseObject"];
                };
            };
            /** @description This is the result of missing required fields. See the response for more details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Allowed number of requests exceeded. */
            429: {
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
