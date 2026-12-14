import { describe, expect, it } from "vitest";
import {
  createUser,
  formatUser,
  addSkill,
  findUserByEmail,
  filterUsersByCountry,
} from "../src/users";

describe("createUser", () => {
  it("returns a well formed user with id", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: { city: "Paris", country: "France" },
      skills: ["js"],
      avatar: "alice.jpg",
    });

    expect(user).toHaveProperty("id");
    expect(user).toHaveProperty("address.city", "Paris");
    expect(user).toHaveProperty("address.country", "France");
    expect(user.name).toBe("Alice");
    expect(user.email).toBe("alice@example.com");
  });

  it("sets null for missing address fields", () => {
    const user = createUser({ name: "Bob", email: "bob@example.com" });
    expect(user.address.city).toBeNull();
    expect(user.address.country).toBeNull();
  });

  it("defaults skills to empty array and avatar to null", () => {
    const user = createUser({ name: "Bob", email: "bob@example.com" });
    expect(user.skills).toHaveLength(0);
    expect(user.avatar).toBeNull();
  });
});

describe("formatUser", () => {
  it("returns only id, name, email", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com" });
    const formatted = formatUser(user);
    expect(formatted).toMatchObject({ name: "Alice", email: "alice@example.com" });
    expect((formatted as Record<string, unknown>).address).toBeUndefined();
    expect((formatted as Record<string, unknown>).skills).toBeUndefined();
  });
});

describe("addSkill", () => {
  it("adds a skill to the user", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com", skills: ["js"] });
    const updated = addSkill(user, "ts");
    expect(updated.skills).toContain("ts");
    expect(updated.skills).toHaveLength(2);
  });

  it("does not mutate the original user", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com", skills: ["js"] });
    addSkill(user, "ts");
    expect(user.skills).toHaveLength(1);
  });
});

describe("findUserByEmail", () => {
  const users = [
    createUser({ name: "Alice", email: "alice@example.com" }),
    createUser({ name: "Bob", email: "bob@example.com" }),
  ];

  it("returns the user when found", () => {
    const result = findUserByEmail(users, "alice@example.com");
    expect(result).toMatchObject({ name: "Alice" });
  });

  it("returns null when not found", () => {
    const result = findUserByEmail(users, "unknown@example.com");
    expect(result).toBeNull();
  });
});

describe("filterUsersByCountry", () => {
  const users = [
    createUser({ name: "Alice", email: "alice@example.com", address: { country: "France" } }),
    createUser({ name: "Bob", email: "bob@example.com", address: { country: "USA" } }),
    createUser({ name: "Claire", email: "claire@example.com", address: { country: "France" } }),
  ];

  it("returns users from the given country", () => {
    const result = filterUsersByCountry(users, "France");
    expect(result).toHaveLength(2);
    expect(result).toContainEqual(expect.objectContaining({ name: "Alice" }));
    expect(result).toContainEqual(expect.objectContaining({ name: "Claire" }));
  });

  it("returns empty array when no match", () => {
    const result = filterUsersByCountry(users, "Japan");
    expect(result).toHaveLength(0);
  });
});
