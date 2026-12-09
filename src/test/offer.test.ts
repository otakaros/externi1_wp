import { describe, expect, it } from "vitest";
import { PACKAGES, SITE, FAQ } from "../content";
describe("Basic offer", () => {
  it("starts at 5990 CZK", () => expect(PACKAGES.find((p) => p.featured)?.min).toBe(5990));
  it("includes one to five pages", () =>
    expect(PACKAGES.find((p) => p.featured)?.features).toContain(
      "1–5 stránek s moderním designem",
    ));
  it("promises delivery in three days", () =>
    expect(SITE.startingOffer).toContain("hotové do 3 dnů"));
  it("explains the three-day delivery in FAQ", () =>
    expect(FAQ.find((f) => f.q === "Jak dlouho tvorba webu trvá?")?.a).toContain(
      "hotový do 3 dnů",
    ));
});
