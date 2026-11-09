import React from "react";

interface WaveMeshProps {
  theme?: "purple" | "green" | "orange" | "dark" | "gold" | "subtle";
  className?: string;
  showDots?: boolean;
  intensity?: "light" | "medium" | "vibrant";
}

export const WaveMesh: React.FC<WaveMeshProps> = ({
  theme = "purple",
  className = "",
  showDots = true,
  intensity = "vibrant",
}) => {
  // Theme gradients & stroke colors matching the design system
  const themeConfig = {
    purple: {
      bg: "radial-gradient(ellipse at 50% 40%, #B892FF 0%, #9561FF 40%, #6830E8 80%, #4715A8 100%)",
      stroke: "rgba(255, 255, 255, 0.4)",
      strokeSecondary: "rgba(200, 243, 74, 0.25)",
      dotColor: "rgba(255, 255, 255, 0.2)",
    },
    green: {
      bg: "radial-gradient(ellipse at 50% 50%, #D8F86E 0%, #BDEE35 45%, #88C410 85%, #466F04 100%)",
      stroke: "rgba(16, 16, 16, 0.35)",
      strokeSecondary: "rgba(255, 74, 39, 0.25)",
      dotColor: "rgba(16, 16, 16, 0.15)",
    },
    orange: {
      bg: "radial-gradient(ellipse at 50% 50%, #FFA07A 0%, #FF623E 45%, #E53A15 85%, #A81E04 100%)",
      stroke: "rgba(255, 255, 255, 0.45)",
      strokeSecondary: "rgba(16, 16, 16, 0.2)",
      dotColor: "rgba(255, 255, 255, 0.22)",
    },
    gold: {
      bg: "radial-gradient(ellipse at 50% 50%, #F6D365 0%, #FDA085 70%, #E67E22 100%)",
      stroke: "rgba(16, 16, 16, 0.35)",
      strokeSecondary: "rgba(255, 255, 255, 0.3)",
      dotColor: "rgba(16, 16, 16, 0.15)",
    },
    dark: {
      bg: "radial-gradient(ellipse at 50% 50%, #2A2A2A 0%, #171717 60%, #0D0D0D 100%)",
      stroke: "rgba(255, 255, 255, 0.18)",
      strokeSecondary: "rgba(167, 122, 255, 0.3)",
      dotColor: "rgba(255, 255, 255, 0.08)",
    },
    subtle: {
      bg: "transparent",
      stroke: "rgba(16, 16, 16, 0.12)",
      strokeSecondary: "rgba(255, 74, 39, 0.12)",
      dotColor: "rgba(16, 16, 16, 0.05)",
    },
  };

  const current = themeConfig[theme];

  // Mathematical sine paths to create topological contour wave ribbons
  // exactly evoking the 3D wave mesh seen in the reference screenshots
  const paths = [
    "M0,60 C320,130 520,10 800,80 C1080,150 1280,20 1600,90",
    "M0,80 C300,160 540,25 800,100 C1060,175 1300,35 1600,110",
    "M0,100 C280,190 560,40 800,120 C1040,200 1320,50 1600,130",
    "M0,120 C260,220 580,55 800,140 C1020,225 1340,65 1600,150",
    "M0,140 C240,250 600,70 800,160 C1000,250 1360,80 1600,170",
    "M0,160 C220,280 620,85 800,180 C980,275 1380,95 1600,190",
    "M0,180 C200,310 640,100 800,200 C960,300 1400,110 1600,210",
    "M0,200 C180,340 660,115 800,220 C940,325 1420,125 1600,230",
    "M0,220 C160,370 680,130 800,240 C920,350 1440,140 1600,250",
    "M0,240 C140,400 700,145 800,260 C900,375 1460,155 1600,270",
    "M0,260 C120,430 720,160 800,280 C880,400 1480,170 1600,290",
    "M0,280 C100,460 740,175 800,300 C860,425 1500,185 1600,310",
    "M0,300 C80,490 760,190 800,320 C840,450 1520,200 1600,330",
  ];

  return (
    <div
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

      {/* SVG Wave Mesh */}
      <svg
        viewBox="0 0 1600 500"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`grad-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={current.stroke} stopOpacity="0.8" />
            <stop offset="50%" stopColor={current.strokeSecondary} stopOpacity="0.6" />
            <stop offset="100%" stopColor={current.stroke} stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {paths.map((d, index) => (
          <path
            key={index}
            d={d}
            stroke={`url(#grad-${theme})`}
            strokeWidth={index % 3 === 0 ? "1.8" : "1.2"}
            strokeDasharray={index % 4 === 2 ? "4 4" : undefined}
            opacity={0.35 + (index / paths.length) * 0.55}
          />
        ))}

        {/* Dynamic cross-contour lines */}
        {[200, 400, 600, 800, 1000, 1200, 1400].map((x, i) => (
          <path
            key={`cross-${i}`}
            d={`M${x},0 Q${x + 60},250 ${x - 40},500`}
            stroke={current.stroke}
            strokeWidth="0.8"
            strokeDasharray="2 6"
            opacity="0.3"
          />
        ))}
      </svg>
    </div>
  );
};

export default WaveMesh;
