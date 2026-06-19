import { useEffect, useRef, useState } from "react";
import { PURPLE, LILAC, LAV, INK } from "../../lib/theme";

const W = 480, H = 360;
const PADDLE_W = 84, PADDLE_H = 12;
const BALL_R = 7;
const ROWS = 5, COLS = 9;
const BRICK_H = 18, GAP = 6, TOP = 36, SIDE = 18;
const BRICK_W = (W - SIDE * 2 - GAP * (COLS - 1)) / COLS;
const COLORS = ["#6C4DFF", "#8366ff", "#5b4de0", "#9a83ff", "#b0a0ff"];

export function Breakout() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [state, setState] = useState<"idle" | "running" | "won" | "lost">("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const raf = useRef<number | null>(null);
  const g = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") setBest(Number(localStorage.getItem("gs_breakout_best") || 0));
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, []);

  function newGame() {
    const bricks: { x: number; y: number; alive: boolean; c: string }[] = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++)
        bricks.push({ x: SIDE + c * (BRICK_W + GAP), y: TOP + r * (BRICK_H + GAP), alive: true, c: COLORS[r % COLORS.length] });
    g.current = {
      px: W / 2 - PADDLE_W / 2,
      bx: W / 2, by: H - 40, vx: 3.2, vy: -3.2,
      bricks, score: 0,
    };
    setScore(0);
  }

  function start() {
    newGame(); setState("running"); loop();
  }

  function loop() {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !g.current) return;
    const s = g.current;

    // move ball
    s.bx += s.vx; s.by += s.vy;
    if (s.bx < BALL_R || s.bx > W - BALL_R) s.vx *= -1;
    if (s.by < BALL_R) s.vy *= -1;

    // paddle collision
    const py = H - 24;
    if (s.by + BALL_R >= py && s.by + BALL_R <= py + PADDLE_H + 6 && s.bx >= s.px && s.bx <= s.px + PADDLE_W && s.vy > 0) {
      s.vy *= -1;
      const hit = (s.bx - (s.px + PADDLE_W / 2)) / (PADDLE_W / 2);
      s.vx = hit * 4.2;
    }

    // bottom = lose
    if (s.by > H) { setState("lost"); commitBest(s.score); return; }

    // brick collision
    for (const b of s.bricks) {
      if (!b.alive) continue;
      if (s.bx > b.x && s.bx < b.x + BRICK_W && s.by > b.y && s.by < b.y + BRICK_H) {
        b.alive = false; s.vy *= -1; s.score += 10; setScore(s.score);
        break;
      }
    }
    if (s.bricks.every((b: any) => !b.alive)) { setState("won"); commitBest(s.score); return; }

    draw(ctx, s);
    raf.current = requestAnimationFrame(loop);
  }

  function commitBest(sc: number) {
    setBest((b) => {
      const nb = Math.max(b, sc);
      if (typeof window !== "undefined") localStorage.setItem("gs_breakout_best", String(nb));
      return nb;
    });
  }

  function draw(ctx: CanvasRenderingContext2D, s: any) {
    ctx.fillStyle = INK; ctx.fillRect(0, 0, W, H);
    for (const b of s.bricks) {
      if (!b.alive) continue;
      ctx.fillStyle = b.c; ctx.beginPath();
      ctx.roundRect(b.x, b.y, BRICK_W, BRICK_H, 4); ctx.fill();
    }
    // paddle
    ctx.fillStyle = LAV; ctx.beginPath();
    ctx.roundRect(s.px, H - 24, PADDLE_W, PADDLE_H, 6); ctx.fill();
    // ball
    ctx.fillStyle = "#fff"; ctx.beginPath();
    ctx.arc(s.bx, s.by, BALL_R, 0, Math.PI * 2); ctx.fill();
  }

  function movePaddle(clientX: number) {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect || !g.current) return;
    const scale = W / rect.width;
    let x = (clientX - rect.left) * scale - PADDLE_W / 2;
    x = Math.max(0, Math.min(W - PADDLE_W, x));
    g.current.px = x;
  }

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (!g.current || state !== "running") return;
      if (e.key === "ArrowLeft") g.current.px = Math.max(0, g.current.px - 28);
      if (e.key === "ArrowRight") g.current.px = Math.min(W - PADDLE_W, g.current.px + 28);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [state]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ display: "flex", gap: 26, fontSize: 15, color: LAV }}>
        <span>Score <b style={{ color: "#22c55e", fontSize: 18 }}>{score}</b></span>
        <span>Best <b style={{ color: LILAC, fontSize: 18 }}>{best}</b></span>
      </div>
      <div style={{ position: "relative", width: "100%", maxWidth: W }}>
        <canvas
          ref={canvasRef} width={W} height={H}
          onMouseMove={(e) => movePaddle(e.clientX)}
          onTouchMove={(e) => { e.preventDefault(); movePaddle(e.touches[0].clientX); }}
          style={{ width: "100%", borderRadius: 16, border: `1px solid ${PURPLE}55`, touchAction: "none", display: "block" }}
        />
        {state !== "running" && (
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: "rgba(28,4,39,0.7)", borderRadius: 16 }}>
            <div style={{ textAlign: "center" }}>
              {state === "won" && <div style={{ fontSize: 24, fontWeight: 900, color: "#22c55e", marginBottom: 8 }}>You cleared it! 🎉</div>}
              {state === "lost" && <div style={{ fontSize: 24, fontWeight: 900, color: "#ff4d8d", marginBottom: 8 }}>Game over</div>}
              <button onClick={start}
                style={{ background: `linear-gradient(135deg, ${LILAC}, ${PURPLE})`, color: "#fff", border: "none", padding: "13px 30px", borderRadius: 999, fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
                {state === "idle" ? "Start game" : "Play again"}
              </button>
            </div>
          </div>
        )}
      </div>
      <div style={{ fontSize: 13, color: LAV, opacity: 0.6 }}>Move with mouse / touch / ← → keys</div>
    </div>
  );
}
