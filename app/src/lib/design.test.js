import { test } from "node:test";
import assert from "node:assert/strict";
import {
  INK_LIMITS,
  MAX_UPLOAD_BYTES,
  MIN_WIDTH,
  NUDGE,
  applyPreset,
  checkUpload,
  clampToPrintArea,
  fitSize,
  layerHeight,
  newDesign,
  nudge,
  presetsFor,
  priceChange,
  resize,
} from "./design.js";
import { estimate, validate } from "./quote.js";

const today = new Date(2026, 11, 1);

function dateAfter(days, from = today) {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function s1Request(overrides = {}) {
  const input = {
    club: "Robotics Club",
    blank: "standard",
    quantity: 40,
    frontColors: 2,
    backColors: 0,
    eventDate: dateAfter(21),
    ...overrides,
  };
  const result = estimate(input, today);
  return {
    reference: "CTQ-1234ABCD",
    savedAt: "2026-12-01T12:00:00.000Z",
    version: "B",
    ...input,
    timing: "standard",
    lines: result.lines,
    totalCents: 29000,
    perShirtCents: result.perShirtCents,
    status: "Pending",
  };
}

function artLayer(overrides = {}) {
  return {
    id: "art-1",
    kind: "art",
    src: "data:image/png;base64,AA==",
    x: 0.5,
    y: 0.5,
    width: 0.2,
    aspect: 1,
    ...overrides,
  };
}

// ---------- #46 L1: design model and placement ----------

test("newDesign gives white and two empty sides", { todo: "#46 L1" }, () => {
  assert.deepEqual(newDesign("CTQ-1234ABCD"), {
    reference: "CTQ-1234ABCD",
    shirtColor: "white",
    sides: { front: [], back: [] },
  });
});

test("layerHeight converts layer width and aspect to print-area height", { todo: "#46 L1" }, () => {
  const height = layerHeight(artLayer({ width: 0.5, aspect: 1 }), "front");
  assert.ok(Math.abs(height - (0.5 * 12 / 14)) < 1e-9);
});

test("clamp pulls a layer hanging off the right edge back inside", { todo: "#46 L1" }, () => {
  const result = clampToPrintArea(artLayer({ x: 0.95, width: 0.4 }), "front");
  assert.equal(result.x, 0.8);
});

test("clamp pulls a layer hanging off the bottom back inside", { todo: "#46 L1" }, () => {
  const result = clampToPrintArea(artLayer({ y: 0.95, width: 0.4 }), "front");
  const height = 0.4 * 12 / 14;
  assert.ok(Math.abs(result.y - (1 - height / 2)) < 1e-9);
});

test("clamp shrinks a too-tall layer until its height fits", { todo: "#46 L1" }, () => {
  const result = clampToPrintArea(artLayer({ width: 0.9, aspect: 2 }), "front");
  assert.ok(Math.abs(result.width - (1 / (2 * 12 / 14))) < 1e-9);
});

test("clamp raises a tiny layer to MIN_WIDTH", { todo: "#46 L1" }, () => {
  const result = clampToPrintArea(artLayer({ width: 0.01 }), "front");
  assert.equal(result.width, MIN_WIDTH);
});

test("clamp leaves a layer already inside untouched", { todo: "#46 L1" }, () => {
  const layer = artLayer();
  assert.deepEqual(clampToPrintArea(layer, "front"), layer);
});

test("clamp does not change the layer passed in", { todo: "#46 L1" }, () => {
  const layer = artLayer({ x: 0.95, width: 0.4 });
  const before = structuredClone(layer);
  clampToPrintArea(layer, "front");
  assert.deepEqual(layer, before);
});

test("presetsFor returns the presets for each side in PRESETS order", { todo: "#46 L1" }, () => {
  assert.deepEqual(presetsFor("front"), ["center-chest", "left-chest"]);
  assert.deepEqual(presetsFor("back"), ["full-back"]);
});

test("center-chest puts the layer centered with its top at 0.05", { todo: "#46 L1" }, () => {
  const result = applyPreset(artLayer(), "front", "center-chest");
  const height = result.width * result.aspect * 12 / 14;
  assert.equal(result.x, 0.5);
  assert.equal(result.width, 0.8);
  assert.ok(Math.abs((result.y - height / 2) - 0.05) < 1e-9);
});

test("left-chest puts the layer on the viewer's right", { todo: "#46 L1" }, () => {
  const result = applyPreset(artLayer(), "front", "left-chest");
  assert.equal(result.x, 0.72);
  assert.equal(result.width, 0.3);
});

test("full-back on the front throws the side message", { todo: "#46 L1" }, () => {
  assert.throws(() => applyPreset(artLayer(), "front", "full-back"), {
    message: "That spot isn't on this side.",
  });
});

test("nudge at the right edge stays inside", { todo: "#46 L1" }, () => {
  const result = nudge(artLayer({ x: 0.8, width: 0.4 }), "front", NUDGE, 0);
  assert.equal(result.x, 0.8);
});

test("resize keeps the center when the new size fits", { todo: "#46 L1" }, () => {
  const result = resize(artLayer({ x: 0.4, y: 0.4 }), "front", 0.3);
  assert.equal(result.x, 0.4);
  assert.equal(result.y, 0.4);
  assert.equal(result.width, 0.3);
});

// ---------- #46 L2: price changes ----------

test("adding one back color to S1 gives $355.00 and a +6500 difference", { todo: "#46 L2" }, () => {
  const result = priceChange(s1Request(), { backColors: 1 }, today);
  assert.equal(result.ok, true);
  assert.equal(result.estimate.totalCents, 35500);
  assert.equal(result.differenceCents, 6500);
});

test("a third front color on S1 gives $355.00 and a +6500 difference", { todo: "#46 L2" }, () => {
  const result = priceChange(s1Request(), { frontColors: 3 }, today);
  assert.equal(result.ok, true);
  assert.equal(result.estimate.totalCents, 35500);
  assert.equal(result.differenceCents, 6500);
});

test("dropping S1 to one front color gives $225.00 and a -6500 difference", { todo: "#46 L2" }, () => {
  const result = priceChange(s1Request(), { frontColors: 1 }, today);
  assert.equal(result.ok, true);
  assert.equal(result.estimate.totalCents, 22500);
  assert.equal(result.differenceCents, -6500);
});

test("adding a back color 10 days before the event gives the Rush total", { todo: "#46 L2" }, () => {
  const tenDaysBeforeEvent = new Date(2026, 11, 12);
  const result = priceChange(s1Request(), { backColors: 1 }, tenDaysBeforeEvent);
  assert.equal(result.ok, true);
  assert.equal(result.estimate.totalCents, 40825);
  assert.equal(result.differenceCents, 11825);
});

test("an event 5 days away returns validate's eventDate message", { todo: "#46 L2" }, () => {
  const fiveDaysBeforeEvent = new Date(2026, 11, 17);
  const request = s1Request();
  const expected = validate(request, fiveDaysBeforeEvent).find((error) => error.field === "eventDate").message;
  assert.deepEqual(priceChange(request, {}, fiveDaysBeforeEvent), { ok: false, message: expected });
});

test("backColors 5 returns validate's backColors message", { todo: "#46 L2" }, () => {
  const request = s1Request();
  const input = { ...request, backColors: 5 };
  const expected = validate(input, today).find((error) => error.field === "backColors").message;
  assert.deepEqual(priceChange(request, { backColors: 5 }, today), { ok: false, message: expected });
});

test("INK_LIMITS match the quote color limits", { todo: "#46 L2" }, () => {
  assert.deepEqual(INK_LIMITS, {
    front: { min: 1, max: 4 },
    back: { min: 0, max: 4 },
  });
});

// ---------- #46 L3: uploads ----------

test("a 2000 by 2000 PNG of 1 MB is ok", { todo: "#46 L3" }, () => {
  assert.deepEqual(checkUpload({ type: "image/png", size: 1024 * 1024, width: 2000, height: 2000 }), {
    status: "ok",
  });
});

test("SVG and GIF uploads are refused with the type message", { todo: "#46 L3" }, () => {
  const expected = { status: "error", message: "Upload a PNG, JPG or WebP image." };
  assert.deepEqual(checkUpload({ type: "image/svg+xml", size: 1000, width: 2000, height: 2000 }), expected);
  assert.deepEqual(checkUpload({ type: "image/gif", size: 1000, width: 2000, height: 2000 }), expected);
});

test("exactly 10 MB passes the size check and one byte more is refused", { todo: "#46 L3" }, () => {
  assert.deepEqual(checkUpload({ type: "image/jpeg", size: MAX_UPLOAD_BYTES, width: 2000, height: 2000 }), {
    status: "ok",
  });
  assert.deepEqual(checkUpload({ type: "image/jpeg", size: MAX_UPLOAD_BYTES + 1, width: 2000, height: 2000 }), {
    status: "error",
    message: "This file is over 10 MB. Upload a smaller copy.",
  });
});

test("199 by 500 is refused while 200 by 200 only gets the blurry warning", { todo: "#46 L3" }, () => {
  assert.deepEqual(checkUpload({ type: "image/webp", size: 1000, width: 199, height: 500 }), {
    status: "error",
    message: "This image is under 200 pixels wide or tall. Upload a larger copy.",
  });
  assert.deepEqual(checkUpload({ type: "image/webp", size: 1000, width: 200, height: 200 }), {
    status: "warning",
    message: "This image is small and may print blurry.",
  });
});

test("1500 by 200 is ok because the long side counts for the warning", { todo: "#46 L3" }, () => {
  assert.deepEqual(checkUpload({ type: "image/png", size: 1000, width: 1500, height: 200 }), {
    status: "ok",
  });
});

test("an SVG that is also too big reports the type problem first", { todo: "#46 L3" }, () => {
  assert.deepEqual(checkUpload({ type: "image/svg+xml", size: MAX_UPLOAD_BYTES + 1, width: 100, height: 100 }), {
    status: "error",
    message: "Upload a PNG, JPG or WebP image.",
  });
});

test("fitSize scales 4000 by 2000 to 1000 by 500", { todo: "#46 L3" }, () => {
  assert.deepEqual(fitSize(4000, 2000, 1000), { width: 1000, height: 500 });
});

test("fitSize never scales up", { todo: "#46 L3" }, () => {
  assert.deepEqual(fitSize(800, 600, 1000), { width: 800, height: 600 });
});

test("fitSize rounds scaled dimensions", { todo: "#46 L3" }, () => {
  assert.deepEqual(fitSize(999, 1001, 1000), { width: 998, height: 1000 });
});
