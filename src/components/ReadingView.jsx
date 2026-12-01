import { ArrowLeft } from "lucide-react";
import PropTypes from "prop-types";
import { formatDate } from "../utils/formatDate.js";

function ReadingView({ writing, phase, onBack }) {
  return (
    <article className="mx-auto flex min-h-screen max-w-md flex-col px-5 pb-12 pt-6">
      <button
        aria-label="Torna al quaderno"
        className="mb-10 flex w-fit items-center gap-2 rounded-full py-2 pr-3 font-ui text-xs opacity-65 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
        Torna al quaderno
      </button>

      <div className="mb-8 border-b border-[var(--border)] pb-6">
        <p className="mb-4 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          {writing.fase} <span className="px-1 opacity-40">/</span>{" "}
          {formatDate(writing.data)}
        </p>
        <h1 className="font-display text-3xl leading-tight">{writing.titolo}</h1>
        <p className="mt-4 font-ui text-sm opacity-60">di {writing.autore}</p>
      </div>

      <div className="space-y-6 whitespace-pre-line font-literary text-base leading-8 text-[var(--text)]">
        {writing.contenuto.map((paragraph, index) => (
          <p key={`${writing.id}-${index}`}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-auto pt-12">
        <p className="border-t border-[var(--border)] pt-5 font-literary text-sm italic leading-6 opacity-55">
          {phase.prompt}
        </p>
      </div>
    </article>
  );
}

ReadingView.propTypes = {
  writing: PropTypes.shape({
    autore: PropTypes.string.isRequired,
    contenuto: PropTypes.arrayOf(PropTypes.string).isRequired,
    data: PropTypes.string.isRequired,
    fase: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    titolo: PropTypes.string.isRequired,
  }).isRequired,
  phase: PropTypes.shape({ prompt: PropTypes.string.isRequired }).isRequired,
  onBack: PropTypes.func.isRequired,
};

export default ReadingView;
