import { useState } from "react";
import PropTypes from "prop-types";
import { ArrowLeft, Feather } from "lucide-react";
import { supabase } from "../lib/supabase.js";
import { getErrorMessage } from "../lib/errorMessage.js";

const emailRedirectUrl =
  import.meta.env.VITE_SITE_URL?.replace(/\/+$/, "") ||
  window.location.origin;

function AuthenticationPage({ onBack, onAuthenticated }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setIsSubmitting(true);

    try {
      if (isRegistering) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { author_name: authorName.trim() || "Anonimo" },
            emailRedirectTo: emailRedirectUrl,
          },
        });

        if (signUpError) throw signUpError;
        if (data.session) {
          onAuthenticated(data.session);
        } else {
          setNotice(
            "Registrazione completata. Controlla la tua email per confermare l’account.",
          );
        }
      } else {
        const { data, error: signInError } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

        if (signInError) throw signInError;
        if (!data.session) {
          throw new Error("Accesso non completato. Riprova.");
        }
        onAuthenticated(data.session);
      }
    } catch (requestError) {
      setError(
        getErrorMessage(
          requestError,
          "Non è stato possibile completare l’operazione.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function toggleMode() {
    setIsRegistering((currentMode) => !currentMode);
    setError("");
    setNotice("");
  }

  return (
    <section className="mx-auto min-h-screen max-w-md px-5 pb-12 pt-6">
      <button
        className="font-ui mb-9 flex items-center gap-2 rounded-full py-2 pr-3 text-xs opacity-65 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
        Torna a HYSTERA
      </button>

      <div className="mb-7">
        <Feather
          aria-hidden="true"
          className="mb-4 text-[var(--accent)]"
          size={19}
          strokeWidth={1.5}
        />
        <p className="font-ui mb-2 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Il tuo spazio
        </p>
        <h1 className="font-display text-3xl">
          {isRegistering ? "Crea il tuo accesso" : "Rientra nel quaderno"}
        </h1>
        <p className="font-literary mt-3 text-sm leading-6 opacity-65">
          {isRegistering
            ? "Un luogo personale in cui custodire le tue parole."
            : "Accedi per scrivere e ritrovare le tue pagine."}
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {isRegistering && (
          <label className="block">
            <span className="font-ui mb-2 block text-xs opacity-65">
              Pseudonimo <span className="opacity-50">(facoltativo)</span>
            </span>
            <input
              autoComplete="nickname"
              className="form-field font-literary w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              maxLength={60}
              onChange={(event) => setAuthorName(event.target.value)}
              placeholder="Come vuoi essere chiamato"
              value={authorName}
            />
          </label>
        )}

        <label className="block">
          <span className="font-ui mb-2 block text-xs opacity-65">Email</span>
          <input
            autoComplete="email"
            className="form-field font-literary w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </label>

        <label className="block">
          <span className="font-ui mb-2 block text-xs opacity-65">
            Password
          </span>
          <input
            autoComplete={isRegistering ? "new-password" : "current-password"}
            className="form-field font-literary w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
            minLength={6}
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </label>

        {error && (
          <p
            className="font-ui rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-xs leading-5 text-red-200"
            role="alert"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            className="border-[var(--accent)]/30 font-ui rounded-xl border bg-[var(--surface)] px-4 py-3 text-xs leading-5"
            role="status"
          >
            {notice}
          </p>
        )}

        <button
          className="write-button font-ui w-full rounded-full px-6 py-3.5 text-sm font-medium transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting
            ? "Un momento..."
            : isRegistering
              ? "Crea account"
              : "Accedi"}
        </button>
      </form>

      <p className="font-ui mt-6 text-center text-xs opacity-65">
        {isRegistering ? "Hai già un account?" : "È la tua prima volta?"}{" "}
        <button
          className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
          onClick={toggleMode}
          type="button"
        >
          {isRegistering ? "Accedi" : "Registrati"}
        </button>
      </p>
    </section>
  );
}

AuthenticationPage.propTypes = {
  onBack: PropTypes.func.isRequired,
  onAuthenticated: PropTypes.func.isRequired,
};

export default AuthenticationPage;
