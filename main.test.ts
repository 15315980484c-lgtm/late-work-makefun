import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("line is a single line within 1-140 characters", () => {
  assert.ok(!LINE.includes("\n"), "must be one line");
  assert.ok(LINE.length >= 1 && LINE.length <= 140, `length was ${LINE.length}`);
});

test("line mentions a late-to-work context", () => {
  assert.match(LINE.toLowerCase(), /late/);
  assert.match(LINE.toLowerCase(), /dana|train|client|work/);
});

test("line is in the 90-130 character target range", () => {
  assert.ok(LINE.length >= 90 && LINE.length <= 130, `length was ${LINE.length}`);
});
