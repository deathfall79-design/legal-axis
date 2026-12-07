import { describe, expect, it } from "vitest";
import { team } from "@/lib/team";

describe("Team roles", () => {
  it("lists Sanawar first", () => {
    expect(team[0]?.name).toBe("Adv. Sanawar");
  });

  it("lists Nikhil second", () => {
    expect(team[1]?.name).toBe("Adv. Nikhil");
  });

  it("adds Sohail Rana as Legal clerk", () => {
    expect(team.find((member) => member.name === "Sohail Rana")?.role).toBe("Legal clerk");
    expect(team).toHaveLength(6);
  });
});