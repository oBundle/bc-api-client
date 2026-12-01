// Generated from https://docs.bigcommerce.com/openapi/admin-management-carts.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/carts/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Cart Metafields
         * @description Get all cart metafields.
         */
        get: operations["batchMetafields_getCartsMetafields"];
        /**
         * Update Multiple Metafields
         * @description Create multiple metafields.
         */
        put: operations["batchMetafields_updateCartsMetafields"];
        /**
         * Create Multiple Metafields
         * @description Create multiple metafields.
         */
        post: operations["batchMetafields_createCartsMetafields"];
        /**
         * Delete Multiple Metafields
         * @description Delete all cart metafields.
         */
        delete: operations["batchMetafields_deleteCartsMetafields"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Cart
         * @description Creates a **Cart**.
         *
         *     **Required Fields**
         *
         *     |Field|Details|
         *     |-|-|
         *     |`line_item`|Specifies a line item.|
         *     |`custom_items`|Specifies a custom item. Only required if adding a custom item to the cart.|
         *     |`gift_certificates`|Specifies a gift certificate. Only required if adding a gift certificate to the cart.|
         *
         *     **Usage Notes**
         *
         *     * A **cart** `id` (UUID) is returned in the response.
         *     * A **cart** `id` is the same as a **checkout** `id`.
         *     * A cart can be created by adding an existing **catalog item** or a **custom item**.
         *     * Images are not supported for custom items. The `image_url` field is accepted but does not render on the storefront.
         *     * Carts are valid for **30 days** from the **last modification** (this includes creating the cart or editing the cart).
         *     * If a product has modifiers, use the `option_selections` array to describe the **modifier** selection(s).
         *     * The format and data type of a cart’s `option_value` are defined by the `value_data` object of a product’s [variant option value](/developer/api-reference/rest/admin/catalog/product-variant-options/values), [modifier value](/developer/api-reference/rest/admin/catalog/product-modifiers/values), or a combination of both.
         *     * Redirect URLs can only be generated from carts that were created using the **REST Management API**.
         *     * To get cart `redirect_urls` in the response, append the following query parameter to the request URL: `include=redirect_urls`. Redirect URLs point to either a shared checkout domain or a channel-specific domain, depending on the storefront configuration.
         *     * To restore a cart that was created by a shopper or through a Storefront API, first recreate the cart using the **REST Management API**.
         *     * To get cart `promotions` in the response, append the following query parameter to the request URL: `include=promotions.banners`.
         *
         *     **Overridable fields**
         *
         *     When creating a cart, you can override the following catalog values on each line item:
         *
         *     | Field | Description |
         *     |-|-|
         *     | `list_price` | Override the product's price. By default, overriding a product's `list_price` makes it ineligible for V3 product-level promotions. In **Store Settings** under **Promotions and Coupons** in the control panel, you can change this behavior to allow promotions on overridden prices. |
         *     | `name` | Override the product name. Useful for locale-specific product names. |
         *     | `option_selections.name` | Override the name of an option or modifier selection. Useful for locale-specific option labels. |
         *     | `option_selections.value` | Override the value of an option or modifier selection. Useful for locale-specific option values. |
         */
        post: operations["cartsSingle_createCart"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/{cartId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Cart
         * @description Returns a storeʼs *Cart*.
         */
        get: operations["cartsSingle_getCart"];
        /**
         * Update Cart
         * @description Updates a *Cartʼs* `customer_id`. Other cart fields in the request body are ignored.
         *
         *     **Notes**
         *
         *     Changing the *Cart* `customer_id` will remove any promotions or shipping calculations on the *Cart*. These are tied to the customer depending on cart conditions and any customer groups.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        put: operations["cartsSingle_updateCart"];
        post?: never;
        /**
         * Delete Cart
         * @description Deletes a *Cart*. Once a *Cart* has been deleted it can’t be recovered.
         */
        delete: operations["cartsSingle_deleteCart"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/{cartId}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add Cart Line Items
         * @description Adds line item to the *Cart*.
         *
         *     **Usage Notes**
         *
         *     To add a custom item use `custom_items`. Note that images are not supported for custom items; the `image_url` field is accepted but does not render on the storefront.
         *
         *     If a product has modifiers, omit the `variant_id` and instead use the `option_selections` array to describe both the **variant** and the **modifier** selections.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         *
         *     **Overridable fields**
         *
         *     When adding a line item, you can override the following catalog values:
         *
         *     | Field | Description |
         *     |-|-|
         *     | `list_price` | Override the product's price. By default, overriding a product's `list_price` makes it ineligible for V3 product-level promotions. In **Store Settings** under **Promotions and Coupons** in the control panel, you can change this behavior to allow promotions on overridden prices. |
         *     | `name` | Override the product name. Useful for locale-specific product names. |
         *     | `option_selections.name` | Override the name of an option or modifier selection. Useful for locale-specific option labels. |
         *     | `option_selections.value` | Override the value of an option or modifier selection. Useful for locale-specific option values. |
         */
        post: operations["items_addCartLineItems"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/{cartId}/items/{itemId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update Cart Line Item
         * @description Updates an existing, single line item in the *Cart*.
         *
         *     **Notes**
         *
         *     Send one of `line_item`, `custom_item`, or `gift_certificate` in the request body, matching the type of the line item you're updating. Use `line_item` for physical and digital products.
         *
         *     A `line_item` update requires `quantity` and either `product_id` or `variant_id`. You can also update the following fields:
         *
         *     * `list_price`: Overrides the item's price. By default, overriding a product's `list_price` makes it ineligible for V3 product-level promotions. In **Store Settings** under **Promotions and Coupons** in the control panel, you can change this behavior to allow promotions on overridden prices.
         *     * `name`: Overrides the item's name.
         *     * `weight` and `dimensions`: Override the item's shipping weight and dimensions.
         *     * `product_options`: Changes the item's variant and modifier selections. Send `product_id` with it; a request with only `variant_id` returns a `422` error. The line item keeps its ID. Sending a different `variant_id`, or sending `option_selections`, doesn't change the item's options.
         *     * `gift_wrapping`: Adds or replaces the item's gift wrapping. Set it to `null` to remove gift wrapping.
         *
         *     A `custom_item` update requires `sku`, `name`, `quantity`, and `list_price`. A `gift_certificate` update requires `name`, `theme`, `amount`, `quantity`, `sender`, and `recipient`.
         *
         *     Deleting all line items from the cart will invalidate the cart.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        put: operations["items_updateCartLineItem"];
        post?: never;
        /**
         * Delete Cart Line Item
         * @description Deletes a *Cart* line item.
         *
         *     **Notes**
         *
         *     Removing the last `line_item` in the *Cart* deletes the *Cart*.
         *
         *     To prevent lost updates due to concurrent requests overriding changes made by others, it is recommended to enable optimistic concurrency control by including the `version` field in the request payload. If the provided version does not match the version on the server, a conflict error will be returned, which the client can handle accordingly.
         */
        delete: operations["items_deleteCartLineItem"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/{cart_id}/metafields": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Cart Metafields
         * @description Get a cart's metafields.
         */
        get: operations["metafields_getCartMetafields"];
        put?: never;
        /**
         * Create Cart Metafield
         * @description Create a cart `Metafield`.
         *
         *     If you create an order from a Cart, you can continue referencing the Cart Metafields even if you delete the original Cart. Use the `cart_id` field on the Order to construct the Cart Metafield endpoint.
         */
        post: operations["metafields_createCartMetafield"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/{cart_id}/metafields/{metafield_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Cart Metafield
         * @description Gets a cart metafield.
         */
        get: operations["metafields_getCartMetafield"];
        /**
         * Update Cart Metafield
         * @description Update a `Metafield`, by `cart_id`.
         */
        put: operations["metafields_updateCartMetafield"];
        post?: never;
        /**
         * Delete Metafield
         * @description Deletes a `Metafield`.
         */
        delete: operations["metafields_deleteCartMetafield"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/{cartId}/redirect_urls": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Cart Redirect URL
         * @description Creates a **Cart** redirect URL for redirecting a shopper to an already created cart using the `cartId`.
         *
         *     **Usage Notes**
         *
         *     * To use redirect URLs, first create the cart using the REST Management API or GraphQL Storefront API.
         *     * Redirect URLs can also be created with **Create a Cart** requests by appending `include=redirect_urls`.
         *     * A **Carts** redirect URL is valid for 30 days and may only be used once.
         *     * Redirect URLs point to either a shared checkout domain or a channel-specific domain, depending on the storefront configuration.
         *     * Once a redirect URL has been visited, it will be invalidated and cannot be used again.
         *     * If your application requires URLs to be visited more than once, consider generating a fresh one each time you need to restore a cart, and redirecting to the URL from your own application.
         *     * To restore a cart that was created on the storefront, either by a shopper or a Storefront API, first recreate the cart using the **REST Management API**.
         *     * When redirecting the shopper, you can add a set of `query_params` to the URL. The `query_params` feature allows passing additional information to the redirect URL.
         */
        post: operations["redirects_createCartRedirectURL"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Global Cart Settings
         * @description Returns the global cart settings of a store.
         *
         *       ### OAuth scopes
         *
         *       | UI Name | Permission | Parameter |
         *       |:--------|:-----------|:----------|
         *       |Information & Settings | modify | `store_v2_information`|
         *       |Information & Settings | read-only| `store_v2_information`|
         */
        get: operations["settings_getGlobalCartSettings"];
        /**
         * Update Global Cart Settings
         * @description Update the global cart settings of a store.
         *       *Authentication*
         *       ### OAuth scopes
         *
         *       | UI Name | Permission | Parameter |
         *       |:--------|:-----------|:----------|
         *       |Information & Settings | modify | `store_v2_information`|
         *       |Information & Settings | read-only| `store_v2_information`|
         */
        put: operations["settings_updateGlobalCartSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/carts/settings/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Channel Cart Settings
         * @description Returns the per-channel overrides for the cart settings of a store.
         *
         *       ### OAuth scopes
         *
         *       | UI Name | Permission | Parameter |
         *       |:--------|:-----------|:----------|
         *       |Information & Settings | modify | `store_v2_information`|
         *       |Information & Settings | read-only| `store_v2_information`|
         */
        get: operations["settings_getChannelCartSettings"];
        /**
         * Update Channel Cart Settings
         * @description Update the per-channel overrides for the cart settings of a store.
         *
         *     ### OAuth scopes
         *
         *     | UI Name | Permission | Parameter |
         *     |:--------|:-----------|:----------|
         *     |Information & Settings | modify | `store_v2_information`|
         *     |Information & Settings | read-only| `store_v2_information`|
         */
        put: operations["settings_updateChannelCartSettings"];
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
         * CartsMetafieldsGetParametersDirection
         * @enum {string}
         */
        CartsMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * CartsMetafieldsGetParametersIncludeFieldsSchemaItems
         * @enum {string}
         */
        CartsMetafieldsGetParametersIncludeFieldsSchemaItems: "resource_id" | "key" | "value" | "namespace" | "permission_set" | "resource_type" | "description" | "owner_client_id" | "date_created" | "date_modified";
        /**
         * MetafieldBasePermissionSet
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
        MetafieldBasePermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * MetafieldBaseResourceType
         * @description The type of resource with which the metafield is associated.
         * @enum {string}
         */
        MetafieldBaseResourceType: "brand" | "product" | "variant" | "category" | "cart";
        /**
         * Metafield
         * @description Allows app partners to write custom data to various resources in the API.
         */
        Metafield: {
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
            permission_set?: components["schemas"]["MetafieldBasePermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace?: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key?: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value?: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The type of resource with which the metafield is associated. */
            resource_type?: components["schemas"]["MetafieldBaseResourceType"];
            /** @description The unique identifier for the resource with which the metafield is associated. */
            resource_id?: string;
            /** @description The unique identifier for the metafield. */
            id?: string;
            /**
             * Format: date-time
             * @description Date and time of the metafieldʼs creation.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description Date and time when the metafield was last updated.
             */
            date_modified?: string;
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
         * MetaFieldCollectionResponse_Batch
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse_Batch: {
            data?: components["schemas"]["Metafield"][];
            meta?: components["schemas"]["CollectionMeta"];
        };
        /**
         * CartsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CartsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CartsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CartsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set: components["schemas"]["CartsMetafieldsPostRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID for the cart with which the metafield is associated. */
            resource_id: string;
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
         * MetaFieldCollectionResponse_Batch_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse_Batch_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            /** @description Empty for 200 responses. */
            errors?: unknown[];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /** CreateCartsMetafieldsRequestBadRequestError */
        CreateCartsMetafieldsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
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
         * MetaFieldCollectionResponsePartialSuccess_POST_PUT
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponsePartialSuccess_POST_PUT: {
            data?: components["schemas"]["Metafield"][];
            errors?: components["schemas"]["Error"][];
            meta?: components["schemas"]["WriteCollectionPartialSuccessMeta"];
        };
        /**
         * CartsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet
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
        CartsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet: "app_only" | "read" | "write" | "read_and_sf_access" | "write_and_sf_access";
        /**
         * CartsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems
         * @description Common Metafield properties.
         */
        CartsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems: {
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
            permission_set: components["schemas"]["CartsMetafieldsPutRequestBodyContentApplicationJsonSchemaItemsPermissionSet"];
            /** @description Namespace for the metafield, for organizational purposes. */
            namespace: string;
            /** @description The name of the field, for example: `location_id`, `color`. */
            key: string;
            /** @description The value of the field, for example: `1`, `blue`. */
            value: string;
            /** @description Description for the metafields. */
            description?: string;
            /** @description The ID of metafield to update. */
            id: string;
        };
        /** UpdateCartsMetafieldsRequestBadRequestError */
        UpdateCartsMetafieldsRequestBadRequestError: {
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
        /** DeleteCartsMetafieldsRequestBadRequestError */
        DeleteCartsMetafieldsRequestBadRequestError: {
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
        /**
         * CartsPostParametersIncludeSchemaItems
         * @enum {string}
         */
        CartsPostParametersIncludeSchemaItems: "redirect_urls" | "line_items.physical_items.options" | "line_items.digital_items.options" | "line_items.physical_items.stock_position" | "line_items.digital_items.stock_position" | "promotions.banners";
        /** CartPostVariantGiftWrappingWrapDetailsItems */
        CartPostVariantGiftWrappingWrapDetailsItems: {
            /**
             * Format: double
             * @description Identifier of the gift wrapping option selected.
             */
            id?: number;
            /** @description Custom gift message. */
            message?: string;
        };
        /** CartPostVariantGiftWrapping */
        CartPostVariantGiftWrapping: {
            /** @description Boolean value that specifies whether items whether items should be wrapped together or wrapped individually. */
            wrap_together?: boolean;
            /** @description Details for the gift wrapping option selected. This can be specified for each line item. */
            wrap_details?: components["schemas"]["CartPostVariantGiftWrappingWrapDetailsItems"][];
        };
        /**
         * cart_PostVariant
         * @description Product with a variant.
         */
        cart_PostVariant: {
            /** Format: double */
            quantity?: number;
            /** Format: double */
            product_id?: number;
            /**
             * Format: double
             * @description Optional price override.
             */
            list_price?: number;
            /**
             * Format: double
             * @description Variant ID. Exists only in Catalog V3.
             */
            variant_id?: number;
            /** @description Optionally, provide a value to override the product name. */
            name?: string;
            gift_wrapping?: components["schemas"]["CartPostVariantGiftWrapping"];
        };
        /** CartPostModifierOptionSelectionsItems */
        CartPostModifierOptionSelectionsItems: {
            option_id?: number;
            option_value?: number;
            /** @description Override for the selected option or modifier name. */
            name?: string;
            /** @description Override for the selected option value. */
            value?: string;
            nameId?: number;
            valueId?: number;
        };
        /**
         * cart_PostModifier
         * @description Product with a modifier.
         */
        cart_PostModifier: {
            /** Format: double */
            quantity: number;
            /** Format: double */
            product_id: number;
            /**
             * Format: double
             * @description Optional price override.
             */
            list_price?: number;
            /** @description Optionally, provide a value to override the product name. */
            name?: string;
            /** @description Needed for Catalog V2. */
            option_selections?: components["schemas"]["CartPostModifierOptionSelectionsItems"][];
        };
        /** CartCreatePostDataLineItemsItems */
        CartCreatePostDataLineItemsItems: components["schemas"]["cart_PostVariant"] | components["schemas"]["cart_PostModifier"];
        /** CartPostCustomItemItems */
        CartPostCustomItemItems: {
            sku: string;
            name: string;
            /** Format: double */
            quantity: number;
            /** Format: double */
            list_price: number;
            /**
             * Format: uri
             * @description Not supported for custom items. Although the API accepts this field, the image does not display on the storefront.
             */
            image_url?: string;
        };
        /** cart_PostCustomItem */
        cart_PostCustomItem: components["schemas"]["CartPostCustomItemItems"][];
        /**
         * CartCreatePostDataGiftCertificatesItemsTheme
         * @description The theme of the gift certificate.
         * @enum {string}
         */
        CartCreatePostDataGiftCertificatesItemsTheme: "Birthday" | "Boy" | "Celebration" | "Christmas" | "General" | "Girl";
        /** CartCreatePostDataGiftCertificatesItemsSender */
        CartCreatePostDataGiftCertificatesItemsSender: {
            name?: string;
            email?: string;
        };
        /** CartCreatePostDataGiftCertificatesItemsRecipient */
        CartCreatePostDataGiftCertificatesItemsRecipient: {
            name?: string;
            email?: string;
        };
        /** CartCreatePostDataGiftCertificatesItems */
        CartCreatePostDataGiftCertificatesItems: {
            /** @description Given name for the gift certificate line item. */
            name: string;
            /** @description The theme of the gift certificate. */
            theme: components["schemas"]["CartCreatePostDataGiftCertificatesItemsTheme"];
            /** Format: double */
            amount: number;
            quantity: number;
            sender: components["schemas"]["CartCreatePostDataGiftCertificatesItemsSender"];
            recipient: components["schemas"]["CartCreatePostDataGiftCertificatesItemsRecipient"];
            /** @description Message shown to recipient, as provided by sender. */
            message?: string;
        };
        /** CartCreatePostDataCurrency */
        CartCreatePostDataCurrency: {
            /**
             * Format: ISO-4217
             * @description The [transactional currency](/developer/api-reference/rest/admin/management/currencies#definitions) code for the cart, formatted as an [ISO-4217](https://www.iso.org/iso-4217-currency-codes.html) string. This field is optional; if omitted, the cart uses the store's default currency. The currency must be enabled for the store and be a transactional currency. Passing a code that is not enabled or does not exist returns a `400` error (`Currency not found`), and passing a non-transactional display currency returns a `400` error (`Currency must be transactional`). A code that is not a valid ISO-4217 string returns a `422` error.
             */
            code?: string;
        };
        /** CartCreatePostData */
        CartCreatePostData: {
            customer_id?: number;
            line_items?: components["schemas"]["CartCreatePostDataLineItemsItems"][];
            custom_items?: components["schemas"]["cart_PostCustomItem"];
            gift_certificates?: components["schemas"]["CartCreatePostDataGiftCertificatesItems"][];
            /** @description The Channel ID. If no channel is specified, defaults to 1. */
            channel_id?: number;
            currency?: components["schemas"]["CartCreatePostDataCurrency"];
            /**
             * Format: ISO-639
             * @description The locale of the cart. Accepts strings of format `xx` or `xx-YY`. Uses the [ISO-639 standard](https://www.iso.org/iso-639-language-codes.html) format.
             */
            locale?: string;
        };
        /**
         * CartFullCurrency
         * @description The currency. This is the same for both the cart and its subsequent checkout.
         */
        CartFullCurrency: {
            /**
             * Format: ISO-4217
             * @description The [transactional currency](/developer/api-reference/rest/admin/management/currencies#definitions) code for the cart, formatted as an [ISO-4217](https://www.iso.org/iso-4217-currency-codes.html) string.
             */
            code?: string;
        };
        /**
         * AppliedCouponCouponType
         * @description Key name to identify the type of coupon.
         *
         *     type 0: per_item_discount
         *     type 1: percentage_discount
         *     type 2: per_total_discount
         *     type 3: shipping_discount
         *     type 4: free_shipping
         *     type 5: promotion
         * @enum {string}
         */
        AppliedCouponCouponType: "0" | "1" | "2" | "3" | "4" | "5";
        /**
         * AppliedCoupon
         * @description |Type `int`|Type Name|
         *     |-|-|
         *     |`0`|`per_item_discount`|
         *     |`1`|`percentage_discount`|
         *     |`2`|`per_total_discount`|
         *     |`3`|`shipping_discount`|
         *     |`4`|`free_shipping`|
         *     |`5`|`promotion`|
         */
        AppliedCoupon: {
            /** @description The coupon code. */
            code: string;
            /** @description The coupon ID. (read-only) */
            id?: string;
            /**
             * @description Key name to identify the type of coupon.
             *
             *     type 0: per_item_discount
             *     type 1: percentage_discount
             *     type 2: per_total_discount
             *     type 3: shipping_discount
             *     type 4: free_shipping
             *     type 5: promotion
             */
            coupon_type?: components["schemas"]["AppliedCouponCouponType"];
            /**
             * Format: double
             * @description The discounted amount applied within a given context.
             */
            discounted_amount?: number;
            /** @description Display name of the coupon. */
            display_name?: string;
        };
        /**
         * CartFullDiscountsItems
         * @description Example as part of a cart response:
         *
         *     ```
         *       "discounts": [
         *         {
         *           "id": 2,
         *           "discounted_amount": 2
         *         },
         *         {
         *           "id": "coupon",
         *           "discounted_amount": 0.42
         *         }
         *       ]
         *     ```
         */
        CartFullDiscountsItems: {
            /** @description ID of the applied discount. */
            id?: string;
            /**
             * Format: double
             * @description The discounted amount.
             */
            discounted_amount?: number;
        };
        /** ItemPhysicalGetDiscountsItemsId */
        ItemPhysicalGetDiscountsItemsId: string | number;
        /**
         * ItemPhysicalGetDiscountsItems
         * @description Example as part of a cart response:
         *
         *     ```
         *       "discounts": [
         *         {
         *           "id": 2,
         *           "discounted_amount": 2
         *         },
         *         {
         *           "id": "coupon",
         *           "discounted_amount": 0.42
         *         }
         *       ]
         *     ```
         */
        ItemPhysicalGetDiscountsItems: {
            id?: components["schemas"]["ItemPhysicalGetDiscountsItemsId"];
            /**
             * Format: double
             * @description The discounted amount.
             */
            discounted_amount?: number;
        };
        /**
         * ItemPhysicalGetCouponsOneOf1ItemsDiscountType
         * @description The discount type.
         *     - type 0: per_item_discount
         *     - type 1: percentage_discount
         *     - type 2: per_total_discount
         *     - type 3: shipping_discount
         *     - type 4: free_shipping
         * @enum {string}
         */
        ItemPhysicalGetCouponsOneOf1ItemsDiscountType: "0" | "1" | "2" | "3" | "4";
        /** ItemPhysicalGetCouponsOneOf1Items */
        ItemPhysicalGetCouponsOneOf1Items: {
            /** @description ID of the coupon. */
            id?: number;
            /** @description The coupon code. Required in a /POST request. */
            code: string;
            /** @description Name given to the coupon in the control panel. */
            name?: string;
            /**
             * @description The discount type.
             *     - type 0: per_item_discount
             *     - type 1: percentage_discount
             *     - type 2: per_total_discount
             *     - type 3: shipping_discount
             *     - type 4: free_shipping
             */
            discountType?: components["schemas"]["ItemPhysicalGetCouponsOneOf1ItemsDiscountType"];
            /** @description The amount of the discount based on the coupon. For example, 3 percent off will show a 3. */
            discountAmount?: number;
            /** @description Returns 0 if no expiration date has been set. */
            expiresDate?: number;
            /**
             * Format: double
             * @description The total amount of all discounts applied to the cart.
             */
            totalDiscount?: number;
        };
        /** ItemPhysicalGetCoupons1 */
        ItemPhysicalGetCoupons1: components["schemas"]["ItemPhysicalGetCouponsOneOf1Items"][];
        /** ItemPhysicalGetCoupons */
        ItemPhysicalGetCoupons: number | components["schemas"]["ItemPhysicalGetCoupons1"];
        /**
         * ItemPhysicalGetGiftWrapping
         * @description The gift wrapping details for this item. Returned only when the item has gift wrapping.
         */
        ItemPhysicalGetGiftWrapping: {
            name?: string;
            message?: string;
            amount?: number;
        };
        /**
         * ItemPhysicalGetStockPosition
         * @description Backorder and stock availability details for this line item. Only returned when explicitly requested via `include=line_items.physical_items.stock_position` (or the `digital_items` equivalent) — not included by default.
         */
        ItemPhysicalGetStockPosition: {
            /** @description Number of units currently in stock and available to fulfill this line item without backordering. */
            quantity_on_hand?: number;
            /** @description Number of units from this line item that are fulfilled via backorder. */
            quantity_backordered?: number;
            /** @description Number of units from this line item that are out of stock and unavailable for backorder. */
            quantity_out_of_stock?: number;
            /** @description Backorder messaging shown to the customer for this line item. `null` if no backorder message applies. */
            backorder_message?: string | null;
        };
        /** ItemPhysicalGet */
        ItemPhysicalGet: {
            /** @description The line-item ID. */
            id?: string;
            /** @description Bundled items will have the ID of their parent item. */
            parent_id?: string;
            /**
             * Format: double
             * @description The ID of the variant. Required in the /PUT or /POST request if the product has variants.
             */
            variant_id: number;
            /**
             * Format: double
             * @description The ID of the product. Required in a /POST request.
             */
            product_id: number;
            /** @description For a bundled item added via a B2B quote, the ID of the quote-item attribute that added it. Null otherwise. */
            added_by_attribute_id?: string | null;
            /** @description SKU of the variant. */
            sku?: string;
            /** @description The item’s product name. */
            name?: string;
            /**
             * Format: uri
             * @description The product URL.
             */
            url?: string;
            /**
             * Format: double
             * @description Quantity of this item in the cart.
             */
            quantity: number;
            /** @description Boolean value that specifies whether the item is taxable. */
            taxable?: boolean;
            /**
             * Format: uri
             * @description Image of the product or variant.
             */
            image_url?: string;
            discounts?: components["schemas"]["ItemPhysicalGetDiscountsItems"][];
            coupons?: components["schemas"]["ItemPhysicalGetCoupons"];
            /**
             * Format: double
             * @description The total value of all discounts applied to this item. This includes coupons and cart-level discounts.
             */
            discount_amount?: number;
            /**
             * Format: double
             * @description The total value of all coupons applied to this item.
             */
            coupon_amount?: number;
            /**
             * Format: double
             * @description An item’s original price is the same as the product default price in the admin panel.
             */
            original_price?: number;
            /**
             * Format: double
             * @description The net item price before discounts and coupons are applied. BigCommerce derives an item’s list price from the product default price or, if applicable, the sale price configured in the admin panel. To enable v3 promotions at the product level, you must update the [promotion](https://support.bigcommerce.com/s/article/Store-Settings?language=en_US#promotion) settings in the control panel.
             */
            list_price?: number;
            /**
             * Format: double
             * @description Price of the item after all discounts are applied. (The final price before tax calculation.)
             */
            sale_price?: number;
            /**
             * Format: double
             * @description List price of the item multiplied by the quantity.
             */
            extended_list_price?: number;
            /**
             * Format: double
             * @description Sale price of the item multiplied by the quantity.
             */
            extended_sale_price?: number;
            /** @description Whether or not a physical product requires shipping. */
            is_require_shipping?: boolean;
            /** @description Whether or not you can change or remove the item from the cart. Items that are immutable include those added automatically by promotions. */
            is_mutable?: boolean;
            /** @description Whether or not a promotion added an additional item. */
            added_by_promotion?: boolean;
            /** @description Whether or not the item's price was overridden with a custom value using the `list_price` field. */
            is_custom_price?: boolean;
            /** @description The gift wrapping details for this item. Returned only when the item has gift wrapping. */
            giftWrapping?: components["schemas"]["ItemPhysicalGetGiftWrapping"];
            /** @description Backorder and stock availability details for this line item. Only returned when explicitly requested via `include=line_items.physical_items.stock_position` (or the `digital_items` equivalent) — not included by default. */
            stock_position?: components["schemas"]["ItemPhysicalGetStockPosition"];
        };
        /** ItemDigitalGetDiscountsItemsId */
        ItemDigitalGetDiscountsItemsId: string | number;
        /**
         * ItemDigitalGetDiscountsItems
         * @description Example as part of a cart response:
         *
         *     ```
         *       "discounts": [
         *         {
         *           "id": 2,
         *           "discounted_amount": 2
         *         },
         *         {
         *           "id": "coupon",
         *           "discounted_amount": 0.42
         *         }
         *       ]
         *     ```
         */
        ItemDigitalGetDiscountsItems: {
            id?: components["schemas"]["ItemDigitalGetDiscountsItemsId"];
            /**
             * Format: double
             * @description The discounted amount.
             */
            discounted_amount?: number;
        };
        /**
         * ItemDigitalGetCouponsOneOf1ItemsDiscountType
         * @description The discount type.
         *     - type 0: per_item_discount
         *     - type 1: percentage_discount
         *     - type 2: per_total_discount
         *     - type 3: shipping_discount
         *     - type 4: free_shipping
         * @enum {string}
         */
        ItemDigitalGetCouponsOneOf1ItemsDiscountType: "0" | "1" | "2" | "3" | "4";
        /** ItemDigitalGetCouponsOneOf1Items */
        ItemDigitalGetCouponsOneOf1Items: {
            /** @description ID of the coupon. */
            id?: number;
            /** @description The coupon code. Required in a /POST request. */
            code: string;
            /** @description Name given to the coupon in the control panel. */
            name?: string;
            /**
             * @description The discount type.
             *     - type 0: per_item_discount
             *     - type 1: percentage_discount
             *     - type 2: per_total_discount
             *     - type 3: shipping_discount
             *     - type 4: free_shipping
             */
            discountType?: components["schemas"]["ItemDigitalGetCouponsOneOf1ItemsDiscountType"];
            /** @description The amount of the discount based on the coupon. For example, 3 percent off will show a 3. */
            discountAmount?: number;
            /** @description Returns 0 if no expiration date has been set. */
            expiresDate?: number;
            /**
             * Format: double
             * @description The total amount of all discounts applied to the cart.
             */
            totalDiscount?: number;
        };
        /** ItemDigitalGetCoupons1 */
        ItemDigitalGetCoupons1: components["schemas"]["ItemDigitalGetCouponsOneOf1Items"][];
        /** ItemDigitalGetCoupons */
        ItemDigitalGetCoupons: number | components["schemas"]["ItemDigitalGetCoupons1"];
        /** ItemDigitalGet */
        ItemDigitalGet: {
            /** @description The line-item ID. */
            id?: string;
            /** @description Bundled items will have the ID of their parent item. */
            parent_id?: string;
            /**
             * Format: double
             * @description The ID of the variant. Required in the /PUT or /POST request if the product has variants.
             */
            variant_id?: number;
            /**
             * Format: double
             * @description The ID of the product. Required in a /POST request.
             */
            product_id?: number;
            /** @description For a bundled item added via a B2B quote, the ID of the quote-item attribute that added it. Null otherwise. */
            added_by_attribute_id?: string | null;
            /** @description SKU of the variant. */
            sku?: string;
            /** @description The item’s product name. */
            name?: string;
            /**
             * Format: uri
             * @description The product URL.
             */
            url?: string;
            /**
             * Format: double
             * @description Quantity of this item in the cart.
             */
            quantity?: number;
            /** @description Boolean value that specifies whether the item is taxable. */
            taxable?: boolean;
            /**
             * Format: uri
             * @description Image of the product or variant.
             */
            image_url?: string;
            discounts?: components["schemas"]["ItemDigitalGetDiscountsItems"][];
            coupons?: components["schemas"]["ItemDigitalGetCoupons"];
            /**
             * Format: double
             * @description The total value of all discounts applied to this item. This includes coupons and cart-level discounts.
             */
            discount_amount?: number;
            /**
             * Format: double
             * @description The total value of all coupons applied to this item.
             */
            coupon_amount?: number;
            /**
             * Format: double
             * @description An item’s original price is the same as the product default price in the admin panel.
             */
            original_price?: number;
            /**
             * Format: double
             * @description The net item price before discounts and coupons. BigCommerce derives an item’s list price from the product default price or, if applicable, the sale price configured in the admin panel.
             */
            list_price?: number;
            /**
             * Format: double
             * @description Item’s price after all discounts are applied. (The final price before tax calculation.)
             */
            sale_price?: number;
            /**
             * Format: double
             * @description List price of the item multiplied by the quantity.
             */
            extended_list_price?: number;
            /**
             * Format: double
             * @description Sale price of the item multiplied by the quantity.
             */
            extended_sale_price?: number;
            /** @description Whether or not a physical product requires shipping. */
            is_require_shipping?: boolean;
            /** @description Whether or not you can change or remove the item from the cart. Items that are immutable include those added automatically by promotions. */
            is_mutable?: boolean;
            /** @description Whether or not a promotion added an additional item. */
            added_by_promotion?: boolean;
            /** @description Whether or not the item's price was overridden with a custom value using the `list_price` field. */
            is_custom_price?: boolean;
            /** @description URLs to download all product files. */
            download_file_urls?: string[];
            /**
             * Format: url
             * @description The URL for the combined downloads page.
             */
            download_page_url?: string;
            /** @description Specifies the combined download size of all files in human-readable style; for example, `30MB`. */
            download_size?: string;
        };
        /** ItemGiftCertificateGetSender */
        ItemGiftCertificateGetSender: {
            name?: string;
            email?: string;
        };
        /** ItemGiftCertificateGetRecipient */
        ItemGiftCertificateGetRecipient: {
            name?: string;
            email?: string;
        };
        /** ItemGiftCertificateGet */
        ItemGiftCertificateGet: {
            id?: string;
            /** @description Name provided for the gift certificate that will appear in the control panel. */
            name?: string;
            /** @description The theme of the gift certificate. The following options are available:`Birthday`, `Boy`, `Celebration`, `Christmas`, `General`, and `Girl`. */
            theme?: string;
            /**
             * Format: double
             * @description Value must be between 1.00 and 1,000.00 in the store’s default currency.
             */
            amount?: number;
            taxable?: boolean;
            sender?: components["schemas"]["ItemGiftCertificateGetSender"];
            recipient?: components["schemas"]["ItemGiftCertificateGetRecipient"];
            /** @description The message included in the gift certificate is limited to 200 characters. */
            message?: string;
        };
        /**
         * ItemCustomGet
         * @description Add a custom item to the shopperʼs cart.
         *
         *     * Custom items are not added to the catalog.
         *     * The price should be set to match the store settings for taxes.
         *     * Images are not supported for custom items. The `image_url` field is not rendered on the storefront.
         */
        ItemCustomGet: {
            /** @description ID of the custom item. */
            id?: string;
            /** @description SKU of the custom item. */
            sku?: string;
            /** @description Name of the item. */
            name?: string;
            quantity?: string;
            /** @description Specifies the price of the item. This value can include or exclude tax, depending on the store setup. */
            list_price?: string;
            /**
             * Format: double
             * @description List price of the item multiplied by the quantity.
             */
            extended_list_price?: number;
            /**
             * Format: uri
             * @description Not rendered on the storefront. Although the API accepts and returns this field for custom items, the image does not display in the cart or at checkout.
             */
            image_url?: string;
        };
        /**
         * LineItemsGet
         * @description `GET`
         */
        LineItemsGet: {
            physical_items?: components["schemas"]["ItemPhysicalGet"][];
            digital_items?: components["schemas"]["ItemDigitalGet"][];
            gift_certificates?: components["schemas"]["ItemGiftCertificateGet"][];
            custom_items?: components["schemas"]["ItemCustomGet"][];
        };
        /** CartFullPromotionsBanners */
        CartFullPromotionsBanners: {
            /** @description ID of the promotion. */
            id?: string;
            /** @description Type of the banner. */
            type?: string;
            /** @description An array of the locations where the banner will display. */
            page?: string[];
            /** @description Text of the banner. */
            text?: string;
        };
        /**
         * CartFullPromotions
         * @description This is available only when "include=promotions.banners" is presented in the URL.
         */
        CartFullPromotions: {
            banners?: components["schemas"]["CartFullPromotionsBanners"];
        };
        /**
         * Cart_Full
         * @description A cart contains a collection of items, prices, discounts, etc. It does not contain customer-related data.
         */
        Cart_Full: {
            /**
             * Format: UUID
             * @description Cart ID, provided after creating a cart with a POST request.
             */
            id?: string;
            /** @description ID of the customer to which the cart belongs. */
            customer_id?: number;
            /** @description The channel ID. If no channel is specified, defaults to 1. */
            channel_id?: number;
            /** @description The cart’s email. This is the same email that is used in the billing address. */
            email?: string;
            /** @description The currency. This is the same for both the cart and its subsequent checkout. */
            currency?: components["schemas"]["CartFullCurrency"];
            tax_included?: boolean;
            /**
             * Format: double
             * @description Sum of cart line-item amounts before cart-level discounts, coupons, or taxes.
             */
            base_amount?: number;
            /**
             * Format: double
             * @description Order-based discounted amount only - Excludes coupon discounts and product-based discounts.
             */
            discount_amount?: number;
            /**
             * Format: double
             * @description The entered value represents the order level manual discount.
             */
            manual_discount_amount?: number;
            /**
             * Format: double
             * @description Sum of cart line-item amounts minus cart-level discounts and coupons. This amount includes taxes (where applicable).
             */
            cart_amount?: number;
            coupons?: components["schemas"]["AppliedCoupon"][];
            discounts?: components["schemas"]["CartFullDiscountsItems"][];
            line_items?: components["schemas"]["LineItemsGet"];
            /**
             * Format: ISO-8601
             * @description Time when the cart was created.
             */
            created_time?: string;
            /**
             * Format: ISO-8601
             * @description Time when the cart was last updated.
             */
            updated_time?: string;
            /**
             * Format: ISO-639
             * @description Locale of the cart. Accepts strings of format `xx` or `xx-YY`. Uses the [ISO-639 standard](https://www.iso.org/iso-639-language-codes.html) format.
             */
            locale?: string;
            /** @description This is available only when "include=promotions.banners" is presented in the URL. */
            promotions?: components["schemas"]["CartFullPromotions"];
            /** @description The current version of the cart increments with each successful update. You can use it to enable optimistic concurrency control for subsequent updates. */
            version?: number;
        };
        /**
         * metaCollection_open
         * @description Response metadata.
         */
        metaCollection_open: Record<string, unknown>;
        /** Carts (Single)_createCart_Response_201 */
        Carts__Single__createCart_Response_201: {
            data?: components["schemas"]["Cart_Full"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /**
         * CartsCartIdGetParametersIncludeSchemaItems
         * @enum {string}
         */
        CartsCartIdGetParametersIncludeSchemaItems: "redirect_urls" | "line_items.physical_items.options" | "line_items.digital_items.options" | "line_items.physical_items.stock_position" | "line_items.digital_items.stock_position" | "promotions.banners";
        /** Carts (Single)_getCart_Response_200 */
        Carts__Single__getCart_Response_200: {
            data?: components["schemas"]["Cart_Full"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /**
         * CartsCartIdPutParametersIncludeSchemaItems
         * @enum {string}
         */
        CartsCartIdPutParametersIncludeSchemaItems: "redirect_urls" | "line_items.physical_items.options" | "line_items.digital_items.options" | "line_items.physical_items.stock_position" | "line_items.digital_items.stock_position" | "promotions.banners";
        /** CartUpdatePutRequestData */
        CartUpdatePutRequestData: {
            /** @description ID of the customer to assign the cart to. Pass `0` to convert the cart to a guest cart. */
            customer_id: number;
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Carts (Single)_updateCart_Response_200 */
        Carts__Single__updateCart_Response_200: {
            data?: components["schemas"]["Cart_Full"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** ErrorResponseErrors */
        ErrorResponseErrors: Record<string, unknown>;
        /** ErrorResponse */
        ErrorResponse: {
            status?: number;
            title?: string;
            type?: string;
            instance?: string;
            errors?: components["schemas"]["ErrorResponseErrors"];
        };
        /**
         * CartsCartIdItemsPostParametersIncludeSchemaItems
         * @enum {string}
         */
        CartsCartIdItemsPostParametersIncludeSchemaItems: "redirect_urls" | "line_items.physical_items.options" | "line_items.digital_items.options" | "line_items.physical_items.stock_position" | "line_items.digital_items.stock_position" | "promotions.banners";
        /** CartLineItemUpdatePostLineItems0 */
        CartLineItemUpdatePostLineItems0: components["schemas"]["cart_PostVariant"][];
        /** CartLineItemUpdatePostLineItems1 */
        CartLineItemUpdatePostLineItems1: components["schemas"]["cart_PostModifier"][];
        /** CartLineItemUpdatePostLineItems */
        CartLineItemUpdatePostLineItems: components["schemas"]["CartLineItemUpdatePostLineItems0"] | components["schemas"]["CartLineItemUpdatePostLineItems1"];
        /**
         * CartLineItemUpdatePostGiftCertificatesItemsTheme
         * @description The theme of the gift certificate.
         * @enum {string}
         */
        CartLineItemUpdatePostGiftCertificatesItemsTheme: "Birthday" | "Boy" | "Celebration" | "Christmas" | "General" | "Girl";
        /** CartLineItemUpdatePostGiftCertificatesItemsSender */
        CartLineItemUpdatePostGiftCertificatesItemsSender: {
            name?: string;
            email?: string;
        };
        /** CartLineItemUpdatePostGiftCertificatesItemsRecipient */
        CartLineItemUpdatePostGiftCertificatesItemsRecipient: {
            name?: string;
            email?: string;
        };
        /** CartLineItemUpdatePostGiftCertificatesItems */
        CartLineItemUpdatePostGiftCertificatesItems: {
            /** @description Given name for gift certificate line item. */
            name: string;
            /** @description The theme of the gift certificate. */
            theme: components["schemas"]["CartLineItemUpdatePostGiftCertificatesItemsTheme"];
            /** Format: double */
            amount: number;
            quantity: number;
            sender: components["schemas"]["CartLineItemUpdatePostGiftCertificatesItemsSender"];
            recipient: components["schemas"]["CartLineItemUpdatePostGiftCertificatesItemsRecipient"];
            /** @description Message shown to recipient, as provided by sender. */
            message?: string;
        };
        /** Cart_Line_Item_Update_Post */
        Cart_Line_Item_Update_Post: {
            line_items?: components["schemas"]["CartLineItemUpdatePostLineItems"];
            gift_certificates?: components["schemas"]["CartLineItemUpdatePostGiftCertificatesItems"][];
            custom_items?: components["schemas"]["cart_PostCustomItem"];
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Items_addCartLineItems_Response_201 */
        Items_addCartLineItems_Response_201: {
            data?: components["schemas"]["Cart_Full"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /**
         * CartsCartIdItemsItemIdPutParametersIncludeSchemaItems
         * @enum {string}
         */
        CartsCartIdItemsItemIdPutParametersIncludeSchemaItems: "redirect_urls" | "line_items.physical_items.options" | "line_items.digital_items.options" | "line_items.physical_items.stock_position" | "line_items.digital_items.stock_position" | "promotions.banners";
        /**
         * CartLineItemUpdatePutLineItemDimensions
         * @description Overrides the item's shipping dimensions. Send all three values.
         */
        CartLineItemUpdatePutLineItemDimensions: {
            /** Format: double */
            width: number;
            /** Format: double */
            height: number;
            /** Format: double */
            depth: number;
        };
        /**
         * CartLineItemUpdatePutLineItemProductOptionsItemsOptionValue
         * @description The option value ID, or the text for a text modifier.
         */
        CartLineItemUpdatePutLineItemProductOptionsItemsOptionValue: number | string;
        /** CartLineItemUpdatePutLineItemProductOptionsItems */
        CartLineItemUpdatePutLineItemProductOptionsItems: {
            /** @description The option or modifier ID. */
            option_id: number;
            /** @description The option value ID, or the text for a text modifier. */
            option_value: components["schemas"]["CartLineItemUpdatePutLineItemProductOptionsItemsOptionValue"];
            /** @description Override for the selected option or modifier name. */
            name?: string;
            /** @description Override for the selected option value. */
            value?: string;
        };
        /** CartLineItemUpdatePutLineItemGiftWrappingWrapDetailsItems */
        CartLineItemUpdatePutLineItemGiftWrappingWrapDetailsItems: {
            /** @description The gift wrapping option ID. */
            id: number;
            /** @description Custom gift message. */
            message?: string;
        };
        /**
         * CartLineItemUpdatePutLineItemGiftWrapping
         * @description Adds or replaces the item's gift wrapping. Set to `null` to remove gift wrapping.
         */
        CartLineItemUpdatePutLineItemGiftWrapping: {
            /** @description Whether to wrap all units of the item together (`true`) or each unit individually (`false`). */
            wrap_together: boolean;
            /** @description Gift wrapping selections. When `wrap_together` is `false`, send one entry per unit. */
            wrap_details: components["schemas"]["CartLineItemUpdatePutLineItemGiftWrappingWrapDetailsItems"][];
        };
        /**
         * CartLineItemUpdatePutLineItem
         * @description Updates a physical or digital product line item. Send `product_id`, `variant_id`, or both.
         */
        CartLineItemUpdatePutLineItem: {
            /**
             * Format: double
             * @description The item quantity. Must be greater than 0.
             */
            quantity: number;
            /**
             * Format: double
             * @description The product ID. Required when you send `product_options`.
             */
            product_id?: number;
            /**
             * Format: double
             * @description The variant ID. Doesn't change the item's variant. To change variant or modifier selections, use `product_options`.
             */
            variant_id?: number;
            /**
             * Format: double
             * @description Overrides the item's price.
             */
            list_price?: number;
            /** @description Overrides the item's name. */
            name?: string;
            /**
             * Format: double
             * @description Overrides the item's shipping weight.
             */
            weight?: number;
            /** @description Overrides the item's shipping dimensions. Send all three values. */
            dimensions?: components["schemas"]["CartLineItemUpdatePutLineItemDimensions"];
            /** @description Variant option and modifier selections to apply to the item. Requires `product_id`. The line item keeps its ID. */
            product_options?: components["schemas"]["CartLineItemUpdatePutLineItemProductOptionsItems"][];
            /** @description Adds or replaces the item's gift wrapping. Set to `null` to remove gift wrapping. */
            gift_wrapping?: components["schemas"]["CartLineItemUpdatePutLineItemGiftWrapping"] | null;
        };
        /**
         * CartLineItemUpdatePutCustomItem
         * @description Updates a custom item.
         */
        CartLineItemUpdatePutCustomItem: {
            sku: string;
            name: string;
            /**
             * Format: double
             * @description Must be greater than 0.
             */
            quantity: number;
            /**
             * Format: double
             * @description Must be greater than 0.
             */
            list_price: number;
        };
        /**
         * CartLineItemUpdatePutGiftCertificateTheme
         * @description The theme of the gift certificate.
         * @enum {string}
         */
        CartLineItemUpdatePutGiftCertificateTheme: "Birthday" | "Boy" | "Celebration" | "Christmas" | "General" | "Girl";
        /** CartLineItemUpdatePutGiftCertificateSender */
        CartLineItemUpdatePutGiftCertificateSender: {
            name?: string;
            email?: string;
        };
        /** CartLineItemUpdatePutGiftCertificateRecipient */
        CartLineItemUpdatePutGiftCertificateRecipient: {
            name?: string;
            email?: string;
        };
        /**
         * CartLineItemUpdatePutGiftCertificate
         * @description Updates a gift certificate.
         */
        CartLineItemUpdatePutGiftCertificate: {
            /** @description Given name for a gift certificate line item. */
            name: string;
            /** @description The theme of the gift certificate. */
            theme: components["schemas"]["CartLineItemUpdatePutGiftCertificateTheme"];
            /** Format: double */
            amount: number;
            quantity: number;
            sender: components["schemas"]["CartLineItemUpdatePutGiftCertificateSender"];
            recipient: components["schemas"]["CartLineItemUpdatePutGiftCertificateRecipient"];
            /** @description Message shown to recipient, as provided by sender. */
            message?: string;
        };
        /**
         * Cart_Line_Item_Update_Put
         * @description Include one of `line_item`, `custom_item`, or `gift_certificate`, matching the type of the line item you're updating.
         */
        Cart_Line_Item_Update_Put: {
            /** @description Updates a physical or digital product line item. Send `product_id`, `variant_id`, or both. */
            line_item?: components["schemas"]["CartLineItemUpdatePutLineItem"];
            /** @description Updates a custom item. */
            custom_item?: components["schemas"]["CartLineItemUpdatePutCustomItem"];
            /** @description Updates a gift certificate. */
            gift_certificate?: components["schemas"]["CartLineItemUpdatePutGiftCertificate"];
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /** Items_updateCartLineItem_Response_200 */
        Items_updateCartLineItem_Response_200: {
            data?: components["schemas"]["Cart_Full"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /**
         * CartsCartIdItemsItemIdDeleteParametersIncludeSchemaItems
         * @enum {string}
         */
        CartsCartIdItemsItemIdDeleteParametersIncludeSchemaItems: "redirect_urls" | "line_items.physical_items.options" | "line_items.digital_items.options" | "line_items.physical_items.stock_position" | "line_items.digital_items.stock_position" | "promotions.banners";
        /** CartLineItemDelete */
        CartLineItemDelete: {
            /** @description The cart version that you expect to apply the updates. If the provided version doesn't match the current cart version, you will receive a conflict error. This field is optional; if not provided, optimistic concurrency control will not apply. */
            version?: number;
        };
        /**
         * CartsCartIdMetafieldsGetParametersDirection
         * @enum {string}
         */
        CartsCartIdMetafieldsGetParametersDirection: "asc" | "desc";
        /**
         * MetafieldResponse
         * @description Response payload for the BigCommerce API.
         */
        MetafieldResponse: {
            data?: components["schemas"]["Metafield"];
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
         * MetaFieldCollectionResponse
         * @description Response payload for the BigCommerce API.
         */
        MetaFieldCollectionResponse: {
            data?: components["schemas"]["Metafield"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /** CreateCartMetafieldRequestBadRequestError */
        CreateCartMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * CartsCartIdMetafieldsMetafieldIdGetParametersDirection
         * @enum {string}
         */
        CartsCartIdMetafieldsMetafieldIdGetParametersDirection: "asc" | "desc";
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
        /** UpdateCartMetafieldRequestBadRequestError */
        UpdateCartMetafieldRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /** RedirectUrlsPostQueryParams */
        RedirectUrlsPostQueryParams: {
            key?: string;
            value?: string;
        };
        /** Redirect_urls_Post */
        Redirect_urls_Post: {
            query_params?: components["schemas"]["RedirectUrlsPostQueryParams"];
        };
        /** CartsCartIdRedirectUrlsPostResponsesContentApplicationJsonSchemaData */
        CartsCartIdRedirectUrlsPostResponsesContentApplicationJsonSchemaData: {
            /** Format: url */
            cart_url?: string;
            /** Format: Url */
            checkout_url?: string;
            /** Format: url */
            embedded_checkout_url?: string;
        };
        /** Redirects_createCartRedirectURL_Response_201 */
        Redirects_createCartRedirectURL_Response_201: {
            data?: components["schemas"]["CartsCartIdRedirectUrlsPostResponsesContentApplicationJsonSchemaData"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /**
         * CartSettings
         * @description Represents all settings related to the shopping cart functionality of a store.
         */
        CartSettings: {
            allow_purchasing?: boolean;
        };
        /**
         * GlobalCartSettingsResponse
         * @description The response object of cart settings at the global level.
         */
        GlobalCartSettingsResponse: {
            data?: components["schemas"]["CartSettings"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /**
         * GlobalCartSettingsRequest
         * @description The request object for updating the cart settings of a store at the global level.
         */
        GlobalCartSettingsRequest: {
            allow_purchasing: boolean;
        };
        /** UpdateGlobalCartSettingsRequestBadRequestError */
        UpdateGlobalCartSettingsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
        };
        /**
         * ChannelCartSettings
         * @description Represents all settings overrides related to the shopping cart functionality of a store for a channel.
         */
        ChannelCartSettings: {
            allow_purchasing?: boolean | null;
        };
        /**
         * ChannelCartSettingsResponse
         * @description The response object of cart settings overrides for a channel.
         */
        ChannelCartSettingsResponse: {
            data?: components["schemas"]["ChannelCartSettings"];
            meta?: components["schemas"]["metaCollection_open"];
        };
        /**
         * ChannelCartSettingsRequest
         * @description The request object for updating the cart settings overrides of a store for a channel.
         */
        ChannelCartSettingsRequest: {
            allow_purchasing?: boolean | null;
        };
        /** UpdateChannelCartSettingsRequestBadRequestError */
        UpdateChannelCartSettingsRequestBadRequestError: {
            /** Format: double */
            status?: number;
            title?: string;
            type?: string;
            detail?: string;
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
    batchMetafields_getCartsMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on comma-separated metafieldʼs keys. Could be used with vanilla `key` query parameter. */
                "key:in"?: string[];
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Filter based on comma-separated metafieldʼs namespaces. Could be used with vanilla `namespace` query parameter */
                "namespace:in"?: string[];
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["CartsMetafieldsGetParametersDirection"];
                /** @description Fields to include, in a comma-separated list. The ID and the specified fields will be returned. */
                include_fields?: components["schemas"]["CartsMetafieldsGetParametersIncludeFieldsSchemaItems"][];
                /** @description 'Query parameter that lets you filter by the minimum date modified created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified after this date.' */
                "date_modified:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date modified created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields modified before this date.' */
                "date_modified:max"?: string;
                /** @description 'Query parameter that lets you filter by the minimum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created after this date.' */
                "date_created:min"?: string;
                /** @description 'Query parameter that lets you filter by the maximum date created, for example, `2024-05-14T09:34:00` or `2024-05-14`. Returns metafields created before this date.' */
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
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_Batch"];
                };
            };
        };
    };
    batchMetafields_updateCartsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CartsMetafieldsPutRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description List of updated `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_Batch_POST_PUT"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCartsMetafieldsRequestBadRequestError"];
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
    batchMetafields_createCartsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CartsMetafieldsPostRequestBodyContentApplicationJsonSchemaItems"][];
            };
        };
        responses: {
            /** @description List of created `Metafield` objects. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse_Batch_POST_PUT"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCartsMetafieldsRequestBadRequestError"];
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
    batchMetafields_deleteCartsMetafields: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description List of metafield `id`s. */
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
                    "application/json": components["schemas"]["DeleteCartsMetafieldsRequestBadRequestError"];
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
    cartsSingle_createCart: {
        parameters: {
            query?: {
                /**
                 * @description * `redirect_urls`: Create a direct link to a cart. This can be used for the /POST request for carts.
                 *     * `line_items.physical_items.options`: The cart returns an abbreviated result. Use this to return physical items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.digital_items.options`: The cart returns an abbreviated result. Use this to return digital items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.physical_items.stock_position`: Returns backorder and stock availability details for physical items.
                 *     * `line_items.digital_items.stock_position`: Returns backorder and stock availability details for digital items. Since digital products cannot be backordered, backorder values are always zero.
                 *     * `promotions.banners`: Returns a list of eligible banners.
                 */
                include?: components["schemas"]["CartsPostParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path?: never;
            cookie?: never;
        };
        /**
         * @description **Examples:**
         *
         *     1. Creating a cart by adding a simple product (a product without option selections).
         *     2. Creating a cart with a variant. This works when a product can be specified purely by a variant, without any other required options.
         *     3. Creating a cart using a date option. The API supports timestamps, “option_value”: 1743570000, and dates as an object literal, “option_value”: {“day”:”01”, “month”:”02”, “year”:”2020”}.
         *     4. Creating a cart with a variant, a checkbox, and a picklist modifier added.
         *     5. Creating a cart using a custom item.
         */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CartCreatePostData"];
            };
        };
        responses: {
            /** @description The requested cart. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Carts__Single__createCart_Response_201"];
                };
            };
        };
    };
    cartsSingle_getCart: {
        parameters: {
            query?: {
                /**
                 * @description * `redirect_urls`: Create a direct link to a cart. This can be used for the /POST request for carts.
                 *     * `line_items.physical_items.options`: The cart returns an abbreviated result. Use this to return physical items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.digital_items.options`: The cart returns an abbreviated result. Use this to return digital items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.physical_items.stock_position`: Returns backorder and stock availability details for physical items.
                 *     * `line_items.digital_items.stock_position`: Returns backorder and stock availability details for digital items. Since digital products cannot be backordered, backorder values are always zero.
                 *     * `promotions.banners`: Returns a list of eligible banners.
                 */
                include?: components["schemas"]["CartsCartIdGetParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier of a specific cart. */
                cartId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested cart. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Carts__Single__getCart_Response_200"];
                };
            };
            /** @description Cart not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    cartsSingle_updateCart: {
        parameters: {
            query?: {
                /**
                 * @description * `redirect_urls`: Create a direct link to a cart. This can be used for the /POST request for carts.
                 *     * `line_items.physical_items.options`: The cart returns an abbreviated result. Use this to return physical items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.digital_items.options`: The cart returns an abbreviated result. Use this to return digital items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.physical_items.stock_position`: Returns backorder and stock availability details for physical items.
                 *     * `line_items.digital_items.stock_position`: Returns backorder and stock availability details for digital items. Since digital products cannot be backordered, backorder values are always zero.
                 *     * `promotions.banners`: Returns a list of eligible banners.
                 */
                include?: components["schemas"]["CartsCartIdPutParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier of a specific cart. */
                cartId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CartUpdatePutRequestData"];
            };
        };
        responses: {
            /** @description The requested cart. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Carts__Single__updateCart_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    cartsSingle_deleteCart: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier of a specific cart. */
                cartId: string;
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
    items_addCartLineItems: {
        parameters: {
            query?: {
                /**
                 * @description * `redirect_urls`: Create a direct link to a cart. This can be used for the /POST request for carts.
                 *     * `line_items.physical_items.options`: The cart returns an abbreviated result. Use this to return physical items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.digital_items.options`: The cart returns an abbreviated result. Use this to return digital items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.physical_items.stock_position`: Returns backorder and stock availability details for physical items.
                 *     * `line_items.digital_items.stock_position`: Returns backorder and stock availability details for digital items. Since digital products cannot be backordered, backorder values are always zero.
                 *     * `promotions.banners`: Returns a list of eligible banners.
                 */
                include?: components["schemas"]["CartsCartIdItemsPostParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier of a specific cart. */
                cartId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Cart_Line_Item_Update_Post"];
            };
        };
        responses: {
            /** @description The requested cart. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Items_addCartLineItems_Response_201"];
                };
            };
        };
    };
    items_updateCartLineItem: {
        parameters: {
            query?: {
                /**
                 * @description * `redirect_urls`: Create a direct link to a cart. This can be used for the /POST request for carts.
                 *     * `line_items.physical_items.options`: The cart returns an abbreviated result. Use this to return physical items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.digital_items.options`: The cart returns an abbreviated result. Use this to return digital items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.physical_items.stock_position`: Returns backorder and stock availability details for physical items.
                 *     * `line_items.digital_items.stock_position`: Returns backorder and stock availability details for digital items. Since digital products cannot be backordered, backorder values are always zero.
                 *     * `promotions.banners`: Returns a list of eligible banners.
                 */
                include?: components["schemas"]["CartsCartIdItemsItemIdPutParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier of a specific cart. */
                cartId: string;
                /** @description The ID of the line item. */
                itemId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Cart_Line_Item_Update_Put"];
            };
        };
        responses: {
            /** @description The requested cart. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Items_updateCartLineItem_Response_200"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    items_deleteCartLineItem: {
        parameters: {
            query?: {
                /**
                 * @description * `redirect_urls`: Create a direct link to a cart. This can be used for the /POST request for carts.
                 *     * `line_items.physical_items.options`: The cart returns an abbreviated result. Use this to return physical items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.digital_items.options`: The cart returns an abbreviated result. Use this to return digital items product options. To return the extended cart object, use in a /POST request.
                 *     * `line_items.physical_items.stock_position`: Returns backorder and stock availability details for physical items.
                 *     * `line_items.digital_items.stock_position`: Returns backorder and stock availability details for digital items. Since digital products cannot be backordered, backorder values are always zero.
                 *     * `promotions.banners`: Returns a list of eligible banners.
                 */
                include?: components["schemas"]["CartsCartIdItemsItemIdDeleteParametersIncludeSchemaItems"][];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier of a specific cart. */
                cartId: string;
                /** @description The ID of the line item. */
                itemId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CartLineItemDelete"];
            };
        };
        responses: {
            /** @description NOTE: Discounted line items are re-evaluated on cart actions and may be automatically added back to your cart with a new line item ID to satisfy promotional requirements. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Cart_Full"];
                };
            };
            /** @description Cart conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    metafields_getCartMetafields: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["CartsCartIdMetafieldsGetParametersDirection"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Cart` to which the transactions belong. */
                cart_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An array of metafields and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetafieldResponse"];
                };
            };
        };
    };
    metafields_createCartMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Cart` to which the transactions belong. */
                cart_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldBase_Post"];
            };
        };
        responses: {
            /** @description A `Metafield` object. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCartMetafieldRequestBadRequestError"];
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
    metafields_getCartMetafield: {
        parameters: {
            query?: {
                /** @description Specifies the page number in a limited (paginated) list of products. */
                page?: number;
                /** @description Controls the number of items per page in a limited (paginated) list of products. */
                limit?: number;
                /** @description Filter based on a metafieldʼs key. */
                key?: string;
                /** @description Filter based on a metafieldʼs namespaces. */
                namespace?: string;
                /** @description Sort direction. Acceptable values are: `asc`, `desc`. */
                direction?: components["schemas"]["CartsCartIdMetafieldsMetafieldIdGetParametersDirection"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Cart` to which the transactions belong. */
                cart_id: string;
                /** @description The unique ID of the subject `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A `Metafield` object. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetafieldResponse"];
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
    metafields_updateCartMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Cart` to which the transactions belong. */
                cart_id: string;
                /** @description The unique ID of the subject `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        /** @description A `Metafield` object. */
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MetafieldBase_Post"];
            };
        };
        responses: {
            /** @description A `Metafield` and metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetaFieldCollectionResponse"];
                };
            };
            /** @description Bad Request. Metafield is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateCartMetafieldRequestBadRequestError"];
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
    metafields_deleteCartMetafield: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The ID of the `Cart` to which the transactions belong. */
                cart_id: string;
                /** @description The unique ID of the subject `Metafield`. */
                metafield_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description An empty response. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description Not found (A metafield was not found with this query) */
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
    redirects_createCartRedirectURL: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The identifier of a specific cart. */
                cartId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Redirect_urls_Post"];
            };
        };
        responses: {
            /** @description The generated cart redirect URLs. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Redirects_createCartRedirectURL_Response_201"];
                };
            };
        };
    };
    settings_getGlobalCartSettings: {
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
                    "application/json": components["schemas"]["GlobalCartSettingsResponse"];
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
        };
    };
    settings_updateGlobalCartSettings: {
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
                "application/json": components["schemas"]["GlobalCartSettingsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GlobalCartSettingsResponse"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateGlobalCartSettingsRequestBadRequestError"];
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
            /** @description Unprocessable entity */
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
    settings_getChannelCartSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /**
                 * @description The channel ID of the settings overrides.
                 *
                 *     ### OAuth scopes
                 *
                 *     | UI Name | Permission | Parameter |
                 *     |:--------|:-----------|:----------|
                 *     |Information & Settings | modify | `store_v2_information`|
                 *     |Information & Settings | read-only| `store_v2_information`|
                 */
                channel_id: number;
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
                    "application/json": components["schemas"]["ChannelCartSettingsResponse"];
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
        };
    };
    settings_updateChannelCartSettings: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /**
                 * @description The channel ID of the settings overrides.
                 *
                 *     ### OAuth scopes
                 *
                 *     | UI Name | Permission | Parameter |
                 *     |:--------|:-----------|:----------|
                 *     |Information & Settings | modify | `store_v2_information`|
                 *     |Information & Settings | read-only| `store_v2_information`|
                 */
                channel_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ChannelCartSettingsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChannelCartSettingsResponse"];
                };
            };
            /** @description Bad Request. Input is invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateChannelCartSettingsRequestBadRequestError"];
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
            /** @description Unprocessable entity */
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
