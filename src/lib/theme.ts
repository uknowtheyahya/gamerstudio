// GamerStudio palette — minimalist light theme + purple accents
// Palette: #2E073F (deep), #7A1CAC (primary), #AD49E1 (bright), #EBD3F8 (tint)
export const INK = "#2E073F";      // deepest purple (headings / deep accents)
export const PURPLE = "#7A1CAC";   // PRIMARY accent — buttons, links
export const LILAC = "#AD49E1";    // bright accent
export const LAV = "#6B5570";      // muted purple-grey text on light bg
export const BG = "#FBF8FE";       // page background — soft near-white
export const CARD = "#FFFFFF";     // card surface (clean white)
export const SURFACE = "#F4ECFB";  // panel / input surface — light lilac tint
export const BORDER = "rgba(46,7,63,0.10)";

export type Game = {
  slug: string;
  title: string;
  blurb: string;
  category: string;
  icon: string;
  accent: string;
  playable: boolean;
  hot?: boolean;
  isNew?: boolean;
};

export const CATEGORIES: { name: string; emoji: string }[] = [
  { name: "Popular", emoji: "🔥" },
  { name: "New", emoji: "✨" },
  { name: "Arcade", emoji: "🕹️" },
  { name: "Puzzle", emoji: "🧩" },
  { name: "Action", emoji: "⚔️" },
  { name: "Racing", emoji: "🏎️" },
  { name: "Shooting", emoji: "🎯" },
  { name: "Sports", emoji: "⚽" },
  { name: "Board", emoji: "♟️" },
  { name: "Card", emoji: "🃏" },
  { name: "Adventure", emoji: "🗺️" },
  { name: ".io", emoji: "🌐" },
  { name: "Strategy", emoji: "🏰" },
];

export const GAMES: Game[] = [
  // ---- Playable ----
  { slug: "snake", title: "Snake", blurb: "Slither, grow, and chase the high score. The arcade classic, reborn.", category: "Arcade", icon: "/games/snake.jpg", accent: PURPLE, playable: true, hot: true },
  { slug: "2048", title: "2048", blurb: "Swipe, merge, and climb to the legendary 2048 tile.", category: "Puzzle", icon: "/games/2048.jpg", accent: PURPLE, playable: true, hot: true },
  { slug: "memory", title: "Memory Match", blurb: "Flip the cards, find the pairs. Train your brain in under a minute.", category: "Puzzle", icon: "/games/memory.jpg", accent: LILAC, playable: true },
  { slug: "tictactoe", title: "Tic-Tac-Toe", blurb: "Classic Xs and Os versus a clever AI. Three in a row to win.", category: "Board", icon: "/games/tictactoe.jpg", accent: LILAC, playable: true, isNew: true },
  { slug: "breakout", title: "Brick Breaker", blurb: "Bounce the ball, smash every brick, don't drop the paddle.", category: "Arcade", icon: "/games/breakout.jpg", accent: PURPLE, playable: true, isNew: true, hot: true },
  { slug: "whack", title: "Whack-a-Mole", blurb: "Tap the moles before they duck. 30 seconds of pure reflex.", category: "Arcade", icon: "/games/whack.jpg", accent: PURPLE, playable: true, isNew: true },

  // ---- Cover catalog ----
  { slug: "racing", title: "Neon Drift", blurb: "Burn rubber through neon-lit streets at full throttle.", category: "Racing", icon: "/games/racing.jpg", accent: PURPLE, playable: false, hot: true },
  { slug: "spaceshooter", title: "Star Blaster", blurb: "Defend the galaxy from waves of alien invaders.", category: "Shooting", icon: "/games/spaceshooter.jpg", accent: PURPLE, playable: false },
  { slug: "soccer", title: "Goal Rush", blurb: "Score screamers and lift the cup in arcade soccer.", category: "Sports", icon: "/games/soccer.jpg", accent: PURPLE, playable: false },
  { slug: "basketball", title: "Hoops Mania", blurb: "Swish buckets against the clock for combo points.", category: "Sports", icon: "/games/basketball.jpg", accent: PURPLE, playable: false },
  { slug: "bubble", title: "Bubble Pop", blurb: "Aim, match, and pop colorful bubble clusters.", category: "Puzzle", icon: "/games/bubble.jpg", accent: PURPLE, playable: false },
  { slug: "blocks", title: "Block Drop", blurb: "Stack falling blocks and clear lines in this tetromino classic.", category: "Puzzle", icon: "/games/blocks.jpg", accent: PURPLE, playable: false, hot: true },
  { slug: "sudoku", title: "Sudoku Master", blurb: "Fill the grid, beat the clock, become a number ninja.", category: "Puzzle", icon: "/games/sudoku.jpg", accent: LILAC, playable: false },
  { slug: "chess", title: "Chess Arena", blurb: "Outsmart your rival in the ultimate game of strategy.", category: "Board", icon: "/games/chess.jpg", accent: LAV, playable: false },
  { slug: "solitaire", title: "Solitaire Royale", blurb: "The timeless card game to relax and unwind.", category: "Card", icon: "/games/solitaire.jpg", accent: PURPLE, playable: false },
  { slug: "iosnake", title: "Slither Arena .io", blurb: "Grow your worm and dominate the multiplayer arena.", category: ".io", icon: "/games/iosnake.jpg", accent: PURPLE, playable: false, hot: true },
  { slug: "towerdefense", title: "Tower Siege", blurb: "Build towers, hold the line, crush the endless horde.", category: "Strategy", icon: "/games/towerdefense.jpg", accent: PURPLE, playable: false },
  { slug: "platformer", title: "Jump Quest", blurb: "Leap across platforms and grab every coin in sight.", category: "Adventure", icon: "/games/platformer.jpg", accent: PURPLE, playable: false },
  { slug: "runner", title: "Endless Dash", blurb: "Run, dodge, and survive as long as you can.", category: "Action", icon: "/games/runner.jpg", accent: PURPLE, playable: false },
  { slug: "ninja", title: "Shadow Ninja", blurb: "Slice through enemies with lightning-fast blade combos.", category: "Action", icon: "/games/ninja.jpg", accent: LILAC, playable: false, isNew: true },
  { slug: "zombie", title: "Dead City", blurb: "Survive the night against relentless waves of zombies.", category: "Shooting", icon: "/games/zombie.jpg", accent: PURPLE, playable: false },
  { slug: "flappy", title: "Flappy Wings", blurb: "Tap to fly and weave through endless pipe gaps.", category: "Arcade", icon: "/games/flappy.jpg", accent: PURPLE, playable: false, isNew: true },
  { slug: "match3", title: "Sweet Match", blurb: "Match three sweets to trigger dazzling combos.", category: "Puzzle", icon: "/games/match3.jpg", accent: PURPLE, playable: false, hot: true },
];

export const PLAYABLE_SLUGS = GAMES.filter((g) => g.playable).map((g) => g.slug);

export function getGame(slug: string): Game | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export function gamesByCategory(cat: string): Game[] {
  if (cat === "Popular") return GAMES.filter((g) => g.hot);
  if (cat === "New") return GAMES.filter((g) => g.isNew);
  return GAMES.filter((g) => g.category === cat);
}
