import { useState } from "react";
import HomePage from "./components/HomePage.jsx";
import PhaseTabs from "./components/PhaseTabs.jsx";
import ReadingView from "./components/ReadingView.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import WritingCard from "./components/WritingCard.jsx";
import WritingSheet from "./components/WritingSheet.jsx";
import { initialWritings, phases } from "./data/writings.js";

function App() {
  const [activePhase, setActivePhase] = useState("Nigredo");
  const [writings, setWritings] = useState(initialWritings);
  const [selectedWriting, setSelectedWriting] = useState(null);
  const [view, setView] = useState("home");
  const [returnView, setReturnView] = useState("home");

  const visibleWritings = writings.filter(
    (writing) => writing.fase === activePhase,
  );

  function openFeed(phase = activePhase) {
    setActivePhase(phase);
    setView("feed");
  }

  function openWriting() {
    setReturnView(view === "home" ? "home" : "feed");
    setView("writing");
  }

  function openReading(writing) {
    setReturnView(view === "home" ? "home" : "feed");
    setSelectedWriting(writing);
    setView("reading");
  }

  function publishWriting(writing) {
    setWritings((currentWritings) => [writing, ...currentWritings]);
    setActivePhase(writing.fase);
    setView("feed");
  }

  function goHome() {
    setSelectedWriting(null);
    setView("home");
  }

  return (
    <main
      className="app-shell min-h-screen transition-colors duration-300"
      data-home={view === "home"}
      data-phase={activePhase}
    >
      <SiteHeader onExplore={() => openFeed()} onHome={goHome} />

      {view === "home" && (
        <HomePage
          activePhase={activePhase}
          onExplore={openFeed}
          onPhaseChange={setActivePhase}
          onRead={openReading}
          onWrite={openWriting}
          writings={writings}
        />
      )}

      {view === "reading" && selectedWriting && (
        <ReadingView
          writing={selectedWriting}
          phase={phases[selectedWriting.fase]}
          onBack={() => setView(returnView)}
        />
      )}

      {view === "writing" && (
        <WritingSheet
          activePhase={activePhase}
          onBack={() => setView(returnView)}
          onPhaseChange={setActivePhase}
          onPublish={publishWriting}
        />
      )}

      {view === "feed" && (
        <div className="mx-auto min-h-screen max-w-md px-5 pb-28">
          <PhaseTabs activePhase={activePhase} onChange={setActivePhase} />

          <section className="phase-intro mb-8 mt-6 rounded-2xl border px-5 py-5">
            <p className="mb-3 font-ui text-[10px] uppercase tracking-[0.2em] opacity-60">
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
              <h1 className="mt-1 font-display text-xl">{activePhase}</h1>
            </div>
            <span className="font-ui text-xs opacity-50">
              {visibleWritings.length}{" "}
              {visibleWritings.length === 1 ? "voce" : "voci"}
            </span>
          </div>

          <section
            aria-label={`Scritti della fase ${activePhase}`}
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
          </section>

          {visibleWritings.length === 0 && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-center">
              <p className="font-literary text-sm opacity-70">
                Questo spazio attende le tue parole.
              </p>
            </div>
          )}

          <button
            className="write-button fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full px-6 py-3.5 font-ui text-sm font-medium shadow-lg transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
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
    </main>
  );
}

export default App;
