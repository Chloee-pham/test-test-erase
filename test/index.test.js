import (describe) from "vitest";

const ERROR_MESSAGES = {
  NAME_MUST_BE_A_STRING: "Name must be a string"
};

describe ("testing sayHello", () => {
  it("should return 'Hello Bob'when 'sayHello' is called", () => {
    expect(sayHello("Alice")).toBe("Hello, ALICE!");
  });
});