// Generated from https://docs.bigcommerce.com/openapi/admin-management-customers-v2.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/customers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customers
         * @deprecated
         * @description Returns a list of all *Customers*. Default sorting is by `customer_ID`, from lowest to highest. Optional parameters can be passed in.
         */
        get: operations["customers_getCustomers"];
        put?: never;
        /**
         * Create Customer
         * @deprecated
         * @description Creates a *Customer*.
         *     **Required Fields**
         *     *   `first_name`
         *     *   `last_name`
         *     *   `email`
         *     **Read Only Fields**
         *     *   `id`
         *     *   `date_created`
         *     *   `date_modified`
         *     *   `accepts_marketing`
         *     *   `addresses`
         *     *   `form_fields`
         *     ## Notes
         *     The `_authentication` object exposes functionality associated with the customer’s ability to log in to the store. All properties of the `_authentication` object are optional.
         *     When the `_authentication` object is not supplied with an update request, then the existing customer password remains the same.
         *     ## Updating Passwords
         *     To manually update a customer password in the same way as the control panel, supply a value for the password field:
         *     ```json
         *     {
         *         "_authentication": {
         *             "password": "12w69Y217PYR96J"
         *         }
         *     }
         *     ```
         *     ## Confirming Passwords
         *     An additional optional `password_confirmation` field can also be sent, providing password confirmation as a service:
         *     ```json
         *     {
         *         "_authentication": {
         *            "password": "12w69Y217PYR96J",
         *            "password_confirmation": "12w69Y217PYR96J"
         *         }
         *     }
         *     ```
         *     ## Forcing Password Resets
         *     To force a customer to reset their password upon their next login attempt, give the `force_reset` field a value of true, as shown here:
         *     ```js showLineNumbers copy
         *     {
         *         "_authentication": {
         *             "force_reset": true
         *         }
         *     }
         *     ```
         */
        post: operations["customers_createCustomer"];
        /**
         * Delete Customers
         * @deprecated
         * @description By default, it deletes all *Customers*. Up to 100 customers per batch can be deleted.
         */
        delete: operations["customers_deleteCustomers"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customers/{customer_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Customer
         * @deprecated
         * @description Returns a single *Customer*.
         */
        get: operations["customers_getCustomer"];
        /**
         * Update Customer
         * @deprecated
         * @description Updates a *Customer*.
         *
         *     **Read Only Fields**
         *     *   id
         *     *   date_created
         *     *   date_modified
         *     *   accepts_marketing
         *     *   addresses
         *     *   form_fields
         *
         *     ## Notes
         *     The `_authentication` object exposes functionality associated with the customer’s ability to log in to the store. All properties of the `_authentication` object are optional.
         *     When the `_authentication` object is not supplied with an update request, then the existing customer password remains the same.
         *     ## Updating Passwords
         *     To manually update a customer password in the same way as the control panel, supply a value for the `password` field:
         *
         *     ```js showLineNumbers copy
         *     {
         *         "_authentication": {
         *             "password": "12w69Y217PYR96J"
         *         }
         *     }
         *
         *     ```
         *
         *     #### Confirming Passwords
         *     An additional optional `password_confirmation` field can also be sent, providing password confirmation as a service:
         *     ```js showLineNumbers copy
         *     {
         *         "_authentication": {
         *            "password": "12w69Y217PYR96J"
         *            "password_confirmation": "12w69Y217PYR96J"
         *         }
         *     }
         *     ```
         *     #### Forcing Password Resets
         *     To force a customer to reset their password upon their next login attempt, give the `force_reset` field a value of true, as shown here:
         *     ```js showLineNumbers copy
         *     {
         *         "_authentication": {
         *             "force_reset": true
         *         }
         *     }
         *     ```
         */
        put: operations["customers_updateCustomer"];
        post?: never;
        /**
         * Delete Customer
         * @deprecated
         * @description Deletes a *Customer*.
         */
        delete: operations["customers_deleteCustomer"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customers/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Customers
         * @deprecated
         * @description Returns a count of all *Customers*.
         */
        get: operations["customers_getCustomersCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customers/{customer_id}/addresses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Addresses
         * @deprecated
         * @description Returns a list of *Customer Addresses*. Returns the addresses belonging to a customer. Default sorting is by address id, from lowest to highest.
         *     The maximum limit is 250. If a limit isn’t provided, up to 50 `customer_addresses` are returned by default.
         */
        get: operations["customerAddresses_getCustomerAddresses"];
        put?: never;
        /**
         * Create Customer Address
         * @deprecated
         * @description Creates a new *Customer Address*. (Note: The “state” property cannot be null. As a workaround for addresses that include no state/province string, pass a space as the “state” value.)
         *
         *     **Required Fields**
         *     *   first_name
         *     *   last_name
         *     *   phone
         *     *   street_1
         *     *   city
         *     *   state
         *     *   zip
         *     *   country
         *
         *     **Read Only Fields**
         *     *   id
         *     *   country_iso2
         */
        post: operations["customerAddresses_createCustomerAddress"];
        /**
         * Delete Customer Address
         * @deprecated
         * @description By default, it deletes all *Customer Addresses*.
         */
        delete: operations["customerAddresses_deleteCustomerAddresses"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customers/{customer_id}/addresses/{customer_address_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Customer Address
         * @deprecated
         * @description Returns a *Customer Address*.
         */
        get: operations["customerAddresses_getCustomerAddress"];
        /**
         * Update Customer Address
         * @deprecated
         * @description Updates a *Customer Address*.
         *
         *     **Read Only Fields**
         *     *   id
         *     *   country_iso2
         */
        put: operations["customerAddresses_updateCustomerAddress"];
        post?: never;
        /**
         * Delete Customer Address
         * @deprecated
         * @description Deletes a *Customer Address*.
         */
        delete: operations["customerAddresses_deletesCustomerAddress"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customers/{customer_id}/addresses/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Customer Addresses
         * @deprecated
         * @description Returns a count of addresses for a customer.
         */
        get: operations["customerAddresses_getCustomerAddressesCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customer_groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Customer Groups
         * @description Returns a list of *Customer Groups*. Default sorting is by customer-group ID, from lowest to highest.
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        get: operations["customerGroups_getCustomerGroups"];
        put?: never;
        /**
         * Create Customer Group
         * @description Creates a *Customer Group*.
         *
         *     **Required Fields**
         *     * name
         *
         *     **Note:**
         *     The default rate limit for this endpoint is 40 concurrent requests.
         */
        post: operations["customerGroups_createCustomerGroup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customer_groups/{customer_group_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Customer Group
         * @description Returns a *Customer Group*.
         */
        get: operations["customerGroups_getCustomerGroup"];
        /**
         * Update Customer Group
         * @description Updates a *Customer Group*.
         *
         *     **Notes**
         *
         *     Any combination of fields can be updated at once. Discount rules are treated in bulk. The entire set of rules is overwritten when a request is sent.
         */
        put: operations["customerGroups_updateCustomerGroup"];
        post?: never;
        /**
         * Delete Customer Group
         * @description Deletes a *Customer Group*.
         *
         *     **Notes**
         *     - All existing customers are unassigned from the group when it is deleted.
         *     - The default rate limit for this endpoint is 40 concurrent requests.
         */
        delete: operations["customerGroups_deleteCustomerGroup"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customer_groups/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Customer Groups
         * @description Returns a count of all *Customer Groups*.
         */
        get: operations["customerGroups_getCustomerGroupsCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/customers/{customer_id}/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Validate Password
         * @deprecated
         * @description **This endpoint has special rate limiting protections to protect against abuse.**
         *
         *     Provided a password, will return a true/false response indicating if the provided password matches the customer’s current password. This endpoint is useful if you want to power the login of another system using BigCommerce’s stored customer accounts, or as a safe way to migrate passwords to another system (by checking them against BigCommerce’s password, and if correct, storing it in another system securely.) If the password matches what’s stored against the customer account, the response will be:
         *
         *     ```js showLineNumbers copy
         *     {
         *         "success": "true"
         *     }
         *     ```
         *     If the password does NOT match, the response will instead be:
         *
         *     ```js showLineNumbers copy
         *     {
         *         "success": "false"
         *     }
         *     ```
         */
        post: operations["customerPasswords_validateCustomerPassword"];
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
         * CustomerBaseAuthentication
         * @description Not returned in any responses, but accepts up to two fields allowing you to set the customer’s password. If a password is not supplied, it is generated automatically. For further information about using this object, please see the Customers resource documentation.
         */
        CustomerBaseAuthentication: {
            force_reset?: boolean;
            password?: string;
            password_confirmation?: string;
        };
        /** CustomerBaseAddresses */
        CustomerBaseAddresses: {
            /** @description Full URL of where the resource is located. */
            url?: string;
            /** @description Resource being accessed. */
            resource?: string;
        };
        /** CustomerBaseFormFieldsItems */
        CustomerBaseFormFieldsItems: {
            /** @description Name of the form field. */
            name?: string;
            /** @description Value of the form field. */
            value?: string | null;
        };
        /** customer_Full */
        customer_Full: {
            /** @description Not returned in any responses, but accepts up to two fields allowing you to set the customer’s password. If a password is not supplied, it is generated automatically. For further information about using this object, please see the Customers resource documentation. */
            _authentication?: components["schemas"]["CustomerBaseAuthentication"];
            /** @description The name of the company for which the customer works. */
            company?: string;
            /** @description First name of the customer. */
            first_name: string;
            /** @description Last name of the customer. */
            last_name: string;
            /** @description Email address of the customer. */
            email: string;
            /** @description Phone number of the customer. */
            phone?: string;
            /** @description The amount of credit the customer has. (Float, Float as String, Integer) */
            store_credit?: string;
            /** @description The customer’s IP address when they signed up. */
            registration_ip_address?: string;
            /** @description The group to which the customer belongs. */
            customer_group_id?: number;
            /** @description Store-owner notes on the customer. */
            notes?: string;
            /** @description If applicable, the tax-exempt category of the shopper’s customer account. You can apply a tax-exempt category to multiple customers. This code should match the exemption codes provided by the third-party integration. */
            tax_exempt_category?: string;
            /** @description Describes whether the customer accepts product review emails or abandon cart emails. Read-Only. */
            accepts_marketing?: boolean;
            addresses?: components["schemas"]["CustomerBaseAddresses"];
            /** @description Array of custom fields. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            form_fields?: components["schemas"]["CustomerBaseFormFieldsItems"][] | null;
            /** @description Force a password change on next login. */
            reset_pass_on_login?: boolean;
            /** @description Unique numeric ID of this customer. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            id?: number;
            /** @description Date on which the customer registered from the storefront or was created in the control panel. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            date_created?: string;
            /** @description Date on which the customer updated their details in the storefront or was updated in the control panel. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            date_modified?: string;
        };
        /**
         * CustomersPostRequestBodyContentApplicationJsonSchemaAuthentication
         * @description This can vary depending on the action being taken to update, validate or force a password change. See [Customers V2, Update a customer (Deprecated)](/developer/api-reference/rest/admin/management/customers/v2/update-customer).
         */
        CustomersPostRequestBodyContentApplicationJsonSchemaAuthentication: Record<string, unknown>;
        /**
         * CustomerPutAuthentication
         * @description Not returned in any responses, but accepts up to two fields allowing you to set the customer’s password. If a password is not supplied, it is generated automatically. For further information about using this object, please see the Customers resource documentation.
         */
        CustomerPutAuthentication: {
            force_reset?: boolean;
            password?: string;
            password_confirmation?: string;
        };
        /** CustomerPutAddresses */
        CustomerPutAddresses: {
            /** @description Full URL of where the resource is located. */
            url?: string;
            /** @description Resource being accessed. */
            resource?: string;
        };
        /** CustomerPutFormFieldsItems */
        CustomerPutFormFieldsItems: {
            /** @description Name of the form field. */
            name?: string;
            /** @description Value of the form field. */
            value?: string;
        };
        /** customer_Put */
        customer_Put: {
            /** @description Unique numeric ID of this customer. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            id?: number;
            /** @description Not returned in any responses, but accepts up to two fields allowing you to set the customer’s password. If a password is not supplied, it is generated automatically. For further information about using this object, please see the Customers resource documentation. */
            _authentication?: components["schemas"]["CustomerPutAuthentication"];
            /** @description The name of the company for which the customer works. */
            company?: string;
            /** @description First name of the customer. */
            first_name?: string;
            /** @description Last name of the customer. */
            last_name?: string;
            /** @description Email address of the customer. */
            email?: string;
            /** @description Phone number of the customer. */
            phone?: string;
            /** @description Date on which the customer registered from the storefront or was created in the control panel. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            date_created?: string;
            /** @description Date on which the customer updated their details in the storefront or was updated in the control panel. This is a READ-ONLY field; do not set or modify its value in a POST or PUT request. */
            date_modified?: string;
            /** @description The amount of credit the customer has. (Float, Float as String, Integer) */
            store_credit?: string;
            /** @description The customer’s IP address when they signed up. */
            registration_ip_address?: string;
            /** @description The group to which the customer belongs. */
            customer_group_id?: number;
            /** @description Store-owner notes on the customer. */
            notes?: string;
            /** @description If applicable, the tax-exempt category of the shopper’s customer account. You can apply a tax-exempt category to multiple customers. This code should match the exemption codes provided by the third-party integration. */
            tax_exempt_category?: string;
            /** @description Describes whether the customer accepts product review emails and abandon cart emails. Read-Only. */
            accepts_marketing?: boolean;
            addresses?: components["schemas"]["CustomerPutAddresses"];
            /** @description Array of custom fields. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            form_fields?: components["schemas"]["CustomerPutFormFieldsItems"][];
            /** @description Force a password change on next login. */
            reset_pass_on_login?: boolean;
        };
        /** customer_Base */
        customer_Base: {
            /** @description Not returned in any responses, but accepts up to two fields allowing you to set the customer’s password. If a password is not supplied, it is generated automatically. For further information about using this object, please see the Customers resource documentation. */
            _authentication?: components["schemas"]["CustomerBaseAuthentication"];
            /** @description The name of the company for which the customer works. */
            company?: string;
            /** @description First name of the customer. */
            first_name: string;
            /** @description Last name of the customer. */
            last_name: string;
            /** @description Email address of the customer. */
            email: string;
            /** @description Phone number of the customer. */
            phone?: string;
            /** @description The amount of credit the customer has. (Float, Float as String, Integer) */
            store_credit?: string;
            /** @description The customer’s IP address when they signed up. */
            registration_ip_address?: string;
            /** @description The group to which the customer belongs. */
            customer_group_id?: number;
            /** @description Store-owner notes on the customer. */
            notes?: string;
            /** @description If applicable, the tax-exempt category of the shopper’s customer account. You can apply a tax-exempt category to multiple customers. This code should match the exemption codes provided by the third-party integration. */
            tax_exempt_category?: string;
            /** @description Describes whether the customer accepts product review emails or abandon cart emails. Read-Only. */
            accepts_marketing?: boolean;
            addresses?: components["schemas"]["CustomerBaseAddresses"];
            /** @description Array of custom fields. This is a Read-Only field; do not set or modify its value in a POST or PUT request. */
            form_fields?: components["schemas"]["CustomerBaseFormFieldsItems"][] | null;
            /** @description Force a password change on next login. */
            reset_pass_on_login?: boolean;
        };
        /** count_Full */
        count_Full: {
            /** Format: double */
            count?: number;
        };
        /**
         * CustomerAddressBaseAddressType
         * @enum {string}
         */
        CustomerAddressBaseAddressType: "residential" | "commercial";
        /** customerAddress_Full */
        customerAddress_Full: {
            /** @description ID of the associated customer. */
            customer_id?: number;
            /** @description The customer’s first name. */
            first_name: string;
            /** @description The customer’s last name. */
            last_name: string;
            /** @description The customer’s company name. */
            company?: string;
            /** @description The customer’s street address, line 1. */
            street_1: string;
            /** @description The customer’s street address, line 2. */
            street_2?: string;
            /** @description The customer’s city/town/suburb. */
            city: string;
            /** @description The customer’s state/province. Do not abbreviate the state; spell out the entire word. For example, California. (Cannot be null. As a workaround for addresses that include no state/province string, pass a space as the “state” value.) */
            state: string;
            /** @description The customer’s ZIP or postal code. */
            zip: string;
            /** @description The customer’s country. Must be the full country name. */
            country: string;
            /** @description The customer’s phone number. */
            phone: string;
            address_type?: components["schemas"]["CustomerAddressBaseAddressType"];
            /** @description ID of this customer address. Read-Only. */
            id?: number;
            /** @description 2-letter ISO Alpha-2 code for the customer’s country. Read-Only. */
            country_iso2?: string;
        };
        /** customerAddress_Base */
        customerAddress_Base: {
            /** @description ID of the associated customer. */
            customer_id?: number;
            /** @description The customer’s first name. */
            first_name: string;
            /** @description The customer’s last name. */
            last_name: string;
            /** @description The customer’s company name. */
            company?: string;
            /** @description The customer’s street address, line 1. */
            street_1: string;
            /** @description The customer’s street address, line 2. */
            street_2?: string;
            /** @description The customer’s city/town/suburb. */
            city: string;
            /** @description The customer’s state/province. Do not abbreviate the state; spell out the entire word. For example, California. (Cannot be null. As a workaround for addresses that include no state/province string, pass a space as the “state” value.) */
            state: string;
            /** @description The customer’s ZIP or postal code. */
            zip: string;
            /** @description The customer’s country. Must be the full country name. */
            country: string;
            /** @description The customer’s phone number. */
            phone: string;
            address_type?: components["schemas"]["CustomerAddressBaseAddressType"];
        };
        /**
         * CustomersCustomerIdAddressesCustomerAddressIdPutRequestBodyContentApplicationJsonSchemaAddressType
         * @enum {string}
         */
        CustomersCustomerIdAddressesCustomerAddressIdPutRequestBodyContentApplicationJsonSchemaAddressType: "residential" | "commercial";
        /**
         * CategoryAccessLevelFullType
         * @description + `all` - Customers can access all categories
         *      + `specific`  - Customers can access a specific list of categories
         *     + `none` - Customers are prevented from viewing any of the categories in this group.
         * @enum {string}
         */
        CategoryAccessLevelFullType: "all" | "specific" | "none";
        /** categoryAccessLevel_Full */
        categoryAccessLevel_Full: {
            /**
             * @description + `all` - Customers can access all categories
             *      + `specific`  - Customers can access a specific list of categories
             *     + `none` - Customers are prevented from viewing any of the categories in this group.
             */
            type?: components["schemas"]["CategoryAccessLevelFullType"];
            /** @description Is an array of category IDs and should be supplied only if `type` is specific. */
            categories?: number[];
        };
        /**
         * CustomerGroupFullDiscountRulesOneOf0ItemsType
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf0ItemsType: "price_list" | "all" | "category" | "product";
        /**
         * CustomerGroupFullDiscountRulesOneOf0ItemsMethod
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf0ItemsMethod: "percent" | "fixed" | "price";
        /** CustomerGroupFullDiscountRulesOneOf0Items */
        CustomerGroupFullDiscountRulesOneOf0Items: {
            type?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf0ItemsType"];
            method?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf0ItemsMethod"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount?: string;
            /** @description If a customer group is assigned to a price list,`method` and `amount` are not shown. `type` and `price_list_id` are returned. */
            price_list_id?: number;
        };
        /**
         * CustomerGroupFullDiscountRules0
         * @description A collection of discount rules that are automatically applied to customers who are members of the group.
         */
        CustomerGroupFullDiscountRules0: components["schemas"]["CustomerGroupFullDiscountRulesOneOf0Items"][];
        /**
         * CustomerGroupFullDiscountRulesOneOf1ItemsType
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf1ItemsType: "price_list" | "all" | "category" | "product";
        /**
         * CustomerGroupFullDiscountRulesOneOf1ItemsMethod
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf1ItemsMethod: "percent" | "fixed" | "price";
        /** CustomerGroupFullDiscountRulesOneOf1Items */
        CustomerGroupFullDiscountRulesOneOf1Items: {
            type?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf1ItemsType"];
            method?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf1ItemsMethod"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount?: string;
            /** @description If a customer group is assigned to a category, `method` and `amount` are not shown. `type` and `category_id` are returned. */
            category_id?: number;
        };
        /**
         * CustomerGroupFullDiscountRules1
         * @description A collection of category-level discount rules that are automatically applied to customers who are members of the group.
         */
        CustomerGroupFullDiscountRules1: components["schemas"]["CustomerGroupFullDiscountRulesOneOf1Items"][];
        /**
         * CustomerGroupFullDiscountRulesOneOf2ItemsType
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf2ItemsType: "price_list" | "all" | "category" | "product";
        /**
         * CustomerGroupFullDiscountRulesOneOf2ItemsMethod
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf2ItemsMethod: "percent" | "fixed" | "price";
        /** CustomerGroupFullDiscountRulesOneOf2Items */
        CustomerGroupFullDiscountRulesOneOf2Items: {
            type?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf2ItemsType"];
            method?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf2ItemsMethod"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount?: string;
            /** @description If a customer group is assigned to a product,`method` and `amount` are not shown. `type` and `product` are returned. */
            product_id?: number;
        };
        /**
         * CustomerGroupFullDiscountRules2
         * @description A collection of product-level discount rules that are automatically applied to customers who are members of the group.
         */
        CustomerGroupFullDiscountRules2: components["schemas"]["CustomerGroupFullDiscountRulesOneOf2Items"][];
        /**
         * CustomerGroupFullDiscountRulesOneOf3ItemsType
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf3ItemsType: "price_list" | "all" | "category" | "product";
        /**
         * CustomerGroupFullDiscountRulesOneOf3ItemsMethod
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf3ItemsMethod: "percent" | "fixed" | "price";
        /** CustomerGroupFullDiscountRulesOneOf3Items */
        CustomerGroupFullDiscountRulesOneOf3Items: {
            type?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf3ItemsType"];
            method?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf3ItemsMethod"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount?: string;
        };
        /**
         * CustomerGroupFullDiscountRules3
         * @description A collection of storewide discount rules that are automatically applied to customers who are members of the group.
         */
        CustomerGroupFullDiscountRules3: components["schemas"]["CustomerGroupFullDiscountRulesOneOf3Items"][];
        /**
         * CustomerGroupFullDiscountRulesOneOf4ItemsType
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf4ItemsType: "markup";
        /**
         * CustomerGroupFullDiscountRulesOneOf4ItemsMethod
         * @enum {string}
         */
        CustomerGroupFullDiscountRulesOneOf4ItemsMethod: "percent" | "price";
        /** CustomerGroupFullDiscountRulesOneOf4Items */
        CustomerGroupFullDiscountRulesOneOf4Items: {
            type?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf4ItemsType"];
            method?: components["schemas"]["CustomerGroupFullDiscountRulesOneOf4ItemsMethod"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount?: string;
        };
        /**
         * CustomerGroupFullDiscountRules4
         * @description A storewide markup rule that is automatically applied to customers who are members of the group.
         */
        CustomerGroupFullDiscountRules4: components["schemas"]["CustomerGroupFullDiscountRulesOneOf4Items"][];
        /** CustomerGroupFullDiscountRules */
        CustomerGroupFullDiscountRules: components["schemas"]["CustomerGroupFullDiscountRules0"] | components["schemas"]["CustomerGroupFullDiscountRules1"] | components["schemas"]["CustomerGroupFullDiscountRules2"] | components["schemas"]["CustomerGroupFullDiscountRules3"] | components["schemas"]["CustomerGroupFullDiscountRules4"];
        /**
         * customerGroup_Full
         * @description When creating a customer group category discount using the API it defaults to "products in this category and its subcategories". In the [store control panel](https://support.bigcommerce.com/s/article/Customer-Groups#pricing), this can be changed to either "products in this category only" or "products in this category and its subcategories". There are currently no settings to change this behavior with the API.
         */
        customerGroup_Full: {
            /** @description ID of the customer group. */
            id?: number;
            /** @description Name of the group. */
            name?: string;
            /** @description Determines whether new customers are assigned to this group by default. */
            is_default?: boolean;
            category_access?: components["schemas"]["categoryAccessLevel_Full"];
            discount_rules?: components["schemas"]["CustomerGroupFullDiscountRules"];
            /** @description Date on which the customer group was created. */
            date_created?: string;
            /** @description Date on which the customer group was last modified. */
            date_modified?: string;
            /** @description Describes whether the group is for guests. There can only be one customer group for guests at a time. */
            is_group_for_guests?: boolean;
        };
        /**
         * CustomerGroupPostPutDiscountRulesOneOf0ItemsType
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf0ItemsType: "price_list";
        /** CustomerGroupPostPutDiscountRulesOneOf0Items */
        CustomerGroupPostPutDiscountRulesOneOf0Items: {
            type: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf0ItemsType"];
            /** @description If a customer group is assigned to a price list,`method` and `amount` are not shown. `type` and `price_list_id` are returned. */
            price_list_id?: number;
        };
        /**
         * CustomerGroupPostPutDiscountRules0
         * @description A single discount rule that references a price list. If you select `price_list`, it must be the only rule. No other discount rule types can be combined with a `price_list` rule.
         */
        CustomerGroupPostPutDiscountRules0: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf0Items"][];
        /**
         * CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf0Type
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf0Type: "category";
        /**
         * CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf0Method
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf0Method: "percent" | "fixed" | "price";
        /** CustomerGroupPostPutDiscountRulesOneOf1Items0 */
        CustomerGroupPostPutDiscountRulesOneOf1Items0: {
            type: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf0Type"];
            method: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf0Method"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount: string;
            /** @description The category the customer group discount is assigned to. */
            category_id: number;
        };
        /**
         * CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf1Type
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf1Type: "product";
        /**
         * CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf1Method
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf1Method: "percent" | "fixed" | "price";
        /** CustomerGroupPostPutDiscountRulesOneOf1Items1 */
        CustomerGroupPostPutDiscountRulesOneOf1Items1: {
            type: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf1Type"];
            method: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf1Method"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount: string;
            /** @description The `product_id` the customer group discount is assigned to. */
            product_id: number;
        };
        /**
         * CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf2Type
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf2Type: "all";
        /**
         * CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf2Method
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf2Method: "percent" | "fixed" | "price";
        /**
         * CustomerGroupPostPutDiscountRulesOneOf1Items2
         * @description You can only have a single `all` discount rule, but you can combine it with multiple category or product discount rules.
         */
        CustomerGroupPostPutDiscountRulesOneOf1Items2: {
            type: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf2Type"];
            method?: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1ItemsOneOf2Method"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount?: string;
        };
        /** CustomerGroupPostPutDiscountRulesOneOf1Items */
        CustomerGroupPostPutDiscountRulesOneOf1Items: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1Items0"] | components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1Items1"] | components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1Items2"];
        /**
         * CustomerGroupPostPutDiscountRules1
         * @description A collection of discount rules. You can have one or many category-level or product-level discount rules and one sitewide discount rule.
         */
        CustomerGroupPostPutDiscountRules1: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf1Items"][];
        /**
         * CustomerGroupPostPutDiscountRulesOneOf2ItemsType
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf2ItemsType: "markup";
        /**
         * CustomerGroupPostPutDiscountRulesOneOf2ItemsMethod
         * @enum {string}
         */
        CustomerGroupPostPutDiscountRulesOneOf2ItemsMethod: "percent" | "price";
        /** CustomerGroupPostPutDiscountRulesOneOf2Items */
        CustomerGroupPostPutDiscountRulesOneOf2Items: {
            type: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf2ItemsType"];
            method: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf2ItemsMethod"];
            /** @description A float that specifies the value applied to the price modified. (Float, Float as String, Integer) */
            amount: string;
        };
        /**
         * CustomerGroupPostPutDiscountRules2
         * @description A single markup rule that applies a price increase store-wide. If you select `markup`, it must be the only rule. No other discount rule types can be combined with a `markup` rule.
         */
        CustomerGroupPostPutDiscountRules2: components["schemas"]["CustomerGroupPostPutDiscountRulesOneOf2Items"][];
        /** CustomerGroupPostPutDiscountRules */
        CustomerGroupPostPutDiscountRules: components["schemas"]["CustomerGroupPostPutDiscountRules0"] | components["schemas"]["CustomerGroupPostPutDiscountRules1"] | components["schemas"]["CustomerGroupPostPutDiscountRules2"];
        /**
         * customerGroup_Post_Put
         * @description When creating a customer group category discount using the API it defaults to "products in this category and its subcategories". In the [store control panel](https://support.bigcommerce.com/s/article/Customer-Groups#pricing), this can be changed to either "products in this category only" or "products in this category and its subcategories". There are currently no settings to change this behavior with the API.
         */
        customerGroup_Post_Put: {
            /** @description Name of the group. */
            name?: string;
            /** @description Determines whether new customers are assigned to this group by default. */
            is_default?: boolean;
            category_access?: components["schemas"]["categoryAccessLevel_Full"];
            discount_rules?: components["schemas"]["CustomerGroupPostPutDiscountRules"];
            /** @description Describes whether the group is for guests. There can only be one customer group for guests at a time. */
            is_group_for_guests?: boolean;
        };
        /** ErrorBasic */
        ErrorBasic: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description The error title describing the particular error. */
            title?: string;
            type?: string;
        };
        /** ErrorRequest */
        ErrorRequest: {
            errors?: components["schemas"]["ErrorBasic"][];
        };
        /** validatePassword */
        validatePassword: {
            /** @description Will return `true` or `false`. */
            success?: boolean;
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
                /** @description Filter customers by first name. */
                first_name?: string;
                /** @description Filter customers by last name. */
                last_name?: string;
                /** @description Filter customers by company name. */
                company?: string;
                /** @description Filter customers by email address. */
                email?: string;
                /** @description Filter customers by phone number. */
                phone?: string;
                /** @description Filter customers by store credit amount. */
                store_credit?: string;
                /** @description Filter customers by customer group ID. */
                customer_group_id?: number;
                /** @description Filter results to those with an ID greater than or equal to this value. */
                min_id?: number;
                /** @description Filter results to those with an ID less than or equal to this value. */
                max_id?: number;
                /** @description Filter results to those created on or after this date. */
                min_date_created?: string;
                /** @description Filter results to those created on or before this date. */
                max_date_created?: string;
                /** @description Filter results to those modified on or after this date. */
                min_date_modified?: string;
                /** @description Filter results to those modified on or before this date. */
                max_date_modified?: string;
                /** @description Filter customers by tax exempt category code. */
                tax_exempt_category?: string;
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
                    "application/json": components["schemas"]["customer_Full"][];
                };
            };
        };
    };
    customers_createCustomer: {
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
                    /** @description This can vary depending on the action being taken to update, validate or force a password change. See [Customers V2, Update a customer (Deprecated)](/developer/api-reference/rest/admin/management/customers/v2/update-customer). */
                    _authentication?: components["schemas"]["CustomersPostRequestBodyContentApplicationJsonSchemaAuthentication"];
                    company?: string;
                    first_name?: string;
                    last_name?: string;
                    phone?: string;
                    date_modified?: string;
                    store_credit?: number;
                    registration_ip_address?: string;
                    customer_group_id?: number;
                    notes?: string;
                    tax_exempt_category?: string;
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
                    "application/json": components["schemas"]["customer_Full"];
                };
            };
        };
    };
    customers_deleteCustomers: {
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
    customers_getCustomer: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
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
                    "application/json": components["schemas"]["customer_Full"];
                };
            };
        };
    };
    customers_updateCustomer: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["customer_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["customer_Base"];
                };
            };
        };
    };
    customers_deleteCustomer: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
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
    customers_getCustomersCount: {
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
                    "application/json": components["schemas"]["count_Full"];
                };
            };
        };
    };
    customerAddresses_getCustomerAddresses: {
        parameters: {
            query?: {
                /** @description Number of pages. */
                page?: number;
                /** @description Count per page. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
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
                    "application/json": components["schemas"]["customerAddress_Full"][];
                };
            };
        };
    };
    customerAddresses_createCustomerAddress: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["customerAddress_Base"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["customerAddress_Full"];
                };
            };
        };
    };
    customerAddresses_deleteCustomerAddresses: {
        parameters: {
            query?: {
                /** @description Number of pages. */
                page?: number;
                /** @description Count per page. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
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
    customerAddresses_getCustomerAddress: {
        parameters: {
            query?: {
                /** @description Number of pages. */
                page?: number;
                /** @description Count per page. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
                /** @description ID of the customer address. */
                customer_address_id: number;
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
                    "application/json": components["schemas"]["customerAddress_Full"];
                };
            };
        };
    };
    customerAddresses_updateCustomerAddress: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
                /** @description ID of the customer address. */
                customer_address_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description ID of this customer address. Read-Only. */
                    id?: number;
                    /** @description ID of the associated customer. */
                    customer_id?: number;
                    /** @description The customer’s first name. */
                    first_name: string;
                    /** @description The customer’s last name. */
                    last_name: string;
                    /** @description The customer’s company name. */
                    company?: string;
                    /** @description The customer’s street address, line 1. */
                    street_1: string;
                    /** @description The customer’s street address, line 2. */
                    street_2?: string;
                    /** @description The customer’s city/town/suburb. */
                    city: string;
                    /** @description The customer’s state/province. Do not abbreviate the state; spell out the entire word. For example, California. (Cannot be null. As a workaround for addresses that include no state/province string, pass a space as the “state” value.) */
                    state: string;
                    /** @description The customer’s ZIP or postal code. */
                    zip: string;
                    /** @description The customer’s country. Must be the full country name. */
                    country: string;
                    /** @description 2-letter ISO Alpha-2 code for the customer’s country. Read-Only. */
                    country_iso2?: string;
                    /** @description The customer’s phone number. */
                    phone: string;
                    address_type?: components["schemas"]["CustomersCustomerIdAddressesCustomerAddressIdPutRequestBodyContentApplicationJsonSchemaAddressType"];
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
                    "application/json": components["schemas"]["customerAddress_Full"];
                };
            };
        };
    };
    customerAddresses_deletesCustomerAddress: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
                /** @description ID of the customer address. */
                customer_address_id: number;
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
    customerAddresses_getCustomerAddressesCount: {
        parameters: {
            query?: {
                /** @description Number of pages. */
                page?: number;
                /** @description Count per page. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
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
                    "application/json": components["schemas"]["count_Full"];
                };
            };
        };
    };
    customerGroups_getCustomerGroups: {
        parameters: {
            query?: {
                /** @description Number of pages. */
                page?: number;
                /** @description Count per page. */
                limit?: number;
                /** @description Filter customer groups by exact name match. */
                name?: string;
                /** @description Filter customer groups by name, using a fuzzy matching method. */
                "name:like"?: string;
                /** @description Filter by customers who sign up are added to this group by default. */
                is_default?: boolean;
                /** @description Filter customer groups by date_created. `date_created=2018-09-05T13:43:54` */
                date_created?: string;
                /** @description Filter customer groups by maximum date_created. `date_created:max=2018-09-10` */
                "date_created:max"?: string;
                /** @description Filter customer groups by date_created. `date_created:min=2018-09-05` */
                "date_created:min"?: string;
                /** @description Filter customer groups by date_modified. `date_modified=2018-09-05T13:45:03` */
                date_modified?: string;
                /** @description Filter customer groups by minimum date_modified. `date_modified:min=2019-09-04T:00:00:00` or `date_modified:min=2019-09-04` */
                "date_modified:min"?: string;
                /** @description Filter customer groups by maximum date_modified. `date_modified:max=2018-09-05T13:45:03` or `date_modified:max=2019-09-04` */
                "date_modified:max"?: string;
                /** @description Filter whether the group is for guests. There can only be one customer group for guests at a time. */
                is_group_for_guests?: boolean;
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
                    "application/json": components["schemas"]["customerGroup_Full"][];
                };
            };
        };
    };
    customerGroups_createCustomerGroup: {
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
                "application/json": components["schemas"]["customerGroup_Post_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["customerGroup_Full"];
                };
            };
        };
    };
    customerGroups_getCustomerGroup: {
        parameters: {
            query?: {
                /** @description Number of pages. */
                page?: number;
                /** @description Count per page. */
                limit?: number;
                /** @description Name of the customer groups. */
                name?: string;
                /** @description Filter items by date_created. `date_created=2018-09-05T13:43:54` */
                date_created?: string;
                /** @description Filter items by maximum date_created. `date_created:max=2018-09-10` */
                "date_created:max"?: string;
                /** @description Filter items by date_created. `date_created:min=2018-09-05` */
                "date_created:min"?: string;
                /** @description Filter items by date_modified. `date_modified=2018-09-05T13:45:03` */
                date_modified?: string;
                /** @description Filter items by minimum date_modified. `date_modified:min=2019-09-04T:00:00:00` or `date_modified:min=2019-09-04` */
                "date_modified:min"?: string;
                /** @description Filter items by maximum date_modified. `date_modified:max=2018-09-05T13:45:03` or `date_modified:max=2019-09-04` */
                "date_modified:max"?: string;
                /** @description Whether customers who sign up are added to this group by default. */
                is_default?: boolean;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the customer group. */
                customer_group_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request was successful. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["customerGroup_Full"];
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorRequest"];
                };
            };
        };
    };
    customerGroups_updateCustomerGroup: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the customer group. */
                customer_group_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["customerGroup_Post_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["customerGroup_Full"];
                };
            };
        };
    };
    customerGroups_deleteCustomerGroup: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the customer group. */
                customer_group_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No content. Request was successful but produced no response. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Bad Request. The requested resource could not be downloaded and may be invalid. Possible reasons include malformed request syntax or the file host blocking requests. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorRequest"];
                };
            };
        };
    };
    customerGroups_getCustomerGroupsCount: {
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
                    "application/json": components["schemas"]["count_Full"];
                };
            };
        };
    };
    customerPasswords_validateCustomerPassword: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description Unique numeric ID of the customer. */
                customer_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description String to run against customer password. Will return a true or false. */
                    password?: string;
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
                    "application/json": components["schemas"]["validatePassword"];
                };
            };
        };
    };
}
