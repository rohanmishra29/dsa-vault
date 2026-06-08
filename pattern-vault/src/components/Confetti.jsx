import { useEffect, useRef } from "react";
const COLS = ["#1D9E75","#5b9cf6","#d4952a","#D4537E","#7F77DD","#5bda9e","#f0b84a"];
export default function Confetti({ x, y, onDone }) {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const pieces = Array.from({ length: 22 }, (_, i) => {
      const el = document.createElement("div");
      el.className = "cp";
      el.style.cssText = `left:${x+(Math.random()-.5)*100}px;top:${y+(Math.random()-.5)*50}px;background:${COLS[i%COLS.length]};animation-delay:${Math.random()*.18}s;animation-duration:${.65+Math.random()*.5}s;transform:rotate(${Math.random()*360}deg);width:${4+Math.random()*5}px;height:${4+Math.random()*5}px;`;
      c.appendChild(el); return el;
    });
    const t = setTimeout(() => onDone?.(), 1200);
    return () => { clearTimeout(t); pieces.forEach(p => p.remove()); };
  }, []);
  return <div ref={ref} className="confetti-wrap" />;
}
