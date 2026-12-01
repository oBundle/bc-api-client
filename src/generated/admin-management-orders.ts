// Generated from https://docs.bigcommerce.com/openapi/admin-management-orders.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v2/orders/{order_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Order
         * @description Gets an *Order*. To learn more about creating or updating orders, see [Orders Overview](/developer/docs/admin/checkout-and-cart/orders).
         *
         *     > #### Note
         *     > * The order object doesn't include a tax-exempt status. Tax exemption is a customer attribute, stored in the `tax_exempt_category` field of the customer record. To check whether the shopper is tax exempt, use the order's `customer_id` with the [Get Customers](/developer/api-reference/rest/admin/management/customers/v3/get-customers) endpoint. An empty `tax_exempt_category` means the customer isn't exempt.
         *     > * A `total_tax` of `0` doesn't indicate a tax-exempt customer. Tax can also be zero because of the shipping destination, tax settings, or the tax provider's calculation.
         *     > * Guest orders have a `customer_id` of `0` and no customer record. The order doesn't store the exemption category in effect at checkout, so the customer's current value may differ from what applied to the order.
         */
        get: operations["orders_getOrder"];
        /**
         * Update Order
         * @description Updates an *Order*. Send only the fields you want to change. Top-level order fields and sub-resources such as `products` and `shipping_addresses` behave like a PATCH: omitted fields keep their current values.
         *
         *     **Products**
         *
         *     * To add a product to an existing order, omit the order product `id`. Include `product_options` when adding a product with variants.
         *     * To update a product in an order, include the order product `id`. Only the fields you send are changed.
         *     * To remove a product from an order, set that product's `quantity` to `0`. The line item stays on the order with a quantity of `0` and no longer counts toward `items_total` or the order totals.
         *     * A line item's `quantity` can't be negative. This applies to new and existing line items, in `products` and in consignment `line_items`. A negative `quantity` returns a `400` error that names the field, for example `products[0].quantity`, and the order isn't changed.
         *     * When you change a line item's quantity, price, variant, product, product options, or gift wrapping, the API removes all discounts and promotions from that line item. If you sync orders to an external system, such as an ERP or marketplace, sync the order again after the update.
         *
         *     **Fees**
         *
         *     Fees follow standard PUT semantics: the `fees` array in the request replaces all existing fees on the order. To keep an existing fee, include it with its `id`. Fees without an `id` are created. Fees you omit are deleted. Send `"fees": []` to remove all fees.
         *
         *     The values for `cost_ex_tax`, `cost_inc_tax`, and `cost_tax` in each fee should reflect the tax rate of the fee's `tax_class_id`. For a 10% tax rate, `cost_inc_tax` should be 10% higher than `cost_ex_tax`. If you omit `tax_class_id`, the store's default tax class for fees applies. Incorrect values can cause problems in downstream operations such as refunds.
         *
         *     **Shipping addresses**
         *
         *     To update an existing shipping address, include its `id` in the `shipping_addresses` entry. Entries without an `id` are added as new shipping addresses.
         *
         *     **Archiving**
         *
         *     Set `is_deleted` to `true` to archive the order. This has the same effect as the [Archive an order](/developer/api-reference/rest/admin/management/orders/delete-order) endpoint. Set it to `false` to restore an archived order.
         *
         *     **Read-only fields**
         *
         *     The request rejects `external_id` and `external_merchant_id` with a `400` error. Computed fields such as `items_total`, `order_is_digital`, and `tax_provider_id` are accepted but ignored.
         *
         *     To learn more about creating or updating orders, see [Orders Overview](/developer/docs/admin/checkout-and-cart/orders).
         *
         *     > #### Note
         *     > * If historical orders processed on another eCommerce platform are being migrated to BigCommerce, supply the `external_source` field with the code **M-MIG**. This code will exclude the historical orders from the store's GMV/order count, which factors into pricing.
         */
        put: operations["orders_updateOrder"];
        post?: never;
        /**
         * Archive Order
         * @description Archives an order. To remove a single product from an order, see `PUT /orders/{order_id}`.
         */
        delete: operations["orders_deleteOrder"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Orders
         * @description Gets an array of orders in the store organized by order status.
         */
        get: operations["orders_getOrdersCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Orders
         * @description Gets a list of orders using the filter query.
         *
         *     **Notes**
         *
         *     * The default sort is by order id, from lowest to highest.
         *     * By default, requests sent without parameters will only return 50 orders.
         */
        get: operations["orders_getOrders"];
        put?: never;
        /**
         * Create Order
         * @description Creates an *Order*. To learn more about creating or updating orders, see [Orders Overview](/developer/docs/admin/checkout-and-cart/orders).
         *
         *     Create an order with an existing catalog product or a custom product.
         *
         *     **Required Fields**
         *
         *     * `products` or `consignments`
         *     * `billing_address`
         *
         *     When you create an order, the `consignments` object lets you create a pickup consignment. Inventory for the pickup consignment's line items is checked and deducted at the location assigned to the `pickup_method_id`, which can be any inventory location, not only the default location. Orders created with `products` and `shipping_addresses` always deduct inventory from the default location.
         *     - An order can have either a pickup or a shipping fulfillment method, but not both.
         *     - An order can have only one pickup consignment.
         *     - To create a pickup consignment, the target location must have a pickup method assigned to it. See the [Pickup Methods API](/developer/api-reference/rest/admin/management/pickup/pickup-methods).
         *
         *     To create a pickup order server-side, for example from a marketplace or point-of-sale (POS) import, send `consignments.pickups` instead of `products` and `shipping_addresses`. See the **Order with pickup method** request example.
         *
         *     Choose from one of the following:
         *     1. Create order with a shipping fulfillment method using `shipping_addresses` and `products`
         *     2. Create order with a pickup fulfillment method using `consignments`. Inventory is deducted at the pickup method's location.
         *
         *     You can fulfill an order with *shipping* or *pickup*, but not both. This means that if the `consignments` array is present in the request, then `shipping_addresses` and `products` can't be present, and vice versa.
         *
         *     Include the `fees` object along with all its attributes in the request to create order-level fees for the newly created order.
         *
         *     **Notes**
         *
         *     * The values for cost_ex_tax, cost_inc_tax and cost_tax in the fees payload should reflect the tax rate associated with the tax_class_id. For a 10% tax rate, the difference between cost_inc_tax and cost_ex_tax should be 10%. If no tax_class_id is provided, the store's default "tax class for fee" will apply. Incorrect data may lead to issues in downstream operations like refunds.
         *
         *     The V2 Orders API will not trigger the typical [Order Email](https://support.bigcommerce.com/s/article/Customizing-Emails?language=en_US) when creating orders. To create an order that does trigger this email, you can instead [create a cart](/developer/api-reference/rest/admin/management/carts/carts-single/create-cart) and [convert that cart into an order](/developer/api-reference/rest/admin/management/checkouts/orders/create-order).
         *
         *     If you are building an app that creates orders, it must include your app's ID in the `external_source` field of new orders to be approved for the App Marketplace. See [App Store Approval Requirements](/developer/docs/integrations/apps/guide/approval-requirements#functionality) to learn more.
         *
         *     > #### Note
         *     > * If historical orders processed on another eCommerce platform are being migrated to BigCommerce, supply the `external_source` field with the code **M-MIG**. This code will exclude the historical orders from the store’s GMV/order count, which factors into pricing. Orders created with this code also don't deduct inventory from the store, so importing historical orders won't change your current stock levels. Editing the products on a migrated order later does change stock levels.
         */
        post: operations["orders_createOrder"];
        /**
         * Delete All Orders
         * @description Archives all orders.
         */
        delete: operations["orders_deleteOrders"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/consignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Consignments
         * @description Get all consignments for an order.
         */
        get: operations["orderConsignments_getOrderConsignments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/consignments/shipping/{shipping_consignment_id}/shipping_quotes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Consignment Shipping Quotes
         * @description Get all shipping quotes persisted on an order for a shipping consignment.
         *     This is a read-only endpoint whose response depends on the shipping quote. You can only generate a shipping quote using the storefront at this time. Orders that are created in the control panel, or using the API, return a 204 status response since you can't generate a shipping quote during that process.
         */
        get: operations["orderConsignments_getOrderConsignmentShippingQuotes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/coupons": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Coupons
         * @description Lists all order coupons. Optional parameters can be passed in.
         *
         *     |Type `int`|Type Name|
         *     |-|-|
         *     |`0`|`per_item_discount`|
         *     |`1`|`percentage_discount`|
         *     |`2`|`per_total_discount`|
         *     |`3`|`shipping_discount`|
         *     |`4`|`free_shipping`|
         *     |`5`|`promotion`|
         */
        get: operations["orderCoupons_getOrderCoupons"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/fees": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Fees
         * @description Get all fees for an order.
         */
        get: operations["orderFees_getOrderFees"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Messages
         * @description Gets the messages associated with an order.
         */
        get: operations["orderMessages_getOrderMessages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Products
         * @description Lists 50 order products on an order using `order_id`. By default, items are sorted from lowest to highest according to a newly created ID, separate from the `order_id` and the `product_id`.
         *
         *     **Note**: The response `id` is required when you [create order shipments](/developer/docs/admin/checkout-and-cart/orders#creating-order-shipments).
         */
        get: operations["orderProducts_getOrderProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/products/{product_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Order Product
         * @description Gets a product line item associated with the order.
         */
        get: operations["orderProducts_getOrderProduct"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/shipments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Shipments
         * @description Gets a list of all shipments on an order.
         */
        get: operations["orderShipments_getOrderShipments"];
        put?: never;
        /**
         * Create Order Shipment
         * @description Creates an *Order Shipment*. For more details, see [Shipping an Order](/developer/docs/admin/checkout-and-cart/orders#creating-order-shipments).
         *
         *     **Required Fields**
         *     *   order_address_id
         *     *   items
         *
         *     **Usage notes**
         *
         *     There are three methods for generating a tracking link for a shipment:
         *
         *     1. Use `shipping_provider` and `tracking_number`: This generates a link to one of our integrated providers that you can click from the BigCommerce control panel and customer-facing emails. If a merchant still needs to set up a shipping provider or if the provider is not one of our natively integrated providers, you will click on an Aftership tracking link instead. The `generated_tracking_link` property in the API response represents one of these tracking links. The `tracking_link` property in the API response will remain empty.
         *
         *     2. Use `tracking_carrier` and `tracking_number`: This also creates a link to one of our integrated providers or an Aftership tracking link that you can click in both the BigCommerce control panel and customer-facing emails. Like the previous method, the `generated_tracking_link` property in the API response represents this tracking link. The `tracking_link` property in the API response will remain empty.
         *
         *     3. Supply a custom `tracking_link`: By providing a value for the `tracking_link` property, you can use your own tracking link within the BigCommerce control panel and in customer-facing emails. The API response will return your supplied tracking link as part of the `tracking_link` property in the response. In situations when there isn't a `generated_tracking_link`, the property in the API response will remain empty.
         *
         *     Acceptable values for `shipping_provider` include the following, and this list may be updated at any time:
         *      - `""`, an empty string
         *      - `auspost`
         *      - `canadapost`
         *      - `endicia`
         *      - `usps`
         *      - `fedex`
         *      - `royalmail`
         *      - `ups`
         *      - `upsready`
         *      - `shipperhq`
         *      - `carrier_{your_carrier_id}`, when the carrier is a [third-party Shipping Provider](/developer/docs/integrations/shipping-providers)
         *
         *     Acceptable values for `tracking_carrier` include an empty string (`""`) or one of the valid [tracking-carrier values](https://www.aftership.com/docs/tracking/others/supported-couriers).
         */
        post: operations["orderShipments_createOrderShipments"];
        /**
         * Delete Order Shipments
         * @description Deletes all shipments associated with an order.
         */
        delete: operations["orderShipments_deleteOrderShipments"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/shipments/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Count of Order Shipments
         * @description Gets a count of the number of shipments that have been made for a single order.
         */
        get: operations["orderShipments_getOrderShipmentsCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/shipments/{shipment_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Shipment
         * @description Gets an order shipment.
         */
        get: operations["orderShipments_getOrderShipment"];
        /**
         * Update Shipment
         * @description Updates an existing shipment associated with an order.
         */
        put: operations["orderShipments_updateOrderShipment"];
        post?: never;
        /**
         * Delete Order Shipment
         * @description Deletes a shipment associated with an order.
         */
        delete: operations["orderShipments_deleteOrderShipment"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/shipping_addresses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Shipping Addresses
         * @description Get all shipping addresses on an order using the `order_id`.
         *
         *     Returned in the response is shipping_quotes object. Please use the Get Shipping Quotes Endpoint. Using the response will return a 204 for the shipping quote.
         */
        get: operations["orderShippingAddresses_getOrderShippingAddresses"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/shipping_addresses/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Shipping Address
         * @description Gets a shipping address associated with an order.
         *
         *     Returned in the response is shipping_quotes object. Please use the Get Shipping Quotes Endpoint. Using the response will return a 204 for the shipping quote.
         */
        get: operations["orderShippingAddresses_getOrderShippingAddress"];
        /**
         * Update Shipping Address
         * @description Update a shipping address associated with an order.
         *
         *     **Note**: Updating a shipping address will NOT trigger the recalculation of shipping cost and tax
         */
        put: operations["orderShippingAddresses_updateOrderShippingAddress"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/shipping_addresses/{shipping_address_id}/shipping_quotes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Shipping Quotes
         * @description Gets all shipping quotes persisted on an order.
         *
         *     This is a read-only endpoint and the output can vary based on the shipping quote. A shipping quote can only be generated using the storefront at this time. Orders that are created in the control panel or using the API return a 204 for this endpoint since a shipping quote is not generated during that process.
         */
        get: operations["orderShippingAddressesQuotes_getOrderShippingAddressShippingQuotes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/order_statuses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Statuses
         * @description Returns a Collection of All Order Statuses.
         *
         *     **Order Status Descriptions:**
         *
         *     |Status ID | Name  | Description |
         *     |-|-|-|
         *     | 0 | Incomplete  | An incomplete order happens when a shopper reached the payment page, but did not complete the transaction. |
         *     | 1 | Pending |Customer started the checkout process, but did not complete it. |
         *     | 2 | Shipped | Order has been shipped, but receipt has not been confirmed; seller has used the Ship Items action. |
         *     | 3 | Partially Shipped | Only some items in the order have been shipped, due to some products being pre-order only or other reasons. |
         *     | 4 | Refunded | Seller has used the Refund action. |
         *     | 5 | Cancelled | Seller has cancelled an order, due to a stock inconsistency or other reasons. |
         *     | 6 | Declined | Seller has marked the order as declined for lack of manual payment, or other reasons. |
         *     | 7 | Awaiting Payment | Customer has completed checkout process, but payment has yet to be confirmed. |
         *     | 8 | Awaiting Pickup | Order has been pulled, and is awaiting customer pickup from a seller-specified location. |
         *     | 9 | Awaiting Shipment | Order has been pulled and packaged, and is awaiting collection from a shipping provider. |
         *     | 10 | Completed | Client has paid for their digital product and their file(s) are available for download. |
         *     | 11 | Awaiting Fulfillment | Customer has completed the checkout process and payment has been confirmed. |
         *     | 12 | Manual Verification Required | Order is on hold while some aspect needs to be manually confirmed. |
         *     | 13 | Disputed | Customer has initiated a dispute resolution process for the PayPal transaction that paid for the order. |
         *     | 14 | Partially Refunded | Seller has partially refunded the order. |
         */
        get: operations["orderStatus_getOrderStatuses"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/order_statuses/{status_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Single Order Status by ID
         * @description Returns a single order status.
         *
         *     **Order Status Descriptions**
         *     |Status ID | Name  | Description |
         *     |:--|:--|:--|
         *     | 0 | Incomplete  | An incomplete order happens when a shopper reached the payment page, but did not complete the transaction. |
         *     | 1 | Pending |Customer started the checkout process, but did not complete it. |
         *     | 2 | Shipped | Order has been shipped, but receipt has not been confirmed; seller has used the Ship Items action. |
         *     | 3 | Partially Shipped | Only some items in the order have been shipped, due to some products being pre-order only or other reasons. |
         *     | 4 | Refunded | Seller has used the Refund action. |
         *     | 5 | Cancelled | Seller has cancelled an order, due to a stock inconsistency or other reasons. |
         *     | 6 |Declined | Seller has marked the order as declined for lack of manual payment, or other reasons. |
         *     | 7 | Awaiting Payment | Customer has completed checkout process, but payment has yet to be confirmed. |
         *     | 8 | Awaiting Pickup | Order has been pulled, and is awaiting customer pickup from a seller-specified location. |
         *     | 9 | Awaiting Shipment | Order has been pulled and packaged, and is awaiting collection from a shipping provider. |
         *     | 10 | Completed | Client has paid for their digital product and their file(s) are available for download. |
         *     | 11 | Awaiting Fulfillment | Customer has completed the checkout process and payment has been confirmed. |
         *     | 12 | Manual Verification Required | Order is on hold while some aspect needs to be manually confirmed. |
         *     | 13 | Disputed | Customer has initiated a dispute resolution process for the PayPal transaction that paid for the order. |
         *     | 14 | Partially Refunded | Seller has partially refunded the order. |
         */
        get: operations["orderStatus_getOrderStatusesStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/orders/{order_id}/taxes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Order Taxes
         * @description Gets all order taxes using `order_id`.
         *     Each tax applied to an order. This information can be useful for reporting purposes.
         *     Pass in the query parameter `?details=true` to return extra details about order taxes.
         *     `order_product_id` and `line_item_type` are also returned.
         *
         *     All values are read-only.
         */
        get: operations["orderTaxes_getOrderTaxes"];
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
         * OrdersOrderIdGetParametersIncludeSchemaItems
         * @enum {string}
         */
        OrdersOrderIdGetParametersIncludeSchemaItems: "consignments" | "consignments.line_items" | "fees";
        /**
         * OrdersOrderIdGetParametersConsignmentStructure
         * @enum {string}
         */
        OrdersOrderIdGetParametersConsignmentStructure: "object";
        /**
         * OrderRespOnlyPaymentStatus
         * @description The status of the order's payment. A read-only value. Do not attempt to set or modify this value in a POST or PUT request.
         *
         *     `additional action required` means the payment is waiting for the shopper to complete an extra step before it can proceed, such as 3-D Secure authentication, a redirect to the payment provider, or approving a BigCommerce Payments or PayPal Commerce Platform PayPal, Pay Later, Venmo or bank payment at PayPal. The order stays **Incomplete** while it waits.
         * @enum {string}
         */
        OrderRespOnlyPaymentStatus: "additional action required" | "authorized" | "captured" | "capture pending" | "declined" | "held for review" | "paid" | "partially refunded" | "pending" | "refunded" | "void" | "void pending" | "";
        /** orderConsignments_Resource */
        orderConsignments_Resource: {
            /** @description URL where you can use a GET request to get the order consignments. */
            url?: string;
            /** @description Path where you can use a GET request to get the order consignments. */
            resource?: string;
        };
        /** pickupConsignmentLocation_Get */
        pickupConsignmentLocation_Get: {
            /** @description The name of the pickup location. */
            name?: string;
            /** @description The code of the pickup location. */
            code?: string;
            /** @description Street address (first line). */
            address_line_1?: string;
            /** @description Street address (second line). */
            address_line_2?: string;
            city?: string;
            state?: string;
            postal_code?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_alpha2?: string;
            /** @description Pickup locationʼs email address. */
            email?: string;
            /** @description Pickup locationʼs phone number. */
            phone?: string;
            /** @description ID of the location. */
            id?: number;
        };
        /** products_Resource */
        products_Resource: {
            url?: string;
            resource?: string;
        };
        /** PickupConsignmentGetLineItems0 */
        PickupConsignmentGetLineItems0: components["schemas"]["products_Resource"][];
        /**
         * OrderProductsType
         * @description Type of product.
         * @enum {string}
         */
        OrderProductsType: "physical" | "digital" | "giftcertificate";
        /**
         * OrderProductsWeight
         * @description Weight of the product. The value can't be negative. (Float, Float-As-String, Integer)
         */
        OrderProductsWeight: number | string;
        /**
         * OrderProductsBaseWrappingCost
         * @description The value of the base wrapping cost. The value can't be negative. (Float, Float-As-String, Integer)
         */
        OrderProductsBaseWrappingCost: string | number;
        /**
         * OrderProductAppliedDiscountsTarget
         * @description Determines if the discount if discount was applied at the Order or Product level. Read Only.
         * @enum {string}
         */
        OrderProductAppliedDiscountsTarget: "order" | "product";
        /**
         * orderProductAppliedDiscounts
         * @description When applying a manual discount to an order (not a product level discount), the discount is distributed across products in proportion to the products price.
         *     `(total_manual_discount*price_ex_tax)/subtotal_ex_tax`
         */
        orderProductAppliedDiscounts: {
            /** @description Name of the coupon applied to order. */
            id?: string;
            /** @description Amount of the discount.(Float, Float-As-String, Integer) */
            amount?: string;
            /**
             * @description Name of the coupon.
             *     `Manual Discount` when creating a manual discount.
             */
            name?: string;
            /**
             * @description Coupon Code.
             *     There is no code when creating a manual discount.
             */
            code?: string | null;
            /** @description Determines if the discount if discount was applied at the Order or Product level. Read Only. */
            target?: components["schemas"]["OrderProductAppliedDiscountsTarget"];
        };
        /**
         * OrderProductOptionsType
         * @description Option Type
         * @enum {string}
         */
        OrderProductOptionsType: "Checkbox" | "Date field" | "File Upload" | "Multi-line text field" | "Multiple choice" | "Product Pick List" | "Swatch" | "Text field";
        /** orderProductOptions */
        orderProductOptions: {
            /** @description The unique numerical ID of the option; increments sequentially. */
            id?: number;
            /** @description Numeric ID of the associated option. */
            option_id?: number;
            order_product_id?: number;
            /** @description Numeric ID of an option applied to the product from a list of options available to the product. */
            product_option_id?: number;
            /** @description Alias for display_name_customer. The product option name that is shown to customer in the storefront. */
            display_name?: string;
            /** @description Alias for display_value_customer. The product option value that is shown to customer in storefront. */
            display_value?: string;
            /** @description For file-upload type, itʼs a unique string describing the properties of the file upload. For other types, itʼs the value of the property. */
            value?: string;
            /** @description Option Type */
            type?: components["schemas"]["OrderProductOptionsType"];
            /** @description The option’s name, as used internally. Must be unique. */
            name?: string;
            /** @description How it is displayed on the storefront. Examples include Drop-down, radio buttons, or rectangles. */
            display_style?: string;
            /** @description The product option name that is shown to customer in storefront. */
            display_name_customer?: string;
            /** @description The product option name that is shown to the merchant in the control panel. */
            display_name_merchant?: string;
            /** @description The product option value that is shown to customer in storefront. */
            display_value_customer?: string;
            /** @description The product option value that is shown to the merchant in the control panel. */
            display_value_merchant?: string;
        };
        /** OrderProductsConfigurableFieldsItems */
        OrderProductsConfigurableFieldsItems: {
            name?: string;
            value?: string;
        };
        /** orderProducts */
        orderProducts: {
            /** @description Numeric ID of this product within this order. */
            id?: number;
            /** @description Numeric ID of the associated order. */
            order_id?: number;
            /** @description Numeric ID of the product. */
            product_id?: number;
            /** @description ID of the pickup fulfillment method for this item. Default value is 0 when the item is not fulfilled by pickup method. */
            order_pickup_method_id?: number;
            /** @description Numeric ID of the associated order address. Value is `0` for items that are not fulfilled by a pickup method. */
            order_address_id?: number;
            /** @description Alias for name_customer - The product name that is shown to customer in storefront. */
            name?: string;
            /** @description User-defined product code/stock keeping unit (SKU). */
            sku?: string;
            /** @description Type of product. */
            type?: components["schemas"]["OrderProductsType"];
            /** @description The product’s base price. (Float, Float-As-String, Integer) */
            base_price?: string;
            /**
             * @description (Read-only) The original price of one unit of the product when the order was placed. For an order placed at checkout, it is the cart line item's `original_price`. For a product that a merchant adds while editing an order, it is the catalog price (or price-list price if one applies) at the time of the edit. Later order edits don't change the value.
             *
             *     Use it to read the price of a picklist item, whose `base_price` is `0`.
             *
             *     `null` when the value was not recorded: for orders placed before the field was available, custom products, gift certificates, and orders created with `POST /v2/orders`. (Float-As-String)
             */
            original_price?: string | null;
            /** @description The product’s price excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            price_ex_tax?: string;
            /** @description The product’s price including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            price_inc_tax?: string;
            /**
             * @description Amount of tax applied to a single product.
             *
             *     Price tax is calculated as:
             *     `price_tax = price_inc_tax - price_ex_tax`
             *
             *     (Float, Float-As-String, Integer)
             */
            price_tax?: string;
            /**
             * @description Total base price. (Float, Float-As-String, Integer)
             *
             *     **Note**: The `base_total` is affected by the tax options set up in the control panel and is altered on tax-free orders. See more details on how `base_total` is affected by visiting the [Responsive Tax Display Settings](https://support.bigcommerce.com/s/article/Manual-Tax-Setup) overview. If the `base_total` is `$0`, it's due to the store's tax settings. To learn more about tax settings in the control panel, check out this [Tax Settings](https://support.bigcommerce.com/s/article/Tax-Overview?language=en_US#tax-settings) support article.
             */
            base_total?: string;
            /** @description Total base price excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            total_ex_tax?: string;
            /** @description Total base price including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            total_inc_tax?: string;
            /**
             * @description Total tax applied to products.
             *     For example, if quantity if 2, base price is 5 and tax rate is 10%. price_tax will be $.50 and total_tax will be $1.00.
             *
             *     If there is a manual discount applied total_tax is calculated as the following:
             *     `(price_ex_tax - discount)*tax_rate=total_tax`.
             *     (Float, Float-As-String, Integer)
             */
            total_tax?: string;
            /** @description Quantity of the product ordered. */
            quantity?: number;
            /** @description The product’s cost price.  This can be set using the Catalog API. (Float, Float-As-String, Integer) */
            base_cost_price?: string;
            /**
             * @description The product’s cost price including tax. (Float, Float-As-String, Integer)
             *     The cost of your products to you; this is never shown to customers, but can be used for accounting purposes. The value can't be negative.
             */
            cost_price_inc_tax?: string;
            /**
             * @description The product cost price excluding tax. (Float, Float-As-String, Integer)
             *     The cost of your products to you; this is never shown to customers, but can be used for accounting purposes. The value can't be negative.
             */
            cost_price_ex_tax?: string;
            /** @description Weight of the product. The value can't be negative. (Float, Float-As-String, Integer) */
            weight?: components["schemas"]["OrderProductsWeight"];
            /** @description Product width. The value can't be negative. */
            width?: string;
            /** @description Product height. The value can't be negative. */
            height?: string;
            /** @description Product depth. The value can't be negative. */
            depth?: string;
            /**
             * @description Tax applied to the product’s cost price. (Float, Float-As-String, Integer)
             *     The cost of your products to you; this is never shown to customers, but can be used for accounting purposes. Read Only
             */
            cost_price_tax?: string;
            /** @description Whether the product has been refunded. */
            is_refunded?: boolean;
            /**
             * Format: double
             * @description The total quantity of product refunded from this transaction.
             */
            quantity_refunded?: number;
            /**
             * @deprecated
             * @description Deprecated. Only the legacy Returns feature sets this value. Refunds do not update it. Use quantity_refunded or the order refunds endpoints. (Float, Float-As-String, Integer)
             */
            refund_amount?: string;
            /**
             * Format: double
             * @description Numeric ID for the refund.
             */
            return_id?: number;
            /** @description ID of the gift wrapping option. */
            wrapping_id?: number;
            /** @description Name of gift-wrapping option. */
            wrapping_name?: string | null;
            /** @description The value of the base wrapping cost. The value can't be negative. (Float, Float-As-String, Integer) */
            base_wrapping_cost?: components["schemas"]["OrderProductsBaseWrappingCost"];
            /** @description The value of the wrapping cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_ex_tax?: string;
            /** @description The value of the wrapping cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_inc_tax?: string;
            /** @description Tax applied to gift-wrapping option. (Float, Float-As-String, Integer) */
            wrapping_cost_tax?: string;
            /** @description Message to accompany gift-wrapping option. */
            wrapping_message?: string;
            /**
             * Format: double
             * @description Quantity of this item shipped.
             */
            quantity_shipped?: number;
            /** @description Number of units from this line item that were fulfilled via backorder at time of order placement. */
            quantity_backordered?: number;
            /** @description The backorder message shown to the customer for this line item at the time the order was placed. `null` when the line item has no backordered quantity. */
            backorder_message?: string | null;
            /** @description Name of promotional event/delivery date. */
            event_name?: string | null;
            /**
             * Format: date
             * @description Date of the promotional event/scheduled delivery.
             */
            event_date?: string | null;
            /** @description Fixed shipping cost for this product. (Float, Float-As-String, Integer) */
            fixed_shipping_cost?: string;
            /** @description Item ID for this product on eBay. */
            ebay_item_id?: string;
            /** @description Transaction ID for this product on eBay. */
            ebay_transaction_id?: string;
            /** @description Numeric ID of the option set applied to the product. */
            option_set_id?: number | null;
            /** @description ID of a parent product. */
            parent_order_product_id?: number | null;
            /** @description Whether this product is bundled with other products. */
            is_bundled_product?: boolean;
            /** @description Bin picking number for the physical product. */
            bin_picking_number?: string;
            /** @description (Read-only) ID of the order in another system. For example, the Amazon order ID if this is an Amazon order. */
            external_id?: string | null;
            /** @description The productʼs brand. */
            brand?: string;
            /** @description Array of objects containing discounts applied to the product. */
            applied_discounts?: components["schemas"]["orderProductAppliedDiscounts"][];
            /** @description Array of product option objects. */
            product_options?: components["schemas"]["orderProductOptions"][];
            /** @description Available for only [Catalog V2 stores](/developer/docs/admin/catalog-and-inventory/migrating-from-catalog-v2-to-v3). */
            configurable_fields?: components["schemas"]["OrderProductsConfigurableFieldsItems"][];
            /** @description Universal Product Code. Can be written to for custom products and catalog products. */
            upc?: string;
            /** @description Products `variant_id`. PUT or POST. This field is not available for custom products. */
            variant_id?: number;
            /** @description The product name that is shown to customer in storefront. */
            name_customer?: string;
            /** @description The product name that is shown to the merchant in the control panel. */
            name_merchant?: string;
            /** @description ID of the associated gift certificate. */
            gift_certificate_id?: number | null;
            /**
             * @description Represent the correct total amount of the line item after deducting all the discounts and including the tax. This number can be used for accounting purpose.
             *
             *     This makes it easier to have the "shopper paid" value for a line item and api user doesn't have to do any calculation to deduct discount on the client side.
             *
             *     This field includes all types of discounts (automatic, coupon, manual) and therefore if you use this value, you don't need to deduct any more discounts at line item level or order level.
             */
            discounted_total_inc_tax?: string;
        };
        /** PickupConsignmentGetLineItems1 */
        PickupConsignmentGetLineItems1: components["schemas"]["orderProducts"][];
        /** PickupConsignmentGetLineItems */
        PickupConsignmentGetLineItems: components["schemas"]["PickupConsignmentGetLineItems0"] | components["schemas"]["PickupConsignmentGetLineItems1"];
        /** pickupConsignment_Get */
        pickupConsignment_Get: {
            /** @description A name for the pickup method that can be displayed to shoppers. */
            pickup_method_display_name?: string;
            /** @description A message for shoppers explaining how to collect their pickup order. */
            collection_instructions?: string;
            /** @description A message for shoppers indicating the estimated time their pickup order will be ready for collection. */
            collection_time_description?: string;
            /** @description The ID of the pickup consignment to update. */
            id?: number;
            /** @description ID of the pickup method. */
            pickup_method_id?: number;
            location?: components["schemas"]["pickupConsignmentLocation_Get"];
            line_items?: components["schemas"]["PickupConsignmentGetLineItems"];
        };
        /**
         * FormFieldsValue
         * @description The form field value.
         */
        FormFieldsValue: number | string | unknown[];
        /** formFields */
        formFields: {
            /** @description The form field name. */
            name?: string;
            /** @description The form field value. */
            value?: components["schemas"]["FormFieldsValue"];
        };
        /** ShippingConsignmentGetLineItems0 */
        ShippingConsignmentGetLineItems0: components["schemas"]["products_Resource"][];
        /** ShippingConsignmentGetLineItems1 */
        ShippingConsignmentGetLineItems1: components["schemas"]["orderProducts"][];
        /** ShippingConsignmentGetLineItems */
        ShippingConsignmentGetLineItems: components["schemas"]["ShippingConsignmentGetLineItems0"] | components["schemas"]["ShippingConsignmentGetLineItems1"];
        /** shippingQuotesConsignment_Resource */
        shippingQuotesConsignment_Resource: {
            /** @description URL where you can use a GET request to get the shipping quotes for the order consignment. */
            url?: string;
            /** @description Path where you can use a GET request to get the shipping quotes for the order consignment. */
            resource?: string;
        };
        /** shippingConsignment_Get */
        shippingConsignment_Get: {
            first_name?: string;
            last_name?: string;
            company?: string;
            /** @description Street address (first line). */
            street_1?: string;
            /** @description Street address (second line). */
            street_2?: string;
            city?: string;
            /** @description Zip or postal code, as a string. */
            zip?: string;
            country?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_iso2?: string;
            state?: string;
            /** @description Recipient’s email address. */
            email?: string;
            /** @description Recipient’s telephone number. */
            phone?: string;
            form_fields?: components["schemas"]["formFields"][];
            /** @description ID of the shipping consignment. */
            id?: number;
            line_items?: components["schemas"]["ShippingConsignmentGetLineItems"];
            /**
             * Format: double
             * @description The total number of items in the order.
             */
            items_total?: number;
            /**
             * Format: double
             * @description The number of items that have been shipped.
             */
            items_shipped?: number;
            /** @description Text identifying the BigCommerce shipping module selected by the customer. */
            shipping_method?: string;
            /**
             * Format: double
             * @description The base shipping cost value.
             */
            base_cost?: number;
            /**
             * Format: double
             * @description The shipping cost value excluding tax.
             */
            cost_ex_tax?: number;
            /**
             * Format: double
             * @description The shipping cost value including tax.
             */
            cost_inc_tax?: number;
            /**
             * Format: double
             * @description The tax amount on the shipping cost.
             */
            cost_tax?: number;
            /** @description The ID of the tax class applied to the shipping cost. Ignored if automatic tax is enabled. */
            cost_tax_class_id?: number;
            /**
             * Format: double
             * @description The base handling charge. The value can't be negative.
             */
            base_handling_cost?: number;
            /**
             * Format: double
             * @description The handling charge, excluding tax. The value can't be negative.
             */
            handling_cost_ex_tax?: number;
            /**
             * Format: double
             * @description The handling charge, including tax. The value can't be negative.
             */
            handling_cost_inc_tax?: number;
            /** Format: double */
            handling_cost_tax?: number;
            /** @description The ID of the tax class applied to the handling charge. Ignored if automatic tax is enabled. */
            handling_cost_tax_class_id?: number;
            /**
             * Format: double
             * @description The numeric ID of the shipping zone.
             */
            shipping_zone_id?: number;
            /** @description The name of the shipping zone. */
            shipping_zone_name?: string;
            shipping_quotes?: components["schemas"]["shippingQuotesConsignment_Resource"];
        };
        /** DigitalConsignmentGetLineItems0 */
        DigitalConsignmentGetLineItems0: components["schemas"]["products_Resource"][];
        /** DigitalConsignmentGetLineItems1 */
        DigitalConsignmentGetLineItems1: components["schemas"]["orderProducts"][];
        /** DigitalConsignmentGetLineItems */
        DigitalConsignmentGetLineItems: components["schemas"]["DigitalConsignmentGetLineItems0"] | components["schemas"]["DigitalConsignmentGetLineItems1"];
        /** digitalConsignment_Get */
        digitalConsignment_Get: {
            /** @description The recipient email of the digital consignment. */
            recipient_email?: string;
            line_items?: components["schemas"]["DigitalConsignmentGetLineItems"];
        };
        /** GiftCertificateConsignmentGetLineItems0 */
        GiftCertificateConsignmentGetLineItems0: components["schemas"]["products_Resource"][];
        /** GiftCertificateConsignmentGetLineItems1 */
        GiftCertificateConsignmentGetLineItems1: components["schemas"]["orderProducts"][];
        /** GiftCertificateConsignmentGetLineItems */
        GiftCertificateConsignmentGetLineItems: components["schemas"]["GiftCertificateConsignmentGetLineItems0"] | components["schemas"]["GiftCertificateConsignmentGetLineItems1"];
        /** giftCertificateConsignment_Get */
        giftCertificateConsignment_Get: {
            /** @description The recipient email of the gift certificate. */
            recipient_email?: string;
            line_items?: components["schemas"]["GiftCertificateConsignmentGetLineItems"];
        };
        /**
         * OrderConsignmentGetEmail
         * @description Email consignments for gift certificates.
         */
        OrderConsignmentGetEmail: {
            gift_certificates?: components["schemas"]["giftCertificateConsignment_Get"][];
        };
        /** orderConsignment_Get */
        orderConsignment_Get: {
            /** @description Pickup consignments. */
            pickups?: components["schemas"]["pickupConsignment_Get"][];
            /** @description Shipping consignments. */
            shipping?: components["schemas"]["shippingConsignment_Get"][];
            /** @description Digital consignments for products that are downloaded. */
            downloads?: components["schemas"]["digitalConsignment_Get"][];
            /** @description Email consignments for gift certificates. */
            email?: components["schemas"]["OrderConsignmentGetEmail"];
        };
        /** OrderRespOnlyConsignments */
        OrderRespOnlyConsignments: components["schemas"]["orderConsignments_Resource"] | components["schemas"]["orderConsignment_Get"];
        /** shippingAddresses_Resource */
        shippingAddresses_Resource: {
            /** @description URL of the shipping address for API requests. */
            url?: string;
            resource?: string;
        };
        /** coupons_Resource */
        coupons_Resource: {
            /** @description URL of the coupons for API requests. */
            url?: string;
            /** @description Resource of the coupons. */
            resource?: string;
        };
        /** billingAddress_Resp */
        billingAddress_Resp: {
            first_name?: string;
            last_name?: string;
            company?: string;
            street_1?: string;
            street_2?: string;
            city?: string;
            state?: string;
            /** @description The billing address must include the ZIP code. The ZIP code must be two or more characters. */
            zip: string;
            country?: string;
            country_iso2?: string;
            phone?: string;
            email?: string;
            form_fields?: components["schemas"]["formFields"][];
        };
        /** orderFees_Resource */
        orderFees_Resource: {
            /** @description URL where you can use a GET request to get the order fees. */
            url?: string;
            /** @description Path where you can use a GET request to get the order fees. */
            resource?: string;
        };
        /**
         * OrderFeesRespType
         * @description The type of the fee.
         * @enum {string}
         */
        OrderFeesRespType: "custom_fee";
        /**
         * OrderFeesRespBaseCost
         * @description The base fee cost value. (Float, Float-As-String, Integer)
         */
        OrderFeesRespBaseCost: string | number;
        /**
         * OrderFeesRespCostExTax
         * @description The fee cost value excluding tax. (Float, Float-As-String, Integer)
         */
        OrderFeesRespCostExTax: string | number;
        /**
         * OrderFeesRespCostIncTax
         * @description The fee cost value including tax. (Float, Float-As-String, Integer)
         */
        OrderFeesRespCostIncTax: string | number;
        /**
         * OrderFeesRespCostTax
         * @description The tax amount on the fee cost. (Float, Float-As-String, Integer)
         */
        OrderFeesRespCostTax: string | number;
        /** orderFees_Resp */
        orderFees_Resp: {
            /** @description The unique numeric identifier of the fees object. */
            id?: number;
            /** @description The type of the fee. */
            type?: components["schemas"]["OrderFeesRespType"];
            /** @description The display name of the fee targeting customers. */
            display_name_customer?: string;
            /** @description The display name of the fee targeting shoppers. */
            display_name_merchant?: string;
            /** @description The source of the request. */
            source?: string;
            /** @description The base fee cost value. (Float, Float-As-String, Integer) */
            base_cost?: components["schemas"]["OrderFeesRespBaseCost"];
            /** @description The fee cost value excluding tax. (Float, Float-As-String, Integer) */
            cost_ex_tax?: components["schemas"]["OrderFeesRespCostExTax"];
            /** @description The fee cost value including tax. (Float, Float-As-String, Integer) */
            cost_inc_tax?: components["schemas"]["OrderFeesRespCostIncTax"];
            /** @description The tax amount on the fee cost. (Float, Float-As-String, Integer) */
            cost_tax?: components["schemas"]["OrderFeesRespCostTax"];
            /** @description A unique numeric identifier for the tax class. If not persisted or null, the default fee tax class from the control panel is used. */
            tax_class_id?: number | null;
        };
        /** OrderRespOnlyFees1 */
        OrderRespOnlyFees1: components["schemas"]["orderFees_Resp"][];
        /** OrderRespOnlyFees */
        OrderRespOnlyFees: components["schemas"]["orderFees_Resource"] | components["schemas"]["OrderRespOnlyFees1"];
        /**
         * OrderSharedPaymentProviderId
         * @description The external Transaction ID/Payment ID within this order’s payment provider (if a payment provider was used).
         */
        OrderSharedPaymentProviderId: string | number;
        /**
         * order_Resp
         * @description Order object returned in responses.
         */
        order_Resp: {
            /** @description Read-only. The ID of the order. */
            id?: number;
            /** @description A read-only value representing the last modification of the order. Do not attempt to modify or set this value in a POST or PUT request. RFC-2822. This date time is always in UTC in the api response. */
            date_modified?: string;
            /** @description A read-only value representing the date when the order is fully shipped. Do not attempt to modify or set this value in a POST or PUT request. RFC-2822 */
            date_shipped?: string;
            /** @description The cart ID from which this order originated, if applicable. Correlates with the Cart API. This is a read-only field; do not set or modify its value in a POST or PUT request. */
            cart_id?: string | null;
            /** @description The status will include one of the (string, options) - values defined under Order Statuses. This value is read-only. Do not attempt to modify or set this value in a POST or PUT operation. */
            status?: string;
            /** @description A read-only value. Do not attempt to set or modify this value in a POST or PUT request. (Float, Float-As-String, Integer) */
            subtotal_tax?: string;
            /** @description A read-only value. Do not attempt to modify or set this value in a POST or PUT request. (Float, Float-As-String, Integer) */
            shipping_cost_tax?: string;
            /** @description Shipping-cost tax class. A read-only value. Do not attempt to modify or set this value in a POST or PUT request. (NOTE: Value ignored if automatic tax is enabled on the store.) */
            shipping_cost_tax_class_id?: number;
            /** @description A read-only value. Do not attempt to modify or set this value in a POST or PUT request. (Float, Float-As-String, Integer) */
            handling_cost_tax?: string;
            /**
             * @description A read-only value. Do not attempt to set or modify this value in a POST or PUT request.
             *
             *     (NOTE: Value ignored if automatic tax is enabled on the store.)
             */
            handling_cost_tax_class_id?: number;
            /** @description A read-only value. Do not attempt to modify or set this value in a POST or PUT request. (Float, Float-As-String, Integer) */
            wrapping_cost_tax?: string;
            /**
             * @description A read-only value. Do not attempt to set or modify this value in a POST or PUT request.
             *
             *     NOTE: Value ignored if automatic tax is enabled on the store.
             */
            wrapping_cost_tax_class_id?: number;
            /**
             * @description The status of the order's payment. A read-only value. Do not attempt to set or modify this value in a POST or PUT request.
             *
             *     `additional action required` means the payment is waiting for the shopper to complete an extra step before it can proceed, such as 3-D Secure authentication, a redirect to the payment provider, or approving a BigCommerce Payments or PayPal Commerce Platform PayPal, Pay Later, Venmo or bank payment at PayPal. The order stays **Incomplete** while it waits.
             */
            payment_status?: components["schemas"]["OrderRespOnlyPaymentStatus"];
            /** @description Represents the store credit that the shopper has redeemed on this individual order. This is a read-only value. Do not pass in a POST or PUT request. (Float, Float-As-String, Integer) */
            store_credit_amount?: string;
            /** @description A read-only value. Do not pass in a POST or PUT request. (Float, Float-As-String, Integer) */
            gift_certificate_amount?: string;
            /** @description The display currency ID. Depending on the currency selected, the value can be different from the transactional currency. A read-only value. Do not pass in a POST or PUT request. In v2 display currency is set to the transactional currency, ''default_currency_id''. */
            currency_id?: number;
            /** @description The currency code of the display currency used to present prices to the shopper on the storefront. Depending on the currency selected, the value can be different from the transactional currency. A read-only value. Do not pass in a POST or PUT request. */
            currency_code?: string;
            /** @description The exchange rate between the store’s default currency and the display currency. A read-only value. Do not pass in a POST or PUT request. For orders created using the V2 endpoints, this value is always 1 (only in the storefront this value can be different to 1). (Float, Float-As-String, Integer) */
            currency_exchange_rate?: string;
            /** @description The transactional currency ID. A read-only value. Do not pass in a POST or PUT request. */
            default_currency_id?: number;
            /** @description The currency code of the transactional currency the shopper pays in. */
            default_currency_code?: string;
            /** @description The currency code of the storeʼs default currency. */
            store_default_currency_code?: string;
            /** @description The exchange rate between the storeʼs default currency and the transactional currency used in the order. */
            store_default_to_transactional_exchange_rate?: string;
            /** @description A read-only value. Do not pass in a POST or PUT request. (Float, Float-As-String, Integer) */
            coupon_discount?: string;
            /**
             * Format: double
             * @description The number of shipping addresses associated with this transaction. A read-only value. Do not pass in a POST or PUT.
             */
            shipping_address_count?: number;
            /** @description Indicates whether the order is deleted/archived. When set to true in a PUT request, it has the same result as the DELETE an order request. */
            is_deleted?: boolean;
            /** @description Total tax amount for the order. A value of `0` doesn't indicate a tax-exempt customer; tax-exempt status lives in the `tax_exempt_category` field of the customer record, not on the order. */
            total_tax?: string;
            /**
             * @description Indicate whether the order's base prices include tax.
             *
             *     If true, the base prices are inclusive of tax, and the values of `subtotal_inc_tax`, `shipping_cost_inc_tax`, `handling_cost_inc_tax`, `wrapping_cost_inc_tax` and `total_inc_tax` are not estimated but actual values and can be reliable for accounting purposes.
             *
             *     If false, the base prices are exclusive of tax, and the values of `subtotal_ex_tax`, `shipping_cost_ex_tax`, `handling_cost_ex_tax`, `wrapping_cost_ex_tax` and `total_ex_tax` are not estimated but actual values and can be reliable for accounting purposes.
             */
            is_tax_inclusive_pricing?: boolean;
            /** @description Indicates whether the shopper has selected an opt-in check box (on the checkout page) to receive emails. A read-only value. Do not pass in a POST or PUT. */
            is_email_opt_in?: boolean;
            consignments?: components["schemas"]["OrderRespOnlyConsignments"];
            products?: components["schemas"]["products_Resource"];
            shipping_addresses?: components["schemas"]["shippingAddresses_Resource"];
            coupons?: components["schemas"]["coupons_Resource"];
            billing_address?: components["schemas"]["billingAddress_Resp"];
            fees?: components["schemas"]["OrderRespOnlyFees"];
            /** @description The shipping expectation message shown to the customer when the order contains a backordered item. `null` when the order has no backordered items. */
            backorder_shipping_expectation_message?: string | null;
            /** @description The value of the base handling cost. The value can't be negative. (Float, Float-As-String, Integer) */
            base_handling_cost?: string;
            /** @description The value of the base shipping cost. The value can't be negative. (Float, Float-As-String, Integer) */
            base_shipping_cost?: string;
            /** @description The value of the base wrapping cost expressed as a floating point number to four decimal places in string format. The value can't be negative. */
            base_wrapping_cost?: string;
            /** @description Shows where the order originated. The channel_id defaults to 1. The value must match the ID of a valid and enabled channel. If the ID refers to a non-existing or disconnected channel, the POST and PUT `/v2/orders` endpoints return a validation error. */
            channel_id?: number;
            /**
             * Format: double
             * @description The ID of the customer who placed the order. `0` indicates a guest checkout. Use this ID with the Customers API to look up customer attributes that aren't stored on the order, such as `tax_exempt_category`.
             */
            customer_id?: number;
            /** @description Message that the customer entered (number, options) -o the `Order Comments` box during checkout. */
            customer_message?: string | null;
            /** @description The date the order was created, formatted in the RFC-2822 standard. You set this attribute on Order creation (POST) to support the migration of historical orders. If you do not provide a value, then it will default to the current date/time. e.g., `Tue, 20 Nov 2012 00:00:00 +0000`. This date time is always in UTC in the api response. */
            date_created?: string;
            /** @description Amount of discount for this transaction. The value can't be negative. (Float, Float-As-String, Integer) */
            discount_amount?: string;
            /**
             * @description Reflects the origin of the order, such as the storefront, the control panel, a manual order, the Orders API, the Checkout API, or an integration with an external platform. It can affect the order's icon and source shown in the control panel order list. Orders created with the API default to `external`.
             *
             *     Allowed values: `www` (Desktop) | `iphone` (iPhone) | `ipad` (iPad) | `android` (Android) | `mobile` (Mobile) | `manual` (manual order) | `external` (Orders API)  | `buybutton` (Buy Button) | `amazon` (Amazon) | `ebay` (eBay) | `facebookshop` (Facebook Shop) | `facebookcheckout` (Facebook Checkout) | `facebookmarketplace` (Facebook Marketplace) | `pinterest` (Pinterest) | `socialshop` (Social Shop)
             */
            order_source?: string;
            /** @description If the order was placed through eBay, the eBay order number will be included. Otherwise, the value will be `0`. */
            ebay_order_id?: string;
            /** @description The order ID in another system, such as the Amazon order ID if this is an Amazon order. This field can be set with a POST request, but it is read-only in PUT requests. */
            external_id?: string | null;
            /** @description The merchant ID represents an upstream order from an external system. It is the source of truth for orders. After setting it, you cannot write to or update the `external_merchant_id`. For example, you can update the Facebook by Meta page ID in a POST request, but a PUT request to update the order will return a 400 error. Please remove it from your request before trying again. */
            external_merchant_id?: string | null;
            /**
             * @description This value identifies an external system that generated the order and submitted it to BigCommerce with the Orders API.
             *     * When supplying the value, we recommend combining the type of system and vendor, e.g., ERP (Acumatica) or POS (Square).
             *     * If you are migrating historical orders processed on another eCommerce platform to BigCommerce, supply the following code as the value: M-MIG. This code will exclude historical orders from the store’s GMV/order count, which factors into pricing. Orders created with this code also don't deduct inventory from the store.
             *     * If you do not provide a value, then it will default to null.
             */
            external_source?: string | null;
            /** @description The full name of the country where the customer made the purchase, based on the IP. */
            geoip_country?: string;
            /** @description The country where the customer made the purchase, in ISO2 format, based on the IP. */
            geoip_country_iso2?: string;
            /** @description The value of the handling cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_ex_tax?: string;
            /** @description The value of the handling cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_inc_tax?: string;
            /**
             * @description IPv4 Address of the customer, if known.
             *
             *     Note: You can set either `ip_address` or `ip_address_v6`. Setting the `ip_address` value will reset the `ip_address_v6` value and vice versa.
             */
            ip_address?: string;
            /**
             * @description IPv6 Address of the customer, if known.
             *
             *     Note: You can set either `ip_address` or `ip_address_v6`. Setting the `ip_address_v6` value will reset the `ip_address` value and vice versa.
             */
            ip_address_v6?: string;
            /**
             * Format: double
             * @description The number of items that have been shipped.
             */
            items_shipped?: number;
            /**
             * Format: double
             * @description The total number of items in the order.
             */
            items_total?: number;
            /** @description Whether this is an order for digital products. */
            order_is_digital?: boolean;
            /** @description The payment method for this order. For example, `Manual`, `Credit Card`, `cash`, `Test Payment Gateway`, etc. */
            payment_method?: string;
            /** @description The external Transaction ID/Payment ID within this order’s payment provider (if a payment provider was used). */
            payment_provider_id?: components["schemas"]["OrderSharedPaymentProviderId"] | null;
            /** @description The amount refunded from this transaction. The value can't be negative. (Float, Float-As-String, Integer) */
            refunded_amount?: string;
            /** @description The value of shipping cost, excluding tax. When specified in a POST or PUT request, the field `shipping_cost_inc_tax` is also required. The value can't be negative (Float, Float-As-String, Integer) */
            shipping_cost_ex_tax?: string;
            /** @description The value of shipping cost, including tax. When specified in a POST or PUT request, the field `shipping_cost_ex_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            shipping_cost_inc_tax?: string;
            /** @description Any additional notes for staff. */
            staff_notes?: string;
            /** @description The status ID of the order. */
            status_id?: number;
            /** @description Override value for subtotal excluding tax. The value can't be negative. If specified, the field `subtotal_inc_tax` is also required. (Float, Float-As-String, Integer) */
            subtotal_ex_tax?: string;
            /** @description Override value for subtotal including tax. The value can't be negative. If specified, the field `subtotal_ex_tax` is also required. (Float, Float-As-String, Integer) */
            subtotal_inc_tax?: string;
            /**
             * @description Read-only.
             *     BasicTaxProvider - Tax is set to manual and order is created in the store.
             *
             *     AvaTaxProvider - Tax is set to automatic and order is created in the store. Used for Avalara.
             *
             *     "" (empty string) - The order is created with the API, or the tax provider is unknown.
             */
            tax_provider_id?: string;
            /**
             * @description The customer’s locale. The supported formats are:
             *     - 2-char lowercase characters. e.g., `en`
             *     - 3-char lowercase characters. e.g., `asa`
             *     - 5-char the language code is 2 lowercase characters and the region code is 2 uppercase characters, with `-` in the middle. e.g., `en-US`
             *     - 6-char the language code is 2 lowercase character and the region code is three digit number, with `-` in the middle. e.g., `es-419`
             */
            customer_locale?: string;
            /** @description The order ID in another system, such as the Amazon Order ID if this is an Amazon order. After setting it, you can update this field using a POST or PUT request. */
            external_order_id?: string;
            /** @description Override value for the total, excluding tax. If specified, the field `total_inc_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            total_ex_tax?: string;
            /** @description Override value for the total, including tax. If specified, the field `total_ex_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            total_inc_tax?: string;
            /** @description The value of the wrapping cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_ex_tax?: string;
            /** @description The value of the wrapping cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_inc_tax?: string;
        };
        /**
         * OrdersOrderIdPutParametersIncludeSchemaItems
         * @enum {string}
         */
        OrdersOrderIdPutParametersIncludeSchemaItems: "consignments" | "consignments.line_items" | "fees";
        /**
         * OrdersOrderIdPutParametersConsignmentStructure
         * @enum {string}
         */
        OrdersOrderIdPutParametersConsignmentStructure: "object";
        /** billingAddress_Put */
        billingAddress_Put: {
            first_name?: string;
            last_name?: string;
            company?: string;
            street_1?: string;
            street_2?: string;
            city?: string;
            state?: string;
            /** @description The billing address must include the ZIP code. The ZIP code must be two or more characters. */
            zip: string;
            country?: string;
            country_iso2?: string;
            phone?: string;
            email?: string;
            form_fields?: components["schemas"]["formFields"][];
        };
        /** pickupConsignmentLocation_Put */
        pickupConsignmentLocation_Put: {
            /** @description The name of the pickup location. */
            name?: string;
            /** @description The code of the pickup location. */
            code?: string;
            /** @description Street address (first line). */
            address_line_1?: string;
            /** @description Street address (second line). */
            address_line_2?: string;
            city?: string;
            state?: string;
            postal_code?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_alpha2?: string;
            /** @description Pickup locationʼs email address. */
            email?: string;
            /** @description Pickup locationʼs phone number. */
            phone?: string;
        };
        /**
         * orderCustomProduct_Put
         * @description **Usage notes:**
         *
         *     To `add` a custom product to an existing order, don't include `id` in the payload. You must provide a non-empty value for at least one of these fields: `name`, `name_customer`, or `name_merchant`.
         *     To `update` an order product line, `id` is required. The payload should only contain the fields that need to be updated. You cannot change omitted fields.
         *
         *     Note the following constraints and default field values:
         *      - Empty strings `''` and `null` are invalid for `xxx`, `xxx_customer`, and `xxx_merchant`.
         *      - `name` and `name_customer` always hold the same value; updating either `name` or `name_customer` will change the value for both of those fields.
         *      - If both fields `name` and `name_customer` are present, they must have the same value.
         *      - When updating an existing order product, if you omit both fields `name` and `name_customer` from the request, they will not be updated.
         *      - When updating an existing order product, if you omit `name_merchant` from the request, it will not be updated.
         *      - When adding a product, if you omit `name_merchant`, it will be set to the value of `name` (or `name_customer`).
         *      - When adding a new product to an existing order, if you omit both fields `name` and `name_customer`, they will be set to the value of `name_merchant`.
         */
        orderCustomProduct_Put: {
            /** @description Alias for name_customer. The product name that is shown to customer in storefront. */
            name: string;
            /** @description The product name that is shown to customer in storefront. */
            name_customer?: string;
            /** @description The product name that is shown to the merchant in the control panel. */
            name_merchant?: string;
            /** @description The quantity of the line item. The value can't be negative. */
            quantity: number;
            /** Format: double */
            price_ex_tax: number;
            /** Format: double */
            price_inc_tax: number;
            sku?: string;
            upc?: string;
            /** @description ID of the product line. */
            id?: number;
        };
        /** OrderCatalogProductPostProductOptionsItems */
        OrderCatalogProductPostProductOptionsItems: {
            /** @description Numeric ID of an option applied to the product from a list of options available to the product. This field has the same value as `product_option_id` when [retrieving products in an order](/developer/api-reference/rest/admin/management/orders/order-products/get-order-products). */
            id?: number;
            /**
             * @description Depending on the option type, value can be one of the following:
             *     - The variant option value id or the modifier value id for modifier types with a list of defined values, such as drop down or checkbox modifiers.
             *     - The modifier value for modifier types without a list of defined values, such as text field or date field modifiers.
             *
             *     Notes:
             *     - The API does not currently support the following option types:
             *       - File upload
             *       - Pick list
             *     - For date modifiers use either the `YYYY-MM-DDThh:mm:ss±hh:mm` or the `YYYY-MM-DD` ISO-8601 formats. The date field modifier values are saved and returned as timestamps. For values entered using the YYYY-MM-DD format, the store timezone is used when creating the timestamp.
             *     - For multi-line text field modifiers, use the `\n` characters for separating the lines.
             */
            value?: string;
            /** @description Alias for display_name_customer. The product option name that is shown to customer in storefront. `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            display_name?: string;
            /** @description The product option name that is shown to customer in storefront. `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            display_name_customer?: string;
            /** @description The product option name that is shown to the merchant in the control panel. */
            display_name_merchant?: string;
            /** @description Alias for display_value_customer. The product option value that is shown to customer in storefront. `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            display_value?: string;
            /** @description The product option value that is shown to the merchant in the control panel. */
            display_value_merchant?: string;
            /** @description The product option value that is shown to a customer in storefront.`xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            display_value_customer?: string;
        };
        /**
         * orderCatalogProduct_Put
         * @description **Usage notes**
         *
         *      To `add` a product to an existing order, don't include `id` in the payload. When adding a product with variants, `product_options` are required.
         *      To `update` an order product line, `id` is required. The payload should only contain the fields that need to be updated. The fields that you omit will not be changed.
         *
         *      Note the following constraints and default field values:
         *      - `xxx` and `xxx_customer` always hold the same value. Updating either `xxx` or `xxx_customer` will change the value of both fields.
         *      - If both fields `xxx` and `xxx_customer` are present, they must have same value.
         *      - Empty strings `''` and `null` are invalid for `xxx`, `xxx_customer`, and `xxx_merchant`.
         *      - When updating an existing order product, if you omit `xxx_merchant`, it will not be changed.
         *      - When updating an existing order product, if you omit both `xxx` and `xxx_customer`, they will not be changed.
         *      - When adding a product, if you omit `xxx_merchant`, or both `xxx` and `xxx_customer`, they will default to the catalog value.
         */
        orderCatalogProduct_Put: {
            product_id?: number;
            /** @description Alias for `name_customer`. The product name that is shown to customer in storefront. `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            name?: string;
            /** @description The product name that is shown to customer in storefront. `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            name_customer?: string;
            /** @description The product name that is shown to the merchant in the control panel. */
            name_merchant?: string;
            /** @description List of product variant options and modifiers. `product_options` are required when adding a product with variants and not specifying the `variant_id`, or when products have mandatory modifiers. */
            product_options?: components["schemas"]["OrderCatalogProductPostProductOptionsItems"][];
            /** @description The quantity of the line item. The value can't be negative. */
            quantity?: number;
            /** @description The number of units in this line item that are backordered. Requires `quantity` in the same product entry. Only stores with backorders enabled store this value; other stores return a 400 error if this field included in request payload. */
            quantity_backordered?: number;
            /** Format: double */
            price_inc_tax?: number;
            /** Format: double */
            price_ex_tax?: number;
            upc?: string;
            /** @description Products `variant_id`. PUT or POST. This field is not available for custom products. */
            variant_id?: number;
            /** @description ID of the gift wrapping that will be used for this product. If provided, then `wrapping_cost_ex_tax` and `wrapping_cost_inc_tax` are required. When updating an order product line item, if `wrapping_id` is set to `0` and no other wrapping fields are provided,then the wrapping will be removed from the order product. */
            wrapping_id?: number;
            /** @description If the `wrapping_id` is provided, this field will populate with the name of the gift wrapping that is to be used. */
            wrapping_name?: string;
            wrapping_message?: string;
            /**
             * Format: double
             * @description The total wrapping cost for the line item, excluding tax. When provided, this value should equal the per-unit wrapping cost times `quantity`. The value can't be negative.
             */
            wrapping_cost_ex_tax?: number;
            /**
             * Format: double
             * @description The total wrapping cost for the line item, including tax. When provided, this value should equal the per-unit wrapping cost times `quantity`. The value can't be negative.
             */
            wrapping_cost_inc_tax?: number;
            /** @description The order product `id`. To add a product to an existing order, donʼt include `id` in the payload. `id` is required when updating an order product. */
            id?: number;
        };
        /** orderProduct_Put */
        orderProduct_Put: components["schemas"]["orderCustomProduct_Put"] | components["schemas"]["orderCatalogProduct_Put"];
        /** pickupConsignment_Put */
        pickupConsignment_Put: {
            /** @description A name for the pickup method that can be displayed to shoppers. */
            pickup_method_display_name?: string;
            /** @description A message for shoppers explaining how to collect their pickup order. */
            collection_instructions?: string;
            /** @description A message for shoppers indicating the estimated time their pickup order will be ready for collection. */
            collection_time_description?: string;
            /** @description ID of the pickup consignment to update. */
            id: number;
            /** @description ID of the pickup method. */
            pickup_method_id?: number;
            location?: components["schemas"]["pickupConsignmentLocation_Put"];
            line_items?: components["schemas"]["orderProduct_Put"][];
        };
        /** orderConsignment_Put */
        orderConsignment_Put: {
            pickups?: components["schemas"]["pickupConsignment_Put"][];
        };
        /**
         * OrderPutPaymentProviderId
         * @description The external Transaction ID/Payment ID within this order’s payment provider (if a payment provider was used).
         */
        OrderPutPaymentProviderId: string | number;
        /**
         * OrderRemoveProductPutQuantity
         * @description Set to `0` to remove the product from the order. The line item stays on the order with a quantity of `0` and no longer counts toward the order totals.
         * @enum {string}
         */
        OrderRemoveProductPutQuantity: "0";
        /** OrderRemoveProductPutProductOptionsItems */
        OrderRemoveProductPutProductOptionsItems: {
            /** @description The ID of the product option. */
            id?: number;
            /** @description The value of the product option. For variant options, this is the option value ID. */
            value?: string;
        };
        /** orderRemoveProduct_Put */
        orderRemoveProduct_Put: {
            /** @description The `id` returned from a request to the [List order products](/developer/api-reference/rest/admin/management/orders/order-products/get-order-products) or the [Get an order product](/developer/api-reference/rest/admin/management/orders/order-products/get-order-product) endpoint. */
            id?: number;
            /** @description The numeric ID of the product. */
            product_id?: number;
            /** @description Set to `0` to remove the product from the order. The line item stays on the order with a quantity of `0` and no longer counts toward the order totals. */
            quantity?: components["schemas"]["OrderRemoveProductPutQuantity"];
            /** @description List of product variant options and modifiers. `product_options` are required when removing a product with variants and not specifying the `variant_id`, or when products have mandatory modifiers. */
            product_options?: components["schemas"]["OrderRemoveProductPutProductOptionsItems"][];
        };
        /** OrderPutProductsItems */
        OrderPutProductsItems: components["schemas"]["orderCatalogProduct_Put"] | components["schemas"]["orderCustomProduct_Put"] | components["schemas"]["orderRemoveProduct_Put"];
        /**
         * OrderPutShippingAddressesItems
         * @description Shipping Address properties common to all requests and responses.
         */
        OrderPutShippingAddressesItems: {
            id?: number;
            first_name?: string;
            last_name?: string;
            company?: string;
            /** @description Street address (first line). */
            street_1?: string;
            /** @description Street address (second line). */
            street_2?: string;
            city?: string;
            state?: string;
            /** @description Zip or postal code, as a string. */
            zip?: string;
            country?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_iso2?: string;
            /** @description Recipient’s telephone number. */
            phone?: string;
            /** @description Recipient’s email address. */
            email?: string;
            /** @description Text code identifying the BigCommerce shipping module selected by the customer. */
            shipping_method?: string;
            form_fields?: components["schemas"]["formFields"][];
        };
        /**
         * OrderFeesPutType
         * @description The type of the fee.
         * @enum {string}
         */
        OrderFeesPutType: "custom_fee";
        /**
         * OrderFeesPutCostExTax
         * @description The fee cost value excluding tax. (Float, Float-As-String, Integer)
         */
        OrderFeesPutCostExTax: string | number;
        /**
         * OrderFeesPutCostIncTax
         * @description The fee cost value including tax. (Float, Float-As-String, Integer)
         */
        OrderFeesPutCostIncTax: string | number;
        /**
         * OrderFeesPutCostTax
         * @description The tax amount on the fee cost. (Float, Float-As-String, Integer) NOTE - At least two of the following fields (cost_ex_tax, cost_inc_tax, and cost_tax) must be included in the request.
         */
        OrderFeesPutCostTax: string | number;
        /** orderFees_Put */
        orderFees_Put: {
            /** @description The unique numeric identifier of the fees object. */
            id?: number;
            /** @description The type of the fee. */
            type?: components["schemas"]["OrderFeesPutType"];
            /** @description The display name of the fee targeting customers. */
            display_name_customer?: string;
            /** @description The display name of the fee shown to the merchant in the control panel. NOTE - At least one of the following fields (display_name_customer, display_name_merchant) must be included in the request. */
            display_name_merchant?: string;
            /** @description The source of the request. */
            source?: string;
            /** @description The fee cost value excluding tax. (Float, Float-As-String, Integer) */
            cost_ex_tax?: components["schemas"]["OrderFeesPutCostExTax"];
            /** @description The fee cost value including tax. (Float, Float-As-String, Integer) */
            cost_inc_tax?: components["schemas"]["OrderFeesPutCostIncTax"];
            /** @description The tax amount on the fee cost. (Float, Float-As-String, Integer) NOTE - At least two of the following fields (cost_ex_tax, cost_inc_tax, and cost_tax) must be included in the request. */
            cost_tax?: components["schemas"]["OrderFeesPutCostTax"];
            /** @description A unique numeric identifier for the tax class. If not provided or null, the default fee tax class from the control panel is used. */
            tax_class_id?: number | null;
        };
        /** order_Put */
        order_Put: {
            /** @description The value of the base handling cost. The value can't be negative. (Float, Float-As-String, Integer) */
            base_handling_cost?: string;
            /** @description The value of the base shipping cost. The value can't be negative. (Float, Float-As-String, Integer) */
            base_shipping_cost?: string;
            /** @description The value of the base wrapping cost expressed as a floating point number to four decimal places in string format. The value can't be negative. */
            base_wrapping_cost?: string;
            billing_address?: components["schemas"]["billingAddress_Put"];
            /** @description Shows where the order originated. The channel_id defaults to 1. The value must match the ID of a valid and enabled channel. If the ID refers to a non-existing or disconnected channel, the POST and PUT `/v2/orders` endpoints return a validation error. */
            channel_id?: number;
            consignments?: components["schemas"]["orderConsignment_Put"];
            /** @description The ID of the customer placing the order. Use `0` for a guest order. */
            customer_id?: number;
            /** @description Message that the customer entered in the `Order Comments` box during checkout. */
            customer_message?: string;
            /** @description The date the order was created, formatted in the RFC-2822 standard, e.g., `Tue, 20 Nov 2012 00:00:00 +0000`. Supply this value to support the migration of historical orders. If omitted, the existing value is unchanged. */
            date_created?: string;
            /** @description A read-only field displays the currency code of the [transactional currency](/developer/docs/admin/store-configuration/currencies#display-vs-transactional) the shopper uses. */
            default_currency_code?: string;
            /** @description Amount of discount for this transaction. The value can't be negative. (Float, Float-As-String, Integer) */
            discount_amount?: string;
            /**
             * @description Reflects the origin of the order, such as the storefront, the control panel, a manual order, the Orders API, the Checkout API, or an integration with an external platform. It can affect the order's icon and source shown in the control panel order list. Orders created with the API default to `external`.
             *
             *     Allowed values: `www` (Desktop) | `iphone` (iPhone) | `ipad` (iPad) | `android` (Android) | `mobile` (Mobile) | `manual` (manual order) | `external` (Orders API) | `buybutton` (Buy Button) | `amazon` (Amazon) | `ebay` (eBay) | `facebookshop` (Facebook Shop) | `facebookcheckout` (Facebook Checkout) | `facebookmarketplace` (Facebook Marketplace) | `pinterest` (Pinterest) | `socialshop` (Social Shop)
             */
            order_source?: string;
            /** @description If the order was placed through eBay, the eBay order number will be included. Otherwise, the value will be `0`. */
            ebay_order_id?: string;
            /**
             * @description This value identifies an external system that generated the order and submitted it to BigCommerce with the Orders API.
             *     * When supplying the value, we recommend combining the type of system and vendor, e.g., ERP (Acumatica) or POS (Square).
             *     * If you are migrating historical orders processed on another eCommerce platform to BigCommerce, supply the following code as the value: M-MIG. This code will exclude historical orders from the store’s GMV/order count, which factors into pricing. Also, this code will not affect the `total_sold` on products for imported orders.
             *     * If you do not provide a value, then it will default to null.
             */
            external_source?: string | null;
            /** @description The full name of the country where the customer made the purchase, based on the IP. */
            geoip_country?: string;
            /** @description The country where the customer made the purchase, in ISO2 format, based on the IP. */
            geoip_country_iso2?: string;
            /** @description The value of the handling cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_ex_tax?: string;
            /** @description The value of the handling cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_inc_tax?: string;
            /**
             * @description IPv4 Address of the customer, if known.
             *
             *     Note: You can set either `ip_address` or `ip_address_v6`. Setting the `ip_address` value will reset the `ip_address_v6` value and vice versa.
             */
            ip_address?: string;
            /**
             * @description IPv6 Address of the customer, if known.
             *
             *     Note: You can set either `ip_address` or `ip_address_v6`. Setting the `ip_address_v6` value will reset the `ip_address` value and vice versa.
             */
            ip_address_v6?: string;
            /**
             * Format: double
             * @description The number of items that have been shipped.
             */
            items_shipped?: number;
            /** @description The total number of items in the order. Read-only. The API computes this value from the order's products and ignores it in a PUT request. */
            items_total?: number;
            /** @description Whether this is an order for digital products. Read-only. The API computes this value from the order's products and ignores it in a PUT request. */
            order_is_digital?: boolean;
            /** @description Indicates whether the order is archived. Set to `true` to archive the order, which has the same effect as the Archive an order endpoint. Set to `false` to restore an archived order. */
            is_deleted?: boolean;
            /** @description The payment method for this order. For example, `Manual`, `Credit Card`, `Cash`,`Test Payment Gateway`, etc. */
            payment_method?: string;
            /** @description The external Transaction ID/Payment ID within this order’s payment provider (if a payment provider was used). */
            payment_provider_id?: components["schemas"]["OrderPutPaymentProviderId"];
            products?: components["schemas"]["OrderPutProductsItems"][];
            /** @description The amount refunded from this transaction. The value can't be negative. (Float, Float-As-String, Integer) */
            refunded_amount?: string;
            /** @description The value of shipping cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            shipping_cost_ex_tax?: string;
            /** @description The value of shipping cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            shipping_cost_inc_tax?: string;
            /** @description Any additional notes for staff. */
            staff_notes?: string;
            shipping_addresses?: components["schemas"]["OrderPutShippingAddressesItems"][];
            /** @description The status ID of the order. */
            status_id?: number;
            /** @description Override value for subtotal excluding tax. The value can't be negative. If specified, the field `subtotal_inc_tax` is also required. (Float, Float-As-String, Integer) */
            subtotal_ex_tax?: string;
            /** @description Override value for subtotal including tax. The value can't be negative. If specified, the field `subtotal_ex_tax` is also required. (Float, Float-As-String, Integer) */
            subtotal_inc_tax?: string;
            /**
             * @description Read-only. The API ignores this field in a PUT request.
             *
             *     BasicTaxProvider - Tax is set to manual and order is created in the store.
             *
             *     AvaTaxProvider - Tax is set to automatic and order is created in the store. Used for Avalara.
             *
             *     "" (empty string) - The order is created with the API, or the tax provider is unknown.
             */
            tax_provider_id?: string;
            /**
             * @description The customer’s locale. The supported formats are:
             *     - 2-char lowercase characters. e.g., `en`
             *     - 3-char lowercase characters. e.g., `asa`
             *     - 5-char the language code is 2 lowercase characters and the region code is 2 uppercase characters, with `-` in the middle. e.g., `en-US`
             *     - 6-char the language code is 2 lowercase character and the region code is three digit number, with `-` in the middle. e.g., `es-419`
             */
            customer_locale?: string;
            /** @description The order ID in another system, such as the Amazon Order ID if this is an Amazon order. After setting it, you can update this field using a POST or PUT request. */
            external_order_id?: string | null;
            /** @description Override value for the total, excluding tax. If specified, the field `total_inc_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            total_ex_tax?: string;
            /** @description Override value for the total, including tax. If specified, the field `total_ex_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            total_inc_tax?: string;
            /** @description The value of the wrapping cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_ex_tax?: string;
            /** @description The value of the wrapping cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_inc_tax?: string;
            fees?: components["schemas"]["orderFees_Put"][];
        };
        /** OrdersOrderIdPutResponsesContentApplicationJsonSchemaItemsDetails */
        OrdersOrderIdPutResponsesContentApplicationJsonSchemaItemsDetails: {
            invalid_reason?: string;
        };
        /** OrdersOrderIdPutResponsesContentApplicationJsonSchemaItems */
        OrdersOrderIdPutResponsesContentApplicationJsonSchemaItems: {
            status?: number;
            message?: string;
            details?: components["schemas"]["OrdersOrderIdPutResponsesContentApplicationJsonSchemaItemsDetails"];
        };
        /** ordersCountStatus */
        ordersCountStatus: {
            /** @description The ID of the type of order status. */
            id?: number;
            /** @description Name of the type of order status. */
            name?: string;
            /** @description System name of the type of order status. */
            system_label?: string;
            /** @description Custom order status label given in the control panel. */
            custom_label?: string;
            /** @description System description of the order status. */
            system_description?: string;
            /** @description Number of orders that exist with this status. */
            count?: number;
            /** @description The sort order of the order status from the control panel. */
            sort_order?: number;
        };
        /** ordersCount_Full */
        ordersCount_Full: {
            statuses?: components["schemas"]["ordersCountStatus"][];
            /**
             * Format: double
             * @description Total number of orders in the store.
             */
            count?: number;
        };
        /**
         * OrdersGetParametersSort
         * @enum {string}
         */
        OrdersGetParametersSort: "id" | "customer_id" | "date_created" | "date_modified" | "status_id" | "channel_id" | "external_id";
        /**
         * OrdersGetParametersIncludeSchemaItems
         * @enum {string}
         */
        OrdersGetParametersIncludeSchemaItems: "consignments" | "consignments.line_items" | "fees";
        /**
         * OrdersGetParametersConsignmentStructure
         * @enum {string}
         */
        OrdersGetParametersConsignmentStructure: "object";
        /**
         * OrdersPostParametersIncludeSchemaItems
         * @enum {string}
         */
        OrdersPostParametersIncludeSchemaItems: "consignments" | "consignments.line_items" | "fees";
        /**
         * OrdersPostParametersConsignmentStructure
         * @enum {string}
         */
        OrdersPostParametersConsignmentStructure: "object";
        /** billingAddress_Base */
        billingAddress_Base: {
            first_name?: string;
            last_name?: string;
            company?: string;
            street_1?: string;
            street_2?: string;
            city?: string;
            state?: string;
            /** @description The billing address must include the ZIP code. The ZIP code must be two or more characters. */
            zip: string;
            country?: string;
            country_iso2?: string;
            phone?: string;
            email?: string;
        };
        /**
         * orderCatalogProduct_Post
         * @description Note:
         *     - `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields.
         *     - If both fields `xxx` and `xxx_customer` are present, they must have same value.
         *     - Empty strings `''` and `null` are invalid for `xxx`, `xxx_customer`, and `xxx_merchant`.
         *     - `xxx`, `xxx_customer`, and `xxx_merchant` default to the value from `catalog` if not supplied in the request.
         */
        orderCatalogProduct_Post: {
            product_id?: number;
            /** @description Alias for `name_customer`. The product name that is shown to customer in storefront. `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            name?: string;
            /** @description The product name that is shown to customer in storefront. `xxx` and `xxx_customer` always hold the same value, updating either `xxx` or `xxx_customer` will change value for both of those fields. */
            name_customer?: string;
            /** @description The product name that is shown to the merchant in the control panel. */
            name_merchant?: string;
            /** @description List of product variant options and modifiers. `product_options` are required when adding a product with variants and not specifying the `variant_id`, or when products have mandatory modifiers. */
            product_options?: components["schemas"]["OrderCatalogProductPostProductOptionsItems"][];
            quantity?: number;
            /** @description The number of units in this line item that are backordered. Requires `quantity` in the same product entry. Only stores with backorders enabled store this value; other stores return a 400 error if this field included in request payload. */
            quantity_backordered?: number;
            /** Format: double */
            price_inc_tax?: number;
            /** Format: double */
            price_ex_tax?: number;
            upc?: string;
            /** @description Products `variant_id`. PUT or POST. This field is not available for custom products. */
            variant_id?: number;
            /** @description ID of the gift wrapping that will be used for this product. If provided, then `wrapping_cost_ex_tax` and `wrapping_cost_inc_tax` are required. When updating an order product line item, if `wrapping_id` is set to `0` and no other wrapping fields are provided,then the wrapping will be removed from the order product. */
            wrapping_id?: number;
            /** @description If the `wrapping_id` is provided, this field will populate with the name of the gift wrapping that is to be used. */
            wrapping_name?: string;
            wrapping_message?: string;
            /**
             * Format: double
             * @description The total wrapping cost for the line item, excluding tax. When provided, this value should equal the per-unit wrapping cost times `quantity`. The value can't be negative.
             */
            wrapping_cost_ex_tax?: number;
            /**
             * Format: double
             * @description The total wrapping cost for the line item, including tax. When provided, this value should equal the per-unit wrapping cost times `quantity`. The value can't be negative.
             */
            wrapping_cost_inc_tax?: number;
        };
        /**
         * orderCustomProduct_Post
         * @description **Usage notes**
         *
         *     Provide one of these fields with a non-empty value:
         *       - `name`
         *       - `name_customer`
         *       - `name_merchant`
         *
         *     Note the following constraints and default field values:
         *       - Null and `''` empty strings are invalid for `name`, `name_customer`, and `name_merchant`.
         *       - `name` and `name_customer` always share the same value; updating one updates the other.
         *       - When you omit both `name` and `name_customer`, they default to the value of `name_merchant`.
         *       - When you omit `name_merchant`, it defaults to the value that `name` and `name_customer` share.
         */
        orderCustomProduct_Post: {
            /** @description Alias for name_customer. The product name that is shown to customer in storefront. */
            name: string;
            /** @description The product name that is shown to customer in storefront. */
            name_customer?: string;
            /** @description The product name that is shown to the merchant in the control panel. */
            name_merchant?: string;
            quantity: number;
            /** Format: double */
            price_inc_tax: number;
            /** Format: double */
            price_ex_tax: number;
            upc?: string;
            sku?: string;
        };
        /** OrderPostProductsItems */
        OrderPostProductsItems: components["schemas"]["orderCatalogProduct_Post"] | components["schemas"]["orderCustomProduct_Post"];
        /**
         * OrderPostShippingAddressesItems
         * @description Shipping Address properties common to all requests and responses.
         */
        OrderPostShippingAddressesItems: {
            first_name?: string;
            last_name?: string;
            company?: string;
            /** @description Street address (first line). */
            street_1?: string;
            /** @description Street address (second line). */
            street_2?: string;
            city?: string;
            state?: string;
            /** @description Zip or postal code, as a string. */
            zip?: string;
            country?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_iso2?: string;
            /** @description Recipient’s telephone number. */
            phone?: string;
            /** @description Recipient’s email address. */
            email?: string;
            /** @description Text code identifying the BigCommerce shipping module selected by the customer. */
            shipping_method?: string;
        };
        /** pickupConsignmentLocation_Post */
        pickupConsignmentLocation_Post: {
            /** @description The name of the pickup location. */
            name?: string;
            /** @description The code of the pickup location. */
            code?: string;
            /** @description Street address (first line). */
            address_line_1?: string;
            /** @description Street address (second line). */
            address_line_2?: string;
            city?: string;
            state?: string;
            postal_code?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_alpha2?: string;
            /** @description Pickup locationʼs email address. */
            email?: string;
            /** @description Pickup locationʼs phone number. */
            phone?: string;
        };
        /** orderProduct_Post */
        orderProduct_Post: components["schemas"]["orderCustomProduct_Post"] | components["schemas"]["orderCatalogProduct_Post"];
        /** pickupConsignment_Post */
        pickupConsignment_Post: {
            /** @description A name for the pickup method that can be displayed to shoppers. */
            pickup_method_display_name?: string;
            /** @description A message for shoppers explaining how to collect their pickup order. */
            collection_instructions?: string;
            /** @description A message for shoppers indicating the estimated time their pickup order will be ready for collection. */
            collection_time_description?: string;
            /** @description ID of the pickup method. Inventory for the consignment's line items is checked and deducted at the location assigned to this pickup method. */
            pickup_method_id: number;
            location?: components["schemas"]["pickupConsignmentLocation_Post"];
            line_items: components["schemas"]["orderProduct_Post"][];
        };
        /** orderConsignment_Post */
        orderConsignment_Post: {
            pickups: components["schemas"]["pickupConsignment_Post"][];
        };
        /**
         * OrderFeesPostType
         * @description The type of the fee.
         * @enum {string}
         */
        OrderFeesPostType: "custom_fee";
        /**
         * OrderFeesPostCostExTax
         * @description The fee cost value excluding tax. (Float, Float-As-String, Integer)
         */
        OrderFeesPostCostExTax: string | number;
        /**
         * OrderFeesPostCostIncTax
         * @description The fee cost value including tax. (Float, Float-As-String, Integer)
         */
        OrderFeesPostCostIncTax: string | number;
        /**
         * OrderFeesPostCostTax
         * @description The tax amount on the fee cost. (Float, Float-As-String, Integer) NOTE - At least two of the following fields (cost_ex_tax, cost_inc_tax, and cost_tax) must be included in the request.
         */
        OrderFeesPostCostTax: string | number;
        /** orderFees_Post */
        orderFees_Post: {
            /** @description The type of the fee. */
            type?: components["schemas"]["OrderFeesPostType"];
            /** @description The display name of the fee targeting customers. */
            display_name_customer?: string;
            /** @description The display name of the fee shown to the merchant in the control panel. NOTE - At least one of the following fields (display_name_customer, display_name_merchant) must be included in the request. */
            display_name_merchant?: string;
            /** @description The source of the request. */
            source?: string;
            /** @description The fee cost value excluding tax. (Float, Float-As-String, Integer) */
            cost_ex_tax?: components["schemas"]["OrderFeesPostCostExTax"];
            /** @description The fee cost value including tax. (Float, Float-As-String, Integer) */
            cost_inc_tax?: components["schemas"]["OrderFeesPostCostIncTax"];
            /** @description The tax amount on the fee cost. (Float, Float-As-String, Integer) NOTE - At least two of the following fields (cost_ex_tax, cost_inc_tax, and cost_tax) must be included in the request. */
            cost_tax?: components["schemas"]["OrderFeesPostCostTax"];
            /** @description A unique numeric identifier for the tax class. If not provided or null, the default fee tax class from the control panel is used. */
            tax_class_id?: number | null;
        };
        /**
         * order_Post
         * @description Products and Billing address only required for POST operation.
         */
        order_Post: {
            /** @description The shipping expectation message shown to the customer when the order contains a backordered item. `null` when the order has no backordered items. */
            backorder_shipping_expectation_message?: string | null;
            /** @description The value of the base handling cost. The value can't be negative. (Float, Float-As-String, Integer) */
            base_handling_cost?: string;
            /** @description The value of the base shipping cost. The value can't be negative. (Float, Float-As-String, Integer) */
            base_shipping_cost?: string;
            /** @description The value of the base wrapping cost expressed as a floating point number to four decimal places in string format. The value can't be negative. */
            base_wrapping_cost?: string;
            /** @description Shows where the order originated. The channel_id defaults to 1. The value must match the ID of a valid and enabled channel. If the ID refers to a non-existing or disconnected channel, the POST and PUT `/v2/orders` endpoints return a validation error. */
            channel_id?: number;
            /**
             * Format: double
             * @description The ID of the customer who placed the order. `0` indicates a guest checkout. Use this ID with the Customers API to look up customer attributes that aren't stored on the order, such as `tax_exempt_category`.
             */
            customer_id?: number;
            /** @description Message that the customer entered (number, options) -o the `Order Comments` box during checkout. */
            customer_message?: string;
            /** @description The date the order was created, formatted in the RFC-2822 standard. You set this attribute on Order creation (POST) to support the migration of historical orders. If you do not provide a value, then it will default to the current date/time. e.g., `Tue, 20 Nov 2012 00:00:00 +0000`. This date time is always in UTC in the api response. */
            date_created?: string;
            /** @description Amount of discount for this transaction. The value can't be negative. (Float, Float-As-String, Integer) */
            discount_amount?: string;
            /**
             * @description Reflects the origin of the order, such as the storefront, the control panel, a manual order, the Orders API, the Checkout API, or an integration with an external platform. It can affect the order's icon and source shown in the control panel order list. Orders created with the API default to `external`.
             *
             *     Allowed values: `www` (Desktop) | `iphone` (iPhone) | `ipad` (iPad) | `android` (Android) | `mobile` (Mobile) | `manual` (manual order) | `external` (Orders API)  | `buybutton` (Buy Button) | `amazon` (Amazon) | `ebay` (eBay) | `facebookshop` (Facebook Shop) | `facebookcheckout` (Facebook Checkout) | `facebookmarketplace` (Facebook Marketplace) | `pinterest` (Pinterest) | `socialshop` (Social Shop)
             */
            order_source?: string;
            /** @description If the order was placed through eBay, the eBay order number will be included. Otherwise, the value will be `0`. */
            ebay_order_id?: string;
            /** @description The order ID in another system, such as the Amazon order ID if this is an Amazon order. This field can be set with a POST request, but it is read-only in PUT requests. */
            external_id?: string | null;
            /** @description The merchant ID represents an upstream order from an external system. It is the source of truth for orders. After setting it, you cannot write to or update the `external_merchant_id`. For example, you can update the Facebook by Meta page ID in a POST request, but a PUT request to update the order will return a 400 error. Please remove it from your request before trying again. */
            external_merchant_id?: string | null;
            /**
             * @description This value identifies an external system that generated the order and submitted it to BigCommerce with the Orders API.
             *     * When supplying the value, we recommend combining the type of system and vendor, e.g., ERP (Acumatica) or POS (Square).
             *     * If you are migrating historical orders processed on another eCommerce platform to BigCommerce, supply the following code as the value: M-MIG. This code will exclude historical orders from the store’s GMV/order count, which factors into pricing. Orders created with this code also don't deduct inventory from the store.
             *     * If you do not provide a value, then it will default to null.
             */
            external_source?: string | null;
            /** @description The full name of the country where the customer made the purchase, based on the IP. */
            geoip_country?: string;
            /** @description The country where the customer made the purchase, in ISO2 format, based on the IP. */
            geoip_country_iso2?: string;
            /** @description The value of the handling cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_ex_tax?: string;
            /** @description The value of the handling cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_inc_tax?: string;
            /**
             * @description IPv4 Address of the customer, if known.
             *
             *     Note: You can set either `ip_address` or `ip_address_v6`. Setting the `ip_address` value will reset the `ip_address_v6` value and vice versa.
             */
            ip_address?: string;
            /**
             * @description IPv6 Address of the customer, if known.
             *
             *     Note: You can set either `ip_address` or `ip_address_v6`. Setting the `ip_address_v6` value will reset the `ip_address` value and vice versa.
             */
            ip_address_v6?: string;
            /**
             * Format: double
             * @description The number of items that have been shipped.
             */
            items_shipped?: number;
            /**
             * Format: double
             * @description The total number of items in the order.
             */
            items_total?: number;
            /** @description Whether this is an order for digital products. */
            order_is_digital?: boolean;
            /** @description The payment method for this order. For example, `Manual`, `Credit Card`, `cash`, `Test Payment Gateway`, etc. */
            payment_method?: string;
            /** @description The external Transaction ID/Payment ID within this order’s payment provider (if a payment provider was used). */
            payment_provider_id?: components["schemas"]["OrderSharedPaymentProviderId"];
            /** @description The amount refunded from this transaction. The value can't be negative. (Float, Float-As-String, Integer) */
            refunded_amount?: string;
            /** @description The value of shipping cost, excluding tax. When specified in a POST or PUT request, the field `shipping_cost_inc_tax` is also required. The value can't be negative (Float, Float-As-String, Integer) */
            shipping_cost_ex_tax?: string;
            /** @description The value of shipping cost, including tax. When specified in a POST or PUT request, the field `shipping_cost_ex_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            shipping_cost_inc_tax?: string;
            /** @description Any additional notes for staff. */
            staff_notes?: string;
            /** @description The status ID of the order. */
            status_id?: number;
            /** @description Override value for subtotal excluding tax. The value can't be negative. If specified, the field `subtotal_inc_tax` is also required. (Float, Float-As-String, Integer) */
            subtotal_ex_tax?: string;
            /** @description Override value for subtotal including tax. The value can't be negative. If specified, the field `subtotal_ex_tax` is also required. (Float, Float-As-String, Integer) */
            subtotal_inc_tax?: string;
            /**
             * @description Read-only.
             *     BasicTaxProvider - Tax is set to manual and order is created in the store.
             *
             *     AvaTaxProvider - Tax is set to automatic and order is created in the store. Used for Avalara.
             *
             *     "" (empty string) - The order is created with the API, or the tax provider is unknown.
             */
            tax_provider_id?: string;
            /**
             * @description The customer’s locale. The supported formats are:
             *     - 2-char lowercase characters. e.g., `en`
             *     - 3-char lowercase characters. e.g., `asa`
             *     - 5-char the language code is 2 lowercase characters and the region code is 2 uppercase characters, with `-` in the middle. e.g., `en-US`
             *     - 6-char the language code is 2 lowercase character and the region code is three digit number, with `-` in the middle. e.g., `es-419`
             */
            customer_locale?: string;
            /** @description The order ID in another system, such as the Amazon Order ID if this is an Amazon order. After setting it, you can update this field using a POST or PUT request. */
            external_order_id?: string;
            /** @description Override value for the total, excluding tax. If specified, the field `total_inc_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            total_ex_tax?: string;
            /** @description Override value for the total, including tax. If specified, the field `total_ex_tax` is also required. The value can't be negative. (Float, Float-As-String, Integer) */
            total_inc_tax?: string;
            /** @description The value of the wrapping cost, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_ex_tax?: string;
            /** @description The value of the wrapping cost, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            wrapping_cost_inc_tax?: string;
            billing_address?: components["schemas"]["billingAddress_Base"];
            /** @description The currency code of the transactional currency the shopper pays in is writable when multi-currency is enabled. */
            default_currency_code?: string;
            products?: components["schemas"]["OrderPostProductsItems"][];
            shipping_addresses?: components["schemas"]["OrderPostShippingAddressesItems"][];
            consignments?: components["schemas"]["orderConsignment_Post"];
            fees?: components["schemas"]["orderFees_Post"][];
        };
        /**
         * OrdersOrderIdConsignmentsGetParametersIncludeSchemaItems
         * @enum {string}
         */
        OrdersOrderIdConsignmentsGetParametersIncludeSchemaItems: "consignments.line_items";
        /** OrdersOrderIdConsignmentsGetResponsesContentApplicationJsonSchemaItems */
        OrdersOrderIdConsignmentsGetResponsesContentApplicationJsonSchemaItems: {
            status?: number;
            message?: string;
        };
        /** ShippingQuotesBaseShippingProviderQuoteItems */
        ShippingQuotesBaseShippingProviderQuoteItems: Record<string, unknown>;
        /** shippingQuotes_Base */
        shippingQuotes_Base: {
            /** @description ID of the shipping quote. */
            id?: string;
            /** @description UUID of the shipping quote. */
            uuid?: string;
            /** @description Time the order was created in RFC 2822 format. */
            timestamp?: string;
            /** @description ID of the shipping provider. */
            shipping_provider_id?: string;
            /** @description Shipping quotes vary based on the shipping provider. Manual shipping methods such as fixed will return an empty array. Real-time shipping providers will return an object with the shipping information exactly as received, including the original cost and currency. Since the shipping quote is tied to a shipping address, only one quote is returned in the response. */
            shipping_provider_quote?: components["schemas"]["ShippingQuotesBaseShippingProviderQuoteItems"][];
            /** @description Code of the shipping provider. */
            provider_code?: string;
            /** @description Code of the shipping carrier. */
            carrier_code?: string;
            /** @description Type of delivery. This can vary based on shipping quote. */
            rate_code?: string;
            /** @description This can vary based on shipping quote. */
            rate_id?: string;
            /** @description Shipping method ID */
            method_id?: number;
        };
        /** OrdersOrderIdConsignmentsShippingShippingConsignmentIdShippingQuotesGetResponsesContentApplicationJsonSchemaItems */
        OrdersOrderIdConsignmentsShippingShippingConsignmentIdShippingQuotesGetResponsesContentApplicationJsonSchemaItems: {
            status?: number;
            message?: string;
        };
        /**
         * OrderCouponsBaseAmount
         * @description Amount of the discount. This information is returned as in integer. Dollar and percentage discounts will return the same. For example, $3 returns as `3` while 5% will return as `5`. Check the discount type to see what type of discount is available.
         */
        OrderCouponsBaseAmount: string | number;
        /**
         * OrderCouponsBaseType
         * @description 0: per_item_discount
         *     1: percentage_discount
         *     2: per_total_discount
         *     3: shipping_discount
         *     4: free_shipping
         *     5: promotions
         * @enum {string}
         */
        OrderCouponsBaseType: "0" | "1" | "2" | "3" | "4" | "5";
        /** orderCoupons_Base */
        orderCoupons_Base: {
            /** @description Numeric ID of the coupon code. */
            id?: number;
            /** @description Numeric ID of the associated coupon. */
            coupon_id?: number;
            /** @description Numeric ID of the associated order. */
            order_id?: number;
            /** @description Coupon code, as a string. */
            code?: string | null;
            /** @description Amount of the discount. This information is returned as in integer. Dollar and percentage discounts will return the same. For example, $3 returns as `3` while 5% will return as `5`. Check the discount type to see what type of discount is available. */
            amount?: components["schemas"]["OrderCouponsBaseAmount"];
            /**
             * @description 0: per_item_discount
             *     1: percentage_discount
             *     2: per_total_discount
             *     3: shipping_discount
             *     4: free_shipping
             *     5: promotions
             */
            type?: components["schemas"]["OrderCouponsBaseType"];
            /**
             * Format: double
             * @description The amount off the order the discount is worth. For example, if an order subtotal is $90 and the discount is $3 then it will return as 3.000. If the discount is
             *     3% then will return as 2.7000 or the amount of the order. (Float, Float-As-String, Integer)
             */
            discount?: number;
        };
        /** OrdersOrderIdFeesGetResponsesContentApplicationJsonSchemaItems */
        OrdersOrderIdFeesGetResponsesContentApplicationJsonSchemaItems: {
            status?: number;
            message?: string;
        };
        /**
         * OrdersOrderIdMessagesGetParametersStatus
         * @enum {string}
         */
        OrdersOrderIdMessagesGetParametersStatus: "read" | "unread";
        /** OrderMessagesItemsCustomer */
        OrderMessagesItemsCustomer: Record<string, unknown>;
        /** OrderMessagesItems */
        OrderMessagesItems: {
            id?: number;
            order_id?: number;
            staff_id?: number;
            customer_id?: number;
            type?: string;
            subject?: string;
            message?: string;
            status?: string;
            is_flagged?: boolean;
            date_created?: string;
            customer?: components["schemas"]["OrderMessagesItemsCustomer"];
        };
        /** orderMessages */
        orderMessages: components["schemas"]["OrderMessagesItems"][];
        /**
         * shipping_provider_standard
         * @description An enum identifying one of several core shipping providers.
         * @enum {string}
         */
        shipping_provider_standard: "auspost" | "canadapost" | "endicia" | "usps" | "fedex" | "ups" | "upsready" | "upsonline" | "shipperhq" | "royalmail" | "";
        /**
         * shipping_provider_custom
         * @description A string identifying the shipping provider. Some shipping providers may not be listed in the preceding enum list. In addition, if the carrier is a [third-party Shipping Provider](/developer/docs/integrations/shipping-providers), the string takes the form `carrier_{your_carrier_id}`.
         */
        shipping_provider_custom: string;
        /** OrderShipmentShippingProvider */
        OrderShipmentShippingProvider: components["schemas"]["shipping_provider_standard"] | components["schemas"]["shipping_provider_custom"];
        /**
         * shippingAddress_Base
         * @description Shipping Address properties common to all requests and responses.
         */
        shippingAddress_Base: {
            first_name?: string;
            last_name?: string;
            company?: string;
            /** @description Street address (first line). */
            street_1?: string;
            /** @description Street address (second line). */
            street_2?: string;
            city?: string;
            state?: string;
            /** @description Zip or postal code, as a string. */
            zip?: string;
            country?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_iso2?: string;
            /** @description Recipient’s telephone number. */
            phone?: string;
            /** @description Recipient’s email address. */
            email?: string;
        };
        /** OrderShipmentItemsItems */
        OrderShipmentItemsItems: {
            order_product_id?: number;
            product_id?: number;
            quantity?: number;
        };
        /** orderShipment */
        orderShipment: {
            /** @description Shipment ID. */
            id?: number;
            /** @description ID of the order associated with this shipment. */
            order_id?: number;
            /** @description ID of this order’s customer. */
            customer_id?: number;
            /** @description ID of the desired `shipping_address` associated with the shipment. */
            order_address_id?: number;
            /** @description Creation date for the shipment. */
            date_created?: string;
            /** @description Tracking number of the shipment. */
            tracking_number?: string;
            /** @description Shipping cost for the merchant. */
            merchant_shipping_cost?: string;
            /**
             * @description Additional information to describe the method of shipment (ex. Standard, Ship by Weight, Custom Shipment). Can be used for live quotes from certain shipping providers.
             *     If different from `shipping_provider`, `shipping_method` should correspond to `tracking_carrier`.
             */
            shipping_method?: string;
            shipping_provider?: components["schemas"]["OrderShipmentShippingProvider"];
            /**
             * @description Tracking carrier for the shipment.
             *     Acceptable values for `tracking_carrier` include an empty string (`""`) or one of the valid [tracking-carrier values](https://www.aftership.com/docs/tracking/others/supported-couriers).
             */
            tracking_carrier?: string;
            /** @description The custom tracking link supplied on POST or PUT shipments. For the link to one of our integrated providers or Aftership tracking link, see the `generated_tracking_link` property. */
            tracking_link?: string;
            /** @description Comments the shipper wishes to add. */
            comments?: string | null;
            billing_address?: components["schemas"]["billingAddress_Base"];
            shipping_address?: components["schemas"]["shippingAddress_Base"];
            /** @description The items in the shipment. This object has the following members, all integer: order_product_id (required), quantity (required), product_id (read-only). A sample items value might be: [ {"order_product_id":16,"product_id": 0,"quantity":2} ] */
            items?: components["schemas"]["OrderShipmentItemsItems"][];
            /** @description The human-readable name for the `shipping_provider`. */
            shipping_provider_display_name?: string;
            /** @description The link to one of our integrated providers or Aftership tracking link that is generated using the combination of either the `tracking_number` and `shipping_provider` or `tracking_number` and `tracking_carrier`. This will be empty if the custom `tracking_link` value is provided. */
            generated_tracking_link?: string;
        };
        /** OrderShipmentPostShippingProvider */
        OrderShipmentPostShippingProvider: components["schemas"]["shipping_provider_standard"] | components["schemas"]["shipping_provider_custom"];
        /** OrderShipmentPostItemsItems */
        OrderShipmentPostItemsItems: {
            order_product_id?: number;
            quantity?: number;
        };
        /** orderShipment_Post */
        orderShipment_Post: {
            /** @description ID of the desired `shipping_address` associated with the shipment. */
            order_address_id?: number;
            /** @description Tracking number of the shipment. */
            tracking_number?: string;
            /** @description The custom tracking link supplied on POST or PUT shipments. For the link to one of our integrated providers or Aftership tracking link see the `generated_tracking_link` property. */
            tracking_link?: string;
            /** @description Shipping cost for the merchant. */
            merchant_shipping_cost?: string;
            /**
             * @description Additional information to describe the method of shipment (ex. Standard, Ship by Weight, Custom Shipment). Can be used for live quotes from certain shipping providers.
             *     If different from `shipping_provider`, `shipping_method` should correspond to `tracking_carrier`.
             */
            shipping_method?: string;
            shipping_provider?: components["schemas"]["OrderShipmentPostShippingProvider"];
            /**
             * @description Tracking carrier for the shipment.
             *     Acceptable values for `tracking_carrier` include an empty string (`""`) or one of the valid [tracking-carrier values](https://www.aftership.com/docs/tracking/others/supported-couriers).
             */
            tracking_carrier?: string;
            /** @description Comments the shipper wishes to add. */
            comments?: string;
            /** @description The items in the shipment. This object has the following members, all integer: order_product_id (required), quantity (required), product_id (read-only). A sample items value might be: [ {"order_product_id":16,"product_id": 0,"quantity":2} ] */
            items?: components["schemas"]["OrderShipmentPostItemsItems"][];
        };
        /** orderCount */
        orderCount: {
            /** Format: double */
            count?: number;
        };
        /** OrderShipmentPutShippingProvider */
        OrderShipmentPutShippingProvider: components["schemas"]["shipping_provider_standard"] | components["schemas"]["shipping_provider_custom"];
        /** orderShipment_Put */
        orderShipment_Put: {
            /** @description ID of the desired `shipping_address` associated with the shipment. */
            order_address_id?: number;
            /** @description Tracking number of the shipment. */
            tracking_number?: string;
            /** @description Shipping cost for the merchant. */
            merchant_shipping_cost?: string;
            /**
             * @description Additional information to describe the method of shipment (ex. Standard, Ship by Weight, Custom Shipment). Can be used for live quotes from certain shipping providers.
             *     If different from `shipping_provider`, `shipping_method` should correspond to `tracking_carrier`.
             */
            shipping_method?: string;
            shipping_provider?: components["schemas"]["OrderShipmentPutShippingProvider"];
            /**
             * @description Tracking carrier for the shipment.
             *     Acceptable values for `tracking_carrier` include an empty string (`""`) or one of the valid [tracking-carrier values](https://www.aftership.com/docs/tracking/others/supported-couriers).
             */
            tracking_carrier?: string;
            /** @description The custom tracking link supplied on POST or PUT shipments. For the link to one of our integrated providers or Aftership tracking link see the `generated_tracking_link` property. */
            tracking_link?: string;
            /** @description Comments the shipper wishes to add. */
            comments?: string;
        };
        /** shippingQuotes_Resource */
        shippingQuotes_Resource: {
            /**
             * @description This URL will return a 204 for shipping quotes. To return shipping quotes:
             *     `/shipping_addresses/shipping_address_id/shipping_quotes`
             */
            url?: string;
            /**
             * @description This URL will return a 204 for shipping quotes. To return shipping quotes:
             *     `/shipping_addresses/shipping_address_id/shipping_quotes`
             */
            resource?: string;
        };
        /** orderShippingAddress */
        orderShippingAddress: {
            first_name?: string;
            last_name?: string;
            company?: string;
            /** @description Street address (first line). */
            street_1?: string;
            /** @description Street address (second line). */
            street_2?: string;
            city?: string;
            state?: string;
            /** @description Zip or postal code, as a string. */
            zip?: string;
            country?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_iso2?: string;
            /** @description Recipient’s telephone number. */
            phone?: string;
            /** @description Recipient’s email address. */
            email?: string;
            /** @description ID of this shipping address. */
            id?: number;
            /** @description ID of the order. */
            order_id?: number;
            /**
             * Format: double
             * @description The total number of items in the order.
             */
            items_total?: number;
            /**
             * Format: double
             * @description The number of items that have been shipped.
             */
            items_shipped?: number;
            /** @description The base value of the order’s items. (Float, Float-As-String, Integer) */
            base_cost?: string;
            /** @description The value of the order’s items, excluding tax. (Float, Float-As-String, Integer) */
            cost_ex_tax?: string;
            /** @description The value of the order’s items, including tax. (Float, Float-As-String, Integer) */
            cost_inc_tax?: string;
            /** @description The tax amount on the order. (Float, Float-As-String, Integer) */
            cost_tax?: string;
            /** @description The ID of the tax class applied to the product. (NOTE: Value ignored if automatic tax is enabled.) */
            cost_tax_class_id?: number;
            /** @description The base handling charge. The value can't be negative. (Float, Float-As-String, Integer) */
            base_handling_cost?: string;
            /** @description The handling charge, excluding tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_ex_tax?: string;
            /** @description The handling charge, including tax. The value can't be negative. (Float, Float-As-String, Integer) */
            handling_cost_inc_tax?: string;
            handling_cost_tax?: string;
            /** @description A read-only value. Do not attempt to set or modify this value in a POST or PUT operation. (NOTE: Value ignored if automatic tax is enabled on the store.) */
            handling_cost_tax_class_id?: number;
            /**
             * Format: double
             * @description Numeric ID of the shipping zone.
             */
            shipping_zone_id?: number;
            /** @description Name of the shipping zone. */
            shipping_zone_name?: string;
            form_fields?: components["schemas"]["formFields"][];
            shipping_quotes?: components["schemas"]["shippingQuotes_Resource"];
            /** @description Text code identifying the BigCommerce shipping module selected by the customer. */
            shipping_method?: string;
        };
        /**
         * shippingAddress_Put
         * @description Shipping Address properties common to all requests and responses.
         */
        shippingAddress_Put: {
            first_name?: string;
            last_name?: string;
            company?: string;
            /** @description Street address (first line). */
            street_1?: string;
            /** @description Street address (second line). */
            street_2?: string;
            city?: string;
            state?: string;
            /** @description Zip or postal code, as a string. */
            zip?: string;
            country?: string;
            /** @description 2-letter ISO Alpha-2 code for the country. */
            country_iso2?: string;
            /** @description Recipient’s telephone number. */
            phone?: string;
            /** @description Recipient’s email address. */
            email?: string;
            /** @description Text code identifying the BigCommerce shipping module selected by the customer. */
            shipping_method?: string;
            form_fields?: components["schemas"]["formFields"][];
        };
        /** OrdersOrderIdShippingAddressesIdPutResponsesContentApplicationJsonSchemaItems */
        OrdersOrderIdShippingAddressesIdPutResponsesContentApplicationJsonSchemaItems: {
            status?: number;
            message?: string;
        };
        /** orderStatus_Base */
        orderStatus_Base: {
            /** @description The ID of the type of order status. */
            id?: number;
            /** @description Name of the type of order status. */
            name?: string;
            /** @description System name of the type of order status. */
            system_label?: string;
            /** @description Custom order status label given in the control panel. */
            custom_label?: string;
            /** @description System description of the order status. */
            system_description?: string;
        };
        /**
         * OrderTaxesBaseLineItemType
         * @description Type of tax on item.
         * @enum {string}
         */
        OrderTaxesBaseLineItemType: "item" | "shipping" | "handling" | "gift-wrapping";
        /** orderTaxes_Base */
        orderTaxes_Base: {
            /** @description The unique numeric identifier of the taxes object. */
            id?: number;
            /** @description The unique numeric identifier of the order to which the tax was applied. NOTE: Not included if the store was using the automatic tax feature. */
            order_id?: number;
            /** @description The unique numeric identifier of the order address object associated with the order. NOTE: Not included if the store was using the automatic tax feature. */
            order_address_id?: number;
            /**
             * @deprecated
             * @description The unique numeric identifier of the tax rate. This field has been deprecated, use sales_tax_id instead.
             */
            tax_rate_id?: number;
            /** @description A unique identifier for the applied tax rate. This may be a third-party tax provider's identifier. */
            sales_tax_id?: string;
            /** @description A unique numeric identifier for the tax class. If not provided or null, the default fee tax class from the control panel is used. */
            tax_class_id?: number | null;
            /** @description The name of the tax class object. */
            name?: string;
            /** @description The name of the type of tax that was applied. NOTE: It will be "Automatic Tax" if automatic tax was enabled. It will be "API Tax Override" if the order was created with V2 Orders API. */
            class?: string;
            /** @description The tax rate.  The priority order in which the tax is applied (Float, Float-As-String, Integer) */
            rate?: string;
            /**
             * Format: double
             * @description The order in which the tax is applied.
             */
            priority?: number;
            /** @description The amount of tax calculated on the order. (Float, Float-As-String, Integer) */
            priority_amount?: string;
            /** @description (Float, Float-As-String, Integer) */
            line_amount?: string;
            /**
             * Format: double
             * @description The ID of the order pickup method object (which contains pickup location details) associated with the order.
             */
            order_pickup_method_id?: number | null;
            /** @description If the `line_item_type` is `item` or `handling` then this field will be the order product id. Otherwise the field will return as null. */
            order_product_id?: string;
            /** @description Type of tax on item. */
            line_item_type?: components["schemas"]["OrderTaxesBaseLineItemType"];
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
    orders_getOrder: {
        parameters: {
            query?: {
                /**
                 * @description * `consignments` - include the response returned from the request to the `/orders/{order_id}/consignments` endpoint. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `consignments.line_items` - include the response returned from the request to the `/orders/{order_id}/products` endpoint in consignments. This will also includes the resources associated with `include=consignments`. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `fees` - include the response returned from the request to the `/orders/{order_id}/fees` endpoint.
                 */
                include?: components["schemas"]["OrdersOrderIdGetParametersIncludeSchemaItems"][];
                /** @description Should be specified along with `include=consignments` or `include=consignments.line_items` to return consignments in the supported object structure. The default array structure provided is legacy and may not be supported in the future. */
                consignment_structure?: components["schemas"]["OrdersOrderIdGetParametersConsignmentStructure"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Order Response. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["order_Resp"];
                };
            };
            /** @description The requested resource was not found. */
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
    orders_updateOrder: {
        parameters: {
            query?: {
                /**
                 * @description * `consignments` - include the response returned from the request to the `/orders/{order_id}/consignments` endpoint. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `consignments.line_items` - include the response returned from the request to the `/orders/{order_id}/products` endpoint in consignments. This will also includes the resources associated with `include=consignments`. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `fees` - include the response returned from the request to the `/orders/{order_id}/fees` endpoint.
                 */
                include?: components["schemas"]["OrdersOrderIdPutParametersIncludeSchemaItems"][];
                /** @description Should be specified along with `include=consignments` or `include=consignments.line_items` to return consignments in the supported object structure. The default array structure provided is legacy and may not be supported in the future. */
                consignment_structure?: components["schemas"]["OrdersOrderIdPutParametersConsignmentStructure"];
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["order_Put"];
            };
        };
        responses: {
            /** @description Order Response. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["order_Resp"];
                };
            };
            /** @description The request is invalid. For example, a line item `quantity` is negative. The error names the invalid field, and `details.invalid_reason` explains why it's invalid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrdersOrderIdPutResponsesContentApplicationJsonSchemaItems"][];
                };
            };
            /** @description The requested resource was not found. */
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
    orders_deleteOrder: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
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
    orders_getOrdersCount: {
        parameters: {
            query?: {
                /** @description The minimum order ID. */
                min_id?: number;
                /** @description The maximum order ID. */
                max_id?: number;
                /** @description The minimum order total in floating point format. eg. 12.50 */
                min_total?: number;
                /** @description The maximum order total in floating point format. eg. 12.50 */
                max_total?: number;
                /** @description Customer ID. */
                customer_id?: number;
                /** @description The email of the customer. */
                email?: string;
                /** @description The status ID of the order. You can get the status id from the `/orders` endpoints. */
                status_id?: number;
                /** @description The cart ID of the order. */
                cart_id?: string;
                /** @description The display name of the payment method used on the order. For example, `Manual`, `Credit Card`, `cash`, `Test Payment Gateway`, etc.' */
                payment_method?: string;
                /**
                 * @description Minimum date the order was created in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                min_date_created?: string;
                /**
                 * @description Maximum date the order was created in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                max_date_created?: string;
                /**
                 * @description Minimum date the order was modified in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                min_date_modified?: string;
                /**
                 * @description Maximum date the order was modified in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                max_date_modified?: string;
                /** @description The channel ID of the sales channel the shopper used to place the order. */
                channel_id?: number;
                /** @description The order ID in another system, such as the Amazon Order ID if this is an Amazon order. After setting it, you can update this field using a POST or PUT request. */
                external_order_id?: string;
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
            /** @description Order Counter response collection. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ordersCount_Full"];
                };
            };
        };
    };
    orders_getOrders: {
        parameters: {
            query?: {
                /** @description The minimum order ID. */
                min_id?: number;
                /** @description The maximum order ID. */
                max_id?: number;
                /** @description The minimum order total in floating point format. eg. 12.50 */
                min_total?: number;
                /** @description The maximum order total in floating point format. eg. 12.50 */
                max_total?: number;
                /** @description Customer ID. */
                customer_id?: number;
                /** @description The email of the customer. */
                email?: string;
                /** @description The status ID of the order. You can get the status id from the `/orders` endpoints. */
                status_id?: number;
                /** @description The cart ID of the order. */
                cart_id?: string;
                /** @description The display name of the payment method used on the order. For example, `Manual`, `Credit Card`, `cash`, `Test Payment Gateway`, etc.' */
                payment_method?: string;
                /**
                 * @description Minimum date the order was created in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                min_date_created?: string;
                /**
                 * @description Maximum date the order was created in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                max_date_created?: string;
                /**
                 * @description Minimum date the order was modified in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                min_date_modified?: string;
                /**
                 * @description Maximum date the order was modified in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                max_date_modified?: string;
                /** @description The page to return in the response. */
                page?: number;
                /** @description Number of results to return. */
                limit?: number;
                /** @description Field and direction to sort orders. To specify the direction, add `:asc` or `:desc` to the end of the query parameter. e.g., `sort=date_created:desc`. */
                sort?: components["schemas"]["OrdersGetParametersSort"];
                /** @description The channel ID of the sales channel the shopper used to place the order. */
                channel_id?: number;
                /**
                 * @description * `consignments` - include the response returned from the request to the `/orders/{order_id}/consignments` endpoint. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `consignments.line_items` - include the response returned from the request to the `/orders/{order_id}/products` endpoint in consignments. This will also includes the resources associated with `include=consignments`. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `fees` - include the response returned from the request to the `/orders/{order_id}/fees` endpoint.
                 */
                include?: components["schemas"]["OrdersGetParametersIncludeSchemaItems"][];
                /** @description Should be specified along with `include=consignments` or `include=consignments.line_items` to return consignments in the supported object structure. The default array structure provided is legacy and may not be supported in the future. */
                consignment_structure?: components["schemas"]["OrdersGetParametersConsignmentStructure"];
                /** @description The order ID in another system, such as the Amazon Order ID if this is an Amazon order. After setting it, you can update this field using a POST or PUT request. */
                external_order_id?: string;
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
            /** @description A list of orders. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["order_Resp"][];
                };
            };
        };
    };
    orders_createOrder: {
        parameters: {
            query?: {
                /**
                 * @description * `consignments` - include the response returned from the request to the `/orders/{order_id}/consignments` endpoint. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `consignments.line_items` - include the response returned from the request to the `/orders/{order_id}/products` endpoint in consignments. This will also includes the resources associated with `include=consignments`. Current default array structure is legacy and will be deprecated from **1 Feb 2026**. Specify `consignment_structure=object` as a request parameter when including consignments.
                 *     * `fees` - include the response returned from the request to the `/orders/{order_id}/fees` endpoint.
                 */
                include?: components["schemas"]["OrdersPostParametersIncludeSchemaItems"][];
                /** @description Should be specified along with `include=consignments` or `include=consignments.line_items` to return consignments in the supported object structure. The default array structure provided is legacy and may not be supported in the future. */
                consignment_structure?: components["schemas"]["OrdersPostParametersConsignmentStructure"];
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
                "application/json": components["schemas"]["order_Post"];
            };
        };
        responses: {
            /** @description Order Response. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["order_Resp"];
                };
            };
        };
    };
    orders_deleteOrders: {
        parameters: {
            query?: {
                /** @description Number of results to return. */
                limit?: number;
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
    orderConsignments_getOrderConsignments: {
        parameters: {
            query?: {
                /** @description * `consignments.line_items` - include the response returned from the request to the `/orders/{order_id}/products` endpoint in consignments. */
                include?: components["schemas"]["OrdersOrderIdConsignmentsGetParametersIncludeSchemaItems"][];
            };
            header?: never;
            path: {
                /** @description ID of the order. */
                order_id: number;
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
                    "application/json": components["schemas"]["orderConsignment_Get"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrdersOrderIdConsignmentsGetResponsesContentApplicationJsonSchemaItems"][];
                };
            };
        };
    };
    orderConsignments_getOrderConsignmentShippingQuotes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description Shipping consignment ID. */
                shipping_consignment_id: number;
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
                    "application/json": components["schemas"]["shippingQuotes_Base"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrdersOrderIdConsignmentsShippingShippingConsignmentIdShippingQuotesGetResponsesContentApplicationJsonSchemaItems"][];
                };
            };
        };
    };
    orderCoupons_getOrderCoupons: {
        parameters: {
            query?: {
                /** @description The page to return in the response. */
                page?: number;
                /** @description Number of results to return. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of the coupons applied to the order. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderCoupons_Base"][];
                };
            };
        };
    };
    orderFees_getOrderFees: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description ID of the order. */
                order_id: number;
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
                    "application/json": components["schemas"]["orderFees_Resp"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrdersOrderIdFeesGetResponsesContentApplicationJsonSchemaItems"][];
                };
            };
        };
    };
    orderMessages_getOrderMessages: {
        parameters: {
            query?: {
                /** @description The minimum order ID. */
                min_id?: number;
                /** @description The maximum order ID. */
                max_id?: number;
                /** @description Customer ID. */
                customer_id?: number;
                /**
                 * @description Minimum date the order was created in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                min_date_created?: string;
                /**
                 * @description Maximum date the order was created in RFC-2822 or ISO-8601.
                 *
                 *     RFC-2822: `Thu, 20 Apr 2017 11:32:00 -0400`
                 *
                 *     ISO-8601: `2017-04-20T11:32:00.000-04:00`
                 */
                max_date_created?: string;
                /** @description Whether the message is [flagged](https://support.bigcommerce.com/s/article/Communicating-with-Customers#Messages). */
                is_flagged?: boolean;
                /** @description Status of the order message. */
                status?: components["schemas"]["OrdersOrderIdMessagesGetParametersStatus"];
                /** @description The page to return in the response. */
                page?: number;
                /** @description Number of results to return. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of order messages. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderMessages"];
                };
            };
        };
    };
    orderProducts_getOrderProducts: {
        parameters: {
            query?: {
                /** @description The page to return in the response. */
                page?: number;
                /** @description Number of results to return. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of the products in the order. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderProducts"][];
                };
            };
        };
    };
    orderProducts_getOrderProduct: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description ID of the product. */
                product_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested order product. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderProducts"];
                };
            };
        };
    };
    orderShipments_getOrderShipments: {
        parameters: {
            query?: {
                /** @description The page to return in the response. */
                page?: number;
                /** @description Number of results to return. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of order shipments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderShipment"][];
                };
            };
        };
    };
    orderShipments_createOrderShipments: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["orderShipment_Post"];
            };
        };
        responses: {
            /** @description The requested order shipment. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderShipment"];
                };
            };
        };
    };
    orderShipments_deleteOrderShipments: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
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
    orderShipments_getOrderShipmentsCount: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A count of the matching orders. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderCount"];
                };
            };
        };
    };
    orderShipments_getOrderShipment: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description Shipment ID. */
                shipment_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested order shipment. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderShipment"];
                };
            };
        };
    };
    orderShipments_updateOrderShipment: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description Shipment ID. */
                shipment_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["orderShipment_Put"];
            };
        };
        responses: {
            /** @description The requested order shipment. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderShipment"];
                };
            };
        };
    };
    orderShipments_deleteOrderShipment: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description Shipment ID. */
                shipment_id: number;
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
    orderShippingAddresses_getOrderShippingAddresses: {
        parameters: {
            query?: {
                /** @description The page to return in the response. */
                page?: number;
                /** @description Number of results to return. */
                limit?: number;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of the order's shipping addresses. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderShippingAddress"][];
                };
            };
        };
    };
    orderShippingAddresses_getOrderShippingAddress: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description Shipping address ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested order shipping address. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderShippingAddress"];
                };
            };
        };
    };
    orderShippingAddresses_updateOrderShippingAddress: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description Shipping address ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["shippingAddress_Put"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderShippingAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrdersOrderIdShippingAddressesIdPutResponsesContentApplicationJsonSchemaItems"][];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrdersOrderIdShippingAddressesIdPutResponsesContentApplicationJsonSchemaItems"][];
                };
            };
        };
    };
    orderShippingAddressesQuotes_getOrderShippingAddressShippingQuotes: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
                /** @description Shipping address ID. */
                shipping_address_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description This response can vary depending on the shipping provider. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["shippingQuotes_Base"];
                };
            };
        };
    };
    orderStatus_getOrderStatuses: {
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
            /** @description Get All Order Status Collection Response. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderStatus_Base"][];
                };
            };
        };
    };
    orderStatus_getOrderStatusesStatus: {
        parameters: {
            query?: never;
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description The status ID of the order. You can get the status id from the `/orders` endpoints. */
                status_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The requested order status. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderStatus_Base"];
                };
            };
        };
    };
    orderTaxes_getOrderTaxes: {
        parameters: {
            query?: {
                /** @description The page to return in the response. */
                page?: number;
                /** @description Number of results to return. */
                limit?: number;
                /** @description To return detailed tax information, pass in the details query. */
                details?: string;
            };
            header: {
                /** @description The [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of the response body. */
                Accept: string;
            };
            path: {
                /** @description ID of the order. */
                order_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A list of the taxes applied to the order. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["orderTaxes_Base"][];
                };
            };
        };
    };
}
