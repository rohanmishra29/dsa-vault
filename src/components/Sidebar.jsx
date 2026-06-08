import { TOPICS } from '../data/topics'
import { topicStats, computeStreak, COLOR_MAP } from '../utils'

export default function Sidebar({ active, setActive, statuses, solveLog, search, setSearch }) {
  const streak = computeStreak(solveLog)

  return (
    <aside className="sidebar">
      <div className="s-logo">
        <div className="s-logo-row">
          <div className="s-logo-icon">⚡</div>
          <h1>DSA Vault</h1>
        </div>
        <p>pattern-first problem solving</p>
        {streak > 0 && <div className="streak">🔥 {streak} day{streak !== 1 ? 's' : ''} streak</div>}
      </div>

      <div className="s-search">
        <input
          type="text" placeholder="Search questions..."
          value={search} onChange={e => setSearch(e.target.value)}
          spellCheck={false}
        />
      </div>

      <div className="s-scroll">
        <div className="s-sec">Topics</div>
        {TOPICS.map(t => {
          const c = COLOR_MAP[t.color] || COLOR_MAP.green
          const { total, solved } = topicStats(t, statuses)
          const pct = total ? Math.round(solved / total * 100) : 0
          return (
            <div key={t.id}>
              <div className={`t-item${active === t.id ? ' active' : ''}`} onClick={() => setActive(t.id)}>
                <div className="t-dot" style={{ background: c.dot }} />
                <span className="t-label">{t.label}{t.sublabel && <span className="t-sub">{t.sublabel}</span>}</span>
                <span className="t-cnt">{solved}/{total}</span>
              </div>
              <div className="pmini"><div className="pmini-f" style={{ width: `${pct}%`, background: c.bar }} /></div>
            </div>
          )
        })}
      </div>
    </aside>
  )
}
