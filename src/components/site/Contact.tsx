import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Clock3, Mail, MessageSquare, Phone, ShieldCheck, X } from "lucide-react";
import { SITE, WEB_TYPES, PRIVACY } from "../../content";
import { contactSchema, isFormConfigured, sendContact } from "../../lib/contact";
export function Contact({
  type,
  onType,
  onPrivacy,
}: {
  type: string;
  onType: (value: string) => void;
  onPrivacy: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      type: fd.get("type"),
      message: fd.get("message"),
      consent: fd.get("consent") === "on",
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setFields(next);
      setStatus("error");
      setError("Zkontrolujte prosím označená pole.");
      return;
    }
    setFields({});
    setStatus("sending");
    try {
      await sendContact(parsed.data, undefined, undefined, String(fd.get("_gotcha") ?? ""));
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu.",
      );
    }
  }
  return (
    <section className="contact-section" id="kontakt">
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">PRVNÍ KROK JE JEN ZPRÁVA</span>
          <h2>
            Pojďme dát vašemu
            <br />
            podnikání dobrý web.
          </h2>
          <p>
            Napište mi, co máte na mysli. Společně najdeme řešení, které vám ušetří peníze i čas.
          </p>
          <div className="contact-detail">
            <span>
              <Mail size={23} />
            </span>
            <div>
              <small>Napište mi e-mail</small>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <small className="placeholder-note">Ukázková adresa – bude doplněna</small>
            </div>
          </div>
          <div className="contact-detail">
            <span>
              <Phone size={23} />
            </span>
            <div>
              <small>Raději si zavoláte?</small>
              {SITE.phone ? (
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
              ) : (
                <strong>Telefon bude doplněn</strong>
              )}
            </div>
          </div>
          <div className="response-note">
            <Clock3 size={19} />
            {SITE.response}
          </div>
          <div className="contact-assurance">
            <HeartIcon />
            <p>
              Žádná složitá řeč. Žádný nátlak.
              <br />
              Jen nezávazná domluva mezi lidmi.
            </p>
          </div>
        </div>
        <div className="contact-form-wrap">
          <div className="form-heading">
            <MessageSquare size={23} />
            <h3>Nezávazná poptávka</h3>
          </div>
          <p className="form-intro">Pár informací mi pomůže připravit vám lepší nabídku.</p>
          {status === "success" ? (
            <div className="success-message" role="status">
              <ShieldCheck size={42} />
              <h3>Děkuji za vaši zprávu.</h3>
              <p>{SITE.response}</p>
              <button className="button button-outline" onClick={() => setStatus("idle")}>
                Napsat další zprávu
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="form-row">
                <div>
                  <label htmlFor="name">
                    Jméno <span>*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="Vaše jméno"
                    aria-invalid={!!fields["name"]}
                    aria-describedby={fields["name"] ? "error-name" : undefined}
                  />
                  {fields["name"] && (
                    <small className="field-error" id="error-name">
                      {fields["name"]}
                    </small>
                  )}
                </div>
                <div>
                  <label htmlFor="email">
                    E-mail <span>*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={255}
                    placeholder="vas@email.cz"
                    aria-invalid={!!fields["email"]}
                    aria-describedby={fields["email"] ? "error-email" : undefined}
                  />
                  {fields["email"] && (
                    <small className="field-error" id="error-email">
                      {fields["email"]}
                    </small>
                  )}
                </div>
              </div>
              <div className="form-row">
                <div>
                  <label htmlFor="phone">
                    Telefon <small>(nepovinné)</small>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    placeholder="+420"
                    aria-invalid={!!fields["phone"]}
                    aria-describedby={fields["phone"] ? "error-phone" : undefined}
                  />
                  {fields["phone"] && (
                    <small className="field-error" id="error-phone">
                      {fields["phone"]}
                    </small>
                  )}
                </div>
                <div>
                  <label htmlFor="type">Typ webu</label>
                  <select
                    id="type"
                    name="type"
                    value={type}
                    onChange={(e) => onType(e.target.value)}
                  >
                    {WEB_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <label htmlFor="message">
                S čím vám mohu pomoci? <span>*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={3000}
                required
                placeholder="Pár slov o vašem podnikání a představě o webu…"
                aria-invalid={!!fields["message"]}
                aria-describedby={fields["message"] ? "error-message" : undefined}
              />
              {fields["message"] && (
                <small className="field-error" id="error-message">
                  {fields["message"]}
                </small>
              )}
              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
              >
                <label htmlFor="_gotcha">Nevyplňujte</label>
                <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="consent-row">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  aria-invalid={!!fields["consent"]}
                  aria-describedby={fields["consent"] ? "error-consent" : undefined}
                />
                <label htmlFor="consent">
                  Souhlasím se zpracováním osobních údajů pro vyřízení poptávky.{" "}
                  <button type="button" onClick={onPrivacy}>
                    Více informací
                  </button>
                </label>
              </div>
              {fields["consent"] && (
                <small className="field-error" id="error-consent">
                  {fields["consent"]}
                </small>
              )}
              {!isFormConfigured() && (
                <p className="setup-notice">
                  Formulář čeká na připojení. Zprávy zatím nelze odeslat.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              <button
                className="button button-primary submit-button"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Odesílám zprávu…" : "Odeslat nezávaznou poptávku"}
                <ArrowRight size={19} />
              </button>
              <p className="form-footer">
                <ShieldCheck size={15} /> Vaše údaje použiji pouze pro naši domluvu.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
function HeartIcon() {
  return <ShieldCheck size={30} />;
}
export function PrivacyDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <dialog
      ref={(el) => {
        dialog.current = el;
        if (el) {
          if (open && !el.open) el.showModal();
          else if (!open && el.open) el.close();
        }
      }}
      className="privacy-dialog"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div>
        <button className="dialog-close" onClick={onClose} aria-label="Zavřít zásady">
          <X />
        </button>
        <h2>Zásady zpracování osobních údajů</h2>
        <p>{PRIVACY}</p>
        <p>
          <strong>Správce:</strong> {SITE.owner} · {SITE.ico}
          <br />
          <strong>Kontakt:</strong> {SITE.email}
        </p>
        <p className="setup-notice">
          Návrh zásad. Identitu správce a dobu uchování je nutné doplnit před spuštěním.
        </p>
        <button className="button button-outline" onClick={onClose}>
          Rozumím
        </button>
      </div>
    </dialog>
  );
}
