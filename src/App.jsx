import { useState } from "react";
import { BookOpen, Feather, Sparkles } from "lucide-react";
import PhaseTabs from "./components/PhaseTabs.jsx";
import ReadingView from "./components/ReadingView.jsx";
import WritingCard from "./components/WritingCard.jsx";
import WritingSheet from "./components/WritingSheet.jsx";
import { initialWritings, phases } from "./data/writings.js";

function App() {
  const [activePhase, setActivePhase] = useState("Nigredo");
  const [writings, setWritings] = useState(initialWritings);
  const [selectedWriting, setSelectedWriting] = useState(null);
  const [isWriting, setIsWriting] = useState(false);

  const phase = phases[activePhase];
  const visibleWritings = writings.filter(
    (writing) => writing.fase === activePhase,
  );

  function publishWriting(writing) {
    setWritings((currentWritings) => [writing, ...currentWritings]);
    setActivePhase(writing.fase);
    setIsWriting(false);
  }

  return (
    <main className="app-shell min-h-screen transition-colors duration-300" data-phase={activePhase}>
      {selectedWriting ? (
        <ReadingView
          writing={selectedWriting}
          phase={phases[selectedWriting.fase]}
          onBack={() => setSelectedWriting(null)}
        />
      ) : isWriting ? (
        <WritingSheet
          activePhase={activePhase}
          onBack={() => setIsWriting(false)}
          onPhaseChange={setActivePhase}
          onPublish={publishWriting}
        />
      ) : (
        <div className="mx-auto min-h-screen max-w-md px-5 pb-28">
          <header className="pb-7 pt-10 text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-[var(--accent)]">
              <span className="h-px w-8 bg-current opacity-50" />
              <Sparkles aria-hidden="true" size={14} strokeWidth={1.5} />
              <span className="h-px w-8 bg-current opacity-50" />
            </div>
            <h1 className="font-display text-3xl tracking-[0.2em]">HYSTERA</h1>
            <p className="mt-2 font-ui text-[10px] uppercase tracking-[0.24em] opacity-55">
              Scrittura alchemica
            </p>
          </header>

          <PhaseTabs activePhase={activePhase} onChange={setActivePhase} />

          <section className="phase-intro mb-8 mt-6 rounded-2xl border px-5 py-5">
            <div className="mb-3 flex items-center gap-2">
              <Feather aria-hidden="true" className="text-[var(--accent)]" size={15} strokeWidth={1.6} />
              <p className="font-ui text-[10px] uppercase tracking-[0.2em] opacity-60">
                Invito alla scrittura
              </p>
            </div>
            <p className="font-literary text-[15px] leading-7 text-[var(--text)]">
              {phase.prompt}
            </p>
          </section>

          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="font-ui text-[10px] uppercase tracking-[0.2em] opacity-50">
                Il quaderno
              </p>
              <h2 className="mt-1 font-display text-xl">{activePhase}</h2>
            </div>
            <span className="font-ui text-xs opacity-50">
              {visibleWritings.length} {visibleWritings.length === 1 ? "voce" : "voci"}
            </span>
          </div>

          <section aria-label={`Scritti della fase ${activePhase}`} className="space-y-3">
            {visibleWritings.map((writing, index) => (
              <WritingCard
                key={writing.id}
                writing={writing}
                index={index}
                onClick={() => setSelectedWriting(writing)}
              />
            ))}
          </section>

          {visibleWritings.length === 0 && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-center">
              <BookOpen className="mx-auto mb-3 text-[var(--accent)]" size={20} strokeWidth={1.5} />
              <p className="font-literary text-sm opacity-70">
                Questo spazio attende le tue parole.
              </p>
            </div>
          )}

          <button
            className="write-button fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full px-6 py-3.5 font-ui text-sm font-medium shadow-lg transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            onClick={() => setIsWriting(true)}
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
