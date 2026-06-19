import { Link } from "@tanstack/react-router";
import { LAV, LILAC, INK, CARD, BORDER } from "../lib/theme";
import type { Game } from "../lib/theme";

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      to="/games/$slug"
      params={{ slug: game.slug }}
      className="game-card"
      style={{
        display: "block", textDecoration: "none", borderRadius: 14, overflow: "hidden",
        background: CARD, border: `1px solid ${BORDER}`, position: "relative",
      }}
    >
      <div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden" }}>
        <img
          src={game.icon} alt={game.title} loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {/* minimal badges */}
        <div style={{ position: "absolute", top: 8, left: 8, display: "flex", gap: 6 }}>
          {game.hot && <span style={badge("#E0457B")}>HOT</span>}
          {game.isNew && <span style={badge(LILAC)}>NEW</span>}
        </div>
      </div>
      <div style={{ padding: "10px 12px 12px" }}>
        <div style={{ fontWeight: 700, fontSize: 14.5, color: INK, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{game.title}</div>
        <div style={{ fontSize: 12, color: LAV, opacity: 0.8, marginTop: 2 }}>{game.category}</div>
      </div>
    </Link>
  );
}

function badge(bg: string): React.CSSProperties {
  return {
    fontSize: 10, fontWeight: 800, letterSpacing: 0.5, color: "#fff",
    background: bg, padding: "3px 7px", borderRadius: 6, lineHeight: 1,
  };
}

export function GameGrid({ games }: { games: Game[] }) {
  return (
    <div className="game-grid">
      {games.map((g) => <GameCard key={g.slug} game={g} />)}
    </div>
  );
}

export function GameRow({ title, emoji, games }: { title: string; emoji?: string; games: Game[]; viewCat?: string }) {
  if (!games.length) return null;
  return (
    <section style={{ marginBottom: 30 }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, color: INK, margin: 0, display: "flex", alignItems: "center", gap: 9 }}>
          {emoji && <span>{emoji}</span>}{title}
        </h2>
      </div>
      <div className="game-grid">
        {games.map((g) => <GameCard key={g.slug} game={g} />)}
      </div>
    </section>
  );
}
