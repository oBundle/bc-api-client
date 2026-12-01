// Corrections to BigCommerce's published OpenAPI specs, found by running the e2e suites against a
// real store. Each patch names the operations it fixes and why; `npm run generate` warns when one
// is no longer needed because the published spec was fixed upstream.
import {
  enumValues,
  multipartBody,
  nullable,
  numericEnum,
  oneOfToAnyOf,
  optional,
  orArrayOf,
  orEmptyArray,
  orType,
  removeQuery,
  requiredProperties,
  requiredQuery,
  responseContent,
  retype,
  schemaAt,
  unwrapArray,
  wrapInData,
  type Edit,
} from './patch-tools.ts';
import type { Json, Spec } from './specs.ts';

export interface SpecPatch {
  /** `METHOD /path`, as in the generated types. */
  operations: string[];
  /** What the published spec gets wrong. */
  reason: string;
  edits: Edit[];
  /** Builds the operation when the published spec leaves it out; `edits` then run on the result. */
  create?: (spec: Json) => Json;
}

export interface PatchReport {
  /** Edits applied, counted once per operation. */
  applied: number;
  /** Patches the published spec no longer needs, which can be deleted. */
  stale: string[];
}

// Widget template settings, at every depth a schema can nest them.
const SETTINGS = [
  'data[].schema[].settings[]',
  'data[].schema[].sections[].settings[]',
  'data[].schema[].schema[].settings[]',
  'data[].schema[].schema[].sections[].settings[]',
];

export const specPatches: SpecPatch[] = [
  // Catalog
  {
    operations: ['GET /v3/catalog/products'],
    reason: 'date_last_imported, base_variant_id, primary_image, and option_set_id can be null',
    edits: ['date_last_imported', 'base_variant_id', 'primary_image', 'option_set_id'].map((field) => nullable('response', `data[].${field}`)),
  },
  {
    operations: ['POST /v3/catalog/products', 'GET /v3/catalog/products/{product_id}', 'PUT /v3/catalog/products/{product_id}'],
    reason: 'date_last_imported, base_variant_id, primary_image, and option_set_id can be null',
    edits: ['date_last_imported', 'base_variant_id', 'primary_image', 'option_set_id'].map((field) => nullable('response', `data.${field}`)),
  },
  {
    operations: ['POST /v3/catalog/products'],
    reason: 'variants created with the product get their id and product_id from it',
    edits: [optional('request', 'variants[]', ['id', 'product_id'])],
  },
  {
    operations: ['GET /v3/catalog/summary'],
    reason: 'lowest_variant_price is a number',
    edits: [retype('response', 'data.lowest_variant_price', { type: 'number' })],
  },
  {
    operations: ['GET /v3/catalog/variants', 'GET /v3/catalog/products/{product_id}/variants'],
    reason: 'prices, weight, and dimensions are null when the variant inherits them from the product',
    edits: ['price', 'sale_price', 'retail_price', 'cost_price', 'fixed_cost_shipping_price', 'weight', 'width', 'height', 'depth'].map(
      (field) => nullable('response', `data[].${field}`),
    ),
  },
  {
    operations: ['GET /v3/catalog/products/{product_id}/options'],
    reason: 'config is [] when empty',
    edits: [orEmptyArray('response', 'data[].config')],
  },
  {
    operations: ['POST /v3/catalog/products/{product_id}/options', 'GET /v3/catalog/products/{product_id}/options/{option_id}', 'PUT /v3/catalog/products/{product_id}/options/{option_id}'],
    reason: 'config is [] when empty, and option value value_data can be null',
    edits: [orEmptyArray('response', 'data.config'), nullable('response', 'data.option_values[].value_data')],
  },
  {
    operations: ['POST /v3/catalog/products/{product_id}/options/{option_id}/values', 'PUT /v3/catalog/products/{product_id}/options/{option_id}/values/{value_id}'],
    reason: 'value_data can be null',
    edits: [nullable('response', 'data.value_data')],
  },
  {
    operations: ['POST /v3/catalog/products/{product_id}/modifiers', 'GET /v3/catalog/products/{product_id}/modifiers/{modifier_id}', 'PUT /v3/catalog/products/{product_id}/modifiers/{modifier_id}'],
    reason: 'config is [] when empty, and adjusters.price and adjusters.weight can be null',
    edits: [
      orEmptyArray('response', 'data.config'),
      nullable('response', 'data.option_values[].adjusters.price'),
      nullable('response', 'data.option_values[].adjusters.weight'),
    ],
  },
  {
    operations: ['POST /v3/catalog/products/{product_id}/images'],
    reason: 'uploading an image file needs multipart/form-data, which the spec documents only in prose',
    edits: [
      multipartBody({
        type: 'object',
        properties: {
          image_file: { type: 'string', format: 'binary', description: 'The image file.' },
          is_thumbnail: { type: 'boolean' },
          sort_order: { type: 'integer' },
          description: { type: 'string' },
        },
        required: ['image_file'],
      }),
    ],
  },
  {
    operations: ['PUT /v3/catalog/products/{product_id}/metafields/{metafield_id}'],
    reason: 'an update needs only the fields that change',
    edits: [optional('request', '', ['key', 'namespace', 'permission_set'])],
  },
  {
    operations: ['PUT /v3/catalog/products/{product_id}/reviews/{review_id}'],
    reason: 'an update needs only the fields that change',
    edits: [optional('request', '', ['title', 'date_reviewed'])],
  },
  {
    operations: ['PUT /v3/catalog/products/{product_id}/bulk-pricing-rules/{bulk_pricing_rule_id}'],
    reason: 'the rule id comes from the path',
    edits: [optional('request', '', ['id'])],
  },

  // Customers
  {
    operations: ['GET /v3/customers', 'POST /v3/customers', 'PUT /v3/customers'],
    reason: 'channel_ids can be null',
    edits: [nullable('response', 'data[].channel_ids')],
  },
  {
    operations: ['POST /v3/customers/{customerId}/metafields', 'PUT /v3/customers/{customerId}/metafields/{metafieldId}'],
    reason: 'data is the metafield, not an array of them',
    edits: [unwrapArray('response', 'data')],
  },
  {
    operations: ['PUT /v3/customers/{customerId}/metafields/{metafieldId}'],
    reason: 'the metafield id comes from the path',
    edits: [optional('request', '', ['id'])],
  },
  {
    operations: ['GET /v3/tax/customers'],
    reason: 'the API rejects requests without customer_id:in',
    edits: [requiredQuery('customer_id:in')],
  },

  // Orders
  {
    operations: ['GET /v2/orders'],
    reason: 'cart_id, customer_message, and payment_provider_id can be null',
    edits: ['cart_id', 'customer_message', 'payment_provider_id'].map((field) => nullable('response', `[].${field}`)),
  },
  {
    operations: ['POST /v2/orders', 'GET /v2/orders/{order_id}', 'PUT /v2/orders/{order_id}'],
    reason: 'cart_id, customer_message, and payment_provider_id can be null',
    edits: ['cart_id', 'customer_message', 'payment_provider_id'].map((field) => nullable('response', field)),
  },
  {
    operations: ['GET /v2/orders/{order_id}/taxes'],
    reason: 'order_pickup_method_id can be null',
    edits: [nullable('response', '[].order_pickup_method_id')],
  },
  {
    operations: ['POST /v2/orders/{order_id}/shipments', 'GET /v2/orders/{order_id}/shipments/{shipment_id}', 'PUT /v2/orders/{order_id}/shipments/{shipment_id}'],
    reason: 'comments can be null',
    edits: [nullable('response', 'comments')],
  },
  {
    operations: ['POST /v3/orders/{order_id}/payment_actions/refund_quotes'],
    reason: 'total_refund_amount and adjustment are numbers',
    edits: [
      retype('response', 'data.total_refund_amount', { type: 'number' }),
      retype('response', 'data.adjustment', { type: 'number' }),
    ],
  },

  // Content
  {
    operations: ['POST /v3/content/pages'],
    reason: 'data is an array of pages when the request body is an array',
    edits: [orArrayOf('response', 'data')],
  },
  {
    operations: ['GET /v2/pages'],
    reason: 'meta_keywords and mobile_body can be null, and the blog index page has type blog_index',
    edits: [nullable('response', '[].meta_keywords'), nullable('response', '[].mobile_body'), enumValues('response', '[].type', ['blog_index'])],
  },
  {
    operations: ['GET /v2/blog/tags'],
    reason: 'the response is an array of { tag, post_ids }, not an array of arrays',
    edits: [unwrapArray('response', '[]')],
  },
  {
    operations: ['POST /v2/blog/posts', 'PUT /v2/blog/posts/{id}'],
    reason: 'the response includes the post id',
    edits: [requiredProperties('response', '', { id: { type: 'integer', description: 'ID of this blog post.' } })],
  },
  {
    operations: ['PUT /v2/blog/posts/{id}'],
    reason: 'an update needs only the fields that change',
    edits: [optional('request', '', ['body'])],
  },
  {
    operations: ['GET /v2/redirects'],
    reason: 'forward.ref is the target URL, a string, for manual redirects',
    edits: [retype('response', '[].forward.ref', { type: ['integer', 'string'] })],
  },
  {
    operations: ['GET /v3/storefront/redirects/imex/export/{uuid}/download'],
    reason: 'the export is sent as text/csv, not application/octet-stream',
    edits: [responseContent('text/csv', { type: 'string' })],
  },

  // Marketing
  {
    operations: ['GET /v2/coupons'],
    reason: 'applies_to.ids and shipping_methods can be null, restricted_to can be [], and the id filter is ignored',
    edits: [
      nullable('response', '[].applies_to.ids'),
      nullable('response', '[].shipping_methods'),
      orEmptyArray('response', '[].restricted_to'),
      removeQuery('id'),
    ],
  },
  {
    operations: ['POST /v2/coupons', 'PUT /v2/coupons/{id}'],
    reason: 'applies_to.ids and shipping_methods can be null, and restricted_to can be []',
    edits: [nullable('response', 'applies_to.ids'), nullable('response', 'shipping_methods'), orEmptyArray('response', 'restricted_to')],
  },
  {
    operations: ['GET /v2/coupons/{id}'],
    reason: 'the API serves a single coupon, but the spec leaves the operation out',
    edits: [],
    create: (spec) => ({
      summary: 'Get a Coupon',
      tags: spec.paths['/v2/coupons/{id}'].put.tags,
      parameters: spec.paths['/v2/coupons/{id}'].put.parameters,
      responses: {
        '200': { description: 'OK', content: { 'application/json': { schema: schemaAt(spec, 'GET /v2/coupons', 'response', '[]') } } },
      },
    }),
  },
  {
    operations: ['PUT /v2/coupons/{id}'],
    reason: 'an update needs only the fields that change',
    edits: [optional('request', '', ['name', 'type', 'amount', 'code', 'applies_to'])],
  },
  {
    operations: ['GET /v2/gift_certificates'],
    reason: 'customer_id and order_id are numeric strings, template is a file name like Birthday.html or empty, and status can be "0"',
    edits: [
      retype('response', '[].customer_id', { type: 'string' }),
      retype('response', '[].order_id', { type: 'string' }),
      retype('response', '[].template', { type: 'string' }),
      enumValues('response', '[].status', ['0']),
    ],
  },
  {
    operations: ['GET /v2/currencies'],
    reason: 'country_iso2 can be null',
    edits: [nullable('response', '[].country_iso2')],
  },
  {
    operations: ['GET /v3/marketing/abandoned-cart-emails'],
    reason: 'notify_at_minutes is a number',
    edits: [numericEnum('response', 'data[].notify_at_minutes')],
  },
  {
    operations: ['GET /v3/marketing/abandoned-cart-emails/default', 'GET /v3/promotions/settings'],
    reason: 'the response is wrapped in { data, meta }',
    edits: [wrapInData()],
  },
  {
    operations: ['GET /v3/marketing/email-templates'],
    reason: 'type_id includes templates added since the spec was written',
    edits: [enumValues('response', 'data[].type_id', ['passwordless_login_email', 'order_ready_for_pickup', 'guest_order_access_email'])],
  },
  {
    operations: ['GET /v3/promotions'],
    reason: 'customer.segments, max_uses, end_date, shipping_address, and schedule can be null',
    edits: ['customer.segments', 'max_uses', 'end_date', 'shipping_address', 'schedule'].map((field) => nullable('response', `data[].${field}`)),
  },
  {
    operations: ['POST /v3/promotions', 'GET /v3/promotions/{id}', 'PUT /v3/promotions/{id}'],
    reason: 'customer.segments, max_uses, end_date, shipping_address, and schedule can be null',
    edits: ['customer.segments', 'max_uses', 'end_date', 'shipping_address', 'schedule'].map((field) => nullable('response', `data.${field}`)),
  },

  {
    operations: ['GET /v3/content/widget-templates'],
    reason: 'settings can have type element and object defaults, and an array section can name its thumbnail with a string',
    edits: [
      ...SETTINGS.flatMap((settings) => [
        enumValues('response', `${settings}.type`, ['element']),
        retype('response', `${settings}.default`, {}),
      ]),
      orType('response', 'data[].schema[].thumbnail', { type: 'string' }),
    ],
  },

  // Settings
  {
    operations: ['GET /v2/store'],
    reason: 'checkout_type can be custom',
    edits: [enumValues('response', 'features.checkout_type', ['custom'])],
  },
  {
    operations: ['PUT /v3/settings/logo'],
    reason: 'the API rejects updates without logo_image_url and favicon_url',
    edits: [
      requiredProperties('request', '', {
        logo_image_url: { type: 'string', description: 'URL of the logo image; send the current one to keep it.' },
        favicon_url: { type: 'string', description: 'URL of the favicon; send the current one to keep it.' },
      }),
    ],
  },
  {
    operations: ['GET /v3/settings/search/filters'],
    reason: 'items_to_show is a number',
    edits: [numericEnum('response', 'data[].items_to_show')],
  },
  {
    operations: ['GET /v3/settings/storefront/category'],
    reason: 'default_product_sort can be highestprice',
    edits: [enumValues('response', 'data.default_product_sort', ['highestprice'])],
  },
  {
    operations: ['GET /v3/carts/metafields'],
    reason: 'id is a number',
    edits: [retype('response', 'data[].id', { type: 'integer' })],
  },
  {
    operations: ['GET /v3/store/metafields'],
    reason: 'id and resource_id are numbers',
    edits: [retype('response', 'data[].id', { type: 'integer' }), retype('response', 'data[].resource_id', { type: 'integer' })],
  },

  // Inventory
  {
    operations: ['GET /v3/inventory/items'],
    reason: 'identity.sku_id can be null',
    edits: [nullable('response', 'data[].identity.sku_id')],
  },
  {
    operations: ['GET /v3/inventory/locations'],
    reason: 'description, time_zone, operating_hours, and the coordinates of an address without them can be null',
    edits: ['description', 'time_zone', 'operating_hours', 'address.geo_coordinates.latitude', 'address.geo_coordinates.longitude'].map((field) =>
      nullable('response', `data[].${field}`),
    ),
  },
];

interface Target {
  patch: SpecPatch;
  name: string;
  spec: Json;
  path: string;
  method: string;
}

function targets(specs: Spec[], patch: SpecPatch): Target[] {
  return patch.operations.map((name) => {
    const [method, path] = name.split(' ');
    const owner = specs.find(({ spec }) => spec.paths[path!]);
    if (!owner) {
      throw new Error(`Spec patch for ${name}: path not in any spec`);
    }
    return { patch, name, spec: owner.spec, path: path!, method: method!.toLowerCase() };
  });
}

function runEdits(target: Target, write: boolean): boolean[] {
  const { patch, name, spec, path, method } = target;
  const operation = spec.paths[path][method];
  if (!operation) {
    if (!patch.create) {
      throw new Error(`Spec patch for ${name}: operation not in the spec`);
    }
    return patch.edits.map(() => true);
  }
  return patch.edits.map((edit) => {
    try {
      return edit.run(spec, operation, write);
    } catch (error) {
      throw new Error(`Spec patch for ${name}: ${edit.description}: ${(error as Error).message}`);
    }
  });
}

/**
 * Applies `specPatches` in place. Every edit is checked against the unpatched specs first, so an edit
 * reported stale is one the published spec no longer needs, not one an earlier patch already covered.
 */
export function applySpecPatches(specs: Spec[], patches: SpecPatch[] = specPatches): PatchReport {
  specs.forEach(({ spec }) => oneOfToAnyOf(spec));
  const all = patches.flatMap((patch) => targets(specs, patch));

  const stale = patches.flatMap((patch) => {
    const patchTargets = all.filter((target) => target.patch === patch);
    const checks = patchTargets.map((target) => runEdits(target, false));
    const label = patch.operations.join(', ');
    const createStale = patch.create && patchTargets.every(({ spec, path, method }) => spec.paths[path][method]);
    return [
      ...(createStale ? [`${label}: add the operation`] : []),
      ...patch.edits
        .filter((_, index) => !checks.some((needed) => needed[index]))
        .map((edit) => `${label}: ${edit.description}`),
    ];
  });

  all
    .filter(({ patch, spec, path, method }) => patch.create && !spec.paths[path][method])
    .forEach(({ patch, spec, path, method }) => {
      spec.paths[path][method] = patch.create!(spec);
    });
  const applied = all.flatMap((target) => runEdits(target, true)).filter(Boolean).length;
  return { applied, stale };
}
