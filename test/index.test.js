import { describe, expect, it } from "vitest";
import { sayHello } from "../src/index.js";

describe("sayHello", () => {
  it("capitalizes the supplied name", () => {
    expect(sayHello("Alice")).toBe("Hello, ALICE!");
  });

  it("rejects values that are not strings", () => {
    expect(() => sayHello(42)).toThrow("Name must be a string");
  });
});