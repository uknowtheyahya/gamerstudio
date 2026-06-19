import { useEffect, useRef, useState } from "react";
import { PURPLE, LILAC, LAV, INK } from "../../lib/theme";

const HOLES = 9;
const GAME_TIME = 30;

export function WhackAMole() {
  const [active, setActive] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [time, setTime] = useState(GAME_TIME);
  const [running, setRunning] = useState(false);
  const [bonk, setBonk] = useState<number | null>(null);
  const moleTimer = useRef<number | null>(null);
  const clock = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") setBest(Number(localStorage.getItem("gs_whack_best") || 0));
    return () => { if (moleTimer.current) clearTimeout(moleTimer.current); if (clock.current) clearInterval(clock.current); };
  }, []);

  function pop() {
    const next = Math.floor(Math.random() * HOLES);
    setActive(next);
    const dur = 650 + Math.random() * 550;
    moleTimer.current = window.setTimeout(pop, dur);
  }

  function start() {
    setScore(0); setTime(GAME_TIME); setRunning(true); setActive(null);
    pop();
    clock.current = window.setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          stop();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  function stop() {
    setRunning(false); setActive(null);
    if (moleTimer.current) clearTimeout(moleTimer.current);
    if (clock.current) clearInterval(clock.current);
    setScore((s) => {
      setBest((b) => {
        const nb = Math.max(b, s);
        if (typeof window !== "undefined") localStorage.setItem("gs_whack_best", String(nb));
        return nb;
      });
      return s;
    });
  }

  function whack(i: number) {
    if (!running || i !== active) return;
    setScore((s) => s + 1);
    setBonk(i); setActive(null);
    setTimeout(() => setBonk(null), 180);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", gap: 26, fontSize: 15, color: LAV }}>
        <span>Score <b style={{ color: "#22c55e", fontSize: 18 }}>{score}</b></span>
        <span>Time <b style={{ color: time <= 5 ? "#ff4d8d" : LILAC, fontSize: 18 }}>{time}s</b></span>
        <span>Best <b style={{ color: LILAC, fontSize: 18 }}>{best}</b></span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 96px)", gridTemplateRows: "repeat(3, 96px)", gap: 12 }}>
        {Array.from({ length: HOLES }).map((_, i) => {
          const up = active === i;
          const hit = bonk === i;
          return (
            <button key={i} onClick={() => whack(i)} disabled={!running}
              style={{
                width: 96, height: 96, borderRadius: "50%", cursor: running ? "pointer" : "default",
                border: `3px solid ${PURPLE}55`, position: "relative", overflow: "hidden",
                background: `radial-gradient(circle at 50% 120%, ${PURPLE}55, ${INK})`,
              }}>
              <span style={{
                position: "absolute", left: "50%", bottom: up ? 8 : -56, transform: "translateX(-50%)",
                fontSize: 46, transition: "bottom .12s ease",
              }}>{hit ? "💥" : "🐹"}</span>
            </button>
          );
        })}
      </div>
      {!running && (
        <button onClick={start}
          style={{ background: `linear-gradient(135deg, ${LILAC}, ${PURPLE})`, color: "#fff", border: "none", padding: "13px 30px", borderRadius: 999, fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
          {time === 0 ? `Play again — last: ${score}` : "Start game"}
        </button>
      )}
      {running && <div style={{ fontSize: 13, color: LAV, opacity: 0.6 }}>Tap the 🐹 before it hides!</div>}
    </div>
  );
}
