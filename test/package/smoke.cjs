// Loads the built package with require(), which Node supports for ES modules from 22.12.
// CI runs it on Node 22.12.0; see the minimum-node job in .github/workflows/ci.yml.
const assert = require('node:assert/strict');
const { createClient } = require('../../dist/index.js');

assert.equal(typeof createClient({ storeHash: 'abc', accessToken: 'token' }).get, 'function');
console.log(`CommonJS require works on Node ${process.version}`);
