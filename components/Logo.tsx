import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light" | "auto";
  size?: "sm" | "md" | "lg";
  showIconOnly?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = "light",
  size = "md",
  showIconOnly = false,
  className = "",
}) => {
  const isLight = variant === "light";

  const sizeClasses = {
    sm: "h-6 text-xl tracking-tight",
    md: "h-8 text-2xl tracking-tighter",
    lg: "h-10 text-3xl tracking-tighter",
  };

  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  return (
    <Link
      href="/"
      aria-label="CENLIX Home"
      className={`inline-flex items-center gap-2.5 font-display uppercase select-none transition-transform duration-200 hover:scale-[1.02] ${className}`}
    >
      {/* CENLIX Stream Prism Emblem */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Outer faceted geometric emblem */}
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="10"
            fill={isLight ? "#1A1A1A" : "#FFFFFF"}
            stroke={isLight ? "rgba(255,255,255,0.15)" : "rgba(16,16,16,0.1)"}
            strokeWidth="1.5"
          />
          {/* Dynamic forward stream shape / geometric lightning facet in Coral Orange */}
          <path
            d="M13 10L24 10L19 20L28 20L15 31L18 22L11 22L13 10Z"
            fill="#FF4A27"
          />
          {/* Subtle accent facet */}
          <path
            d="M24 10L27 10L23 18L28 20L21 21L24 10Z"
            fill="#FFA38F"
            opacity="0.9"
          />
        </svg>
      </div>

      {!showIconOnly && (
        <span
          className={`font-display tracking-wider leading-none transition-colors ${
            isLight ? "text-white" : "text-brand-black"
          } ${sizeClasses[size]}`}
          style={{ letterSpacing: "0.06em" }}
        >
          CENLIX
        </span>
      )}
    </Link>
  );
};

export default Logo;
