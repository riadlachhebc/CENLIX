import React from "react";
import type { BlogPost } from "@/lib/blogData";

/**
 * Shared drawing kit for article covers (BlogCover) and in-article figures
 * (BlogFigure): brand colours, fonts and small reusable SVG pieces.
 */

export type Theme = BlogPost["theme"];

export const ACCENT: Record<Theme, string> = {
  purple: "#A77AFF",
  green: "#C8F34A",
  orange: "#FF4A27",
  gold: "#F6B93B",
};

/** Second colour used next to the accent in each illustration. */
export const SECOND: Record<Theme, string> = {
  purple: "#FF4A27",
  green: "#A77AFF",
  orange: "#C8F34A",
  gold: "#A77AFF",
};

export const W = "#F5F5F2"; // off-white line work
export const PANEL = "#1F1F1F"; // device bodies
export const SCREEN = "#2B2B2B"; // screens and cards
export const MUTED = "rgba(245,245,242,0.35)";
// next/font renames the families, so SVG text uses the same CSS variables as the site.
export const DISPLAY_FONT = { fontFamily: "var(--font-anton), Anton, Impact, sans-serif" };
export const CONDENSED_FONT = { fontFamily: "var(--font-barlow-condensed), \"Barlow Condensed\", sans-serif", fontWeight: 700 };


/** Reusable TV: body, screen and stand. Children are drawn on the screen. */
export function Tv({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: React.ReactNode }) {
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

export function Play({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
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

export function Sparkle({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <path
      d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
      fill={fill}
    />
  );
}

/* ---------- Helpers for in-article figures ---------- */

/** A figure drawing: receives the accent and second colour of its article. */
export type FigureArt = (a: string, b: string) => React.ReactNode;

/** Text label. `font` "d" is the display face (Anton), "c" the condensed face. */
export function Txt({
  x,
  y,
  children,
  size = 16,
  fill = W,
  anchor = "middle",
  font = "c",
  spacing = 0.5,
  opacity,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  font?: "c" | "d";
  spacing?: number;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={size}
      textAnchor={anchor}
      letterSpacing={spacing}
      opacity={opacity}
      style={font === "d" ? DISPLAY_FONT : CONDENSED_FONT}
    >
      {children}
    </text>
  );
}

/** Rounded panel. */
export function Card({
  x,
  y,
  w,
  h,
  stroke = W,
  fill = PANEL,
  r = 12,
  dash,
  sw = 2.5,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  stroke?: string;
  fill?: string;
  r?: number;
  dash?: string;
  sw?: number;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} />;
}

/** Straight arrow with a solid head. */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = W,
  width = 3,
  dash,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dash?: string;
}) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const h = 10;
  const bx = x2 - Math.cos(ang) * h;
  const by = y2 - Math.sin(ang) * h;
  const px = Math.cos(ang + Math.PI / 2) * (h * 0.6);
  const py = Math.sin(ang + Math.PI / 2) * (h * 0.6);
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M ${x2} ${y2} L ${bx + px} ${by + py} L ${bx - px} ${by - py} Z`} fill={color} />
    </g>
  );
}

/** Numbered circle for step diagrams. */
export function Num({ cx, cy, n, fill, r = 15 }: { cx: number; cy: number; n: number | string; fill: string; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <text x={cx} y={cy + r * 0.4} textAnchor="middle" fontSize={r * 1.15} fill="#101010" style={DISPLAY_FONT}>
        {n}
      </text>
    </g>
  );
}

/** Tick mark (centre cx, cy). */
export function Tick({ cx, cy, color, s = 10, width = 3.5 }: { cx: number; cy: number; color: string; s?: number; width?: number }) {
  return (
    <path
      d={`M ${cx - s} ${cy} l ${s * 0.6} ${s * 0.6} l ${s * 1.2} ${-s * 1.2}`}
      stroke={color}
      strokeWidth={width}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Cross mark (centre cx, cy). */
export function Cross({ cx, cy, color, s = 8, width = 3.5 }: { cx: number; cy: number; color: string; s?: number; width?: number }) {
  return (
    <path
      d={`M ${cx - s} ${cy - s} L ${cx + s} ${cy + s} M ${cx + s} ${cy - s} L ${cx - s} ${cy + s}`}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
}

/** Small phone outline. */
export function Phone({ x, y, w = 40, h = 74, children }: { x: number; y: number; w?: number; h?: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={x + 5} y={y + 8} width={w - 10} height={h - 16} rx={3} fill={SCREEN} />
      {children}
    </g>
  );
}

/** Small laptop outline. */
export function Laptop({ x, y, w = 96, h = 58, children }: { x: number; y: number; w?: number; h?: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={PANEL} stroke={W} strokeWidth={2.5} />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx={3} fill={SCREEN} />
      <rect x={x - 10} y={y + h} width={w + 20} height={7} rx={3.5} fill={W} opacity={0.85} />
      {children}
    </g>
  );
}
