import PropTypes from "prop-types";
import { phaseNames } from "../data/writings.js";

function PhaseTabs({ activePhase, onChange }) {
  return (
    <nav
      aria-label="Fasi alchemiche"
      className="sticky top-[65px] z-10 -mx-5 border-y border-[var(--border)] bg-[var(--page)] px-5 py-2 transition-colors duration-300"
    >
      <div className="grid grid-cols-3 gap-1">
        {phaseNames.map((phase) => {
          const isActive = phase === activePhase;

          return (
            <button
              aria-current={isActive ? "page" : undefined}
              className={`rounded-full px-2 py-2.5 font-display text-[11px] tracking-[0.12em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isActive
                  ? "bg-[var(--accent)] text-[var(--button-text)]"
                  : "text-[var(--text)] opacity-60 hover:opacity-100"
              }`}
              key={phase}
              onClick={() => onChange(phase)}
              type="button"
            >
              {phase}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

PhaseTabs.propTypes = {
  activePhase: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default PhaseTabs;
