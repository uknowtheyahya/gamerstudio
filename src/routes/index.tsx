import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "../components/Layout";
import { GameRow, GameCard } from "../components/GameCard";
import { GAMES, gamesByCategory, INK, PURPLE, LILAC, LAV, BORDER, SURFACE } from "../lib/theme";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "GamerStudio — Play Free Online Games" },
      { name: "description", content: "Play hundreds of free online games at GamerStudio. Arcade, puzzle, action, racing and more. No downloads, no sign-up." },
    ],
  }),
});

const VIBES = [
  { label: "Train your brain", cat: "Puzzle" },
  { label: "Adrenaline rush", cat: "Action" },
  { label: "Timeless classics", cat: "Board" },
  { label: "5-minute fun", cat: "Arcade" },
  { label: "Score big", cat: "Sports" },
  { label: "Just relax", cat: "Card" },
];

function Home() {
  const popular = gamesByCategory("Popular");
  const fresh = gamesByCategory("New");
  const rowCats = ["Arcade", "Puzzle", "Action", "Sports", "Racing", "Shooting", "Board", ".io"];

  return (
    <Layout>
      {/* Hero */}
      <div style={{ position: "relative", padding: "0 clamp(12px,3.5vw,22px)", marginTop: 18 }}>
        <div
          style={{
            position: "relative", borderRadius: 20, overflow: "hidden",
            border: `1px solid ${BORDER}`, minHeight: "clamp(180px,28vw,230px)",
            background: `linear-gradient(120deg, ${SURFACE} 0%, #F0E2FB 55%, #FBF8FE 120%)`,
          }}
        >
          <div style={{ position: "relative", padding: "clamp(26px,5vw,42px) clamp(20px,5vw,36px)", maxWidth: 640 }}>
            <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: LILAC }}>
              100% Free · No downloads
            </span>
            <h1 style={{ fontSize: "clamp(26px,4.2vw,42px)", fontWeight: 900, color: INK, margin: "12px 0 10px", lineHeight: 1.06, letterSpacing: -1 }}>
              Play free games,<br />right in your browser.
            </h1>
            <p style={{ fontSize: 15.5, color: LAV, margin: "0 0 22px", maxWidth: 480 }}>
              {GAMES.length} hand-picked games across arcade, puzzle, action and more. Jump in instantly — no sign-up required.
            </p>
            <Link to="/games/$slug" params={{ slug: "snake" }}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: PURPLE, color: "#fff", fontWeight: 800, fontSize: 15, padding: "12px 26px", borderRadius: 999, textDecoration: "none" }}>
              ▶ Play now
            </Link>
          </div>
        </div>
      </div>

      {/* Vibe chips */}
      <div style={{ padding: "clamp(20px,4vw,28px) clamp(12px,3.5vw,22px) 6px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: LILAC, marginBottom: 12, letterSpacing: 0.5 }}>PICK A VIBE</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {VIBES.map((v) => (
            <Link key={v.label} to="/category/$cat" params={{ cat: encodeURIComponent(v.cat) }}
              className="vibe-chip"
              style={{ padding: "9px 17px", borderRadius: 999, background: SURFACE, border: `1px solid ${BORDER}`, color: INK, fontSize: 13.5, fontWeight: 600, textDecoration: "none" }}>
              {v.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div style={{ padding: "24px clamp(12px,3.5vw,22px) 0" }}>
        <GameRow title="Popular Games" emoji="🔥" games={popular} viewCat="Popular" />
        <GameRow title="New Releases" emoji="✨" games={fresh} viewCat="New" />
        {rowCats.map((c) => (
          <GameRow key={c} title={c} games={gamesByCategory(c)} viewCat={c} />
        ))}
      </div>
    </Layout>
  );
}
