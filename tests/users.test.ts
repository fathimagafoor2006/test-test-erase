import { describe, expect, it } from "vitest";
import {
  createUser,
  formatUser,
  addSkill,
  findUserByEmail,
  filterUsersByCountry,
} from "../src/users.js";

describe("Users", () => {

  it("creates a user with the correct properties", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: { city: "Paris", country: "France" },
      skills: ["JavaScript"],
      avatar: "avatar.png",
    });

    expect(user).toEqual({
      id: expect.any(Number),
      name: "Alice",
      email: "alice@example.com",
      address: {
        city: "Paris",
        country: "France",
      },
      skills: ["JavaScript"],
      avatar: "avatar.png",
    });

    expect(user).toHaveProperty("address.city", "Paris");
  });

  it("uses default values when optional properties are missing", () => {
    const user = createUser({
      name: "Bob",
      email: "bob@example.com",
    });

    expect(user.address.city).toBeNull();
    expect(user.address.country).toBeNull();
    expect(user.skills).toEqual([]);
    expect(user.avatar).toBeNull();
  });

  it("creates different IDs for different users", () => {
    const user1 = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    const user2 = createUser({
      name: "Bob",
      email: "bob@example.com",
    });

    expect(user1.id).not.toBe(user2.id);
  });


  it("formats a user", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    const formatted = formatUser(user);

    expect(formatted).toMatchObject({
      id: user.id,
      name: "Alice",
      email: "alice@example.com",
    });
  });

  it("does not include address in formatted user", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    const formatted = formatUser(user);

    expect((formatted as unknown as { address?: unknown }).address).toBeUndefined();
  });


  it("adds a skill to a user", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      skills: ["JavaScript"],
    });

    const updatedUser = addSkill(user, "TypeScript");

    expect(updatedUser.skills).toContain("TypeScript");
    expect(updatedUser.skills).toHaveLength(2);
  });

  it("does not modify the original user", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      skills: ["JavaScript"],
    });

    addSkill(user, "Python");

    expect(user.skills).toHaveLength(1);
  });


  it("finds a user by email", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(findUserByEmail([user], "alice@example.com")).toMatchObject({
      name: "Alice",
    });
  });

  it("returns null when the user is not found", () => {
    expect(findUserByEmail([], "unknown@example.com")).toBeNull();
  });


  it("filters users by country", () => {
    const alice = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: { country: "France" },
    });

    const bob = createUser({
      name: "Bob",
      email: "bob@example.com",
      address: { country: "India" },
    });

    const result = filterUsersByCountry([alice, bob], "France");

    expect(result).toHaveLength(1);
    expect(result).toContainEqual(
      expect.objectContaining({ name: "Alice" })
    );
  });

  it("returns an empty array when no country matches", () => {
    const result = filterUsersByCountry([], "France");

    expect(result).toHaveLength(0);
  });
});