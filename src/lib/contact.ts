import { z } from "zod";
import { SITE, WEB_TYPES } from "../content";
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Vyplňte prosím své jméno.")
    .max(100, "Jméno může mít nejvýše 100 znaků."),
  email: z.string().trim().email("Vyplňte prosím platný e-mail.").max(255),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d\s()\-]*$/, "Zkontrolujte prosím telefonní číslo."),
  type: z.enum(WEB_TYPES),
  message: z
    .string()
    .trim()
    .min(1, "Napište prosím, s čím vám mohu pomoci.")
    .max(3000, "Zpráva může mít nejvýše 3 000 znaků."),
  consent: z.literal(true, { error: "Pro odeslání je potřeba váš souhlas." }),
});
export function isFormConfigured(endpoint = SITE.formEndpoint) {
  return /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
}
export async function sendContact(
  input: unknown,
  endpoint = SITE.formEndpoint,
  transport: typeof fetch = fetch,
  gotcha = "",
  captchaToken = "",
) {
  const data = contactSchema.parse(input);
  if (!isFormConfigured(endpoint))
    throw new Error("Formulář zatím není připojený. Zprávu nyní nelze odeslat.");
  const response = await transport(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...data,
      _gotcha: gotcha,
      ...(captchaToken ? { "h-captcha-response": captchaToken } : {}),
      _subject: "Nezávazná poptávka webu",
      _replyto: data.email,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok)
    throw new Error(
      "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu nebo mi napište e-mailem.",
    );
  return true;
}
