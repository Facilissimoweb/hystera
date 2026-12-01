import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { MessageCircle, Send, Trash2 } from "lucide-react";
import { formatDate } from "../utils/formatDate.js";
import { getErrorMessage } from "../lib/errorMessage.js";
import { supabase } from "../lib/supabase.js";

function DialogueSection({ onSignIn, session, writingId }) {
  const [dialogues, setDialogues] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadDialogues = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const { data, error: queryError } = await supabase
        .from("dialogues")
        .select("id, writing_id, user_id, author_name, content, created_at")
        .eq("writing_id", writingId)
        .order("created_at", { ascending: true });

      if (queryError) throw queryError;
      setDialogues(data);
    } catch (requestError) {
      setError(
        getErrorMessage(
          requestError,
          "Non è stato possibile caricare le risonanze.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }, [writingId]);

  useEffect(() => {
    loadDialogues();
  }, [loadDialogues]);

  async function handleSubmit(event) {
    event.preventDefault();
    const content = message.trim();
    if (!content || !session?.user) return;

    setIsSubmitting(true);
    setError("");

    try {
      const metadataName = session.user.user_metadata?.author_name;
      const authorName =
        typeof metadataName === "string" && metadataName.trim()
          ? metadataName.trim()
          : "Anonimo";
      const { error: insertError } = await supabase.from("dialogues").insert({
        writing_id: writingId,
        user_id: session.user.id,
        author_name: authorName,
        content,
      });

      if (insertError) throw insertError;
      setMessage("");
      await loadDialogues();
    } catch (requestError) {
      setError(
        getErrorMessage(
          requestError,
          "Non è stato possibile inviare la risonanza.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function deleteDialogue(dialogue) {
    if (!window.confirm("Vuoi eliminare questa risonanza?")) return;
    setError("");

    try {
      const { error: deleteError } = await supabase
        .from("dialogues")
        .delete()
        .eq("id", dialogue.id)
        .eq("user_id", session.user.id)
        .select("id")
        .single();

      if (deleteError) throw deleteError;
      setDialogues((currentDialogues) =>
        currentDialogues.filter((item) => item.id !== dialogue.id),
      );
    } catch (requestError) {
      setError(
        getErrorMessage(
          requestError,
          "Non è stato possibile eliminare la risonanza.",
        ),
      );
    }
  }

  return (
    <section className="mt-12 border-t border-[var(--border)] pt-7">
      <div className="mb-5 flex items-center gap-2">
        <MessageCircle
          aria-hidden="true"
          className="text-[var(--accent)]"
          size={17}
          strokeWidth={1.5}
        />
        <h2 className="font-display text-lg">Risonanze</h2>
        <span className="font-ui text-[10px] opacity-45">
          {dialogues.length}
        </span>
      </div>

      {error && (
        <p
          className="font-ui mb-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-xs leading-5 text-red-200"
          role="alert"
        >
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="font-literary text-sm opacity-55">
          Ascolto le risonanze...
        </p>
      ) : dialogues.length === 0 && !error ? (
        <p className="font-literary mb-5 text-sm leading-6 opacity-55">
          Nessuna risonanza ancora. Puoi essere la prima voce.
        </p>
      ) : (
        <div className="mb-6 space-y-4">
          {dialogues.map((dialogue) => (
            <article
              className="border-[var(--accent)]/40 border-l pl-4"
              key={dialogue.id}
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-ui text-xs">{dialogue.author_name}</span>
                <div className="flex items-center gap-2">
                  <time className="font-ui text-[9px] opacity-45">
                    {formatDate(dialogue.created_at)}
                  </time>
                  {session?.user?.id === dialogue.user_id && (
                    <button
                      aria-label="Elimina la tua risonanza"
                      className="rounded p-1 text-[var(--text)] opacity-45 transition hover:text-red-300 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      onClick={() => deleteDialogue(dialogue)}
                      type="button"
                    >
                      <Trash2 aria-hidden="true" size={13} />
                    </button>
                  )}
                </div>
              </div>
              <p className="font-literary whitespace-pre-line text-sm leading-6 opacity-75">
                {dialogue.content}
              </p>
            </article>
          ))}
        </div>
      )}

      {session?.user ? (
        <form className="mt-5" onSubmit={handleSubmit}>
          <label
            className="font-ui mb-2 block text-xs opacity-65"
            htmlFor="dialogue-content"
          >
            Lascia una risonanza
          </label>
          <textarea
            className="form-field font-literary min-h-24 w-full resize-y rounded-xl border px-4 py-3 text-sm leading-6 outline-none transition focus:border-[var(--accent)]"
            id="dialogue-content"
            maxLength={3000}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Rispondi con cura..."
            required
            value={message}
          />
          <button
            className="write-button font-ui mt-3 flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60"
            disabled={isSubmitting || !message.trim()}
            type="submit"
          >
            <Send aria-hidden="true" size={14} />
            {isSubmitting ? "Invio..." : "Invia"}
          </button>
        </form>
      ) : (
        <p className="font-ui mt-5 text-xs opacity-60">
          <button
            className="text-[var(--accent)] underline-offset-4 hover:underline"
            onClick={onSignIn}
            type="button"
          >
            Accedi
          </button>{" "}
          per lasciare una risonanza.
        </p>
      )}
    </section>
  );
}

DialogueSection.propTypes = {
  onSignIn: PropTypes.func.isRequired,
  session: PropTypes.object,
  writingId: PropTypes.string.isRequired,
};

DialogueSection.defaultProps = {
  session: null,
};

export default DialogueSection;
