import React from "react";
import { WAVE_THEMES, WaveTheme } from "@/lib/waveMesh";

interface WaveMeshProps {
  theme?: WaveTheme;
  className?: string;
  showDots?: boolean;
  intensity?: "light" | "medium" | "vibrant";
}

/**
 * Decorative gradient + contour-line background.
 * The line artwork is a static, cacheable SVG served from /waves/<theme>
 * (see app/waves/[theme]/route.ts), so each instance costs one CSS background
 * instead of ~20 inline SVG nodes.
 */
export const WaveMesh: React.FC<WaveMeshProps> = ({
  theme = "purple",
  className = "",
  showDots = true,
}) => {
  const current = WAVE_THEMES[theme];

  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-full overflow-hidden select-none pointer-events-none ${className}`}
      style={{ background: current.bg }}
    >
      {/* Optional Halftone / Dot Matrix Grid */}
      {showDots && (
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `radial-gradient(${current.dotColor} 1.5px, transparent 1.5px)`,
            backgroundSize: "16px 16px",
          }}
        />
      )}

      {/* Wave mesh contour lines */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(/waves/${theme})`,
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
};

export default WaveMesh;
