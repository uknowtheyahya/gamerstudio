import { useEffect, useMemo, useState } from "react";
import { PURPLE, LILAC, LAV, SURFACE, CARD, INK } from "../../lib/theme";
import { btnStyle } from "./SnakeGame";

const SYMBOLS = ["★", "♦", "●", "▲", "✿", "♥", "◆", "✦"];

type Card = { id: number; sym: string; flipped: boolean; matched: boolean };

function build(): Card[] {
  const pairs = [...SYMBOLS, ...SYMBOLS];
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.map((sym, id) => ({ id, sym, flipped: false, matched: false }));
}

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(build);
  const [picks, setPicks] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [lock, setLock] = useState(false);
  const [best, setBest] = useState<number | null>(null);

  const won = useMemo(() => cards.every((c) => c.matched), [cards]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const b = localStorage.getItem("gs_memory_best");
      setBest(b ? Number(b) : null);
    }
  }, []);

  useEffect(() => {
    if (won && moves > 0) {
      setBest((prev) => {
        const nb = prev === null ? moves : Math.min(prev, moves);
        if (typeof window !== "undefined") localStorage.setItem("gs_memory_best", String(nb));
        return nb;
      });
    }
  }, [won, moves]);

  const flip = (idx: number) => {
    if (lock) return;
    const card = cards[idx];
    if (card.flipped || card.matched) return;
    const newCards = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    const newPicks = [...picks, idx];
    setCards(newCards);
    setPicks(newPicks);

    if (newPicks.length === 2) {
      setMoves((m) => m + 1);
      setLock(true);
      const [a, b] = newPicks;
      if (newCards[a].sym === newCards[b].sym) {
        setTimeout(() => {
          setCards((cs) => cs.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c)));
          setPicks([]); setLock(false);
        }, 420);
      } else {
        setTimeout(() => {
          setCards((cs) => cs.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c)));
          setPicks([]); setLock(false);
        }, 820);
      }
    }
  };

  const reset = () => { setCards(build()); setPicks([]); setMoves(0); setLock(false); };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ display: "flex", gap: 14 }}>
        <Stat label="Moves" value={moves} />
        <Stat label="Best" value={best ?? "—"} />
      </div>

      <div style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, width: "min(86vw, 380px)" }}>
          {cards.map((c, i) => (
            <button
              key={c.id}
              onClick={() => flip(i)}
              style={{
                aspectRatio: "1 / 1",
                borderRadius: 14,
                border: `1px solid ${PURPLE}55`,
                fontSize: 30,
                cursor: c.matched ? "default" : "pointer",
                fontWeight: 800,
                transition: "transform .2s, background .2s",
                transform: c.flipped || c.matched ? "rotateY(0deg)" : "none",
                background: c.matched
                  ? `linear-gradient(135deg, ${LILAC}, ${PURPLE})`
                  : c.flipped
                  ? CARD
                  : SURFACE,
                color: c.flipped || c.matched ? "#fff" : "transparent",
                opacity: c.matched ? 0.85 : 1,
              }}
            >
              {c.flipped || c.matched ? c.sym : "?"}
            </button>
          ))}
        </div>

        {won && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(28,4,39,0.85)", backdropFilter: "blur(4px)", borderRadius: 16, display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
            <div>
              <h3 style={{ margin: "0 0 8px", fontSize: 26, fontWeight: 900, color: "#fff" }}>You won!</h3>
              <p style={{ margin: "0 0 20px", opacity: 0.8 }}>Cleared in {moves} moves</p>
              <button onClick={reset} style={btnStyle}>Play Again</button>
            </div>
          </div>
        )}
      </div>

      <button onClick={reset} style={{ ...btnStyle, background: "transparent", border: `1px solid ${LILAC}66`, boxShadow: "none" }}>
        Shuffle / Restart
      </button>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div style={{ background: SURFACE, border: `1px solid ${PURPLE}44`, borderRadius: 12, padding: "10px 22px", textAlign: "center", minWidth: 96 }}>
      <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", opacity: 0.6, color: LAV }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 900, color: INK }}>{value}</div>
    </div>
  );
}
