export function topicStats(topic, statuses) {
  let total = 0, solved = 0, att = 0;
  topic.parts.forEach(p => p.qs.forEach(q => {
    const s = statuses[topic.id + p.id + q.n] || "unseen";
    total++;
    if (s === "solved") solved++;
    else if (s === "attempted") att++;
  }));
  return { total, solved, att };
}

export function cycleStatus(s) {
  return s === "unseen" ? "attempted" : s === "attempted" ? "solved" : "unseen";
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function solvedToday(solveLog) {
  const t = today();
  return Object.values(solveLog).filter(d => d === t).length;
}

export function computeStreak(solveLog) {
  const days = new Set(Object.values(solveLog));
  let streak = 0;
  const d = new Date();
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (days.has(key)) { streak++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return streak;
}

export function highlightMatch(str, query) {
  if (!query) return [{ text: str, hi: false }];
  const idx = str.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return [{ text: str, hi: false }];
  return [
    { text: str.slice(0, idx), hi: false },
    { text: str.slice(idx, idx + query.length), hi: true },
    { text: str.slice(idx + query.length), hi: false },
  ];
}

export function syntaxHL(code) {
  const KW = ["int","bool","void","return","while","for","if","else","auto",
              "long","vector","pair","stack","string","struct","new","true",
              "false","nullptr","using","namespace","iota"];
  let o = code.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  o = o.replace(/(\/\/[^\n]*)/g, '<span class="cm">$1</span>');
  o = o.replace(/(".*?")/g, '<span class="st">$1</span>');
  o = o.replace(/\b(\d+)\b(?![^<]*<\/span>)/g, '<span class="nm">$1</span>');
  KW.forEach(k => { o = o.replace(new RegExp(`\\b(${k})\\b(?![^<]*<\\/span>)`,"g"), '<span class="kw">$1</span>'); });
  return o;
}

export const COLOR_MAP = {
  green:  { dot:"#1D9E75", bar:"#1D9E75",  badge:"rgba(29,158,117,.18)",  bt:"#5bda9e" },
  blue:   { dot:"#5b9cf6", bar:"#5b9cf6",  badge:"rgba(91,156,246,.15)",  bt:"#8bbfff" },
  orange: { dot:"#d4952a", bar:"#d4952a",  badge:"rgba(212,149,42,.15)",  bt:"#f0b84a" },
  purple: { dot:"#7F77DD", bar:"#7F77DD",  badge:"rgba(127,119,221,.15)", bt:"#a9a3f5" },
  coral:  { dot:"#D85A30", bar:"#D85A30",  badge:"rgba(216,90,48,.15)",   bt:"#f08060" },
  amber:  { dot:"#d4952a", bar:"#d4952a",  badge:"rgba(186,117,23,.15)",  bt:"#d4952a" },
  pink:   { dot:"#D4537E", bar:"#D4537E",  badge:"rgba(212,83,126,.15)",  bt:"#f07aaa" },
  teal:   { dot:"#2aa893", bar:"#2aa893",  badge:"rgba(42,168,147,.15)",  bt:"#5bccb8" },
};
