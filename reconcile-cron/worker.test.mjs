import test from "node:test";
import assert from "node:assert/strict";
import { run } from "./worker.mjs";

test("both calls run with the key, and a failure of the first does not stop the second", async () => {
  const seen = [];
  const send = async (url, o) => { seen.push([url, o.headers["x-reconcile-key"]]); return { status: seen.length === 1 ? 500 : 200 }; };
  await assert.rejects(run({ RECONCILE_KEY: "test-key" }, send), /reconcile\?days=3 500/);
  assert.equal(seen.length, 2);
  assert.ok(seen.every(([, k]) => k === "test-key"));
});

test("without the key nothing is called", async () => {
  await assert.rejects(run({}, async () => assert.fail("called")), /not set/);
});
