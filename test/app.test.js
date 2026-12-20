const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

async function withServer(run) {
  const server = app.listen(0);
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('health endpoint responds', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
  });
});

test('hello endpoint escapes HTML', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/hello?name=${encodeURIComponent('<script>alert(1)</script>')}`);
    assert.equal(response.status, 200);
    const body = await response.text();
    assert.match(body, /&lt;script&gt;/);
    assert.doesNotMatch(body, /<script>/);
  });
});
