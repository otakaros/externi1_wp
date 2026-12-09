import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCheck,
  ChevronDown,
  CodeXml,
  Globe,
  HeartHandshake,
  Mail,
  Menu,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { FAQ, NAV, PACKAGES, SITE, STEPS } from "../../content";
import workspace from "../../assets/workspace.asset.json";
export function Brand() {
  return (
    <a href="#" className="brand" aria-label="Tvorba webu na míru – úvod">
      <span className="brand-icon">
        <CodeXml size={25} />
      </span>
      <span>
        Tvorba webu<span className="brand-sub">na míru. Bez starostí.</span>
      </span>
    </a>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav aria-label="Hlavní navigace" className={open ? "navigation is-open" : "navigation"}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="button button-primary header-cta" href="#kontakt">
          Poptávka <ArrowRight size={17} />
        </a>
        <button
          className="mobile-toggle"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Hero() {
  return (
    <section className="hero" id="sluzby">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="small-dot" /> VAŠE PODNIKÁNÍ SI ZASLOUŽÍ DOBRÝ WEB
          </div>
          <h1>
            {SITE.hero}
            <span>{SITE.heroAccent}</span>
          </h1>
          <p className="hero-description">{SITE.intro}</p>
          <div className="starting-offer">
            <strong>{SITE.startingOffer}</strong>
            <span>{SITE.startingDetails}</span>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#kontakt">
              Nezávazná poptávka <ArrowRight size={19} />
            </a>
            <a className="button button-outline" href="#cenik">
              Prohlédnout ceník
            </a>
          </div>
          <div className="hero-trust">
            <span>
              <ShieldCheck />
              Od roku 2013
            </span>
            <span>
              <MonitorSmartphone />
              Responzivní na mobilech
            </span>
            <span>
              <HeartHandshake />
              Komunikace přímo se mnou
            </span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Ilustrační ukázka moderní webové stránky">
          <div className="visual-orbit" />
          <div className="browser-mock">
            <div className="browser-toolbar">
              <i />
              <i />
              <i />
              <span>
                <ShieldCheck size={11} /> vase-podnikani.cz
              </span>
              <CodeXml size={13} />
            </div>
            <div className="mock-site">
              <div className="mock-nav">
                <span>
                  <span className="mock-logo">a.</span> ateliér.
                </span>
                <small>O nás　 Naše práce　 Kontakt</small>
              </div>
              <div className="mock-content">
                <span className="mock-kicker">S VÁŠNÍ PRO DETAIL</span>
                <h2>
                  Dobrá práce.
                  <br />
                  Skvělý první
                  <br />
                  <em>dojem.</em>
                </h2>
                <p>
                  Váš příběh si zaslouží být vidět.
                  <br />
                  Web, který mluví za vás.
                </p>
                <span className="mock-button">Pojďme se poznat ↗</span>
                <div className="mock-art">
                  <div className="arch arch-one" />
                  <div className="arch arch-two" />
                  <div className="art-circle" />
                  <div className="art-line" />
                </div>
              </div>
              <div className="mock-footer">
                <span>Vytvořeno s péčí. Pro vás.</span>
                <span>01 — 03</span>
              </div>
            </div>
          </div>
          <div className="floating-note speed-note">
            <span className="note-icon">
              <CheckCheck size={23} />
            </span>
            <div>
              <strong>Rychlý. Přehledný. Váš.</strong>
              <small>Web, který vám dělá dobré jméno.</small>
            </div>
          </div>
          <div className="floating-note price-note">
            <span className="note-icon">
              <Globe size={24} />
            </span>
            <div>
              <strong>
                194 Kč <small>/ rok</small>
              </strong>
              <span>Žádné měsíční poplatky.</span>
            </div>
          </div>
          <div className="visual-caption">
            <Sparkles size={15} /> Malá investice. Velký krok pro vaše podnikání.
          </div>
        </div>
      </div>
    </section>
  );
}
export function Operation() {
  return (
    <section className="container operation">
      <div className="operation-symbol">
        <Globe size={32} />
      </div>
      <div className="operation-copy">
        <h2>Malý roční náklad. Žádné velké starosti.</h2>
        <p>{SITE.operation}</p>
        <p className="operation-extra">{SITE.extras}</p>
      </div>
      <div className="operation-price">
        <strong>
          194<span> Kč</span>
        </strong>
        <span>ročně za základní provoz</span>
        <div>
          <Check size={16} /> Férově a bez překvapení
        </div>
      </div>
    </section>
  );
}
export function Pricing({ onChoose }: { onChoose: (type: string) => void }) {
  return (
    <section className="section container" id="cenik">
      <div className="section-heading centered">
        <span className="eyebrow">JASNÉ CENY OD ZAČÁTKU</span>
        <h2>Dobrý web nemusí stát majlant.</h2>
        <p>
          Vyberte si řešení, které dává smysl vašemu podnikání.
          <br className="desktop-break" /> Bez skrytých poplatků a zbytečných složitostí.
        </p>
      </div>
      <div className="pricing-grid">
        {PACKAGES.map((p, i) => (
          <article key={p.name} className={`pricing-card ${p.featured ? "featured" : ""}`}>
            {p.featured && (
              <div className="popular">
                <Sparkles size={15} /> {p.badge}
              </div>
            )}
            <div className="package-icon">
              {i === 0 ? <MonitorSmartphone /> : i === 1 ? <CodeXml /> : <Globe />}
            </div>
            <span className="card-eyebrow">{p.eyebrow}</span>
            <h3>{p.name}</h3>
            <p className="package-description">{p.description}</p>
            <div className="package-price">{p.price}</div>
            <span className="price-sub">
              {i === 2 ? "Cena dle rozsahu projektu" : "Jednorázově za tvorbu webu"}
            </span>
            <div className="card-rule" />
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={18} />
                  {f}
                </li>
              ))}
            </ul>
            {i === 0 ? (
              <div className="package-operation">
                <Globe size={17} /> Provoz pouze <strong>194 Kč ročně</strong>
              </div>
            ) : (
              <div className="capacity-badge">{p.badge}</div>
            )}
            <a
              href="#kontakt"
              className={`button ${p.featured ? "button-primary" : "button-outline"}`}
              onClick={() => onChoose(p.type)}
            >
              {p.cta}
              <ArrowRight size={18} />
            </a>
          </article>
        ))}
      </div>
      <div className="pricing-note">
        <ShieldCheck size={21} />
        <p>
          {SITE.capacity}
          <br />
          <span>
            {SITE.pricesNote} S dodatečnými službami, např. vlastním serverem, je cena vyšší.
          </span>
        </p>
      </div>
    </section>
  );
}
export function Process() {
  return (
    <section className="process-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OD PRVNÍ ZPRÁVY PO HOTOVÝ WEB</span>
          <h2>Jednoduše. Krok za krokem.</h2>
          <p>Nemusíte se vyznat v technologiích. Provedu vás celým procesem.</p>
        </div>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <article key={s.title}>
              <div className="step-number">
                0{i + 1}
                <span>
                  <ArrowRight size={18} />
                </span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function About() {
  return (
    <section className="container section about-grid" id="o-mne">
      <div className="about-photo">
        <img
          src={workspace.url}
          loading="lazy"
          width="1000"
          height="750"
          alt="Ilustrační pracovní stůl s kávou, zápisníkem a rostlinou"
        />
        <span className="photo-label">Ilustrační fotografie · prostor pro vaši fotku</span>
        <div className="photo-caption">
          <CodeXml size={25} />
          <span>
            Weby tvořím.
            <br />
            <strong>Vztahy si buduju.</strong>
          </span>
        </div>
      </div>
      <div className="about-copy">
        <span className="eyebrow">ČLOVĚK ZA VAŠÍM WEBEM</span>
        <h2>
          Osobní přístup.
          <br />
          Poctivá práce.
        </h2>
        <p>{SITE.about}</p>
        <p>{SITE.aboutMore}</p>
        <div className="about-stats">
          <div>
            <strong>2013</strong>
            <span>Začátek mé cesty</span>
          </div>
          <div>
            <strong>{SITE.completedCount}</strong>
            <span>Realizovaných webů*</span>
          </div>
          <div>
            <strong>{SITE.activeCount}</strong>
            <span>V aktivním provozu*</span>
          </div>
        </div>
        <small className="data-note">* Počty budou doplněny podle skutečných projektů.</small>
      </div>
    </section>
  );
}
export function Faq() {
  return (
    <section className="faq-section">
      <div className="container faq-grid">
        <div className="section-heading">
          <span className="eyebrow">AŤ MÁTE VE VŠEM JASNO</span>
          <h2>Časté dotazy.</h2>
          <p>
            Možná si právě kladete některou
            <br />z těchto otázek. Tady jsou odpovědi.
          </p>
          <a className="text-link" href="#kontakt">
            Máte jinou otázku? Napište mi <ArrowRight size={17} />
          </a>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <FaqItem key={f.q} {...f} id={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
function FaqItem({ q, a, id }: { q: string; a: string; id: number }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="faq-item">
      <h3>
        <button aria-expanded={open} aria-controls={`faq-${id}`} onClick={() => setOpen(!open)}>
          {q}
          <ChevronDown className={open ? "rotated" : ""} size={20} />
        </button>
      </h3>
      <div id={`faq-${id}`} hidden={!open}>
        <p>{a}</p>
      </div>
    </article>
  );
}
export function Footer({ onPrivacy }: { onPrivacy: () => void }) {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <Brand />
        <p>Web, který pomáhá vašemu podnikání.</p>
        <a href={`mailto:${SITE.email}`}>
          <Mail size={17} />
          {SITE.email}
        </a>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {SITE.name} · {SITE.owner} · {SITE.ico}
        </span>
        <span>Tento web nepoužívá cookies.</span>
        <button onClick={onPrivacy}>Zásady zpracování osobních údajů</button>
      </div>
    </footer>
  );
}
