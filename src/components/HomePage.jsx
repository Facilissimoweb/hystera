import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { ArrowRight, Feather } from "lucide-react";
import { phaseNames } from "../data/writings.js";
import HomeImageBanner from "./HomeImageBanner.jsx";
import WritingCard from "./WritingCard.jsx";

const homePhotoBanners = [
  {
    label: "Ritratti delle soglie",
    photos: [
      {
        src: "/images/home/nigredo-mask.jpg",
        alt: "Ritratto di una persona con mascherina, in una fotografia d'epoca",
      },
      {
        src: "/images/home/broken-reflection.jpg",
        alt: "Volto riflesso in uno specchio incrinato",
      },
      {
        src: "/images/home/albedo-portrait.jpg",
        alt: "Ritratto di un uomo anziano in toni seppia",
      },
    ],
  },
  {
    label: "Immagini di rinascita",
    photos: [
      {
        src: "/images/home/child-flower-crown.jpg",
        alt: "Bambina sorridente con fiori tra i capelli",
      },
      {
        src: "/images/home/portrait-with-flowers.jpg",
        alt: "Donna con piccoli fiori davanti al viso",
      },
      {
        src: "/images/home/autumn-child.jpg",
        alt: "Bambino in un paesaggio autunnale",
      },
    ],
  },
  {
    label: "Tracce da custodire",
    photos: [
      {
        src: "/images/home/family-memory.jpg",
        alt: "Composizione di vecchie fotografie di famiglia",
      },
      {
        src: "/images/home/quiet-bedroom.jpg",
        alt: "Letto sfatto all'alba con un albero visibile dalla finestra",
      },
      {
        src: "/images/home/flowers-in-glass.jpg",
        alt: "Fiori e sigarette custoditi in un barattolo di vetro",
      },
    ],
  },
];

function HomePage({
  activePhase,
  feedError,
  isLoadingPublic,
  onExplore,
  onPhaseChange,
  onRead,
  onRetry,
  onWrite,
  writings,
}) {
  const recentWritings = writings
    .filter((writing) => writing.fase === activePhase)
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt))
    .slice(0, 2);
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (
      !hero ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let animationFrame = 0;
    const updateParallax = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        const offset = Math.min(
          280,
          Math.max(0, -hero.getBoundingClientRect().top * 0.55),
        );
        hero.style.setProperty("--hero-parallax-offset", `${offset}px`);
      });
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);

    return () => {
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      hero.style.removeProperty("--hero-parallax-offset");
    };
  }, []);

  return (
    <div className="mx-auto min-h-screen max-w-md px-5 pb-12">
      <section className="home-hero" ref={heroRef}>
        <div className="home-hero-content">
          <div className="mb-5 flex items-center gap-2 text-[var(--accent)]">
            <span className="h-px w-8 bg-current opacity-50" />
            <Feather aria-hidden="true" size={14} strokeWidth={1.5} />
            <span className="font-ui text-[10px] uppercase tracking-[0.2em]">
              Uno spazio per attraversarsi
            </span>
          </div>
          <h1 className="font-display max-w-sm text-[2rem] leading-[1.25] tracking-wide">
            Dare voce a ciò che si trasforma.
          </h1>
          <p className="font-literary mt-5 max-w-sm text-sm leading-7 text-[var(--text)] opacity-90">
            HYSTERA è un luogo di scrittura libera, lenta e senza giudizio. Un
            invito a dare parola alle trasformazioni interiori, attraversando
            Nigredo, Albedo e Rubedo. Qui si legge in silenzio: niente like,
            classifiche o rumore.
          </p>
          <div className="mt-7 flex flex-col gap-3">
            <button
              className="write-button font-ui flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              onClick={() => onExplore()}
              type="button"
            >
              Esplora gli scritti
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.6} />
            </button>
            <button
              className="home-hero-secondary font-ui rounded-full border px-5 py-3 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              onClick={onWrite}
              type="button"
            >
              Scrivi ora
            </button>
          </div>
        </div>
      </section>

      <HomeImageBanner {...homePhotoBanners[0]} />

      <section className="border-t border-[var(--border)] py-8">
        <p className="font-ui mb-2 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Un piccolo rito
        </p>
        <h2 className="font-display mb-5 text-xl">Come funziona</h2>
        <ol className="space-y-4">
          <li className="flex gap-4">
            <span className="font-display pt-0.5 text-sm text-[var(--accent)]">
              01
            </span>
            <div>
              <h3 className="font-ui text-sm font-medium">Scegli la soglia</h3>
              <p className="font-literary mt-1 text-xs leading-5 opacity-60">
                Nigredo, Albedo o Rubedo: la fase in cui ti trovi oggi.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display pt-0.5 text-sm text-[var(--accent)]">
              02
            </span>
            <div>
              <h3 className="font-ui text-sm font-medium">
                Scrivi dall&apos;incipit
              </h3>
              <p className="font-literary mt-1 text-xs leading-5 opacity-60">
                Lascia che una traccia apra la strada alle tue parole.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display pt-0.5 text-sm text-[var(--accent)]">
              03
            </span>
            <div>
              <h3 className="font-ui text-sm font-medium">Leggi in silenzio</h3>
              <p className="font-literary mt-1 text-xs leading-5 opacity-60">
                Attraversa le parole altrui senza like, voti o rumore.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <HomeImageBanner {...homePhotoBanners[1]} />

      <section className="border-t border-[var(--border)] py-8">
        <p className="font-ui mb-2 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Appunti in ascolto
        </p>
        <div className="mb-5 flex items-end justify-between gap-2">
          <h2 className="font-display text-xl">Dalle tre stanze</h2>
          <span className="font-ui pb-0.5 text-[10px] opacity-50">
            {isLoadingPublic
              ? "Aggiornamento..."
              : `${writings.length} pubblici`}
          </span>
        </div>
        <div
          aria-label="Filtra gli scritti per fase"
          className="mb-4 grid grid-cols-3 gap-1 rounded-full border border-[var(--border)] p-1"
        >
          {phaseNames.map((phase) => (
            <button
              aria-pressed={activePhase === phase}
              className={`font-display rounded-full px-1 py-2 text-[10px] tracking-[0.08em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                activePhase === phase
                  ? "bg-[var(--accent)] text-[var(--button-text)]"
                  : "opacity-60 hover:opacity-100"
              }`}
              key={phase}
              onClick={() => onPhaseChange(phase)}
              type="button"
            >
              {phase}
            </button>
          ))}
        </div>

        {feedError ? (
          <div
            className="font-ui rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-4 text-xs leading-5 text-red-200"
            role="alert"
          >
            <p>{feedError}</p>
            <button
              className="mt-2 underline underline-offset-2"
              onClick={onRetry}
              type="button"
            >
              Riprova
            </button>
          </div>
        ) : isLoadingPublic ? (
          <p
            aria-live="polite"
            className="font-literary py-6 text-center text-sm opacity-55"
          >
            Le stanze si stanno aprendo...
          </p>
        ) : recentWritings.length > 0 ? (
          <div aria-live="polite" className="space-y-3">
            {recentWritings.map((writing, index) => (
              <WritingCard
                index={index}
                key={writing.id}
                onClick={() => onRead(writing)}
                writing={writing}
              />
            ))}
          </div>
        ) : (
          <p className="font-literary rounded-2xl border border-[var(--border)] px-5 py-7 text-center text-sm opacity-60">
            Questa stanza aspetta le tue parole.
          </p>
        )}

        <button
          className="font-ui mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] px-4 py-3 text-xs transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={() => onExplore(activePhase)}
          type="button"
        >
          Entra in {activePhase}
          <ArrowRight aria-hidden="true" size={14} strokeWidth={1.6} />
        </button>
      </section>

      <HomeImageBanner {...homePhotoBanners[2]} />
    </div>
  );
}

const writingShape = PropTypes.shape({
  autore: PropTypes.string.isRequired,
  contenuto: PropTypes.arrayOf(PropTypes.string).isRequired,
  createdAt: PropTypes.string.isRequired,
  data: PropTypes.string.isRequired,
  fase: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  titolo: PropTypes.string.isRequired,
});

HomePage.propTypes = {
  activePhase: PropTypes.string.isRequired,
  feedError: PropTypes.string,
  isLoadingPublic: PropTypes.bool.isRequired,
  onExplore: PropTypes.func.isRequired,
  onPhaseChange: PropTypes.func.isRequired,
  onRead: PropTypes.func.isRequired,
  onRetry: PropTypes.func.isRequired,
  onWrite: PropTypes.func.isRequired,
  writings: PropTypes.arrayOf(writingShape).isRequired,
};

HomePage.defaultProps = {
  feedError: "",
};

export default HomePage;
