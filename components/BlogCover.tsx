import React from "react";
import type { BlogPost } from "@/lib/blogData";

/**
 * Article cover art: a dark panel with a glow in the post's theme colour and
 * a hand-built SVG illustration of what the article covers. Purely
 * decorative (the article title sits next to it), so it is aria-hidden.
 *
 * The background is CSS so it fills any card or banner shape; the
 * illustration keeps its proportions ("meet") and stays centred.
 */

type Theme = BlogPost["theme"];

const ACCENT: Record<Theme, string> = {
  purple: "#A77AFF",
  green: "#C8F34A",
  orange: "#FF4A27",
  gold: "#F6B93B",
};

/** Second colour used next to the accent in each illustration. */
const SECOND: Record<Theme, string> = {
  purple: "#FF4A27",
  green: "#A77AFF",
  orange: "#C8F34A",
  gold: "#A77AFF",
};

const W = "#F5F5F2"; // off-white line work
const PANEL = "#1F1F1F"; // device bodies
const SCREEN = "#2B2B2B"; // screens and cards
const MUTED = "rgba(245,245,242,0.35)";
// next/font renames the families, so SVG text uses the same CSS variables as the site.
const DISPLAY_FONT = { fontFamily: "var(--font-anton), Anton, Impact, sans-serif" };
const CONDENSED_FONT = { fontFamily: "var(--font-barlow-condensed), \"Barlow Condensed\", sans-serif", fontWeight: 700 };

type Art = (a: string, b: string, id: string) => React.ReactNode;

/** Reusable TV: body, screen and stand. Children are drawn on the screen. */
function Tv({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x + w / 2 - 22} y={y + h + 4} width={44} height={6} rx={3} fill={MUTED} />
      <rect x={x + w / 2 - 4} y={y + h} width={8} height={6} fill={MUTED} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} rx={5} fill={SCREEN} />
      {children}
    </g>
  );
}

function Play({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <path
        d={`M ${cx - r * 0.32} ${cy - r * 0.45} L ${cx + r * 0.5} ${cy} L ${cx - r * 0.32} ${cy + r * 0.45} Z`}
        fill="#101010"
      />
    </g>
  );
}

function Sparkle({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <path
      d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
      fill={fill}
    />
  );
}

const ART: Record<string, Art> = {
  // Buyer's checklist: clipboard with ticks, magnifier and shield
  "how-to-choose-an-iptv-subscription-us": (a, b) => (
    <>
      <rect x={140} y={34} width={120} height={156} rx={14} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={172} y={24} width={56} height={22} rx={7} fill={a} />
      {[70, 106, 142].map((y, i) => (
        <g key={y}>
          <rect x={160} y={y} width={22} height={22} rx={5} fill={SCREEN} stroke={i < 2 ? a : MUTED} strokeWidth={2.5} />
          {i < 2 && <path d={`M ${165} ${y + 11} l 5 5 l 9 -10`} stroke={a} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x={192} y={y + 4} width={48} height={6} rx={3} fill={i < 2 ? W : MUTED} opacity={0.8} />
          <rect x={192} y={y + 14} width={30} height={5} rx={2.5} fill={MUTED} />
        </g>
      ))}
      <circle cx={282} cy={148} r={26} fill="rgba(16,16,16,0.6)" stroke={b} strokeWidth={8} />
      <path d="M 300 167 L 322 189" stroke={b} strokeWidth={11} strokeLinecap="round" />
      <path d="M 92 92 l 26 -10 l 26 10 v 22 c 0 18 -12 28 -26 34 c -14 -6 -26 -16 -26 -34 Z" fill={SCREEN} stroke={W} strokeWidth={2.5} />
      <path d="M 107 112 l 8 8 l 14 -15" stroke={a} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Sparkle x={300} y={60} s={9} fill={a} />
      <Sparkle x={104} y={176} s={6} fill={W} />
    </>
  ),

  // Player apps: TV with app tiles, tablet and phone
  "best-iptv-player-apps": (a, b) => (
    <>
      <Tv x={112} y={38} w={176} h={108}>
        {[0, 1, 2].map((c) =>
          [0, 1].map((r) => (
            <rect
              key={`${c}-${r}`}
              x={128 + c * 50}
              y={56 + r * 40}
              width={42}
              height={32}
              rx={6}
              fill={(c + r) % 3 === 0 ? a : (c + r) % 3 === 1 ? b : "#3A3A3A"}
              opacity={(c + r) % 3 === 2 ? 1 : 0.9}
            />
          ))
        )}
        <Play cx={149} cy={72} r={9} fill={W} />
      </Tv>
      <g transform="rotate(-8 82 150)">
        <rect x={50} y={104} width={66} height={90} rx={10} fill={PANEL} stroke={W} strokeWidth={2.5} />
        <rect x={57} y={112} width={52} height={74} rx={5} fill={SCREEN} />
        <Play cx={83} cy={149} r={13} fill={b} />
      </g>
      <g transform="rotate(9 322 148)">
        <rect x={302} y={100} width={42} height={84} rx={9} fill={PANEL} stroke={W} strokeWidth={2.5} />
        <rect x={307} y={110} width={32} height={64} rx={4} fill={SCREEN} />
        <Play cx={323} cy={142} r={11} fill={a} />
      </g>
      <Sparkle x={316} y={58} s={8} fill={a} />
      <Sparkle x={84} y={64} s={6} fill={W} />
    </>
  ),

  // Fire TV: TV, streaming stick and remote
  "iptv-on-fire-tv-compatible-playback-apps": (a, b) => (
    <>
      <Tv x={74} y={36} w={210} h={124}>
        <rect x={81} y={43} width={196} height={110} rx={5} fill={a} opacity={0.18} />
        <Play cx={179} cy={98} r={24} fill={a} />
        <rect x={96} y={136} width={166} height={5} rx={2.5} fill={MUTED} />
        <rect x={96} y={136} width={88} height={5} rx={2.5} fill={W} />
      </Tv>
      <rect x={272} y={142} width={14} height={10} rx={2} fill={MUTED} />
      <rect x={284} y={138} width={52} height={18} rx={6} fill={b} />
      <circle cx={326} cy={147} r={3} fill="#101010" />
      <g transform="rotate(14 336 90)">
        <rect x={322} y={36} width={30} height={108} rx={15} fill={PANEL} stroke={W} strokeWidth={2.5} />
        <circle cx={337} cy={62} r={10} fill="none" stroke={W} strokeWidth={2.5} />
        <circle cx={337} cy={62} r={3.5} fill={a} />
        {[86, 100, 114].map((y) => (
          <circle key={y} cx={337} cy={y} r={4} fill={MUTED} />
        ))}
      </g>
    </>
  ),

  // M3U vs Xtream Codes: playlist card vs login card
  "m3u-vs-xtream-codes": (a, b) => (
    <>
      <g transform="rotate(-6 122 112)">
        <rect x={66} y={46} width={112} height={136} rx={12} fill={PANEL} stroke={W} strokeWidth={2.5} />
        <text x={80} y={78} fill={a} fontSize={22} style={DISPLAY_FONT} letterSpacing={1}>M3U</text>
        {[96, 112, 128, 144, 160].map((y, i) => (
          <g key={y}>
            <circle cx={84} cy={y} r={3} fill={i % 2 ? MUTED : a} />
            <rect x={94} y={y - 3} width={i % 2 ? 52 : 68} height={6} rx={3} fill={MUTED} />
          </g>
        ))}
      </g>
      <g transform="rotate(6 278 112)">
        <rect x={222} y={46} width={112} height={136} rx={12} fill={PANEL} stroke={W} strokeWidth={2.5} />
        <text x={236} y={78} fill={b} fontSize={22} style={DISPLAY_FONT} letterSpacing={1}>XTREAM</text>
        {[94, 120, 146].map((y) => (
          <g key={y}>
            <rect x={236} y={y} width={84} height={16} rx={5} fill={SCREEN} stroke={MUTED} strokeWidth={1.5} />
            <rect x={242} y={y + 6} width={36} height={4} rx={2} fill={W} opacity={0.7} />
          </g>
        ))}
        <rect x={236} y={166} width={84} height={6} rx={3} fill={b} />
      </g>
      <circle cx={200} cy={114} r={22} fill="#101010" stroke={W} strokeWidth={2.5} />
      <text x={200} y={122} textAnchor="middle" fill={W} fontSize={20} style={DISPLAY_FONT}>VS</text>
    </>
  ),

  // Internet speed: speedometer gauge
  "iptv-internet-speed-requirements": (a, b) => (
    <>
      <path d="M 104 164 A 96 96 0 0 1 296 164" fill="none" stroke={SCREEN} strokeWidth={20} strokeLinecap="round" />
      <path d="M 104 164 A 96 96 0 0 1 268 96" fill="none" stroke={a} strokeWidth={20} strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const ang = Math.PI - (i * Math.PI) / 8;
        const x1 = 200 + Math.cos(ang) * 70;
        const y1 = 164 - Math.sin(ang) * 70;
        const x2 = 200 + Math.cos(ang) * 60;
        const y2 = 164 - Math.sin(ang) * 60;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth={3} strokeLinecap="round" />;
      })}
      <line x1={200} y1={164} x2={252} y2={112} stroke={W} strokeWidth={6} strokeLinecap="round" />
      <circle cx={200} cy={164} r={13} fill={b} stroke={W} strokeWidth={3} />
      <text x={200} y={206} textAnchor="middle" fill={W} fontSize={18} style={DISPLAY_FONT} letterSpacing={3}>MBPS</text>
      <Sparkle x={316} y={60} s={9} fill={b} />
      <Sparkle x={84} y={78} s={6} fill={W} />
    </>
  ),

  // Simultaneous connections: four screens around one hub
  "simultaneous-connections-explained": (a, b) => (
    <>
      {[
        [112, 64],
        [288, 64],
        [112, 164],
        [288, 164],
      ].map(([x, y]) => (
        <line key={`${x}${y}`} x1={200} y1={114} x2={x} y2={y} stroke={W} strokeWidth={2.5} strokeDasharray="6 7" opacity={0.55} />
      ))}
      <rect x={70} y={36} width={84} height={54} rx={8} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={76} y={42} width={72} height={42} rx={4} fill={a} opacity={0.85} />
      <rect x={246} y={38} width={84} height={50} rx={6} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={236} y={88} width={104} height={7} rx={3.5} fill={W} opacity={0.8} />
      <rect x={252} y={44} width={72} height={38} rx={3} fill={b} opacity={0.85} />
      <rect x={90} y={134} width={44} height={66} rx={8} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={95} y={142} width={34} height={48} rx={3} fill={b} opacity={0.85} />
      <rect x={256} y={136} width={64} height={60} rx={8} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={262} y={142} width={52} height={48} rx={3} fill={a} opacity={0.85} />
      <circle cx={200} cy={114} r={30} fill="#101010" stroke={a} strokeWidth={4} />
      <text x={200} y={124} textAnchor="middle" fill={W} fontSize={28} style={DISPLAY_FONT}>4</text>
    </>
  ),

  // Troubleshooting: buffering TV, wrench and warning sign
  "iptv-troubleshooting": (a, b) => (
    <>
      <Tv x={78} y={40} w={196} h={118}>
        {Array.from({ length: 8 }, (_, i) => {
          const ang = (i * Math.PI) / 4;
          return (
            <circle
              key={i}
              cx={176 + Math.cos(ang) * 22}
              cy={99 + Math.sin(ang) * 22}
              r={5}
              fill={a}
              opacity={0.25 + (i / 8) * 0.75}
            />
          );
        })}
      </Tv>
      <g>
        <circle cx={306} cy={128} r={30} fill="none" stroke={W} strokeWidth={12} strokeDasharray="10 9.6" />
        <circle cx={306} cy={128} r={24} fill={PANEL} stroke={W} strokeWidth={4} />
        <circle cx={306} cy={128} r={9} fill={b} />
      </g>
      <path d="M 92 196 L 112 162 L 132 196 Z" fill={b} stroke={b} strokeWidth={4} strokeLinejoin="round" />
      <rect x={110} y={173} width={4} height={12} rx={2} fill="#101010" />
      <circle cx={112} cy={190} r={2.4} fill="#101010" />
    </>
  ),

  // Samsung and LG: wide smart TV with an app grid and device ID bar
  "iptv-on-samsung-lg-smart-tv": (a, b) => (
    <>
      <Tv x={62} y={30} w={276} h={150}>
        <rect x={82} y={48} width={110} height={62} rx={7} fill={a} opacity={0.9} />
        <Play cx={137} cy={79} r={15} fill={W} />
        {[0, 1].map((r) =>
          [0, 1].map((c) => (
            <rect key={`${r}${c}`} x={204 + c * 58} y={48 + r * 34} width={50} height={28} rx={6} fill={(r + c) % 2 ? b : "#3A3A3A"} opacity={0.9} />
          ))
        )}
        <rect x={82} y={124} width={238} height={36} rx={8} fill="#101010" stroke={MUTED} strokeWidth={1.5} />
        <text x={96} y={147} fill={MUTED} fontSize={12} style={CONDENSED_FONT} letterSpacing={2}>DEVICE ID</text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={170 + i * 23} y={136} width={16} height={12} rx={3} fill={i < 3 ? a : W} opacity={i < 3 ? 1 : 0.6} />
        ))}
      </Tv>
    </>
  ),

  // IPTV vs cable: cable box and coax vs streaming cloud
  "iptv-vs-cable": (a, b) => (
    <>
      <rect x={58} y={92} width={112} height={44} rx={8} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={70} y={106} width={40} height={14} rx={3} fill="#101010" />
      <text x={74} y={118} fill={b} fontSize={12} style={CONDENSED_FONT}>88:88</text>
      <circle cx={146} cy={113} r={8} fill={SCREEN} stroke={MUTED} strokeWidth={2} />
      <path d="M 114 136 C 114 170 70 160 76 190 C 80 206 110 200 106 186" fill="none" stroke={MUTED} strokeWidth={5} strokeLinecap="round" />
      <path
        d="M 248 140 a 26 26 0 0 1 4 -51 a 34 34 0 0 1 64 -6 a 24 24 0 0 1 12 57 Z"
        fill={PANEL}
        stroke={W}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <Play cx={290} cy={112} r={18} fill={a} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={262 + i * 22} y={156} width={14} height={30 - i * 8} rx={3} fill={i === 0 ? a : MUTED} transform={`translate(0 ${i * 8})`} />
      ))}
      <circle cx={200} cy={114} r={22} fill="#101010" stroke={W} strokeWidth={2.5} />
      <text x={200} y={122} textAnchor="middle" fill={W} fontSize={20} style={DISPLAY_FONT}>VS</text>
    </>
  ),

  // EPG: TV guide grid with a "now" line
  "what-is-an-electronic-program-guide-epg": (a, b) => {
    const rows: [number, number, string][][] = [
      [[0, 70, a], [74, 108, "#3A3A3A"], [186, 60, b]],
      [[0, 120, "#3A3A3A"], [124, 122, a]],
      [[0, 50, b], [54, 90, "#3A3A3A"], [148, 98, "#3A3A3A"]],
      [[0, 96, "#3A3A3A"], [100, 70, b], [174, 72, a]],
    ];
    return (
      <>
        <rect x={54} y={34} width={292} height={156} rx={14} fill={PANEL} stroke={W} strokeWidth={2.5} />
        {[0, 1, 2, 3].map((i) => (
          <text key={i} x={124 + i * 62} y={56} fill={MUTED} fontSize={11} style={CONDENSED_FONT} letterSpacing={1}>
            {`${8 + i}:00`}
          </text>
        ))}
        {rows.map((row, r) => (
          <g key={r}>
            <rect x={66} y={68 + r * 29} width={36} height={23} rx={5} fill={SCREEN} stroke={MUTED} strokeWidth={1.2} />
            {row.map(([x, w, c]) => (
              <rect key={x} x={108 + x} y={68 + r * 29} width={w} height={23} rx={5} fill={c} opacity={c === "#3A3A3A" ? 1 : 0.88} />
            ))}
          </g>
        ))}
        <line x1={212} y1={60} x2={212} y2={184} stroke={W} strokeWidth={3} />
        <circle cx={212} cy={60} r={5} fill={W} />
      </>
    );
  },

  // Home Wi-Fi: router with signal arcs
  "improving-home-internet-connection-for-streaming": (a, b) => (
    <>
      {[88, 62, 36].map((r, i) => (
        <path
          key={r}
          d={`M ${200 - r * 0.92} ${128 - r * 0.42} A ${r} ${r} 0 0 1 ${200 + r * 0.92} ${128 - r * 0.42}`}
          fill="none"
          stroke={i === 0 ? MUTED : a}
          strokeWidth={11}
          strokeLinecap="round"
        />
      ))}
      <circle cx={200} cy={118} r={8} fill={a} />
      <line x1={152} y1={150} x2={138} y2={118} stroke={W} strokeWidth={5} strokeLinecap="round" />
      <line x1={248} y1={150} x2={262} y2={118} stroke={W} strokeWidth={5} strokeLinecap="round" />
      <rect x={124} y={148} width={152} height={42} rx={12} fill={PANEL} stroke={W} strokeWidth={2.5} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={150 + i * 18} cy={169} r={4} fill={i < 3 ? b : MUTED} />
      ))}
      <rect x={232} y={164} width={30} height={8} rx={4} fill={MUTED} />
      <Sparkle x={318} y={70} s={8} fill={b} />
    </>
  ),
};

/** Fallback for a post without its own artwork: a TV with a play button. */
const DEFAULT_ART: Art = (a) => (
  <Tv x={110} y={46} w={180} h={110}>
    <Play cx={200} cy={101} r={22} fill={a} />
  </Tv>
);

interface BlogCoverProps {
  slug: string;
  theme: Theme;
  className?: string;
}

export function BlogCover({ slug, theme, className = "" }: BlogCoverProps) {
  const a = ACCENT[theme];
  const b = SECOND[theme];
  const art = ART[slug] ?? DEFAULT_ART;

  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-full overflow-hidden select-none pointer-events-none ${className}`}
      style={{
        background: `radial-gradient(ellipse 70% 90% at 70% 45%, ${a}40 0%, ${a}14 45%, transparent 75%), radial-gradient(ellipse 50% 70% at 15% 100%, ${b}26 0%, transparent 70%), #121212`,
      }}
    >
      {/* Halftone dots */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full"
        focusable="false"
      >
        {art(a, b, slug)}
      </svg>
    </div>
  );
}

export default BlogCover;
