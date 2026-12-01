import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { ArrowLeft, BookOpen, Eye, EyeOff, Trash2 } from "lucide-react";

function MyNotebook({
  error,
  busyWritingId,
  isDeletingAccount,
  isLoading,
  isSavingProfile,
  isUploadingAvatar,
  onBack,
  onDeleteAccount,
  onDelete,
  onOpen,
  onRetry,
  onSaveProfile,
  onToggleVisibility,
  onUploadAvatar,
  profile,
  writings,
}) {
  const [substackUrl, setSubstackUrl] = useState(profile.substackUrl);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileMessageIsError, setProfileMessageIsError] = useState(false);

  useEffect(() => {
    setSubstackUrl(profile.substackUrl);
  }, [profile.substackUrl]);

  async function handleProfileSave(event) {
    event.preventDefault();
    setProfileMessage("");
    setProfileMessageIsError(false);
    try {
      await onSaveProfile(substackUrl);
      setProfileMessage("Profilo aggiornato.");
    } catch (saveError) {
      setProfileMessage(saveError.message);
      setProfileMessageIsError(true);
    }
  }

  async function handleAvatarUpload(event) {
    const [file] = event.target.files || [];
    if (!file) return;

    setProfileMessage("");
    setProfileMessageIsError(false);
    try {
      await onUploadAvatar(file);
      setProfileMessage("Immagine profilo aggiornata.");
    } catch (uploadError) {
      setProfileMessage(uploadError.message);
      setProfileMessageIsError(true);
    } finally {
      event.target.value = "";
    }
  }

  return (
    <section className="mx-auto min-h-screen max-w-md px-5 pb-12 pt-6">
      <button
        className="font-ui mb-8 flex items-center gap-2 rounded-full py-2 pr-3 text-xs opacity-65 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
        Torna alla Home
      </button>

      <header className="mb-7">
        <BookOpen
          aria-hidden="true"
          className="mb-4 text-[var(--accent)]"
          size={20}
          strokeWidth={1.5}
        />
        <p className="font-ui mb-2 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Pagine custodite
        </p>
        <h1 className="font-display text-3xl">Il mio Quaderno</h1>
      </header>

      <section className="mb-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Profilo pubblico
        </p>
        <p className="font-literary mt-2 text-xs leading-5 opacity-65">
          Il link Substack e l’avatar, se aggiunti, compaiono accanto ai tuoi
          scritti pubblici.
        </p>

        <div className="mt-4 flex items-center gap-3">
          {profile.avatarUrl ? (
            <img
              alt=""
              className="h-12 w-12 rounded-full border border-[var(--border)] object-cover"
              src={profile.avatarUrl}
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-12 w-12 rounded-full border border-[var(--border)] bg-[var(--page)]"
            />
          )}
          <label className="font-ui min-w-0 flex-1 text-[10px]">
            <span className="mb-1 block opacity-65">Immagine profilo</span>
            <input
              accept="image/jpeg,image/png,image/webp"
              className="block w-full text-[10px] file:mr-2 file:rounded-full file:border-0 file:bg-[var(--page)] file:px-3 file:py-2 file:text-[10px] file:text-[var(--text)]"
              disabled={
                isLoading ||
                isSavingProfile ||
                isDeletingAccount ||
                isUploadingAvatar
              }
              onChange={handleAvatarUpload}
              type="file"
            />
          </label>
        </div>
        <p className="font-ui mt-2 text-[10px] opacity-45">
          JPEG, PNG o WebP · massimo 1 MB
        </p>

        <form className="mt-5" onSubmit={handleProfileSave}>
          <label
            className="font-ui mb-2 block text-[10px] opacity-65"
            htmlFor="substack-profile-url"
          >
            Link al profilo Substack
          </label>
          <input
            autoComplete="url"
            className="font-ui w-full rounded-xl border border-[var(--border)] bg-[var(--page)] px-3 py-2.5 text-xs outline-none transition focus:border-[var(--accent)] disabled:opacity-50"
            disabled={
              isLoading ||
              isSavingProfile ||
              isDeletingAccount ||
              isUploadingAvatar
            }
            id="substack-profile-url"
            maxLength={2048}
            onChange={(event) => setSubstackUrl(event.target.value)}
            placeholder="https://nome.substack.com"
            type="url"
            value={substackUrl}
          />
          <button
            className="font-ui mt-3 rounded-full border border-[var(--border)] px-4 py-2 text-[10px] transition hover:border-[var(--accent)] disabled:cursor-wait disabled:opacity-50"
            disabled={
              isLoading ||
              isSavingProfile ||
              isDeletingAccount ||
              isUploadingAvatar
            }
            type="submit"
          >
            {isSavingProfile ? "Salvataggio..." : "Salva profilo"}
          </button>
        </form>
        {profileMessage && (
          <p
            className={`font-ui mt-3 text-[10px] leading-4 ${
              profileMessageIsError ? "text-red-300" : "opacity-60"
            }`}
            role={profileMessageIsError ? "alert" : "status"}
          >
            {profileMessage}
          </p>
        )}
      </section>

      {error && (
        <div
          className="font-ui mb-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-xs leading-5 text-red-200"
          role="alert"
        >
          <p>{error}</p>
          <button
            className="mt-2 underline underline-offset-2"
            onClick={onRetry}
            type="button"
          >
            Riprova
          </button>
        </div>
      )}

      {isLoading ? (
        <p className="font-literary py-8 text-center text-sm opacity-60">
          Apro il tuo quaderno...
        </p>
      ) : writings.length === 0 && !error ? (
        <p className="font-literary rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-8 text-center text-sm leading-6 opacity-65">
          Le tue pagine appariranno qui, al sicuro.
        </p>
      ) : (
        <div className="space-y-3">
          {writings.map((writing) => (
            <article
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              key={writing.id}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-ui text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {writing.fase}
                </span>
                <span
                  className={`font-ui rounded-full border px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] ${
                    writing.isPublic
                      ? "border-[var(--accent)]/40 text-[var(--accent)]"
                      : "border-[var(--border)] opacity-65"
                  }`}
                >
                  {writing.isPublic ? "Pubblico" : "Privato"}
                </span>
              </div>
              <button
                className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={() => onOpen(writing)}
                type="button"
              >
                <h2 className="font-display text-base leading-snug">
                  {writing.titolo}
                </h2>
                <p className="font-literary mt-2 line-clamp-2 text-sm leading-6 opacity-65">
                  {writing.contenuto[0]}
                </p>
              </button>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-3">
                <button
                  className="font-ui flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[10px] opacity-70 transition hover:text-[var(--accent)] hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  disabled={busyWritingId === writing.id}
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
                  className="font-ui flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[10px] text-red-300/75 transition hover:text-red-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  onClick={() => onDelete(writing)}
                  type="button"
                >
                  <Trash2 aria-hidden="true" size={13} />
                  Elimina
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-10 border-t border-red-400/20 pt-6">
        <h2 className="font-display text-lg">Account</h2>
        <p className="font-literary mt-2 text-xs leading-5 opacity-65">
          Eliminando l’account rimuoverai definitivamente anche tutti i tuoi
          scritti e le tue risonanze. Copia prima i contenuti che vuoi
          conservare.
        </p>
        <button
          className="font-ui mt-4 rounded-full border border-red-400/40 px-4 py-2.5 text-xs text-red-300 transition hover:bg-red-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-wait disabled:opacity-50"
          disabled={isDeletingAccount}
          onClick={onDeleteAccount}
          type="button"
        >
          {isDeletingAccount ? "Eliminazione account..." : "Elimina il mio account"}
        </button>
      </div>
    </section>
  );
}

const writingShape = PropTypes.shape({
  contenuto: PropTypes.arrayOf(PropTypes.string).isRequired,
  fase: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  isPublic: PropTypes.bool.isRequired,
  titolo: PropTypes.string.isRequired,
});

MyNotebook.propTypes = {
  busyWritingId: PropTypes.string,
  error: PropTypes.string,
  isDeletingAccount: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  isSavingProfile: PropTypes.bool.isRequired,
  isUploadingAvatar: PropTypes.bool.isRequired,
  onBack: PropTypes.func.isRequired,
  onDeleteAccount: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onOpen: PropTypes.func.isRequired,
  onRetry: PropTypes.func.isRequired,
  onSaveProfile: PropTypes.func.isRequired,
  onToggleVisibility: PropTypes.func.isRequired,
  onUploadAvatar: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    avatarPath: PropTypes.string,
    avatarUrl: PropTypes.string,
    id: PropTypes.string,
    substackUrl: PropTypes.string,
  }).isRequired,
  writings: PropTypes.arrayOf(writingShape).isRequired,
};

MyNotebook.defaultProps = {
  busyWritingId: "",
  error: "",
};

export default MyNotebook;
