'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');

const PORT = 3000;
const BASE_URL = `http://127.0.0.1:${PORT}`;

let server;

async function waitForServer(url, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;
  let lastError;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`server.js exited early with code ${server.exitCode}`);
    }
    try {
      return await fetch(url);
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error(`server did not start within ${timeoutMs} ms: ${lastError}`);
}

before(async () => {
  server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    stdio: ['ignore', 'inherit', 'inherit'],
  });
  await waitForServer(`${BASE_URL}/`);
});

after(() => {
  if (server && server.exitCode === null) {
    server.kill();
  }
});

test('GET / answers 200 with body OK', async () => {
  const res = await fetch(`${BASE_URL}/`);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'OK');
});

test('any other path is answered by the gateway', async () => {
  const res = await fetch(`${BASE_URL}/api/health`);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'OK');
});
