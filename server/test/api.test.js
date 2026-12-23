import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

let server;
let base;

// A fresh app (and fresh data) for every test
beforeEach(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://localhost:${server.address().port}/api`;
});

afterEach(() => new Promise((resolve) => server.close(resolve)));

const send = (path, method, body) =>
  fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

test('GET /health returns ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('GET /bugs filters by status, severity and title', async () => {
  const res = await fetch(`${base}/bugs?status=open&severity=high&q=LOGIN`);
  const bugs = await res.json();
  assert.equal(res.status, 200);
  assert.equal(bugs.length, 1);
  assert.equal(bugs[0].id, '1');
});

test('POST /bugs creates a bug with 201', async () => {
  const res = await send('/bugs', 'POST', { title: 'Menu does not close' });
  const bug = await res.json();
  assert.equal(res.status, 201);
  assert.equal(bug.status, 'open');
  assert.ok(bug.id && bug.createdAt);
});

test('POST /bugs rejects invalid data with 400', async () => {
  const res = await send('/bugs', 'POST', { title: 'abc', severity: 'huge', sprint: 1.5 });
  const { errors } = await res.json();
  assert.equal(res.status, 400);
  assert.deepEqual(Object.keys(errors).sort(), ['severity', 'sprint', 'title']);
});

test('unknown id and unknown route return JSON 404', async () => {
  for (const path of ['/bugs/999', '/nothing']) {
    const res = await fetch(base + path);
    assert.equal(res.status, 404);
    assert.ok((await res.json()).message);
  }
});

test('invalid JSON returns a JSON 400', async () => {
  const res = await send('/bugs', 'POST', '{bad');
  assert.equal(res.status, 400);
  assert.equal((await res.json()).message, 'Invalid JSON body');
});

test('PUT needs all fields, PATCH changes only what is sent', async () => {
  const put = await send('/bugs/1', 'PUT', { title: 'Only a title' });
  assert.equal(put.status, 400);

  const patch = await send('/bugs/1', 'PATCH', { status: 'resolved' });
  const bug = await patch.json();
  assert.equal(patch.status, 200);
  assert.equal(bug.status, 'resolved');
  assert.equal(bug.severity, 'high');
});

test('DELETE returns 204 and the bug is gone', async () => {
  const res = await fetch(`${base}/bugs/1`, { method: 'DELETE' });
  assert.equal(res.status, 204);
  assert.equal((await fetch(`${base}/bugs/1`)).status, 404);
});
