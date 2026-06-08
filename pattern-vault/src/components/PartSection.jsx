import { useState } from "react";
import QuestionCard from "./QuestionCard";
import { syntaxHL, cycleStatus } from "../utils";

export default function PartSection({ part, topicId, statuses, onCycle, badgeBg, badgeFg, searchQuery }) {
  const [open, setOpen] = useState(true);
  const [tmplOpen, setTmplOpen] = useState(false);

  const solved = part.qs.filter(q => (statuses[topicId + part.id + q.n] || "unseen") === "solved").length;

  const visibleQs = searchQuery
    ? part.qs.filter(q => q.n.toLowerCase().includes(searchQuery.toLowerCase()))
    : part.qs;

  if (searchQuery && visibleQs.length === 0) return null;

  const badge = part.misc
    ? { background: "var(--bg3)", color: "var(--text3)" }
    : { background: badgeBg, color: badgeFg };

  return (
    <div className="part-sec">
      <div className="part-hd" onClick={() => setOpen(o => !o)}>
        <span className="p-badge" style={badge}>{part.label}</span>
        <div className="p-info">
          <div className="p-title">{part.subtitle}</div>
          <div className="p-sub">{solved}/{part.qs.length} solved</div>
        </div>
        <span className={`p-chev${open ? " open" : ""}`}>›</span>
      </div>

      {open && (
        <div className="part-body">
          {part.note && (
            <div className="part-note"><span className="note-i">i</span>{part.note}</div>
          )}

          {part.template && (
            <>
              <div className="tmpl-toggle" onClick={() => setTmplOpen(o => !o)}>
                <span className="tmpl-icon">{"{ }"}</span>
                <span>Code template</span>
                <span className={`tmpl-chev${tmplOpen ? " open" : ""}`}>›</span>
              </div>
              {tmplOpen && (
                <div className="tmpl-box" dangerouslySetInnerHTML={{ __html: syntaxHL(part.template) }} />
              )}
            </>
          )}

          <div className="q-grid">
            {visibleQs.map(q => {
              const sid = topicId + part.id + q.n;
              return (
                <QuestionCard
                  key={q.n} q={q}
                  status={statuses[sid] || "unseen"}
                  searchQuery={searchQuery}
                  onCycle={e => onCycle(sid, e)}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
