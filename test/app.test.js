import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

let server;
let baseUrl;

before(async () => {
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(() => {
  server?.close();
});

test("health endpoint reports ok", async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
});

test("tasks start empty", async () => {
  const res = await fetch(`${baseUrl}/api/tasks`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), []);
});

test("create, toggle and delete a task end to end", async () => {
  const created = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Escribir pruebas" }),
  });
  assert.equal(created.status, 201);
  const task = await created.json();
  assert.equal(task.title, "Escribir pruebas");
  assert.equal(task.done, false);

  const toggled = await fetch(`${baseUrl}/api/tasks/${task.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done: true }),
  });
  assert.equal(toggled.status, 200);
  assert.equal((await toggled.json()).done, true);

  const removed = await fetch(`${baseUrl}/api/tasks/${task.id}`, { method: "DELETE" });
  assert.equal(removed.status, 200);

  const list = await (await fetch(`${baseUrl}/api/tasks`)).json();
  assert.deepEqual(list, []);
});

test("rejects empty task title", async () => {
  const res = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "   " }),
  });
  assert.equal(res.status, 400);
});
