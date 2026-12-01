import { ArrowLeft, ArrowUpRight, Eye, EyeOff, Trash2 } from "lucide-react";
import PropTypes from "prop-types";
import DialogueSection from "./DialogueSection.jsx";
import { formatDate } from "../utils/formatDate.js";

function ReadingView({
  isOwner,
  isUpdating,
  onBack,
  onDelete,
  onSignIn,
  onToggleVisibility,
  phase,
  session,
  writing,
}) {
  return (
    <article className="mx-auto flex min-h-screen max-w-md flex-col px-5 pb-12 pt-6">
      <button
        aria-label="Torna al quaderno"
        className="font-ui mb-10 flex w-fit items-center gap-2 rounded-full py-2 pr-3 text-xs opacity-65 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
        Torna al quaderno
      </button>

      <div className="mb-8 border-b border-[var(--border)] pb-6">
        <p className="font-ui mb-4 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          {writing.fase} <span className="px-1 opacity-40">/</span>{" "}
          {formatDate(writing.data)}
        </p>
        <h1 className="font-display text-3xl leading-tight">
          {writing.titolo}
        </h1>
        <div className="font-ui mt-4 flex flex-wrap items-center gap-3 text-sm opacity-60">
          {writing.avatarUrl && (
            <img
              alt=""
              className="h-9 w-9 rounded-full object-cover"
              src={writing.avatarUrl}
            />
          )}
          <span>di {writing.autore}</span>
          {writing.substackUrl && (
            <a
              className="inline-flex items-center gap-1 text-[var(--accent)] underline underline-offset-2"
              href={writing.substackUrl}
              rel="noreferrer"
              target="_blank"
            >
              Substack <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span
            className={`font-ui rounded-full border px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] ${
              writing.isPublic
                ? "border-[var(--accent)]/40 text-[var(--accent)]"
                : "border-[var(--border)] opacity-65"
            }`}
          >
            {writing.isPublic ? "Pubblico" : "Privato"}
          </span>
          {isOwner && (
            <div className="flex items-center gap-2">
              <button
                className="font-ui flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-2 text-[10px] transition hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                disabled={isUpdating}
                onClick={() => onToggleVisibility(writing)}
                type="button"
              >
                {writing.isPublic ? (
                  <EyeOff aria-hidden="true" size={13} />
                ) : (
                  <Eye aria-hidden="true" size={13} />
                )}
                Rendi {writing.isPublic ? "privato" : "pubblico"}
              </button>
              <button
                aria-label="Elimina scritto"
                className="rounded-full border border-[var(--border)] p-2 text-red-300/75 transition hover:text-red-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={() => onDelete(writing)}
                title="Elimina scritto"
                type="button"
              >
                <Trash2 aria-hidden="true" size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="font-literary space-y-6 whitespace-pre-line text-base leading-8 text-[var(--text)]">
        {writing.contenuto.map((paragraph, index) => (
          <p key={`${writing.id}-${index}`}>{paragraph}</p>
        ))}
      </div>

      {writing.isPublic && (
        <DialogueSection
          onSignIn={onSignIn}
          session={session}
          writingId={writing.id}
        />
      )}

      <div className="mt-auto pt-12">
        <p className="font-literary border-t border-[var(--border)] pt-5 text-sm italic leading-6 opacity-55">
          {phase.prompt}
        </p>
      </div>
    </article>
  );
}

ReadingView.propTypes = {
  isOwner: PropTypes.bool.isRequired,
  isUpdating: PropTypes.bool.isRequired,
  onBack: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onSignIn: PropTypes.func.isRequired,
  onToggleVisibility: PropTypes.func.isRequired,
  writing: PropTypes.shape({
    autore: PropTypes.string.isRequired,
    avatarUrl: PropTypes.string,
    contenuto: PropTypes.arrayOf(PropTypes.string).isRequired,
    data: PropTypes.string.isRequired,
    fase: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    isPublic: PropTypes.bool.isRequired,
    substackUrl: PropTypes.string,
    titolo: PropTypes.string.isRequired,
  }).isRequired,
  phase: PropTypes.shape({ prompt: PropTypes.string.isRequired }).isRequired,
  session: PropTypes.object,
};

ReadingView.defaultProps = {
  session: null,
};

export default ReadingView;
