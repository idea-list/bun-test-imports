import { expect, test } from "bun:test";
import { nestedFn } from "./top/nested/nested-module";

test("Sanity check that imported function from nested-module returns result", () => {
  expect(nestedFn(42)).toBe(42);
});
