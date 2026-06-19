import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "../../components/Layout";
import { GAMES, getGame, PURPLE, LILAC, LAV, CARD, BORDER, INK } from "../../lib/theme";
import { SnakeGame } from "../../components/games/SnakeGame";
import { MemoryGame } from "../../components/games/MemoryGame";
import { Game2048 } from "../../components/games/Game2048";
import { TicTacToe } from "../../components/games/TicTacToe";
import { WhackAMole } from "../../components/games/WhackAMole";
import { Breakout } from "../../components/games/Breakout";

export const Route = createFileRoute("/games/$slug")({
  head: ({ params }) => {
    const g = getGame(params.slug);
    return {
      meta: [
        { title: g ? `Play ${g.title} — GamerStudio` : "Play — GamerStudio" },
        { name: "description", content: g ? g.blurb : "Play free games at GamerStudio." },
      ],
    };
  },
  component: GamePage,
});

const RENDERERS: Record<string, () => JSX.Element> = {
  snake: () => <SnakeGame />,
  memory: () => <MemoryGame />,
  "2048": () => <Game2048 />,
  tictactoe: () => <TicTacToe />,
  whack: () => <WhackAMole />,
  breakout: () => <Breakout />,
};

function GamePage() {
  const { slug } = Route.useParams();
  const game = getGame(slug);
  const Renderer = RENDERERS[slug];

  if (!game) {
    return (
      <Layout>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "90px 22px", textAlign: "center" }}>
          <h1 style={{ fontSize: 32, fontWeight: 900, color: INK }}>Game not found</h1>
          <p style={{ opacity: 0.7, marginBottom: 24 }}>This game isn't in the catalog yet.</p>
          <Link to="/" style={backStyle}>← Back to all games</Link>
        </div>
      </Layout>
    );
  }

  const others = GAMES.filter((g) => g.slug !== slug).slice(0, 8);

  return (
    <Layout>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "26px 22px 0" }}>
        <Link to="/" style={backStyle}>← All games</Link>
        <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "18px 0 6px", flexWrap: "wrap" }}>
          <img src={game.icon} alt={game.title} style={{ width: 72, height: 72, borderRadius: 14, border: `1px solid ${BORDER}`, objectFit: "cover" }} />
          <div>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: LILAC }}>{game.category}</span>
            <h1 style={{ margin: "2px 0 0", fontSize: 32, fontWeight: 900, color: INK, letterSpacing: -0.5 }}>{game.title}</h1>
          </div>
        </div>
        <p style={{ opacity: 0.72, fontSize: 16, maxWidth: 620, marginTop: 4 }}>{game.blurb}</p>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 22px 10px" }}>
        <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: "30px 18px" }}>
          {Renderer ? (
            <Renderer />
          ) : (
            <ComingSoon title={game.title} />
          )}
        </div>
      </div>

      <section style={{ maxWidth: 960, margin: "0 auto", padding: "36px 22px 0" }}>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: INK, marginBottom: 16 }}>More games</h2>
        <div className="game-grid">
          {others.map((g) => (
            <Link key={g.slug} to="/games/$slug" params={{ slug: g.slug }} className="game-card"
              style={{ display: "block", textDecoration: "none", borderRadius: 14, overflow: "hidden", background: CARD, border: `1px solid ${BORDER}` }}>
              <img src={g.icon} alt={g.title} loading="lazy" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
              <div style={{ padding: "9px 11px" }}>
                <div style={{ fontWeight: 700, color: INK, fontSize: 14 }}>{g.title}</div>
                <div style={{ fontSize: 12, opacity: 0.55 }}>{g.category}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function ComingSoon({ title }: { title: string }) {
  return (
    <div style={{ textAlign: "center", padding: "40px 16px" }}>
      <div style={{ fontSize: 52, marginBottom: 14 }}>🎮</div>
      <h3 style={{ fontSize: 26, fontWeight: 900, color: INK, margin: "0 0 10px" }}>{title} is coming soon</h3>
      <p style={{ fontSize: 15, color: LAV, opacity: 0.7, maxWidth: 440, margin: "0 auto 24px" }}>
        We're polishing this one up. Meanwhile, jump into one of our fully playable games below — they're live right now.
      </p>
      <Link to="/games/$slug" params={{ slug: "snake" }}
        style={{ display: "inline-flex", gap: 8, background: `linear-gradient(135deg, ${LILAC}, ${PURPLE})`, color: "#fff", fontWeight: 800, fontSize: 15, padding: "12px 28px", borderRadius: 999, textDecoration: "none" }}>
        ▶ Play Snake now
      </Link>
    </div>
  );
}

const backStyle: React.CSSProperties = { color: LAV, textDecoration: "none", fontWeight: 700, fontSize: 14.5, opacity: 0.85 };
