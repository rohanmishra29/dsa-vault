import PartSection from "./PartSection";
import { topicStats, solvedToday, COLOR_MAP } from "../utils";
import { TOPICS } from "../data/topics";

const DAILY_GOAL = 5;

export default function TopicView({ topic, statuses, onCycle, solveLog, searchQuery }) {
  const todayCount = solvedToday(solveLog);
  const dailyPct = Math.min(100, Math.round(todayCount / DAILY_GOAL * 100));
  const goalHit = todayCount >= DAILY_GOAL;

  // overall stats for home screen
  const overall = TOPICS ? TOPICS.reduce((acc, t) => {
    const s = topicStats(t, statuses);
    return { total: acc.total + s.total, solved: acc.solved + s.solved };
  }, { total: 0, solved: 0 }) : { total: 0, solved: 0 };

  const DailyBar = () => (
    <div className="daily-bar">
      <span className="daily-lbl">today</span>
      <div className="daily-track">
        <div className="daily-fill" style={{ width: `${dailyPct}%` }} />
      </div>
      {goalHit
        ? <span className="daily-goal">🎯 goal hit!</span>
        : <span className="daily-cnt">{todayCount} / {DAILY_GOAL}</span>
      }
    </div>
  );

  if (!topic) {
    return (
      <div style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
        <DailyBar />
        <div className="home-screen">
          <div className="home-icon">⚡</div>
          <h3>DSA Vault</h3>
          <p>Problems grouped by the core idea behind them. Pick a topic to start.</p>
          <div className="home-stats">
            <div>
              <div className="home-stat-n">{overall.solved}</div>
              <div className="home-stat-l">solved</div>
            </div>
            <div>
              <div className="home-stat-n">{overall.total}</div>
              <div className="home-stat-l">total</div>
            </div>
            <div>
              <div className="home-stat-n">{overall.total ? Math.round(overall.solved/overall.total*100) : 0}%</div>
              <div className="home-stat-l">done</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const c = COLOR_MAP[topic.color] || COLOR_MAP.green;
  const { total, solved, att } = topicStats(topic, statuses);
  const pct = total ? Math.round(solved / total * 100) : 0;
  const miscCount = topic.parts.filter(p => p.misc).length;
  const patternCount = topic.parts.length - miscCount;

  const matchCount = searchQuery
    ? topic.parts.reduce((acc, p) =>
        acc + p.qs.filter(q => q.n.toLowerCase().includes(searchQuery.toLowerCase())).length, 0)
    : null;

  return (
    <div className="topic-view" key={topic.id}>
      <DailyBar />

      {/* stats */}
      <div className="sbar">
        <div className="sbar-stat"><div className="sbar-n">{total}</div><div className="sbar-l">total</div></div>
        <div className="sdiv" />
        <div className="sbar-stat"><div className="sbar-n" style={{color:"var(--green2)"}}>{solved}</div><div className="sbar-l">solved</div></div>
        <div className="sbar-stat"><div className="sbar-n" style={{color:"var(--amber2)"}}>{att}</div><div className="sbar-l">attempted</div></div>
        <div className="sbar-stat"><div className="sbar-n">{total-solved-att}</div><div className="sbar-l">unseen</div></div>
        <div className="sdiv" />
        <div className="pbar-w">
          <div className="pbar"><div className="pbar-f" style={{width:`${pct}%`, background:c.bar}} /></div>
          <span className="pbar-p">{pct}%</span>
        </div>
      </div>

      {/* topbar */}
      <div className="topbar">
        <h2 className="topbar-title">
          {topic.label}
          {topic.sublabel && <span className="topbar-sub">{topic.sublabel}</span>}
        </h2>
        <span className="tag" style={{background:c.badge, color:c.bt}}>
          {patternCount} pattern{patternCount!==1?"s":""}
          {miscCount>0 && " · misc"} · {total} qs
        </span>
      </div>

      {/* content */}
      <div className="content">
        {!searchQuery && <div className="insight">💡 {topic.insight}</div>}
        {searchQuery && matchCount !== null && (
          <div className="search-note">
            {matchCount === 0
              ? `No questions match "${searchQuery}"`
              : `${matchCount} question${matchCount!==1?"s":""} match "${searchQuery}"`}
          </div>
        )}
        {topic.parts.map(part => (
          <PartSection
            key={part.id} part={part} topicId={topic.id}
            statuses={statuses} onCycle={onCycle}
            badgeBg={c.badge} badgeFg={c.bt}
            searchQuery={searchQuery}
          />
        ))}
      </div>
    </div>
  );
}
