import { useState } from "react";
import { ArrowLeft, Feather } from "lucide-react";
import PropTypes from "prop-types";
import { phaseNames, phases } from "../data/writings.js";
import { toDatabasePhase } from "../lib/writings.js";

function WritingSheet({
  activePhase,
  onBack,
  onPhaseChange,
  onPublish,
  session,
}) {
  const [fase, setFase] = useState(activePhase);
  const [titolo, setTitolo] = useState("");
  const [autore, setAutore] = useState("");
  const [contenuto, setContenuto] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const text = contenuto.trim();
    const title = titolo.trim();

    if (!title || !text || isPublishing) return;
    setIsPublishing(true);

    try {
      const metadataName = session.user.user_metadata?.author_name;
      await onPublish({
        title,
        content: text,
        authorName:
          autore.trim() ||
          (typeof metadataName === "string" ? metadataName.trim() : "") ||
          "Anonimo",
        phase: toDatabasePhase(fase),
        isPublic,
      });
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <section className="mx-auto min-h-screen max-w-md px-5 pb-10 pt-6">
      <button
        aria-label="Torna al quaderno"
        className="font-ui mb-8 flex items-center gap-2 rounded-full py-2 pr-3 text-xs opacity-65 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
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
        <p className="font-ui mb-2 text-[10px] uppercase tracking-[0.18em] opacity-55">
          L&apos;invito
        </p>
        <p className="font-literary text-sm leading-6">{phases[fase].prompt}</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <fieldset>
          <legend className="font-ui mb-2 text-xs opacity-65">
            Scegli una fase
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {phaseNames.map((phase) => (
              <button
                aria-pressed={fase === phase}
                className={`font-display rounded-full border px-2 py-2.5 text-[10px] tracking-[0.1em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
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

        <fieldset>
          <legend className="font-ui mb-2 text-xs opacity-65">
            Custodia dello scritto
          </legend>
          <div className="grid gap-2">
            <label
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                isPublic
                  ? "border-[var(--accent)] bg-[var(--surface)]"
                  : "border-[var(--border)]"
              }`}
            >
              <input
                checked={isPublic}
                className="mt-1 accent-[var(--accent)]"
                name="visibility"
                onChange={() => setIsPublic(true)}
                type="radio"
              />
              <span>
                <span className="font-ui block text-xs font-medium">
                  Pubblico
                </span>
                <span className="font-literary mt-1 block text-xs leading-5 opacity-60">
                  Visibile a tutti nella stanza della fase scelta.
                </span>
              </span>
            </label>
            <label
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                !isPublic
                  ? "border-[var(--accent)] bg-[var(--surface)]"
                  : "border-[var(--border)]"
              }`}
            >
              <input
                checked={!isPublic}
                className="mt-1 accent-[var(--accent)]"
                name="visibility"
                onChange={() => setIsPublic(false)}
                type="radio"
              />
              <span>
                <span className="font-ui block text-xs font-medium">
                  Privato
                </span>
                <span className="font-literary mt-1 block text-xs leading-5 opacity-60">
                  Custodito solo nel tuo Quaderno personale.
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        <label className="block">
          <span className="font-ui mb-2 block text-xs opacity-65">Titolo</span>
          <input
            className="form-field font-literary w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
            onChange={(event) => setTitolo(event.target.value)}
            maxLength={160}
            placeholder="Dai un nome a queste parole"
            required
            value={titolo}
          />
        </label>

        <label className="block">
          <span className="font-ui mb-2 block text-xs opacity-65">
            Pseudonimo <span className="opacity-50">(facoltativo)</span>
          </span>
          <input
            className="form-field font-literary w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
            onChange={(event) => setAutore(event.target.value)}
            maxLength={60}
            placeholder="Anonimo"
            value={autore}
          />
        </label>

        <label className="block">
          <span className="font-ui mb-2 block text-xs opacity-65">
            Testo libero
          </span>
          <textarea
            className="form-field font-literary min-h-56 w-full resize-y rounded-xl border px-4 py-3 text-sm leading-7 outline-none transition focus:border-[var(--accent)]"
            onChange={(event) => setContenuto(event.target.value)}
            maxLength={20000}
            placeholder="Comincia da dove sei..."
            required
            disabled={isPublishing}
            value={contenuto}
          />
        </label>

        <button
          className="write-button font-ui mt-2 w-full rounded-full px-6 py-3.5 text-sm font-medium transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          disabled={isPublishing}
          type="submit"
        >
          {isPublishing ? "Salvataggio..." : "Pubblica"}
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
  session: PropTypes.object.isRequired,
};

export default WritingSheet;
