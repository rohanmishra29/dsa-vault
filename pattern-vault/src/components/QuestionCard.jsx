import { useState, useEffect } from "react";
import { highlightMatch, cycleStatus } from "../utils";

export default function QuestionCard({ q, status, onCycle, searchQuery }) {
  const [anim, setAnim] = useState("");
  const next = cycleStatus(status);

  const handleClick = (e) => {
    onCycle(e);
    setAnim(next === "solved" ? "burst" : next === "attempted" ? "flash" : "");
  };

  useEffect(() => {
    if (!anim) return;
    const t = setTimeout(() => setAnim(""), 450);
    return () => clearTimeout(t);
  }, [anim]);

  const parts = highlightMatch(q.n, searchQuery);

  return (
    <div className={`q-card q-card--${status}${anim ? ` q-card--${anim}` : ""}`} onClick={handleClick}>
      <div className="q-name">
        {parts.map((p, i) => p.hi ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>)}
      </div>
      <div className="q-meta">
        <span className={`diff diff--${q.d}`}>{q.d}</span>
        <span className="diff diff--src">{q.src}</span>
        <span className={`spill spill--${status}`}>{status}</span>
      </div>
      {q.trick && <div className="q-trick"><span className="trick-lbl">trick</span>{q.trick}</div>}
    </div>
  );
}
