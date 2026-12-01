import PropTypes from "prop-types";

function CookieNotice({
  isOpen,
  onAcknowledge,
  onCloseForSession,
  onOpenPrivacy,
  storageWarning,
}) {
  if (!isOpen) return null;

  return (
    <aside
      aria-label="Informazioni su cookie e archiviazione tecnica"
      className="cookie-notice fixed inset-x-0 bottom-0 z-50 border-t px-5 py-4 shadow-[0_-12px_40px_rgba(0,0,0,0.28)]"
      role="region"
    >
      <div className="mx-auto max-w-md">
        <p className="font-display text-sm">Una nota sui dati tecnici</p>
        <p className="font-literary mt-2 text-xs leading-5 opacity-75">
          HYSTERA non usa cookie pubblicitari o strumenti di analytics.
          L’accesso salva la sessione nel browser; i caratteri sono caricati
          tramite Google Fonts. Leggi l’informativa per i dettagli.
        </p>
        {storageWarning && (
          <p
            className="font-ui mt-2 text-[10px] leading-4 text-amber-200"
            role="status"
          >
            {storageWarning}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            className="font-ui rounded py-2 text-xs underline underline-offset-4 opacity-75 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={onOpenPrivacy}
            type="button"
          >
            Privacy e cookie
          </button>
          <div className="flex items-center gap-2">
            {storageWarning && (
              <button
                className="font-ui rounded-full border border-white/20 px-3 py-2 text-[10px] opacity-75 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={onCloseForSession}
                type="button"
              >
                Chiudi per ora
              </button>
            )}
            <button
              className="write-button font-ui rounded-full px-4 py-2 text-xs font-medium transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={onAcknowledge}
              type="button"
            >
              Ho capito
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

CookieNotice.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onAcknowledge: PropTypes.func.isRequired,
  onCloseForSession: PropTypes.func.isRequired,
  onOpenPrivacy: PropTypes.func.isRequired,
  storageWarning: PropTypes.string,
};

CookieNotice.defaultProps = {
  storageWarning: "",
};

export default CookieNotice;
