import { useState, useEffect, useCallback } from 'react'
import { TOPICS } from './data/topics'
import Sidebar from './components/Sidebar'
import TopicView from './components/TopicView'
import Confetti from './components/Confetti'
import Toast from './components/Toast'
import { cycleStatus, today } from './utils'

const SK = 'dsavault_s_v1'
const LK = 'dsavault_l_v1'

export default function App() {
  const [active, setActive]     = useState(null)
  const [search, setSearch]     = useState('')
  const [confetti, setConfetti] = useState(null)
  const [toast, setToast]       = useState(null)

  const [statuses, setStatuses] = useState(() => {
    try { return JSON.parse(localStorage.getItem(SK)) || {} } catch { return {} }
  })
  const [solveLog, setSolveLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LK)) || {} } catch { return {} }
  })

  useEffect(() => { localStorage.setItem(SK, JSON.stringify(statuses)) }, [statuses])
  useEffect(() => { localStorage.setItem(LK, JSON.stringify(solveLog))  }, [solveLog])

  useEffect(() => {
    if (search && !active && TOPICS.length > 0) setActive(TOPICS[0].id)
  }, [search])

  const handleCycle = useCallback((sid, event) => {
    setStatuses(prev => {
      const next = cycleStatus(prev[sid] || 'unseen')
      if (next === 'solved') {
        const r = event?.currentTarget?.getBoundingClientRect?.()
        setConfetti({ x: r ? r.left + r.width / 2 : window.innerWidth / 2, y: r ? r.top + r.height / 2 : window.innerHeight / 2 })
        setSolveLog(lg => ({ ...lg, [sid]: today() }))
        setToast('✓ Solved!')
      } else if (next === 'attempted') {
        setToast('~ Attempted')
      } else {
        setSolveLog(lg => { const n = { ...lg }; delete n[sid]; return n })
        setToast('↩ Reset')
      }
      return { ...prev, [sid]: next }
    })
  }, [])

  const topic = TOPICS.find(t => t.id === active) || null

  return (
    <>
      <div className="app">
        <Sidebar
          active={active}
          setActive={id => { setActive(id); setSearch('') }}
          statuses={statuses}
          solveLog={solveLog}
          search={search}
          setSearch={setSearch}
        />
        <main className="main">
          <TopicView
            topic={topic}
            statuses={statuses}
            onCycle={handleCycle}
            solveLog={solveLog}
            search={search}
          />
        </main>
      </div>
      {confetti && <Confetti x={confetti.x} y={confetti.y} onDone={() => setConfetti(null)} />}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </>
  )
}
