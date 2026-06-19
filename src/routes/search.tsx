import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "../components/Layout";
import { GameGrid } from "../components/GameCard";
import { GAMES, LILAC, LAV, INK } from "../lib/theme";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s.q === "string" ? s.q : "" }),
  component: SearchPage,
  head: () => ({ meta: [{ title: "Search — GamerStudio" }] }),
});

function SearchPage() {
  const { q } = Route.useSearch();
  const query = (q || "").trim().toLowerCase();
  const results = query
    ? GAMES.filter((g) => g.title.toLowerCase().includes(query) || g.category.toLowerCase().includes(query) || g.blurb.toLowerCase().includes(query))
    : [];

  return (
    <Layout>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 22px 0" }}>
        <Link to="/" style={{ color: LAV, textDecoration: "none", fontWeight: 700, fontSize: 14.5, opacity: 0.85 }}>← All games</Link>
        <h1 style={{ fontSize: 30, fontWeight: 900, color: INK, margin: "16px 0 6px" }}>
          {query ? <>Results for “<span style={{ color: LILAC }}>{q}</span>”</> : "Search games"}
        </h1>
        <p style={{ color: LAV, opacity: 0.6, marginBottom: 26 }}>
          {query ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Type in the search bar above to find a game."}
        </p>
        {results.length > 0 && <GameGrid games={results} />}
        {query && results.length === 0 && (
          <p style={{ color: LAV, opacity: 0.6 }}>No games matched “{q}”. Try “puzzle”, “racing”, or “snake”.</p>
        )}
      </div>
    </Layout>
  );
}
