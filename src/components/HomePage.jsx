import PropTypes from "prop-types";
import { ArrowRight, Feather } from "lucide-react";
import { phaseNames } from "../data/writings.js";
import WritingCard from "./WritingCard.jsx";

function HomePage({
  activePhase,
  onExplore,
  onPhaseChange,
  onRead,
  onWrite,
  writings,
}) {
  const recentWritings = writings
    .filter((writing) => writing.fase === activePhase)
    .sort((first, second) => second.data.localeCompare(first.data))
    .slice(0, 2);

  return (
    <div className="mx-auto min-h-screen max-w-md px-5 pb-12">
      <section className="pb-11 pt-12">
        <div className="mb-5 flex items-center gap-2 text-[var(--accent)]">
          <span className="h-px w-8 bg-current opacity-50" />
          <Feather aria-hidden="true" size={14} strokeWidth={1.5} />
          <span className="font-ui text-[10px] uppercase tracking-[0.2em]">
            Uno spazio per attraversarsi
          </span>
        </div>
        <h1 className="max-w-sm font-display text-[2rem] leading-[1.25] tracking-wide">
          Dare voce a ciò che si trasforma.
        </h1>
        <p className="mt-5 max-w-sm font-literary text-sm leading-7 text-[var(--text)] opacity-75">
          HYSTERA è un luogo di scrittura libera, lenta e senza giudizio.
          Un invito a dare parola alle trasformazioni interiori, attraversando
          Nigredo, Albedo e Rubedo. Qui si legge in silenzio: niente like,
          classifiche o rumore.
        </p>
        <div className="mt-7 flex flex-col gap-3">
          <button
            className="write-button flex items-center justify-center gap-2 rounded-full px-5 py-3.5 font-ui text-sm font-medium transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            onClick={() => onExplore()}
            type="button"
          >
            Esplora gli scritti
            <ArrowRight aria-hidden="true" size={16} strokeWidth={1.6} />
          </button>
          <button
            className="rounded-full border border-[var(--border)] px-5 py-3 font-ui text-sm transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            onClick={onWrite}
            type="button"
          >
            Scrivi ora
          </button>
        </div>
      </section>

      <section className="border-t border-[var(--border)] py-8">
        <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Un piccolo rito
        </p>
        <h2 className="mb-5 font-display text-xl">Come funziona</h2>
        <ol className="space-y-4">
          <li className="flex gap-4">
            <span className="pt-0.5 font-display text-sm text-[var(--accent)]">
              01
            </span>
            <div>
              <h3 className="font-ui text-sm font-medium">Scegli la soglia</h3>
              <p className="mt-1 font-literary text-xs leading-5 opacity-60">
                Nigredo, Albedo o Rubedo: la fase in cui ti trovi oggi.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="pt-0.5 font-display text-sm text-[var(--accent)]">
              02
            </span>
            <div>
              <h3 className="font-ui text-sm font-medium">Scrivi dall&apos;incipit</h3>
              <p className="mt-1 font-literary text-xs leading-5 opacity-60">
                Lascia che una traccia apra la strada alle tue parole.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="pt-0.5 font-display text-sm text-[var(--accent)]">
              03
            </span>
            <div>
              <h3 className="font-ui text-sm font-medium">Leggi in silenzio</h3>
              <p className="mt-1 font-literary text-xs leading-5 opacity-60">
                Attraversa le parole altrui senza like, voti o rumore.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="border-t border-[var(--border)] py-8">
        <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Appunti in ascolto
        </p>
        <div className="mb-5 flex items-end justify-between gap-2">
          <h2 className="font-display text-xl">Dalle tre stanze</h2>
          <span className="pb-0.5 font-ui text-[10px] opacity-50">
            {writings.length} scritti
          </span>
        </div>
        <div aria-label="Filtra gli scritti per fase" className="mb-4 grid grid-cols-3 gap-1 rounded-full border border-[var(--border)] p-1">
          {phaseNames.map((phase) => (
            <button
              aria-pressed={activePhase === phase}
              className={`rounded-full px-1 py-2 font-display text-[10px] tracking-[0.08em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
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
        {recentWritings.length === 0 && (
          <p className="rounded-2xl border border-[var(--border)] px-5 py-7 text-center font-literary text-sm opacity-60">
            Questa stanza aspetta le tue parole.
          </p>
        )}

        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] px-4 py-3 font-ui text-xs transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={() => onExplore(activePhase)}
          type="button"
        >
          Entra in {activePhase}
          <ArrowRight aria-hidden="true" size={14} strokeWidth={1.6} />
        </button>
      </section>
    </div>
  );
}

const writingShape = PropTypes.shape({
  autore: PropTypes.string.isRequired,
  contenuto: PropTypes.arrayOf(PropTypes.string).isRequired,
  data: PropTypes.string.isRequired,
  fase: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  titolo: PropTypes.string.isRequired,
});

HomePage.propTypes = {
  activePhase: PropTypes.string.isRequired,
  onExplore: PropTypes.func.isRequired,
  onPhaseChange: PropTypes.func.isRequired,
  onRead: PropTypes.func.isRequired,
  onWrite: PropTypes.func.isRequired,
  writings: PropTypes.arrayOf(writingShape).isRequired,
};

export default HomePage;
