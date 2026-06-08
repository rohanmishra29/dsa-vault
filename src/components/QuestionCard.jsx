import { useState, useEffect } from 'react'
import { highlight, cycleStatus } from '../utils'

export default function QuestionCard({ q, status, onCycle, search }) {
  const [anim, setAnim] = useState('')
  const next = cycleStatus(status)

  const click = (e) => {
    onCycle(e)
    setAnim(next === 'solved' ? 'burst' : next === 'attempted' ? 'flash' : '')
  }

  useEffect(() => {
    if (!anim) return
    const t = setTimeout(() => setAnim(''), 450)
    return () => clearTimeout(t)
  }, [anim])

  const parts = highlight(q.n, search)
  const diffCls = q.d === 'easy' ? 'de' : q.d === 'medium' ? 'dm' : 'dh'
  const spillCls = status === 'solved' ? 'ss' : status === 'attempted' ? 'sa' : 'su'

  return (
    <div className={`qcard ${status}${anim ? ' ' + anim : ''}`} onClick={click}>
      <div className="qname">
        {parts.map((p, i) => p.hi ? <mark key={i}>{p.t}</mark> : <span key={i}>{p.t}</span>)}
      </div>
      <div className="qmeta">
        <span className={`diff ${diffCls}`}>{q.d}</span>
        <span className="diff ds">{q.src}</span>
        <span className={`spill ${spillCls}`}>{status}</span>
      </div>
      {q.trick && <div className="qtrick"><span className="tl">trick</span>{q.trick}</div>}
    </div>
  )
}
