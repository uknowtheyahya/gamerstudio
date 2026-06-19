import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "../../components/Layout";
import { GameGrid } from "../../components/GameCard";
import { gamesByCategory, CATEGORIES, LAV, INK } from "../../lib/theme";

export const Route = createFileRoute("/category/$cat")({
  head: ({ params }) => {
    const cat = decodeURIComponent(params.cat);
    return {
      meta: [
        { title: `${cat} Games — GamerStudio` },
        { name: "description", content: `Play free ${cat} games online at GamerStudio.` },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { cat: raw } = Route.useParams();
  const cat = decodeURIComponent(raw);
  const games = gamesByCategory(cat);
  const meta = CATEGORIES.find((c) => c.name === cat);

  return (
    <Layout>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 22px 0" }}>
        <Link to="/" style={{ color: LAV, textDecoration: "none", fontWeight: 700, fontSize: 14.5, opacity: 0.85 }}>← All games</Link>
        <h1 style={{ fontSize: 34, fontWeight: 900, color: INK, margin: "16px 0 6px", display: "flex", alignItems: "center", gap: 12 }}>
          {meta && <span>{meta.emoji}</span>}{cat} Games
        </h1>
        <p style={{ color: LAV, opacity: 0.6, marginBottom: 26 }}>
          {games.length} {games.length === 1 ? "game" : "games"} in this category
        </p>
        {games.length ? <GameGrid games={games} /> : (
          <p style={{ color: LAV, opacity: 0.6 }}>No games here yet — check back soon!</p>
        )}
      </div>
    </Layout>
  );
}
