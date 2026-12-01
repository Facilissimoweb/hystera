import { ArrowUpRight } from "lucide-react";
import PropTypes from "prop-types";
import { formatDate } from "../utils/formatDate.js";

function WritingCard({ writing, index, onClick }) {
  return (
    <article
      className="writing-card group w-full rounded-2xl border bg-[var(--surface)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <button
        className="block w-full rounded-t-2xl p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        onClick={onClick}
        type="button"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-ui text-[10px] uppercase tracking-[0.16em] opacity-50">
            {formatDate(writing.data)}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            size={16}
            strokeWidth={1.5}
          />
        </div>
        <h3 className="font-display text-base leading-snug">
          {writing.titolo}
        </h3>
        <p className="mt-2 line-clamp-2 font-literary text-sm leading-6 opacity-70">
          {writing.contenuto[0]}
        </p>
      </button>
      <div className="font-ui mx-5 flex items-center justify-between gap-3 border-t border-[var(--border)] py-3 text-[11px] tracking-wide">
        <div className="flex min-w-0 items-center gap-2 opacity-65">
          {writing.avatarUrl && (
            <img
              alt=""
              className="h-7 w-7 shrink-0 rounded-full object-cover"
              src={writing.avatarUrl}
            />
          )}
          <span className="truncate">{writing.autore}</span>
        </div>
        {writing.substackUrl && (
          <a
            className="inline-flex shrink-0 items-center gap-1 text-[var(--accent)] underline underline-offset-2"
            href={writing.substackUrl}
            rel="noreferrer"
            target="_blank"
          >
            Substack <ArrowUpRight aria-hidden="true" size={12} />
          </a>
        )}
      </div>
    </article>
  );
}

WritingCard.propTypes = {
  writing: PropTypes.shape({
    autore: PropTypes.string.isRequired,
    avatarUrl: PropTypes.string,
    contenuto: PropTypes.arrayOf(PropTypes.string).isRequired,
    data: PropTypes.string.isRequired,
    titolo: PropTypes.string.isRequired,
    substackUrl: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default WritingCard;
