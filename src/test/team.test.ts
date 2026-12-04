import { describe, expect, it } from "vitest";
import { team } from "@/lib/team";

describe("Team roles", () => {
  it("adds Sohail Rana as Legal clerk", () => {
    expect(team.find((member) => member.name === "Sohail Rana")?.role).toBe("Legal clerk");
    expect(team).toHaveLength(6);
  });
});