import { useState, useEffect, useCallback } from "react";
import { TOPICS } from "./data/topics";
import Sidebar from "./components/Sidebar";
import TopicView from "./components/TopicView";
import Confetti from "./components/Confetti";
import Toast from "./components/Toast";
import { cycleStatus, today } from "./utils";

const SK = "dsavault_statuses_v1";
const LK = "dsavault_solvelog_v1";

export default function App() {
  const [activeTopic, setActiveTopic]   = useState(null);
  const [searchQuery, setSearchQuery]   = useState("");
  const [confetti, setConfetti]         = useState(null);
  const [toast, setToast]               = useState(null);

  const [statuses, setStatuses] = useState(() => {
    try { return JSON.parse(localStorage.getItem(SK)) || {}; } catch { return {}; }
  });
  const [solveLog, setSolveLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LK)) || {}; } catch { return {}; }
  });

  useEffect(() => { localStorage.setItem(SK, JSON.stringify(statuses)); }, [statuses]);
  useEffect(() => { localStorage.setItem(LK, JSON.stringify(solveLog));  }, [solveLog]);

  // auto-select first topic when searching
  useEffect(() => {
    if (searchQuery && !activeTopic && TOPICS.length > 0) setActiveTopic(TOPICS[0].id);
  }, [searchQuery]);

  const handleCycle = useCallback((sid, event) => {
    setStatuses(prev => {
      const next = cycleStatus(prev[sid] || "unseen");
      if (next === "solved") {
        const rect = event?.currentTarget?.getBoundingClientRect?.();
        setConfetti({
          x: rect ? rect.left + rect.width/2 : window.innerWidth/2,
          y: rect ? rect.top + rect.height/2 : window.innerHeight/2
        });
        setSolveLog(lg => ({ ...lg, [sid]: today() }));
        setToast("✓ Solved!");
      } else if (next === "attempted") {
        setToast("~ Attempted");
      } else {
        setSolveLog(lg => { const n={...lg}; delete n[sid]; return n; });
        setToast("↩ Reset");
      }
      return { ...prev, [sid]: next };
    });
  }, []);

  return (
    <>
      <div className="app">
        <Sidebar
          activeTopic={activeTopic}
          setActiveTopic={id => { setActiveTopic(id); setSearchQuery(""); }}
          statuses={statuses}
          solveLog={solveLog}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <main className="main">
          <TopicView
            topic={TOPICS.find(t => t.id === activeTopic) || null}
            statuses={statuses}
            onCycle={handleCycle}
            solveLog={solveLog}
            searchQuery={searchQuery}
          />
        </main>
      </div>
      {confetti && <Confetti x={confetti.x} y={confetti.y} onDone={() => setConfetti(null)} />}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
