// Customer and order lifecycles across V2 and V3.
import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { Contract } from './support/contract.ts';
import { Cleanup, connect, RUN_ID, skipWithoutStore } from './support/sandbox.ts';

const contract = skipWithoutStore ? undefined : await Contract.load();

const address = {
  first_name: 'E2E',
  last_name: 'Customer',
  address1: '100 Congress Ave',
  city: 'Austin',
  state_or_province: 'Texas',
  postal_code: '78701',
  country_code: 'US',
};

const billingAddress = (email: string) => ({
  first_name: 'E2E',
  last_name: 'Customer',
  street_1: '100 Congress Ave',
  city: 'Austin',
  state: 'Texas',
  zip: '78701',
  country: 'United States',
  country_iso2: 'US',
  email,
});

describe('customers and orders', { skip: skipWithoutStore }, () => {
  const bc = connect();
  const cleanup = new Cleanup();
  const conform = contract!.assertConforms.bind(contract!);
  after(() => cleanup.run());

  let customerId = 0;
  const email = `${RUN_ID}@example.com`;
  const byCustomer = () => ({ query: { 'id:in': [customerId] } });

  describe('customers', () => {
    it('creates, updates, and reads a customer with an address', async (t) => {
      const created = await bc.post('/v3/customers', {
        body: [{ email, first_name: 'E2E', last_name: 'Customer', addresses: [address] }],
      });
      customerId = created.data![0]!.id!;
      cleanup.add(`customer ${customerId}`, () => bc.delete('/v3/customers', byCustomer()));
      conform(t, 'post', '/v3/customers', created);

      const updated = await bc.put('/v3/customers', { body: [{ id: customerId, company: 'E2E Co' }] });
      conform(t, 'put', '/v3/customers', updated);

      const fetched = await bc.get('/v3/customers', { query: { 'id:in': [customerId], include: ['addresses'] } });
      conform(t, 'get', '/v3/customers', fetched);
      assert.equal(fetched.data?.[0]?.company, 'E2E Co');
      assert.equal(fetched.data?.[0]?.addresses?.[0]?.city, 'Austin');
    });

    it('reads the same customer through V2', async (t) => {
      const customer = await bc.get('/v2/customers/{customer_id}', { path: { customer_id: customerId } });
      conform(t, 'get', '/v2/customers/{customer_id}', customer);
      assert.equal(customer.email, email);
    });

    it('manages customer addresses', async (t) => {
      const created = await bc.post('/v3/customers/addresses', {
        body: [{ ...address, customer_id: customerId, address1: '200 Congress Ave' }],
      });
      conform(t, 'post', '/v3/customers/addresses', created);
      assert.ok(Array.isArray(created.data), 'the 200 response carries the created addresses');
      const addressId = created.data[0]!.id!;

      const updated = await bc.put('/v3/customers/addresses', { body: [{ id: addressId, city: 'Dallas' }] });
      conform(t, 'put', '/v3/customers/addresses', updated);

      const listed = await bc.get('/v3/customers/addresses', { query: { 'customer_id:in': [customerId] } });
      conform(t, 'get', '/v3/customers/addresses', listed);
      assert.deepEqual(listed.data?.map((entry) => entry.city).sort(), ['Austin', 'Dallas']);

      await bc.delete('/v3/customers/addresses', { query: { 'id:in': [addressId] } });
    });

    it('manages customer attributes and their values', async (t) => {
      const created = await bc.post('/v3/customers/attributes', { body: [{ name: `${RUN_ID} tier`, type: 'string' }] });
      conform(t, 'post', '/v3/customers/attributes', created);
      const attributeId = created.data![0]!.id!;
      cleanup.add(`customer attribute ${attributeId}`, () =>
        bc.delete('/v3/customers/attributes', { query: { 'id:in': [attributeId] } }),
      );

      const values = await bc.put('/v3/customers/attribute-values', {
        body: [{ attribute_id: attributeId, customer_id: customerId, value: 'gold' }],
      });
      conform(t, 'put', '/v3/customers/attribute-values', values);

      const listed = await bc.get('/v3/customers/attribute-values', { query: { 'customer_id:in': [customerId] } });
      conform(t, 'get', '/v3/customers/attribute-values', listed);
      assert.equal(listed.data?.find((entry) => entry.attribute_id === attributeId)?.attribute_value, 'gold');

      await bc.delete('/v3/customers/attributes', { query: { 'id:in': [attributeId] } });
    });

    it('manages customer metafields', async (t) => {
      const path = { customerId };
      const created = await bc.post('/v3/customers/{customerId}/metafields', {
        path,
        body: { namespace: 'bc-api-client-e2e', key: 'run', value: RUN_ID, permission_set: 'app_only' },
      });
      conform(t, 'post', '/v3/customers/{customerId}/metafields', created);
      // The API returns the created metafield as an object; the spec says an array.
      const metafieldId = (created.data as unknown as { id: number }).id;
      const metafieldPath = { ...path, metafieldId };

      const updated = await bc.put('/v3/customers/{customerId}/metafields/{metafieldId}', {
        path: metafieldPath,
        body: { id: metafieldId, namespace: 'bc-api-client-e2e', key: 'run', value: 'updated', permission_set: 'app_only' },
      });
      conform(t, 'put', '/v3/customers/{customerId}/metafields/{metafieldId}', updated);

      const listed = await bc.get('/v3/customers/{customerId}/metafields', { path });
      conform(t, 'get', '/v3/customers/{customerId}/metafields', listed);
      assert.deepEqual(listed.data?.map((metafield) => metafield.value), ['updated']);

      await bc.delete('/v3/customers/{customerId}/metafields/{metafieldId}', { path: metafieldPath });
    });

    it('reads the customer through the tax customers API', async (t) => {
      const taxCustomers = await bc.get('/v3/tax/customers', { query: { 'customer_id:in': [customerId] } });
      conform(t, 'get', '/v3/tax/customers', taxCustomers);
    });
  });

  describe('orders', () => {
    let orderId = 0;
    let orderProductId = 0;
    const order = () => ({ path: { order_id: orderId } });

    it('creates an order for the customer and reads it back', async (t) => {
      const billing = billingAddress(email);
      const created = await bc.post('/v2/orders', {
        body: {
          customer_id: customerId,
          status_id: 1,
          billing_address: billing,
          shipping_addresses: [billing],
          products: [{ name: `${RUN_ID} custom item`, quantity: 2, price_inc_tax: 10, price_ex_tax: 10 }],
          staff_notes: RUN_ID,
        },
      });
      orderId = created.id!;
      cleanup.add(`order ${orderId}`, () => bc.delete('/v2/orders/{order_id}', order()));
      conform(t, 'post', '/v2/orders', created);

      const fetched = await bc.get('/v2/orders/{order_id}', order());
      conform(t, 'get', '/v2/orders/{order_id}', fetched);
      assert.equal(fetched.customer_id, customerId);

      const products = await bc.get('/v2/orders/{order_id}/products', order());
      conform(t, 'get', '/v2/orders/{order_id}/products', products);
      orderProductId = products[0]!.id!;
      assert.equal(products[0]?.quantity, 2);
    });

    it('reads the order sub-resources', async (t) => {
      const [addresses, taxes, coupons, messages] = await Promise.all([
        bc.get('/v2/orders/{order_id}/shipping_addresses', order()),
        bc.get('/v2/orders/{order_id}/taxes', order()),
        bc.get('/v2/orders/{order_id}/coupons', order()),
        bc.get('/v2/orders/{order_id}/messages', order()),
      ]);
      conform(t, 'get', '/v2/orders/{order_id}/shipping_addresses', addresses);
      conform(t, 'get', '/v2/orders/{order_id}/taxes', taxes);
      conform(t, 'get', '/v2/orders/{order_id}/coupons', coupons);
      conform(t, 'get', '/v2/orders/{order_id}/messages', messages);
      assert.equal(addresses.length, 1);
    });

    it('updates the order status', async (t) => {
      const updated = await bc.put('/v2/orders/{order_id}', { ...order(), body: { status_id: 11 } });
      conform(t, 'put', '/v2/orders/{order_id}', updated);
      assert.equal(updated.status_id, 11);
    });

    it('creates, updates, and deletes a shipment', async (t) => {
      const [shippingAddress] = await bc.get('/v2/orders/{order_id}/shipping_addresses', order());
      const created = await bc.post('/v2/orders/{order_id}/shipments', {
        ...order(),
        body: {
          order_address_id: shippingAddress!.id!,
          items: [{ order_product_id: orderProductId, quantity: 2 }],
          tracking_number: 'E2E-TRACKING-1',
        },
      });
      conform(t, 'post', '/v2/orders/{order_id}/shipments', created);
      const path = { order_id: orderId, shipment_id: created.id! };

      const updated = await bc.put('/v2/orders/{order_id}/shipments/{shipment_id}', {
        path,
        body: { tracking_number: 'E2E-TRACKING-2' },
      });
      conform(t, 'put', '/v2/orders/{order_id}/shipments/{shipment_id}', updated);

      const fetched = await bc.get('/v2/orders/{order_id}/shipments/{shipment_id}', { path });
      conform(t, 'get', '/v2/orders/{order_id}/shipments/{shipment_id}', fetched);
      assert.equal(fetched.tracking_number, 'E2E-TRACKING-2');

      await bc.delete('/v2/orders/{order_id}/shipments/{shipment_id}', { path });
    });

    it('manages order metafields', async (t) => {
      const created = await bc.post('/v3/orders/{order_id}/metafields', {
        ...order(),
        body: { namespace: 'bc-api-client-e2e', key: 'run', value: RUN_ID, permission_set: 'app_only' },
      });
      conform(t, 'post', '/v3/orders/{order_id}/metafields', created);
      const path = { order_id: orderId, metafield_id: created.data!.id! };

      const updated = await bc.put('/v3/orders/{order_id}/metafields/{metafield_id}', {
        path,
        body: { namespace: 'bc-api-client-e2e', key: 'run', value: 'updated', permission_set: 'app_only' },
      });
      conform(t, 'put', '/v3/orders/{order_id}/metafields/{metafield_id}', updated);

      const fetched = await bc.get('/v3/orders/{order_id}/metafields/{metafield_id}', { path });
      conform(t, 'get', '/v3/orders/{order_id}/metafields/{metafield_id}', fetched);
      assert.equal(fetched.data?.value, 'updated');

      await bc.delete('/v3/orders/{order_id}/metafields/{metafield_id}', { path });
    });

    it('reads transactions, payment methods, and a refund quote', async (t) => {
      const transactions = await bc.get('/v3/orders/{order_id}/transactions', order());
      conform(t, 'get', '/v3/orders/{order_id}/transactions', transactions);

      const incomplete = await bc.post('/v2/orders', {
        body: {
          customer_id: customerId,
          status_id: 0,
          billing_address: billingAddress(email),
          products: [{ name: `${RUN_ID} payment item`, quantity: 1, price_inc_tax: 5, price_ex_tax: 5 }],
        },
      });
      cleanup.add(`order ${incomplete.id}`, () => bc.delete('/v2/orders/{order_id}', { path: { order_id: incomplete.id! } }));
      const methods = await bc.get('/v3/payments/methods', { query: { order_id: incomplete.id! } });
      conform(t, 'get', '/v3/payments/methods', methods);
      assert.ok((methods.data?.length ?? 0) > 0, 'an incomplete order lists at least one payment method');

      const quote = await bc.post('/v3/orders/{order_id}/payment_actions/refund_quotes', {
        ...order(),
        body: { items: [{ item_type: 'PRODUCT', item_id: orderProductId, quantity: 1 }] },
      });
      conform(t, 'post', '/v3/orders/{order_id}/payment_actions/refund_quotes', quote);
    });

    it('archives the order', async () => {
      await bc.delete('/v2/orders/{order_id}', order());
      const archived = await bc.get('/v2/orders/{order_id}', order());
      assert.equal(archived.is_deleted, true);
    });
  });

  describe('cleanup', () => {
    it('deletes the customer', async () => {
      await bc.delete('/v3/customers', byCustomer());
      const remaining = await bc.get('/v3/customers', byCustomer());
      assert.deepEqual(remaining.data ?? [], []);
    });
  });
});
