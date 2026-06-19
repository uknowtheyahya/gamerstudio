import { useCallback, useEffect, useRef, useState } from "react";
import { PURPLE, LILAC, LAV, SURFACE, INK } from "../../lib/theme";
import { btnStyle } from "./SnakeGame";

type Grid = number[][];
const SIZE = 4;

const empty = (): Grid => Array.from({ length: SIZE }, () => Array(SIZE).fill(0));

function addTile(g: Grid): Grid {
  const cells: [number, number][] = [];
  g.forEach((row, r) => row.forEach((v, c) => { if (v === 0) cells.push([r, c]); }));
  if (!cells.length) return g;
  const [r, c] = cells[Math.floor(Math.random() * cells.length)];
  const ng = g.map((row) => [...row]);
  ng[r][c] = Math.random() < 0.9 ? 2 : 4;
  return ng;
}

function init(): Grid { return addTile(addTile(empty())); }

function slide(row: number[]): { row: number[]; gained: number } {
  let arr = row.filter((v) => v !== 0);
  let gained = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] === arr[i + 1]) { arr[i] *= 2; gained += arr[i]; arr[i + 1] = 0; i++; }
  }
  arr = arr.filter((v) => v !== 0);
  while (arr.length < SIZE) arr.push(0);
  return { row: arr, gained };
}

function rotate(g: Grid): Grid {
  const ng = empty();
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) ng[c][SIZE - 1 - r] = g[r][c];
  return ng;
}

function move(g: Grid, dir: "left" | "right" | "up" | "down"): { grid: Grid; gained: number; moved: boolean } {
  let rot = 0;
  if (dir === "up") rot = 3;
  if (dir === "right") rot = 2;
  if (dir === "down") rot = 1;
  let work = g;
  for (let i = 0; i < rot; i++) work = rotate(work);
  let gained = 0;
  const next = work.map((row) => { const s = slide(row); gained += s.gained; return s.row; });
  let result = next;
  for (let i = 0; i < (4 - rot) % 4; i++) result = rotate(result);
  const moved = JSON.stringify(result) !== JSON.stringify(g);
  return { grid: result, gained, moved };
}

const TILE_COLORS: Record<number, string> = {
  2: "#23243a", 4: "#2e2f55", 8: "#3d3a86", 16: "#4d44b8",
  32: "#5b4de0", 64: "#6C4DFF", 128: "#8366ff", 256: "#9a83ff",
  512: "#b0a0ff", 1024: "#c9beff", 2048: "#e4dcff",
};

export function Game2048() {
  const [grid, setGrid] = useState<Grid>(init);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [over, setOver] = useState(false);
  const [won, setWon] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") setBest(Number(localStorage.getItem("gs_2048_best") || 0));
  }, []);

  const canMove = (g: Grid) =>
    (["left", "right", "up", "down"] as const).some((d) => move(g, d).moved);

  const doMove = useCallback((dir: "left" | "right" | "up" | "down") => {
    setGrid((g) => {
      if (over) return g;
      const { grid: ng, gained, moved } = move(g, dir);
      if (!moved) return g;
      const withTile = addTile(ng);
      if (gained > 0) {
        setScore((s) => {
          const ns = s + gained;
          setBest((b) => {
            const nb = Math.max(b, ns);
            if (typeof window !== "undefined") localStorage.setItem("gs_2048_best", String(nb));
            return nb;
          });
          return ns;
        });
      }
      if (!won && withTile.some((row) => row.includes(2048))) setWon(true);
      if (!canMove(withTile)) setOver(true);
      return withTile;
    });
  }, [over, won]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, "left" | "right" | "up" | "down"> = {
        ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
        a: "left", d: "right", w: "up", s: "down",
      };
      const dir = map[e.key];
      if (dir) { e.preventDefault(); doMove(dir); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [doMove]);

  const reset = () => { setGrid(init()); setScore(0); setOver(false); setWon(false); };

  const onTouchStart = (e: React.TouchEvent) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) doMove(dx > 0 ? "right" : "left");
    else doMove(dy > 0 ? "down" : "up");
    touch.current = null;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ display: "flex", gap: 14 }}>
        <Stat label="Score" value={score} />
        <Stat label="Best" value={best} />
      </div>

      <div
        style={{ position: "relative", background: INK, padding: 12, borderRadius: 16, border: `1px solid ${PURPLE}55`, boxShadow: `0 12px 40px ${PURPLE}44`, touchAction: "none" }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${SIZE}, 1fr)`, gap: 10, width: "min(82vw, 360px)" }}>
          {grid.flat().map((v, i) => (
            <div
              key={i}
              style={{
                aspectRatio: "1 / 1",
                borderRadius: 10,
                display: "grid",
                placeItems: "center",
                background: v === 0 ? "rgba(108,77,255,0.10)" : TILE_COLORS[v] || "#e4dcff",
                color: v === 0 ? "transparent" : v > 256 ? INK : "#fff",
                fontWeight: 900,
                fontSize: v >= 1024 ? 22 : v >= 128 ? 26 : 30,
                transition: "background .12s",
              }}
            >
              {v !== 0 ? v : ""}
            </div>
          ))}
        </div>

        {(over || won) && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(28,4,39,0.85)", backdropFilter: "blur(4px)", borderRadius: 16, display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
            <div>
              <h3 style={{ margin: "0 0 8px", fontSize: 26, fontWeight: 900, color: "#fff" }}>{won ? "You hit 2048! 🎉" : "Game Over"}</h3>
              <p style={{ margin: "0 0 20px", opacity: 0.8 }}>Score: {score}</p>
              <button onClick={reset} style={btnStyle}>{won ? "Play Again" : "Try Again"}</button>
            </div>
          </div>
        )}
      </div>

      <p style={{ margin: 0, fontSize: 13.5, opacity: 0.6, textAlign: "center" }}>
        Arrow keys / WASD on desktop · swipe on mobile
      </p>
      <button onClick={reset} style={{ ...btnStyle, background: "transparent", border: `1px solid ${LILAC}66`, boxShadow: "none" }}>
        New Game
      </button>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ background: SURFACE, border: `1px solid ${PURPLE}44`, borderRadius: 12, padding: "10px 22px", textAlign: "center", minWidth: 96 }}>
      <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", opacity: 0.6, color: LAV }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 900, color: INK }}>{value}</div>
    </div>
  );
}
