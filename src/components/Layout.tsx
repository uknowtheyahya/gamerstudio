import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { INK, PURPLE, LILAC, LAV, BG, CARD, SURFACE, BORDER, CATEGORIES } from "../lib/theme";

export function Logo({ size = 32, showText = true }: { size?: number; showText?: boolean }) {
  return (
    <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", minWidth: 0 }}>
      <img
        src="/logo.png" alt="GamerStudio logo" width={size} height={size}
        style={{ width: size, height: size, borderRadius: size * 0.28, flexShrink: 0, display: "block" }}
      />
      {showText && (
        <span className="brand-text" style={{ fontWeight: 800, fontSize: 18, letterSpacing: -0.5, color: INK, whiteSpace: "nowrap" }}>
          Gamer<span style={{ color: PURPLE }}>Studio</span>
        </span>
      )}
    </Link>
  );
}

function SidebarLink({ emoji, name, onClick }: { emoji: string; name: string; onClick?: () => void }) {
  return (
    <Link
      to="/category/$cat" params={{ cat: encodeURIComponent(name) }}
      className="side-link" onClick={onClick}
      style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 12px", borderRadius: 9, textDecoration: "none", color: LAV, fontSize: 14, fontWeight: 600 }}
    >
      <span style={{ fontSize: 16, width: 22, textAlign: "center" }}>{emoji}</span>
      <span>{name}</span>
    </Link>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div style={{ minHeight: "100vh", background: BG, color: LAV, fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      {/* Top bar */}
      <header className="gs-header"
        style={{
          position: "sticky", top: 0, zIndex: 50, height: 58,
          display: "flex", alignItems: "center", gap: 12, padding: "0 clamp(10px,3vw,18px)",
          background: "rgba(255,255,255,0.85)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${BORDER}`,
        }}
      >
        <button onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className="menu-btn"
          style={{ background: "transparent", border: "none", color: INK, cursor: "pointer", fontSize: 22, display: "none", lineHeight: 1, padding: 4 }}>☰</button>
        <Logo />
        <form action="/search" method="get" className="gs-search" style={{ flex: 1, maxWidth: 460, marginLeft: 6, position: "relative" }}>
          <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", opacity: 0.5, fontSize: 14 }}>🔍</span>
          <input name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search games"
            aria-label="Search games"
            style={{ width: "100%", height: 38, paddingLeft: 36, paddingRight: 14, borderRadius: 10, background: SURFACE, border: `1px solid ${BORDER}`, color: INK, fontSize: 14, outline: "none" }} />
        </form>
        <span className="top-cta" style={{ marginLeft: "auto", fontSize: 12.5, fontWeight: 700, color: PURPLE, padding: "6px 12px", borderRadius: 999, background: SURFACE, whiteSpace: "nowrap" }}>100% Free</span>
      </header>

      <div style={{ display: "flex", alignItems: "flex-start" }}>
        {/* Sidebar */}
        <aside className={open ? "sidebar open" : "sidebar"}
          style={{ width: 220, flexShrink: 0, position: "sticky", top: 58, height: "calc(100vh - 58px)", overflowY: "auto", borderRight: `1px solid ${BORDER}`, padding: "14px 12px", background: BG }}>
          <Link to="/" className="side-link" onClick={close} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 12px", borderRadius: 9, textDecoration: "none", color: INK, fontSize: 14, fontWeight: 700 }}>
            <span style={{ fontSize: 16, width: 22, textAlign: "center" }}>🏠</span><span>Home</span>
          </Link>
          <div style={{ height: 1, background: BORDER, margin: "10px 6px" }} />
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: LILAC, padding: "4px 12px 8px" }}>Categories</div>
          {CATEGORIES.map((c) => <SidebarLink key={c.name} emoji={c.emoji} name={c.name} onClick={close} />)}
          <div style={{ height: 1, background: BORDER, margin: "12px 6px" }} />
          <p style={{ fontSize: 11.5, color: LAV, opacity: 0.6, padding: "0 12px", lineHeight: 1.6 }}>Free browser games. No downloads, no sign-up. Just play.</p>
        </aside>

        {open && <div onClick={close} className="scrim" style={{ position: "fixed", inset: "58px 0 0 0", background: "rgba(46,7,63,0.35)", zIndex: 30 }} />}

        <main style={{ flex: 1, minWidth: 0, padding: "0 0 48px" }}>{children}</main>
      </div>

      <footer style={{ borderTop: `1px solid ${BORDER}`, padding: "26px clamp(16px,4vw,28px)", background: CARD }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between", maxWidth: 1200, margin: "0 auto" }}>
          <Logo size={26} />
          <p style={{ fontSize: 13, color: LAV, opacity: 0.7, margin: 0 }}>© {new Date().getFullYear()} GamerStudio · Play free games online</p>
        </div>
      </footer>
    </div>
  );
}
