import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { PROJECTS } from "../../content";
export function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!media.matches);
    const changed = () => setPlaying(!media.matches);
    media.addEventListener("change", changed);
    return () => media.removeEventListener("change", changed);
  }, []);
  useEffect(() => {
    if (!playing || hover) return;
    const timer = setInterval(() => {
      const el = track.current;
      if (!el) return;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
      el.scrollTo({ left: end ? 0 : el.scrollLeft + el.clientWidth / 3 + 24, behavior: "smooth" });
    }, 6500);
    return () => clearInterval(timer);
  }, [playing, hover]);
  function move(direction: number) {
    setPlaying(false);
    track.current?.scrollBy({
      left:
        direction *
        (track.current.clientWidth > 700
          ? track.current.clientWidth / 3
          : track.current.clientWidth) *
        1.05,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="section container" id="projekty">
      <div className="projects-heading">
        <div className="section-heading">
          <span className="eyebrow">NEJEN SLOVA. SKUTEČNÁ PRÁCE.</span>
          <h2>Weby, které aktivně provozuji.</h2>
          <p>Projekty, které žijí a vyvíjejí se. Vidíte, že svou práci dělám naostro.</p>
          <p className="sample-disclaimer">
            Zatím ukázkové návrhy — skutečné projekty a odkazy budou doplněny.
          </p>
        </div>
        <div className="carousel-controls">
          <button aria-label="Předchozí projekty" onClick={() => move(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button
            aria-label={playing ? "Pozastavit projekty" : "Spustit projekty"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button aria-label="Další projekty" onClick={() => move(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <div
        className="project-track"
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Ukázky projektů, posouvejte šipkami"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocusCapture={() => setHover(true)}
        onBlurCapture={() => setHover(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          }
        }}
      >
        {PROJECTS.map((p) => (
          <article className="project-card" key={p.name}>
            <div
              className={`project-preview ${p.theme}`}
              role="img"
              aria-label={`Ukázkový návrh webu ${p.name}`}
            >
              <div className="mini-toolbar">
                <span>● ● ●</span>
                <span>Ukázkový návrh</span>
              </div>
              <div className="mini-site">
                <div className="mini-nav">
                  {p.name}
                  <span>O nás　Kontakt</span>
                </div>
                <div className="mini-body">
                  <div>
                    <small>{p.category}</small>
                    <strong>{p.headline}</strong>
                    <span className="mini-cta">Poznejte nás ↗</span>
                  </div>
                  <div className="mini-art">
                    <span />
                    <i />
                  </div>
                </div>
              </div>
            </div>
            <div className="project-info">
              <span className="project-category">{p.category}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="project-link-row">
                <span className="status-tag">
                  <i />
                  Ukázkový projekt
                </span>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Navštívit web ${p.name}`}
                  >
                    Navštívit web <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className="pending-link">
                    Odkaz doplníme <ArrowUpRight size={16} />
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
