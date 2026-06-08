import { useState } from 'react'
import QuestionCard from './QuestionCard'
import { syntaxHL } from '../utils'

export default function PartSection({ part, topicId, statuses, onCycle, bbg, bfg, search }) {
  const [open, setOpen] = useState(true)
  const [tmpl, setTmpl] = useState(false)

  const solved = part.qs.filter(q => (statuses[topicId + part.id + q.n] || 'unseen') === 'solved').length
  const visQs = search ? part.qs.filter(q => q.n.toLowerCase().includes(search.toLowerCase())) : part.qs
  if (search && visQs.length === 0) return null

  const badge = part.misc ? { background: '#232220', color: '#52504c' } : { background: bbg, color: bfg }

  return (
    <div className="part">
      <div className="part-hd" onClick={() => setOpen(o => !o)}>
        <span className="pbadge" style={badge}>{part.label}</span>
        <div className="pinfo">
          <div className="ptitle">{part.subtitle}</div>
          <div className="psub">{solved}/{part.qs.length} solved</div>
        </div>
        <span className={`pchev${open ? ' open' : ''}`}>›</span>
      </div>

      {open && (
        <div className="part-body">
          {part.note && <div className="part-note"><span className="note-i">i</span>{part.note}</div>}

          {part.template && <>
            <div className="tmpl-row" onClick={() => setTmpl(o => !o)}>
              <span className="tmpl-icon">{'{ }'}</span>
              <span>Code template</span>
              <span className={`tmpl-chev${tmpl ? ' open' : ''}`}>›</span>
            </div>
            {tmpl && <div className="tmpl-box" dangerouslySetInnerHTML={{ __html: syntaxHL(part.template) }} />}
          </>}

          <div className="q-grid">
            {visQs.map(q => {
              const sid = topicId + part.id + q.n
              return (
                <QuestionCard
                  key={q.n} q={q}
                  status={statuses[sid] || 'unseen'}
                  search={search}
                  onCycle={e => onCycle(sid, e)}
                />
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
