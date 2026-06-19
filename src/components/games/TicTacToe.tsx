import { useState } from "react";
import { PURPLE, LILAC, LAV, INK } from "../../lib/theme";

type Cell = "X" | "O" | null;
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function winner(b: Cell[]): { who: Cell; line: number[] } | null {
  for (const l of LINES) {
    const [a, c, d] = l;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { who: b[a], line: l };
  }
  return null;
}

function aiMove(b: Cell[]): number {
  // win if possible, else block, else center, else random
  const empty = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  for (const p of ["O", "X"] as Cell[]) {
    for (const i of empty) {
      const t = b.slice(); t[i] = p;
      if (winner(t)?.who === p) return i;
    }
  }
  if (b[4] === null) return 4;
  const corners = [0, 2, 6, 8].filter((i) => b[i] === null);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
  return empty[Math.floor(Math.random() * empty.length)];
}

export function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [busy, setBusy] = useState(false);
  const [score, setScore] = useState({ w: 0, l: 0, d: 0 });

  const win = winner(board);
  const full = board.every((c) => c !== null);
  const over = !!win || full;
  const status = win ? (win.who === "X" ? "You win! 🎉" : "AI wins 🤖") : full ? "Draw 🤝" : "Your turn (X)";

  function reset() { setBoard(Array(9).fill(null)); setBusy(false); }

  function play(i: number) {
    if (board[i] || over || busy) return;
    const nb = board.slice(); nb[i] = "X";
    const w1 = winner(nb);
    setBoard(nb);
    if (w1) { setScore((s) => ({ ...s, w: s.w + 1 })); return; }
    if (nb.every((c) => c !== null)) { setScore((s) => ({ ...s, d: s.d + 1 })); return; }
    setBusy(true);
    setTimeout(() => {
      const ai = aiMove(nb);
      const nb2 = nb.slice(); nb2[ai] = "O";
      setBoard(nb2); setBusy(false);
      const w2 = winner(nb2);
      if (w2) setScore((s) => ({ ...s, l: s.l + 1 }));
      else if (nb2.every((c) => c !== null)) setScore((s) => ({ ...s, d: s.d + 1 }));
    }, 380);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ display: "flex", gap: 22, fontSize: 14, color: LAV }}>
        <span>Wins <b style={{ color: "#22c55e" }}>{score.w}</b></span>
        <span>Losses <b style={{ color: "#ff4d8d" }}>{score.l}</b></span>
        <span>Draws <b style={{ color: LILAC }}>{score.d}</b></span>
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, color: INK }}>{status}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 92px)", gridTemplateRows: "repeat(3, 92px)", gap: 8 }}>
        {board.map((c, i) => {
          const inWin = win?.line.includes(i);
          return (
            <button key={i} onClick={() => play(i)} disabled={!!c || over || busy}
              style={{
                width: 92, height: 92, borderRadius: 16, cursor: c || over ? "default" : "pointer",
                border: `2px solid ${inWin ? "#22c55e" : PURPLE + "66"}`,
                background: inWin ? "rgba(34,197,94,0.18)" : INK,
                color: c === "X" ? LILAC : "#ff8ad4", fontSize: 44, fontWeight: 900,
                display: "grid", placeItems: "center", transition: "all .15s",
              }}>
              {c}
            </button>
          );
        })}
      </div>
      <button onClick={reset}
        style={{ background: `linear-gradient(135deg, ${LILAC}, ${PURPLE})`, color: "#fff", border: "none", padding: "11px 26px", borderRadius: 999, fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
        {over ? "Play again" : "Reset board"}
      </button>
    </div>
  );
}
