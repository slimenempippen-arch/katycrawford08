import { describe, expect, it } from "vitest";
import { AGE_MODAL_DELAY, creator, hasAgeConfirmation } from "@/lib/creator-config";

describe("adult content confirmation", () => {
  it("uses Katy's confirmed Fanvue destination", () => {
    expect(creator.contentUrl).toBe("https://www.fanvue.com/katy.crawford08");
  });
  it("delays the popup between 100 and 200 milliseconds", () => {
    expect(AGE_MODAL_DELAY).toBeGreaterThanOrEqual(100);
    expect(AGE_MODAL_DELAY).toBeLessThanOrEqual(200);
  });
  it("only remembers a confirmation before its expiry", () => {
    expect(hasAgeConfirmation("2000", 1000)).toBe(true);
    expect(hasAgeConfirmation("2000", 2000)).toBe(false);
    expect(hasAgeConfirmation(null, 1000)).toBe(false);
    expect(hasAgeConfirmation("invalid", 1000)).toBe(false);
  });
});