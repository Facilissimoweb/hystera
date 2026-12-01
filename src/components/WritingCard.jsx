import { ArrowUpRight } from "lucide-react";
import PropTypes from "prop-types";
import { formatDate } from "../utils/formatDate.js";

function WritingCard({ writing, index, onClick }) {
  return (
    <button
      className="writing-card group block w-full rounded-2xl border bg-[var(--surface)] p-5 text-left transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      onClick={onClick}
      style={{ animationDelay: `${index * 70}ms` }}
      type="button"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-ui text-[10px] uppercase tracking-[0.16em] opacity-50">
          {formatDate(writing.data)}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          size={16}
          strokeWidth={1.5}
        />
      </div>
      <h3 className="font-display text-base leading-snug">{writing.titolo}</h3>
      <p className="mt-2 line-clamp-2 font-literary text-sm leading-6 opacity-70">
        {writing.contenuto[0]}
      </p>
      <p className="mt-4 font-ui text-[11px] tracking-wide opacity-50">
        {writing.autore}
      </p>
    </button>
  );
}

WritingCard.propTypes = {
  writing: PropTypes.shape({
    autore: PropTypes.string.isRequired,
    contenuto: PropTypes.arrayOf(PropTypes.string).isRequired,
    data: PropTypes.string.isRequired,
    titolo: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default WritingCard;
