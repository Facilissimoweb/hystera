import PropTypes from "prop-types";
import { ArrowRight, BookOpen, LogIn } from "lucide-react";

function SiteFooterBar({
  isAuthenticationPage,
  isAuthenticated,
  onAccount,
  onExplore,
}) {
  return (
    <nav aria-label="Navigazione rapida" className="site-footer-bar">
      <div className="site-footer-bar-inner">
        <button
          className="site-footer-button site-footer-button-primary"
          onClick={onExplore}
          type="button"
        >
          Esplora
          <ArrowRight aria-hidden="true" size={16} strokeWidth={1.7} />
        </button>
        <button
          aria-current={isAuthenticationPage ? "page" : undefined}
          className="site-footer-button site-footer-button-secondary"
          disabled={isAuthenticationPage && !isAuthenticated}
          onClick={onAccount}
          type="button"
        >
          {isAuthenticated ? (
            <>
              <BookOpen aria-hidden="true" size={16} />
              Il mio Quaderno
            </>
          ) : (
            <>
              <LogIn aria-hidden="true" size={16} />
              Accedi
            </>
          )}
        </button>
      </div>
    </nav>
  );
}

SiteFooterBar.propTypes = {
  isAuthenticationPage: PropTypes.bool.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  onAccount: PropTypes.func.isRequired,
  onExplore: PropTypes.func.isRequired,
};

export default SiteFooterBar;
