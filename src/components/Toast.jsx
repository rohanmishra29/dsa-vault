import { useEffect, useState } from 'react'
export default function Toast({ msg, onDone }) {
  const [out, setOut] = useState(false)
  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), 1800)
    const t2 = setTimeout(() => onDone?.(), 2100)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])
  return <div className={`toast${out ? ' out' : ''}`}>{msg}</div>
}
