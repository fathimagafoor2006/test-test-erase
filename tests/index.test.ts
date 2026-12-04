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
    [true, "a boolean"],
    [null, "null"],
    [undefined, "undefined"],
    [{ name: "Bob" }, "an object"],
    [[1, 2, 3], "an array"],
  ])("throws when passed baby the %s (%s)", (input, _description) => {
    expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
  });
});
