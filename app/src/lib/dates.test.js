import { test } from "node:test";
import assert from "node:assert/strict";
import { parseIsoDate, toIsoDate } from "./dates.js";

test("an ISO date round trips through local midnight", () => {
  const date = parseIsoDate("2027-01-15");
  assert.deepEqual(date, new Date(2027, 0, 15));
  assert.equal(date.getHours(), 0);
  assert.equal(toIsoDate(date), "2027-01-15");
});

test("local month and day are zero padded", () => {
  assert.equal(toIsoDate(new Date(2027, 0, 5)), "2027-01-05");
});

test("an empty date is undefined", () => {
  assert.equal(parseIsoDate(""), undefined);
});

test("an impossible date is undefined", () => {
  assert.equal(parseIsoDate("2027-02-31"), undefined);
});

test("malformed date text is undefined", () => {
  assert.equal(parseIsoDate("hello"), undefined);
});
