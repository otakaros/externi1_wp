import { useEffect, useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import { Header, Hero, Operation, Pricing, Process, About, Faq, Footer } from "./Sections";
import { Projects } from "./Projects";
import { Contact, PrivacyDialog } from "./Contact";
export function Website() {
  const hydrated = useHydrated();
  const [type, setType] = useState("Nevím");
  const [privacy, setPrivacy] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.06 },
    );
    document.querySelectorAll(".section-heading").forEach((el) => {
      el.classList.add("reveal-ready");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a href="#main" className="skip-link">
        Přejít na obsah
      </a>
      <Header />
      <main id="main" data-hydrated={hydrated}>
        <Hero />
        <Operation />
        <Pricing onChoose={setType} />
        <Process />
        <Projects />
        <About />
        <Faq />
        <Contact type={type} onType={setType} onPrivacy={() => setPrivacy(true)} />
      </main>
      <Footer onPrivacy={() => setPrivacy(true)} />
      <PrivacyDialog open={privacy} onClose={() => setPrivacy(false)} />
    </>
  );
}
