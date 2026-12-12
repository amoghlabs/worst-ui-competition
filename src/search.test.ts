import assert from "node:assert/strict";
import { test } from "node:test";
import { FIRST_DAY, LAST_DAY, formatDate, initialBounds, midpoint, narrow } from "./search.ts";

test("every date, including exact midpoint matches, is reachable within 15 steps", () => {
  let maximumSteps = 0;
  for (let target = FIRST_DAY; target <= LAST_DAY; target++) {
    let bounds = initialBounds;
    let steps = 0;
    while (bounds.low !== bounds.high) {
      const guess = midpoint(bounds);
      bounds = narrow(bounds, target < guess ? "before" : target > guess ? "after" : "equal");
      steps++;
      assert.ok(bounds.low <= target && bounds.high >= target);
      assert.ok(steps <= 15);
    }
    assert.equal(bounds.low, target);
    maximumSteps = Math.max(maximumSteps, steps);
  }
  assert.equal(maximumSteps, 14);
});

test("directional responses exclude the guess and halve the range", () => {
  for (const choice of ["before", "after"] as const) {
    const result = narrow(initialBounds, choice);
    assert.ok(result.high - result.low <= (LAST_DAY - FIRST_DAY) / 2);
    if (choice === "before") assert.ok(result.high < midpoint(initialBounds));
    else assert.ok(result.low > midpoint(initialBounds));
  }
});

test("UTC date formatting is correct at endpoints, leap days, and the requested example", () => {
  assert.equal(formatDate(FIRST_DAY, true), "Saturday, 1 January 2000");
  assert.equal(formatDate(LAST_DAY, true), "Saturday, 31 December 2050");
  assert.equal(formatDate(Date.UTC(2024, 1, 29) / 86400000, true), "Thursday, 29 February 2024");
  assert.equal(formatDate(Date.UTC(2026, 10, 18) / 86400000, true), "Wednesday, 18 November 2026");
});
