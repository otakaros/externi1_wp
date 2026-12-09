import { describe, it, expect, vi } from "vitest";
import { contactSchema, sendContact } from "../lib/contact";
const valid = {
  name: " Jan ",
  email: "jan@example.cz",
  phone: "",
  type: "Vizitka",
  message: "Potřebuji web pro svoji firmu.",
  consent: true,
};
describe("Contact rules", () => {
  it("requires a name", () =>
    expect(contactSchema.safeParse({ ...valid, name: " " }).success).toBe(false));
  it("requires a valid email", () =>
    expect(contactSchema.safeParse({ ...valid, email: "špatně" }).success).toBe(false));
  it("allows an optional empty phone", () => expect(contactSchema.parse(valid).phone).toBe(""));
  it("requires consent", () =>
    expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it("requires a message", () =>
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false));
  it("accepts the requested website choices only", () =>
    expect(contactSchema.safeParse({ ...valid, type: "jiný" }).success).toBe(false));
  it("does not deliver to an unconfigured endpoint", async () => {
    const transport = vi.fn();
    await expect(sendContact(valid, "", transport)).rejects.toThrow("zatím není připojený");
    expect(transport).not.toHaveBeenCalled();
  });
  it("does not report success on provider errors", async () => {
    await expect(
      sendContact(
        valid,
        "https://formspree.io/f/abcd",
        vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
      ),
    ).rejects.toThrow("nepodařilo");
  });
  it("reports success only after provider acceptance", async () => {
    const transport = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    await expect(sendContact(valid, "https://formspree.io/f/abcd", transport)).resolves.toBe(true);
    expect(JSON.parse(transport.mock.calls[0]?.[1]?.body).name).toBe("Jan");
  });
});
