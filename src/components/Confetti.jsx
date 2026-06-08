import { useEffect, useRef } from 'react'
const C = ['#1D9E75','#5b9cf6','#d4952a','#D4537E','#7F77DD','#5bda9e','#f0b84a']
export default function Confetti({ x, y, onDone }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current; if (!el) return
    const ps = Array.from({ length: 22 }, (_, i) => {
      const p = document.createElement('div')
      p.className = 'cp'
      p.style.cssText = `left:${x+(Math.random()-.5)*100}px;top:${y+(Math.random()-.5)*50}px;background:${C[i%C.length]};animation-delay:${Math.random()*.18}s;animation-duration:${.65+Math.random()*.5}s;width:${4+Math.random()*5}px;height:${4+Math.random()*5}px;`
      el.appendChild(p); return p
    })
    const t = setTimeout(() => onDone?.(), 1200)
    return () => { clearTimeout(t); ps.forEach(p => p.remove()) }
  }, [])
  return <div ref={ref} className="cw" />
}
