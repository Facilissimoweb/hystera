import PropTypes from "prop-types";
import { ArrowRight, BookOpen, LogOut } from "lucide-react";

function SiteHeader({
  isLoadingSession,
  onExplore,
  onHome,
  onMyNotebook,
  onSignIn,
  onSignOut,
  session,
  showAccountActions,
}) {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-[var(--border)] transition-colors duration-300">
      <div className="mx-auto flex min-h-[65px] max-w-md items-center justify-between px-5">
        <button
          aria-label="HYSTERA, torna alla Home"
          className="rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={onHome}
          type="button"
        >
          <img
            alt=""
            className="block h-9 w-28 object-contain object-left"
            src="/images/hystera-logo.webp"
          />
          <span className="font-ui block text-[9px] uppercase leading-3 tracking-[0.17em] opacity-50">
            Scrittura alchemica
          </span>
        </button>
        <nav
          aria-label="Navigazione principale"
          className="flex items-center gap-1"
        >
          <button
            className="font-ui flex items-center gap-1 rounded-full px-1.5 py-2 text-[10px] transition hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-1.5 sm:px-2 sm:text-xs"
            onClick={onExplore}
            type="button"
          >
            Esplora
            <ArrowRight aria-hidden="true" size={13} strokeWidth={1.6} />
          </button>
          {!isLoadingSession &&
            showAccountActions &&
            (session ? (
              <>
                <button
                  className="font-ui flex items-center gap-1 rounded-full px-1.5 py-2 text-[10px] transition hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-1.5 sm:px-2 sm:text-xs"
                  onClick={onMyNotebook}
                  type="button"
                >
                  <BookOpen aria-hidden="true" size={13} strokeWidth={1.6} />
                  Il mio Quaderno
                </button>
                <button
                  aria-label="Esci"
                  className="rounded-full p-2 opacity-65 transition hover:text-[var(--accent)] hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  onClick={onSignOut}
                  title="Esci"
                  type="button"
                >
                  <LogOut aria-hidden="true" size={15} strokeWidth={1.6} />
                </button>
              </>
            ) : (
              <button
                className="font-ui rounded-full px-1.5 py-2 text-[10px] transition hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-2 sm:text-xs"
                onClick={onSignIn}
                type="button"
              >
                Accedi
              </button>
            ))}
        </nav>
      </div>
    </header>
  );
}

SiteHeader.propTypes = {
  isLoadingSession: PropTypes.bool.isRequired,
  onExplore: PropTypes.func.isRequired,
  onHome: PropTypes.func.isRequired,
  onMyNotebook: PropTypes.func.isRequired,
  onSignIn: PropTypes.func.isRequired,
  onSignOut: PropTypes.func.isRequired,
  session: PropTypes.object,
  showAccountActions: PropTypes.bool.isRequired,
};

SiteHeader.defaultProps = {
  session: null,
};

export default SiteHeader;
