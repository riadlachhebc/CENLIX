import React from "react";
import RichText from "./RichText";
import { ACCENT, SECOND, type Theme, type FigureArt } from "./figureKit";
import { FIGURES_A } from "./blogFiguresA";
import { FIGURES_B } from "./blogFiguresB";
import { FIGURES_C } from "./blogFiguresC";

const FIGURES: Record<string, FigureArt> = { ...FIGURES_A, ...FIGURES_B, ...FIGURES_C };

export function hasFigure(id: string): boolean {
  return id in FIGURES;
}

interface BlogFigureProps {
  id: string;
  /** Describes what the figure shows, for screen readers. */
  alt: string;
  /** Visible caption; may contain [links](/path) and **bold**. */
  caption: string;
  theme: Theme;
}

/**
 * An explanatory SVG diagram inside an article: dark panel in the site's
 * style, with a visible caption. Unlike the cover, it carries information,
 * so the SVG is exposed to screen readers as an image with alt text.
 */
export function BlogFigure({ id, alt, caption, theme }: BlogFigureProps) {
  const art = FIGURES[id];
  if (!art) return null;
  const a = ACCENT[theme];
  const b = SECOND[theme];

  return (
    <figure className="my-8">
      <div
        className="relative rounded-3xl overflow-hidden border border-brand-black/5 shadow-sm"
        style={{
          background: `radial-gradient(ellipse 60% 80% at 80% 20%, ${a}30 0%, transparent 70%), radial-gradient(ellipse 50% 70% at 10% 100%, ${b}1f 0%, transparent 70%), #141414`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.14]"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "14px 14px" }}
        />
        <svg viewBox="0 0 600 320" role="img" aria-label={alt} className="relative block w-full h-auto" focusable="false">
          {art(a, b)}
        </svg>
      </div>
      <figcaption className="mt-3 text-xs sm:text-sm text-brand-gray text-center leading-relaxed">
        <RichText text={caption} />
      </figcaption>
    </figure>
  );
}

export default BlogFigure;
