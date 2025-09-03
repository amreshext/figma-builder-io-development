import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn utility", () => {
  it("merges classes correctly", () => {
    expect(cn("a", false && "b", "c")).toContain("a");
  });
});
