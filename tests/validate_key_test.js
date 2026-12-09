const http = require('http');
const assert = require('assert');

function fetch(url, opts = {}) {
  return new Promise((resolve, reject) => {
    const defaultOpts = { hostname: "localhost", port: 3000, path: url, method: "GET" };
    const merged = { ...defaultOpts, ...opts };
    const req = http.request(merged, (res) => {
      let data = "";
      res.on("data", chunk => data += chunk);
      res.on("end", () => resolve({ status: res.statusCode, body: data }));
    });
    req.on("error", reject);
    req.end();
  });
}

async function runTests() {
  let passed = 0;
  let failed = 0;

  // Test 1: Missing key
  try {
    const r = await fetch("/validate-key");
    assert.strictEqual(r.status, 400);
    const body1 = JSON.parse(r.body);
    assert.strictEqual(body1.error, "missing API key");
    assert.strictEqual(body1.status, "invalid");
    passed++;
    console.log("PASS: Missing key returns 400 with error");
  } catch(e) {
    failed++;
    console.log("FAIL: Missing key", e.message);
  }

  // Test 2: sk-locked pattern
  try {
    const r = await fetch("/validate-key", { headers: { "X-API-Key": "sk-locked-abc" } });
    assert.strictEqual(r.status, 403);
    const body2 = JSON.parse(r.body);
    assert.strictEqual(body2.error, "account locked or disabled");
    assert.strictEqual(body2.status, "locked");
    assert.strictEqual(body2.error_code, 11140);
    passed++;
    console.log("PASS: sk-locked pattern returns 403 with error_code 11140");
  } catch(e) {
    failed++;
    console.log("FAIL: sk-locked", e.message);
  }

  // Test 3: sk-test pattern
  try {
    const r = await fetch("/validate-key", { headers: { "X-API-Key": "sk-test-123" } });
    assert.strictEqual(r.status, 403);
    const body3 = JSON.parse(r.body);
    assert.strictEqual(body3.error_code, 11140);
    passed++;
    console.log("PASS: sk-test pattern returns 403 with error_code 11140");
  } catch(e) {
    failed++;
    console.log("FAIL: sk-test", e.message);
  }

  // Test 4: sk-demo pattern
  try {
    const r = await fetch("/validate-key", { headers: { "X-API-Key": "sk-demo-key" } });
    assert.strictEqual(r.status, 403);
    const body4 = JSON.parse(r.body);
    assert.strictEqual(body4.error_code, 11140);
    passed++;
    console.log("PASS: sk-demo pattern returns 403 with error_code 11140");
  } catch(e) {
    failed++;
    console.log("FAIL: sk-demo", e.message);
  }

  // Test 5: Valid key
  try {
    const r = await fetch("/validate-key", { headers: { "X-API-Key": "sk-or-sk-live-abc123" } });
    assert.strictEqual(r.status, 200);
    const body5 = JSON.parse(r.body);
    assert.strictEqual(body5.valid, true);
    assert.strictEqual(typeof body5.key_prefix, "string");
    passed++;
    console.log("PASS: Valid key returns 200 with valid:true");
  } catch(e) {
    failed++;
    console.log("FAIL: Valid key", e.message);
  }

  // Test 6: 404 for unmatched routes
  try {
    const r = await fetch("/nonexistent");
    assert.strictEqual(r.status, 404);
    passed++;
    console.log("PASS: Unmatched route returns 404");
  } catch(e) {
    failed++;
    console.log("FAIL: 404", e.message);
  }

  console.log("\n=== Results ===");
  console.log("Passed: " + passed + "/" + (passed + failed));
  if (failed > 0) process.exit(1);
}

runTests();
