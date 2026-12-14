import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";

describe("user related fns", () => {
  it("should return a well formed user", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });

    expect(newUser).toEqual({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });
  });
  it("check for object formatting", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });

    expect(newUser).toMatchObject({
        
    });
  });
});
