import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello , Bob!' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });

  it.each([
    [12, "a number"],
    [null, "this is a null"],
    [undefined, "undefined value"],
    [{ name: "test one" }, "object passed"],
    [["bob", "mary"], "array"],
  ])(
    `throws error: %s, %s. Error message: ${ERROR_MESSAGES.stringError}`,
    (input: unknown, _description: string) => {
      expect(() => sayHello(input as string)).toThrow(
        ERROR_MESSAGES.stringError,
      );
    },
  );
});
