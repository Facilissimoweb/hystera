import PropTypes from "prop-types";
import { ArrowRight } from "lucide-react";

function SiteHeader({ onHome, onExplore }) {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-[var(--border)] transition-colors duration-300">
      <div className="mx-auto flex min-h-[65px] max-w-md items-center justify-between px-5">
        <button
          aria-label="HYSTERA, torna alla Home"
          className="rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={onHome}
          type="button"
        >
          <span className="block font-display text-lg leading-6 tracking-[0.16em]">
            HYSTERA
          </span>
          <span className="mt-0.5 block font-ui text-[9px] uppercase leading-3 tracking-[0.17em] opacity-50">
            Scrittura alchemica
          </span>
        </button>
        <button
          className="flex items-center gap-1.5 rounded-full px-3 py-2 font-ui text-xs transition hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={onExplore}
          type="button"
        >
          Esplora
          <ArrowRight aria-hidden="true" size={14} strokeWidth={1.6} />
        </button>
      </div>
    </header>
  );
}

SiteHeader.propTypes = {
  onHome: PropTypes.func.isRequired,
  onExplore: PropTypes.func.isRequired,
};

export default SiteHeader;
