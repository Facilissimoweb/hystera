import { useCallback, useEffect, useState } from "react";
import AuthenticationPage from "./components/AuthenticationPage.jsx";
import CookieNotice from "./components/CookieNotice.jsx";
import HomePage from "./components/HomePage.jsx";
import MyNotebook from "./components/MyNotebook.jsx";
import PhaseTabs from "./components/PhaseTabs.jsx";
import PrivacyPage from "./components/PrivacyPage.jsx";
import ReadingView from "./components/ReadingView.jsx";
import SiteFooterBar from "./components/SiteFooterBar.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import WritingCard from "./components/WritingCard.jsx";
import WritingSheet from "./components/WritingSheet.jsx";
import { phases } from "./data/writings.js";
import { getErrorMessage } from "./lib/errorMessage.js";
import { supabase } from "./lib/supabase.js";
import { mapWritingRow } from "./lib/writings.js";

const COOKIE_NOTICE_STORAGE_KEY = "hystera-cookie-notice-acknowledged-v1";
const PROFILE_AVATAR_BUCKET = "profile-avatars";
const MAX_PROFILE_AVATAR_SIZE = 1024 * 1024;
const PROFILE_AVATAR_FORMATS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function mapProfileRow(row) {
  const avatarPath = row?.avatar_path || "";
  const avatarUrl = avatarPath
    ? supabase.storage.from(PROFILE_AVATAR_BUCKET).getPublicUrl(avatarPath)
        .data.publicUrl
    : "";

  return {
    id: row?.id || "",
    avatarPath,
    avatarUrl,
    substackUrl: row?.substack_url || "",
  };
}

function normalizeSubstackUrl(value) {
  const trimmedValue = value.trim();
  if (!trimmedValue) return null;

  let url;
  try {
    url = new URL(trimmedValue);
  } catch {
    throw new Error("Inserisci un link Substack valido.");
  }

  const hostname = url.hostname.toLowerCase();
  if (
    url.protocol !== "https:" ||
    (hostname !== "substack.com" && !hostname.endsWith(".substack.com")) ||
    url.port ||
    url.username ||
    url.password
  ) {
    throw new Error("Usa un indirizzo HTTPS del dominio substack.com.");
  }

  url.search = "";
  url.hash = "";
  return url.href;
}

async function loadProfilesById(userIds) {
  if (userIds.length === 0) return new Map();

  const { data, error } = await supabase
    .from("profiles")
    .select("id, substack_url, avatar_path")
    .in("id", userIds);

  if (error) throw error;
  return new Map(data.map((row) => [row.id, mapProfileRow(row)]));
}

function App() {
  const [activePhase, setActivePhase] = useState("Nigredo");
  const [publicWritings, setPublicWritings] = useState([]);
  const [myWritings, setMyWritings] = useState([]);
  const [profile, setProfile] = useState(mapProfileRow(null));
  const [selectedWriting, setSelectedWriting] = useState(null);
  const [session, setSession] = useState(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);
  const [isLoadingPublic, setIsLoadingPublic] = useState(true);
  const [isLoadingNotebook, setIsLoadingNotebook] = useState(false);
  const [feedError, setFeedError] = useState("");
  const [notebookError, setNotebookError] = useState("");
  const [appError, setAppError] = useState("");
  const [busyWritingId, setBusyWritingId] = useState("");
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [view, setView] = useState("home");
  const [returnView, setReturnView] = useState("home");
  const [authIntent, setAuthIntent] = useState("");
  const [isCookieNoticeOpen, setIsCookieNoticeOpen] = useState(false);
  const [cookieNoticeStorageError, setCookieNoticeStorageError] = useState("");

  useEffect(() => {
    try {
      setIsCookieNoticeOpen(
        window.localStorage.getItem(COOKIE_NOTICE_STORAGE_KEY) !==
          "acknowledged",
      );
    } catch {
      setIsCookieNoticeOpen(true);
      setCookieNoticeStorageError(
        "Il browser non consente di ricordare la chiusura dell’avviso. Potrebbe ricomparire alla prossima visita.",
      );
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    let receivedAuthEvent = false;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      receivedAuthEvent = true;
      setSession(nextSession);
      setIsLoadingSession(false);
      if (!nextSession) {
        setMyWritings([]);
        setProfile(mapProfileRow(null));
      }
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!isMounted) return;
        if (error) setAppError(error.message);
        if (!receivedAuthEvent) setSession(data.session);
        setIsLoadingSession(false);
      })
      .catch((error) => {
        if (!isMounted) return;
        setAppError(
          getErrorMessage(
            error,
            "Non è stato possibile verificare l’accesso.",
          ),
        );
        setIsLoadingSession(false);
      });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadPublicWritings = useCallback(async () => {
    setIsLoadingPublic(true);
    setFeedError("");

    try {
      const { data, error } = await supabase
        .from("writings")
        .select(
          "id, user_id, author_name, phase, title, content, is_public, created_at",
        )
        .eq("is_public", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      const profilesById = await loadProfilesById(
        [...new Set(data.map((row) => row.user_id).filter(Boolean))],
      );
      setPublicWritings(
        data.map((row) => mapWritingRow(row, profilesById.get(row.user_id))),
      );
    } catch (error) {
      setFeedError(
        getErrorMessage(
          error,
          "Non è stato possibile caricare gli scritti pubblici.",
        ),
      );
    } finally {
      setIsLoadingPublic(false);
    }
  }, []);

  const loadNotebook = useCallback(async () => {
    const userId = session?.user?.id;
    if (!userId) return;

    setIsLoadingNotebook(true);
    setNotebookError("");

    try {
      const [writingsResult, profileResult] = await Promise.all([
        supabase
          .from("writings")
          .select(
            "id, user_id, author_name, phase, title, content, is_public, created_at",
          )
          .eq("user_id", userId)
          .order("created_at", { ascending: false }),
        supabase
          .from("profiles")
          .select("id, substack_url, avatar_path")
          .eq("id", userId)
          .maybeSingle(),
      ]);

      if (writingsResult.error) throw writingsResult.error;
      if (profileResult.error) throw profileResult.error;

      const nextProfile = mapProfileRow(profileResult.data);
      setProfile(nextProfile);
      setMyWritings(
        writingsResult.data.map((row) => mapWritingRow(row, nextProfile)),
      );
    } catch (error) {
      setNotebookError(
        getErrorMessage(
          error,
          "Non è stato possibile caricare il tuo Quaderno.",
        ),
      );
    } finally {
      setIsLoadingNotebook(false);
    }
  }, [session?.user?.id]);

  useEffect(() => {
    loadPublicWritings();
  }, [loadPublicWritings]);

  useEffect(() => {
    if (view === "notebook" && session) loadNotebook();
  }, [loadNotebook, session, view]);

  useEffect(() => {
    if (session) return;
    if (view === "notebook" || view === "writing") setView("home");
    if (view === "reading" && selectedWriting && !selectedWriting.isPublic) {
      setSelectedWriting(null);
      setView("home");
    }
  }, [selectedWriting, session, view]);

  const visibleWritings = publicWritings.filter(
    (writing) => writing.fase === activePhase,
  );

  function openFeed(phase = activePhase) {
    setActivePhase(phase);
    setView("feed");
  }

  function openSignIn() {
    setReturnView(view);
    setAuthIntent("");
    setView("auth");
  }

  function openWriting() {
    setReturnView(view);
    if (!session) {
      setAuthIntent("write");
      setView("auth");
      return;
    }
    setAuthIntent("");
    setView("writing");
  }

  function openReading(writing) {
    setReturnView(view);
    setSelectedWriting(writing);
    setActivePhase(writing.fase);
    setView("reading");
  }

  function openNotebook() {
    if (!session) {
      openSignIn();
      return;
    }
    setReturnView(view);
    setView("notebook");
  }

  function openAccount() {
    if (session) {
      openNotebook();
    } else {
      openSignIn();
    }
  }

  function openPrivacy() {
    if (view !== "privacy") setReturnView(view);
    setView("privacy");
  }

  function acknowledgeCookieNotice() {
    try {
      window.localStorage.setItem(COOKIE_NOTICE_STORAGE_KEY, "acknowledged");
      setIsCookieNoticeOpen(false);
      setCookieNoticeStorageError("");
    } catch {
      setCookieNoticeStorageError(
        "Il browser non consente di salvare la chiusura dell’avviso. Puoi chiuderlo per questa sessione; potrebbe ricomparire alla prossima visita.",
      );
    }
  }

  function handleAuthenticated(nextSession) {
    setSession(nextSession);
    setView(authIntent === "write" ? "writing" : returnView);
    setAuthIntent("");
    setAppError("");
  }

  async function publishWriting(writing) {
    if (!session?.user) {
      setAuthIntent("write");
      setReturnView(view);
      setView("auth");
      return;
    }

    setAppError("");
    try {
      const { data, error } = await supabase
        .from("writings")
        .insert({
          user_id: session.user.id,
          author_name: writing.authorName,
          phase: writing.phase,
          title: writing.title,
          content: writing.content,
          is_public: writing.isPublic,
        })
        .select(
          "id, user_id, author_name, phase, title, content, is_public, created_at",
        )
        .single();

      if (error) throw error;

      const savedWriting = mapWritingRow(data, profile);
      setMyWritings((currentWritings) => [
        savedWriting,
        ...currentWritings.filter((item) => item.id !== savedWriting.id),
      ]);
      setActivePhase(savedWriting.fase);

      if (savedWriting.isPublic) {
        setPublicWritings((currentWritings) =>
          [
            savedWriting,
            ...currentWritings.filter((item) => item.id !== savedWriting.id),
          ].sort((first, second) =>
            second.createdAt.localeCompare(first.createdAt),
          ),
        );
        setView("feed");
      } else {
        setView("notebook");
      }
    } catch (error) {
      setAppError(
        getErrorMessage(error, "Non è stato possibile salvare lo scritto."),
      );
    }
  }

  async function toggleWritingVisibility(writing) {
    if (!session?.user || busyWritingId) return;
    setBusyWritingId(writing.id);
    setAppError("");

    try {
      const { data, error } = await supabase
        .from("writings")
        .update({ is_public: !writing.isPublic })
        .eq("id", writing.id)
        .eq("user_id", session.user.id)
        .select(
          "id, user_id, author_name, phase, title, content, is_public, created_at",
        )
        .single();

      if (error) throw error;
      const updatedWriting = mapWritingRow(data, profile);

      setMyWritings((currentWritings) =>
        currentWritings.map((item) =>
          item.id === updatedWriting.id ? updatedWriting : item,
        ),
      );
      setPublicWritings((currentWritings) => {
        const remaining = currentWritings.filter(
          (item) => item.id !== updatedWriting.id,
        );
        return updatedWriting.isPublic
          ? [updatedWriting, ...remaining].sort((first, second) =>
              second.createdAt.localeCompare(first.createdAt),
            )
          : remaining;
      });
      setSelectedWriting((currentWriting) =>
        currentWriting?.id === updatedWriting.id
          ? updatedWriting
          : currentWriting,
      );
    } catch (error) {
      setAppError(
        getErrorMessage(error, "Non è stato possibile cambiare la visibilità."),
      );
    } finally {
      setBusyWritingId("");
    }
  }

  function applyProfileToWritings(nextProfile) {
    const updateWritingProfile = (writing) =>
      writing.userId === nextProfile.id
        ? {
            ...writing,
            avatarUrl: nextProfile.avatarUrl,
            substackUrl: nextProfile.substackUrl,
          }
        : writing;

    setMyWritings((currentWritings) =>
      currentWritings.map(updateWritingProfile),
    );
    setPublicWritings((currentWritings) =>
      currentWritings.map(updateWritingProfile),
    );
    setSelectedWriting((currentWriting) =>
      currentWriting ? updateWritingProfile(currentWriting) : currentWriting,
    );
  }

  async function saveProfile(substackUrl) {
    const userId = session?.user?.id;
    if (!userId) throw new Error("Accedi per modificare il profilo.");

    setIsSavingProfile(true);
    setAppError("");

    try {
      const { data, error } = await supabase
        .from("profiles")
        .upsert({
          id: userId,
          substack_url: normalizeSubstackUrl(substackUrl),
          avatar_path: profile.avatarPath || null,
        })
        .select("id, substack_url, avatar_path")
        .single();

      if (error) throw error;

      const nextProfile = mapProfileRow(data);
      setProfile(nextProfile);
      applyProfileToWritings(nextProfile);
    } catch (error) {
      throw new Error(
        getErrorMessage(error, "Non è stato possibile salvare il profilo."),
      );
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function uploadProfileAvatar(file) {
    const userId = session?.user?.id;
    if (!userId) throw new Error("Accedi per modificare il profilo.");

    const extension = PROFILE_AVATAR_FORMATS[file.type];
    if (!extension) {
      throw new Error("Scegli un’immagine JPEG, PNG o WebP.");
    }
    if (file.size === 0 || file.size > MAX_PROFILE_AVATAR_SIZE) {
      throw new Error("L’immagine deve pesare al massimo 1 MB.");
    }

    const avatarId = window.crypto?.randomUUID?.();
    if (!avatarId) {
      throw new Error("Il browser non supporta il caricamento sicuro delle immagini.");
    }

    setIsUploadingAvatar(true);
    setAppError("");

    const oldAvatarPath = profile.avatarPath;
    const avatarPath = `${userId}/${avatarId}.${extension}`;

    try {
      const { error: uploadError } = await supabase.storage
        .from(PROFILE_AVATAR_BUCKET)
        .upload(avatarPath, file, {
          cacheControl: "3600",
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data, error } = await supabase
        .from("profiles")
        .upsert({
          id: userId,
          substack_url: profile.substackUrl || null,
          avatar_path: avatarPath,
        })
        .select("id, substack_url, avatar_path")
        .single();

      if (error) {
        const { error: cleanupError } = await supabase.storage
          .from(PROFILE_AVATAR_BUCKET)
          .remove([avatarPath]);
        if (cleanupError) {
          throw new Error(
            `${getErrorMessage(error, "Non è stato possibile salvare il profilo.")} L’immagine caricata non è stata rimossa: ${cleanupError.message}`,
          );
        }
        throw error;
      }

      const nextProfile = mapProfileRow(data);
      setProfile(nextProfile);
      applyProfileToWritings(nextProfile);

      if (oldAvatarPath) {
        const { error: removeError } = await supabase.storage
          .from(PROFILE_AVATAR_BUCKET)
          .remove([oldAvatarPath]);
        if (removeError) {
          throw new Error(
            `Immagine aggiornata, ma non è stato possibile rimuovere quella precedente: ${removeError.message}`,
          );
        }
      }
    } catch (error) {
      throw new Error(
        getErrorMessage(error, "Non è stato possibile caricare l’immagine."),
      );
    } finally {
      setIsUploadingAvatar(false);
    }
  }

  async function deleteWriting(writing) {
    if (
      !session?.user ||
      !window.confirm(
        `Vuoi eliminare “${writing.titolo}”? Questa azione è definitiva.`,
      )
    ) {
      return;
    }

    setAppError("");
    try {
      const { error } = await supabase
        .from("writings")
        .delete()
        .eq("id", writing.id)
        .eq("user_id", session.user.id)
        .select("id")
        .single();

      if (error) throw error;

      setMyWritings((currentWritings) =>
        currentWritings.filter((item) => item.id !== writing.id),
      );
      setPublicWritings((currentWritings) =>
        currentWritings.filter((item) => item.id !== writing.id),
      );
      if (selectedWriting?.id === writing.id) {
        setSelectedWriting(null);
        setView(returnView);
      }
    } catch (error) {
      setAppError(
        getErrorMessage(error, "Non è stato possibile eliminare lo scritto."),
      );
    }
  }

  async function signOut() {
    setAppError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      setSelectedWriting(null);
      setSession(null);
      setMyWritings([]);
      setProfile(mapProfileRow(null));
      setView("home");
    } catch (error) {
      setAppError(
        getErrorMessage(error, "Non è stato possibile uscire dall’account."),
      );
    }
  }

  async function deleteAccount() {
    const userId = session?.user?.id;
    if (
      !userId ||
      isDeletingAccount ||
      !window.confirm(
        "Eliminare definitivamente il tuo account? Tutti i tuoi scritti e le tue risonanze saranno rimossi e non potranno essere recuperati.",
      )
    ) {
      return;
    }

    setIsDeletingAccount(true);
    setAppError("");

    try {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("avatar_path")
        .eq("id", userId)
        .maybeSingle();

      if (profileError) throw profileError;

      const avatarPath = profileData?.avatar_path;
      if (avatarPath) {
        const { error: avatarError } = await supabase.storage
          .from(PROFILE_AVATAR_BUCKET)
          .remove([avatarPath]);
        if (avatarError) {
          throw new Error(
            `Non è stato possibile rimuovere l’immagine profilo: ${avatarError.message}`,
          );
        }
      }

      const { error } = await supabase.rpc("delete_current_user");
      if (error) {
        if (avatarPath) {
          const { error: profileUpdateError } = await supabase
            .from("profiles")
            .update({ avatar_path: null })
            .eq("id", userId);

          if (profileUpdateError) {
            throw new Error(
              `${getErrorMessage(error, "Non è stato possibile eliminare l’account.")} L’immagine è stata rimossa, ma il profilo non è stato aggiornato: ${profileUpdateError.message}`,
            );
          }
          setProfile((currentProfile) => ({
            ...currentProfile,
            avatarPath: "",
            avatarUrl: "",
          }));
        }
        throw error;
      }

      setSelectedWriting(null);
      setSession(null);
      setMyWritings([]);
      setProfile(mapProfileRow(null));
      setPublicWritings((currentWritings) =>
        currentWritings.filter((writing) => writing.userId !== userId),
      );
      setView("home");

      const { error: signOutError } = await supabase.auth.signOut({
        scope: "local",
      });
      if (signOutError) {
        setAppError(
          "Account eliminato, ma non è stato possibile chiudere la sessione salvata. Ricarica la pagina per completare l’uscita.",
        );
      }
    } catch (error) {
      setAppError(
        getErrorMessage(error, "Non è stato possibile eliminare l’account."),
      );
    } finally {
      setIsDeletingAccount(false);
    }
  }

  function retryNotebookLoad() {
    loadNotebook();
  }

  return (
    <main
      className="app-shell min-h-screen transition-colors duration-300"
      data-home={view === "home"}
      data-phase={view === "privacy" ? "Nigredo" : activePhase}
    >
      <SiteHeader
        isLoadingSession={isLoadingSession}
        onHome={() => {
          setSelectedWriting(null);
          setView("home");
        }}
        onMyNotebook={openNotebook}
        onOpenCookieNotice={() => setIsCookieNoticeOpen(true)}
        onOpenPrivacy={openPrivacy}
        onSignOut={signOut}
        session={session}
      />

      {appError && (
        <div
          className="mx-auto mt-4 max-w-md px-5"
          role="alert"
          aria-live="assertive"
        >
          <p className="font-ui rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-xs leading-5 text-red-200">
            {appError}
          </p>
        </div>
      )}

      {view === "home" && (
        <HomePage
          activePhase={activePhase}
          feedError={feedError}
          isLoadingPublic={isLoadingPublic}
          onExplore={openFeed}
          onPhaseChange={setActivePhase}
          onRead={openReading}
          onRetry={loadPublicWritings}
          onWrite={openWriting}
          writings={publicWritings}
        />
      )}

      {view === "auth" && (
        <AuthenticationPage
          onAuthenticated={handleAuthenticated}
          onBack={() => setView(returnView)}
        />
      )}

      {view === "notebook" && session && (
        <MyNotebook
          busyWritingId={busyWritingId}
          error={notebookError}
          isDeletingAccount={isDeletingAccount}
          isLoading={isLoadingNotebook}
          isSavingProfile={isSavingProfile}
          isUploadingAvatar={isUploadingAvatar}
          onBack={() => setView("home")}
          onDeleteAccount={deleteAccount}
          onDelete={deleteWriting}
          onOpen={openReading}
          onRetry={retryNotebookLoad}
          onSaveProfile={saveProfile}
          onToggleVisibility={toggleWritingVisibility}
          onUploadAvatar={uploadProfileAvatar}
          profile={profile}
          writings={myWritings}
        />
      )}

      {view === "reading" && selectedWriting && (
        <ReadingView
          isOwner={selectedWriting.userId === session?.user?.id}
          isUpdating={busyWritingId === selectedWriting.id}
          onBack={() => setView(returnView)}
          onDelete={deleteWriting}
          onSignIn={openSignIn}
          onToggleVisibility={toggleWritingVisibility}
          phase={phases[selectedWriting.fase]}
          session={session}
          writing={selectedWriting}
        />
      )}

      {view === "writing" && session && (
        <WritingSheet
          activePhase={activePhase}
          onBack={() => setView(returnView)}
          onPhaseChange={setActivePhase}
          onPublish={publishWriting}
          session={session}
        />
      )}

      {view === "privacy" && <PrivacyPage onBack={() => setView(returnView)} />}

      {view === "feed" && (
        <div className="mx-auto min-h-screen max-w-md px-5 pb-28">
          <PhaseTabs activePhase={activePhase} onChange={setActivePhase} />

          <section className="phase-intro mb-8 mt-6 rounded-2xl border px-5 py-5">
            <p className="font-ui mb-3 text-[10px] uppercase tracking-[0.2em] opacity-60">
              Invito alla scrittura
            </p>
            <p className="font-literary text-[15px] leading-7 text-[var(--text)]">
              {phases[activePhase].prompt}
            </p>
          </section>

          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="font-ui text-[10px] uppercase tracking-[0.2em] opacity-50">
                Il quaderno
              </p>
              <h1 className="font-display mt-1 text-xl">{activePhase}</h1>
            </div>
            <span className="font-ui text-xs opacity-50">
              {visibleWritings.length}{" "}
              {visibleWritings.length === 1 ? "voce" : "voci"}
            </span>
          </div>

          {feedError ? (
            <div
              className="font-ui rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-4 text-xs leading-5 text-red-200"
              role="alert"
            >
              <p>{feedError}</p>
              <button
                className="mt-2 underline underline-offset-2"
                onClick={loadPublicWritings}
                type="button"
              >
                Riprova
              </button>
            </div>
          ) : isLoadingPublic ? (
            <p
              aria-live="polite"
              className="font-literary py-8 text-center text-sm opacity-55"
            >
              Le stanze si stanno aprendo...
            </p>
          ) : (
            <section
              aria-label={`Scritti pubblici della fase ${activePhase}`}
              className="space-y-3"
            >
              {visibleWritings.map((writing, index) => (
                <WritingCard
                  index={index}
                  key={writing.id}
                  onClick={() => openReading(writing)}
                  writing={writing}
                />
              ))}
              {visibleWritings.length === 0 && (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-center">
                  <p className="font-literary text-sm opacity-70">
                    Questa stanza attende le tue parole.
                  </p>
                </div>
              )}
            </section>
          )}

          <button
            className="feed-write-button write-button font-ui fixed left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium shadow-lg transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            onClick={openWriting}
            type="button"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current">
              <span className="-mt-px text-lg leading-none">+</span>
            </span>
            Scrivi
          </button>
        </div>
      )}
      <SiteFooterBar
        isAuthenticationPage={view === "auth"}
        isAuthenticated={Boolean(session)}
        onAccount={openAccount}
        onExplore={() => openFeed()}
      />
      {view !== "privacy" && (
        <footer className="mx-auto max-w-md border-t border-[var(--border)] px-5 pb-28 pt-6">
          <p className="font-literary text-center text-xs leading-5 opacity-60">
            HYSTERA è un progetto curato da M. Teresa Rogani ed Elena Angelini.
          </p>
          <nav
            aria-label="Informazioni legali"
            className="font-ui mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[10px]"
          >
            <button
              className="underline underline-offset-4 opacity-65 transition hover:opacity-100"
              onClick={openPrivacy}
              type="button"
            >
              Privacy e cookie
            </button>
            <button
              className="underline underline-offset-4 opacity-65 transition hover:opacity-100"
              onClick={() => setIsCookieNoticeOpen(true)}
              type="button"
            >
              Rivedi avviso cookie
            </button>
          </nav>
        </footer>
      )}
      <CookieNotice
        isOpen={isCookieNoticeOpen}
        onAcknowledge={acknowledgeCookieNotice}
        onCloseForSession={() => setIsCookieNoticeOpen(false)}
        onOpenPrivacy={openPrivacy}
        storageWarning={cookieNoticeStorageError}
      />
    </main>
  );
}

export default App;
