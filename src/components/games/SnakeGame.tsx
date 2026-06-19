import { useCallback, useEffect, useRef, useState } from "react";
import { INK, PURPLE, LILAC, LAV, SURFACE } from "../../lib/theme";

const COLS = 20;
const ROWS = 20;
const SPEED = 110; // ms per step

type P = { x: number; y: number };
const eq = (a: P, b: P) => a.x === b.x && a.y === b.y;

export function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [state, setState] = useState<"idle" | "running" | "over">("idle");

  const snake = useRef<P[]>([{ x: 10, y: 10 }]);
  const dir = useRef<P>({ x: 1, y: 0 });
  const nextDir = useRef<P>({ x: 1, y: 0 });
  const food = useRef<P>({ x: 15, y: 10 });
  const loop = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const b = Number(localStorage.getItem("gs_snake_best") || 0);
      setBest(b);
    }
  }, []);

  const placeFood = useCallback(() => {
    let f: P;
    do {
      f = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    } while (snake.current.some((s) => eq(s, f)));
    food.current = f;
  }, []);

  const draw = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const cell = c.width / COLS;

    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, c.width, c.height);

    // subtle grid
    ctx.strokeStyle = "rgba(108,77,255,0.10)";
    ctx.lineWidth = 1;
    for (let i = 1; i < COLS; i++) {
      ctx.beginPath(); ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, c.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * cell); ctx.lineTo(c.width, i * cell); ctx.stroke();
    }

    // food
    const f = food.current;
    ctx.fillStyle = "#6fcf57";
    ctx.beginPath();
    ctx.arc(f.x * cell + cell / 2, f.y * cell + cell / 2, cell / 2.6, 0, Math.PI * 2);
    ctx.fill();

    // snake
    snake.current.forEach((s, i) => {
      ctx.fillStyle = i === 0 ? LAV : LILAC;
      const pad = i === 0 ? 1.5 : 2.5;
      roundRect(ctx, s.x * cell + pad, s.y * cell + pad, cell - pad * 2, cell - pad * 2, 4);
      ctx.fill();
    });
  }, []);

  const endGame = useCallback(() => {
    setState("over");
    if (loop.current) { clearInterval(loop.current); loop.current = null; }
    setScore((s) => {
      setBest((b) => {
        const nb = Math.max(b, s);
        if (typeof window !== "undefined") localStorage.setItem("gs_snake_best", String(nb));
        return nb;
      });
      return s;
    });
  }, []);

  const step = useCallback(() => {
    dir.current = nextDir.current;
    const head = snake.current[0];
    const nh = { x: head.x + dir.current.x, y: head.y + dir.current.y };

    if (nh.x < 0 || nh.y < 0 || nh.x >= COLS || nh.y >= ROWS || snake.current.some((s) => eq(s, nh))) {
      endGame();
      return;
    }

    const ate = eq(nh, food.current);
    const newSnake = [nh, ...snake.current];
    if (!ate) newSnake.pop();
    else { setScore((s) => s + 1); placeFood(); }
    snake.current = newSnake;
    draw();
  }, [draw, endGame, placeFood]);

  const start = useCallback(() => {
    snake.current = [{ x: 10, y: 10 }];
    dir.current = { x: 1, y: 0 };
    nextDir.current = { x: 1, y: 0 };
    setScore(0);
    placeFood();
    setState("running");
    if (loop.current) clearInterval(loop.current);
    loop.current = window.setInterval(step, SPEED);
    draw();
  }, [draw, placeFood, step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      const d = dir.current;
      if ((k === "ArrowUp" || k === "w") && d.y === 0) nextDir.current = { x: 0, y: -1 };
      else if ((k === "ArrowDown" || k === "s") && d.y === 0) nextDir.current = { x: 0, y: 1 };
      else if ((k === "ArrowLeft" || k === "a") && d.x === 0) nextDir.current = { x: -1, y: 0 };
      else if ((k === "ArrowRight" || k === "d") && d.x === 0) nextDir.current = { x: 1, y: 0 };
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(k)) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => { draw(); return () => { if (loop.current) clearInterval(loop.current); }; }, [draw]);

  const turn = (x: number, y: number) => {
    const d = dir.current;
    if (x !== 0 && d.x === 0) nextDir.current = { x, y: 0 };
    if (y !== 0 && d.y === 0) nextDir.current = { x: 0, y };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <ScoreBar score={score} best={best} />
      <div style={{ position: "relative" }}>
        <canvas ref={canvasRef} width={420} height={420} style={{ width: "min(82vw, 420px)", height: "min(82vw, 420px)", borderRadius: 16, border: `1px solid ${PURPLE}55`, boxShadow: `0 12px 40px ${PURPLE}44`, touchAction: "none" }} />
        {state !== "running" && (
          <Overlay
            title={state === "over" ? "Game Over" : "Snake"}
            sub={state === "over" ? `You scored ${score}` : "Use arrow keys / WASD or the on-screen pad"}
            btn={state === "over" ? "Play Again" : "Start Game"}
            onClick={start}
          />
        )}
      </div>
      <DPad onUp={() => turn(0, -1)} onDown={() => turn(0, 1)} onLeft={() => turn(-1, 0)} onRight={() => turn(1, 0)} />
    </div>
  );
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function ScoreBar({ score, best }: { score: number; best: number }) {
  return (
    <div style={{ display: "flex", gap: 14 }}>
      <Stat label="Score" value={score} />
      <Stat label="Best" value={best} />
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

export function Overlay({ title, sub, btn, onClick }: { title: string; sub: string; btn: string; onClick: () => void }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(28,4,39,0.82)", backdropFilter: "blur(4px)", borderRadius: 16, display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div>
        <h3 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 900, color: "#fff" }}>{title}</h3>
        <p style={{ margin: "0 0 20px", opacity: 0.78, fontSize: 14.5, maxWidth: 280 }}>{sub}</p>
        <button onClick={onClick} style={btnStyle}>{btn}</button>
      </div>
    </div>
  );
}

export const btnStyle: React.CSSProperties = {
  background: `linear-gradient(135deg, ${LILAC}, ${PURPLE})`,
  color: "#fff",
  border: "none",
  padding: "13px 30px",
  borderRadius: 999,
  fontWeight: 800,
  fontSize: 15,
  cursor: "pointer",
  boxShadow: `0 6px 20px ${PURPLE}77`,
};

function DPad({ onUp, onDown, onLeft, onRight }: { onUp: () => void; onDown: () => void; onLeft: () => void; onRight: () => void }) {
  const b: React.CSSProperties = {
    width: 56, height: 56, fontSize: 22, borderRadius: 14, border: `1px solid ${PURPLE}55`,
    background: SURFACE, color: "#fff", cursor: "pointer", userSelect: "none",
  };
  const press = (fn: () => void) => (e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); fn(); };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 56px)", gridTemplateRows: "repeat(2, 56px)", gap: 8, justifyContent: "center" }}>
      <span />
      <button style={b} onMouseDown={press(onUp)} onTouchStart={press(onUp)}>▲</button>
      <span />
      <button style={b} onMouseDown={press(onLeft)} onTouchStart={press(onLeft)}>◀</button>
      <button style={b} onMouseDown={press(onDown)} onTouchStart={press(onDown)}>▼</button>
      <button style={b} onMouseDown={press(onRight)} onTouchStart={press(onRight)}>▶</button>
    </div>
  );
}
