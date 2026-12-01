import { useState } from "react";
import { ArrowLeft, Feather } from "lucide-react";
import PropTypes from "prop-types";
import { phaseNames, phases } from "../data/writings.js";

function WritingSheet({ activePhase, onBack, onPhaseChange, onPublish }) {
  const [fase, setFase] = useState(activePhase);
  const [titolo, setTitolo] = useState("");
  const [autore, setAutore] = useState("");
  const [contenuto, setContenuto] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const text = contenuto.trim();
    const title = titolo.trim();

    if (!title || !text) return;

    onPublish({
      id: crypto.randomUUID(),
      titolo: title,
      contenuto: text.split(/\n\s*\n/).filter(Boolean),
      autore: autore.trim() || "Anonimo",
      fase,
      data: new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <section className="mx-auto min-h-screen max-w-md px-5 pb-10 pt-6">
      <button
        aria-label="Torna al quaderno"
        className="mb-8 flex items-center gap-2 rounded-full py-2 pr-3 font-ui text-xs opacity-65 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
        Torna al quaderno
      </button>

      <header className="mb-7">
        <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
          <Feather aria-hidden="true" size={17} strokeWidth={1.5} />
          <span className="font-ui text-[10px] uppercase tracking-[0.2em]">
            Una pagina per te
          </span>
        </div>
        <h1 className="font-display text-3xl">Lascia una traccia</h1>
      </header>

      <div className="mb-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
        <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.18em] opacity-55">
          L&apos;invito
        </p>
        <p className="font-literary text-sm leading-6">{phases[fase].prompt}</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <fieldset>
          <legend className="mb-2 font-ui text-xs opacity-65">Scegli una fase</legend>
          <div className="grid grid-cols-3 gap-2">
            {phaseNames.map((phase) => (
              <button
                aria-pressed={fase === phase}
                className={`rounded-full border px-2 py-2.5 font-display text-[10px] tracking-[0.1em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  fase === phase
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--button-text)]"
                    : "border-[var(--border)] text-[var(--text)] opacity-65 hover:opacity-100"
                }`}
                key={phase}
                onClick={() => {
                  setFase(phase);
                  onPhaseChange(phase);
                }}
                type="button"
              >
                {phase}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block font-ui text-xs opacity-65">Titolo</span>
          <input
            className="form-field w-full rounded-xl border px-4 py-3 font-literary text-sm outline-none transition focus:border-[var(--accent)]"
            onChange={(event) => setTitolo(event.target.value)}
            placeholder="Dai un nome a queste parole"
            required
            value={titolo}
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-ui text-xs opacity-65">
            Pseudonimo <span className="opacity-50">(facoltativo)</span>
          </span>
          <input
            className="form-field w-full rounded-xl border px-4 py-3 font-literary text-sm outline-none transition focus:border-[var(--accent)]"
            onChange={(event) => setAutore(event.target.value)}
            placeholder="Anonimo"
            value={autore}
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-ui text-xs opacity-65">Testo libero</span>
          <textarea
            className="form-field min-h-56 w-full resize-y rounded-xl border px-4 py-3 font-literary text-sm leading-7 outline-none transition focus:border-[var(--accent)]"
            onChange={(event) => setContenuto(event.target.value)}
            placeholder="Comincia da dove sei..."
            required
            value={contenuto}
          />
        </label>

        <button
          className="write-button mt-2 w-full rounded-full px-6 py-3.5 font-ui text-sm font-medium transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          type="submit"
        >
          Pubblica
        </button>
      </form>
    </section>
  );
}

WritingSheet.propTypes = {
  activePhase: PropTypes.string.isRequired,
  onBack: PropTypes.func.isRequired,
  onPhaseChange: PropTypes.func.isRequired,
  onPublish: PropTypes.func.isRequired,
};

export default WritingSheet;
