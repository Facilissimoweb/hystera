import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { BookOpen, LogOut, MoreVertical } from "lucide-react";

function SiteHeader({
  isLoadingSession,
  onHome,
  onMyNotebook,
  onOpenCookieNotice,
  onOpenPrivacy,
  onSignOut,
  session,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function closeOnOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setIsMenuOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  function runMenuAction(action) {
    setIsMenuOpen(false);
    action();
  }

  return (
    <header className="site-header sticky top-0 z-30 border-b border-[var(--border)] transition-colors duration-300">
      <div className="mx-auto flex min-h-[65px] max-w-md items-center justify-between px-5 pb-3">
        <button
          aria-label="HYSTERA, torna alla Home"
          className="flex flex-col items-start rounded-sm p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={onHome}
          type="button"
        >
          <img
            alt=""
            className="block h-[52px] w-[172px] object-cover"
            src="/images/hystera-logo.webp"
          />
          <span className="font-ui block text-[9px] uppercase leading-3 tracking-[0.17em] opacity-50">
            Scrittura alchemica
          </span>
        </button>
        <div className="site-menu-container" ref={menuRef}>
          <button
            aria-controls="site-header-menu"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Chiudi menu" : "Apri menu"}
            className="site-menu-toggle"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <MoreVertical aria-hidden="true" size={21} strokeWidth={1.8} />
          </button>
          <nav
            aria-label="Menu del sito"
            className="site-menu"
            hidden={!isMenuOpen}
            id="site-header-menu"
          >
            <button
              className="site-menu-item"
              onClick={() => runMenuAction(onHome)}
              type="button"
            >
              Home
            </button>
            {!isLoadingSession && session && (
              <>
                <button
                  className="site-menu-item"
                  onClick={() => runMenuAction(onMyNotebook)}
                  type="button"
                >
                  <BookOpen aria-hidden="true" size={15} />
                  Il mio Quaderno
                </button>
                <button
                  className="site-menu-item"
                  onClick={() => runMenuAction(onSignOut)}
                  type="button"
                >
                  <LogOut aria-hidden="true" size={15} />
                  Esci
                </button>
              </>
            )}
            <button
              className="site-menu-item"
              onClick={() => runMenuAction(onOpenPrivacy)}
              type="button"
            >
              Privacy e cookie
            </button>
            <button
              className="site-menu-item"
              onClick={() => runMenuAction(onOpenCookieNotice)}
              type="button"
            >
              Rivedi avviso cookie
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

SiteHeader.propTypes = {
  isLoadingSession: PropTypes.bool.isRequired,
  onHome: PropTypes.func.isRequired,
  onMyNotebook: PropTypes.func.isRequired,
  onOpenCookieNotice: PropTypes.func.isRequired,
  onOpenPrivacy: PropTypes.func.isRequired,
  onSignOut: PropTypes.func.isRequired,
  session: PropTypes.object,
};

SiteHeader.defaultProps = {
  session: null,
};

export default SiteHeader;
