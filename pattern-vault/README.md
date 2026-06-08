# DSA Vault ⚡

> Pattern-first DSA practice. Learn the idea behind a group of problems — then solve any variant.

Instead of memorising solutions one by one, DSA Vault groups problems by their underlying algorithmic idea. When you encounter a new problem, you already know the template.

## What's inside

| Topic | Questions |
|-------|-----------|
| Arrays Easy | 14 |
| Arrays Medium | 14 |
| Arrays Hard | 8 |
| Binary Search 1D | 16 |
| Binary Search 2D | 4 |
| Strings Basic | 6 |
| Strings Medium | 10 |
| Linked List Basic | 11 |
| Linked List Hard | 6 |
| Recursion & Backtracking | 16 |
| Bit Manipulation | 9 |
| Stack & Queue | 17 |
| Sliding Window & Two Pointers | 11 |
| Heaps | 9 |
| Greedy | 12 |
| Binary Trees Traversals | 14 |
| Binary Trees Medium/Hard | 16 |
| BST | 15 |
| Graphs BFS & DFS | 16 |
| Graphs Topo & Shortest Path | 23 |
| DP 1D | 6 |
| DP 2D & Grids | 14 |
| DP Knapsack | 11 |
| DP Subsequences | 7 |
| DP Stocks | 6 |
| Tries | 6 |

## Features
- Problems grouped by pattern with a core insight for each topic
- Expandable C++ code templates per part
- Click to cycle: `unseen → attempted → solved`
- 🔥 Streak tracking + daily goal (5 problems/day)
- Search across all questions with live highlight
- Dark theme, smooth animations, confetti on solve
- Progress saves in localStorage

## Getting started

```bash
git clone https://github.com/rohanmishra29/dsa-vault
cd dsa-vault
npm install
npm run dev
```

## Adding a new topic

Open `src/data/topics.js` and append to the `TOPICS` array following the same shape. That's the only file you need to touch to add content.

## Project structure

```
dsa-vault/
├── src/
│   ├── App.jsx                 # root, state, localStorage
│   ├── index.css               # all styles (dark theme)
│   ├── utils.js                # helpers + COLOR_MAP
│   ├── data/topics.js          # ← ALL content lives here
│   └── components/
│       ├── Sidebar.jsx
│       ├── TopicView.jsx
│       ├── PartSection.jsx
│       ├── QuestionCard.jsx
│       ├── Confetti.jsx
│       └── Toast.jsx
└── vite.config.js
```

## License
MIT
