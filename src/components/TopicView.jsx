import { TOPICS } from '../data/topics'
import { topicStats, solvedToday, computeStreak, COLOR_MAP } from '../utils'
import PartSection from './PartSection'

const GOAL = 5

export default function TopicView({ topic, statuses, onCycle, solveLog, search }) {
  const todayCnt = solvedToday(solveLog)
  const pct = Math.min(100, Math.round(todayCnt / GOAL * 100))
  const goalHit = todayCnt >= GOAL

  const overall = TOPICS.reduce((a, t) => {
    const s = topicStats(t, statuses)
    return { total: a.total + s.total, solved: a.solved + s.solved }
  }, { total: 0, solved: 0 })

  const Daily = () => (
    <div className="daily">
      <span className="daily-lbl">today</span>
      <div className="daily-track"><div className="daily-fill" style={{ width: `${pct}%` }} /></div>
      {goalHit
        ? <span className="daily-goal">🎯 goal hit!</span>
        : <span className="daily-cnt">{todayCnt} / {GOAL}</span>}
    </div>
  )

  if (!topic) return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <Daily />
      <div className="home">
        <div className="home-icon">⚡</div>
        <h3>DSA Vault</h3>
        <p>Problems grouped by their core algorithmic idea. Pick a topic from the sidebar to begin.</p>
        <div className="home-stats">
          <div><div className="hs-n">{overall.solved}</div><div className="hs-l">solved</div></div>
          <div><div className="hs-n">{overall.total}</div><div className="hs-l">total</div></div>
          <div><div className="hs-n">{overall.total ? Math.round(overall.solved / overall.total * 100) : 0}%</div><div className="hs-l">done</div></div>
        </div>
      </div>
    </div>
  )

  const c = COLOR_MAP[topic.color] || COLOR_MAP.green
  const { total, solved, att } = topicStats(topic, statuses)
  const topicPct = total ? Math.round(solved / total * 100) : 0
  const misc = topic.parts.filter(p => p.misc).length
  const patterns = topic.parts.length - misc

  const matchCnt = search
    ? topic.parts.reduce((a, p) => a + p.qs.filter(q => q.n.toLowerCase().includes(search.toLowerCase())).length, 0)
    : null

  return (
    <div className="topic-view" key={topic.id}>
      <Daily />

      <div className="sbar">
        <div><div className="sn">{total}</div><div className="sl">total</div></div>
        <div className="sdiv" />
        <div><div className="sn" style={{ color: '#5bda9e' }}>{solved}</div><div className="sl">solved</div></div>
        <div><div className="sn" style={{ color: '#f0b84a' }}>{att}</div><div className="sl">attempted</div></div>
        <div><div className="sn">{total - solved - att}</div><div className="sl">unseen</div></div>
        <div className="sdiv" />
        <div className="pbar-w">
          <div className="pbar"><div className="pbar-f" style={{ width: `${topicPct}%`, background: c.bar }} /></div>
          <span className="pbar-p">{topicPct}%</span>
        </div>
        {solved >= 5 && (
          <a
          
            href={`https://proof-of-skill-app.vercel.app/?topic=${encodeURIComponent(topic.label)}&streak=${computeStreak(solveLog)}&solved=${solved}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mint-skill-btn"
          >
            🏆 Mint Proof of Skill
          </a>
        )}
      </div>

      <div className="topbar">
        <h2 className="topbar-title">{topic.label}{topic.sublabel && <span className="topbar-sub">{topic.sublabel}</span>}</h2>
        <span className="tag" style={{ background: c.badge, color: c.bt }}>
          {patterns} pattern{patterns !== 1 ? 's' : ''}{misc > 0 ? ' · misc' : ''} · {total} qs
        </span>
      </div>

      <div className="content">
        {!search && <div className="insight">💡 {topic.insight}</div>}
        {search && matchCnt !== null && (
          <div className="search-note">
            {matchCnt === 0 ? `No results for "${search}"` : `${matchCnt} question${matchCnt !== 1 ? 's' : ''} match "${search}"`}
          </div>
        )}
        {topic.parts.map(part => (
          <PartSection
            key={part.id} part={part} topicId={topic.id}
            statuses={statuses} onCycle={onCycle}
            bbg={c.badge} bfg={c.bt} search={search}
          />
        ))}
      </div>
    </div>
  )
}
