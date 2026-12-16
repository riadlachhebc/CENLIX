import React from "react";
import Link from "next/link";
import Image from "next/image";
import cenlixMark from "@/assets/brand/cenlix-mark.png";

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
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  return (
    <Link
      href="/"
      aria-label="CENLIX Home"
      className={`inline-flex items-center gap-2.5 font-display uppercase select-none transition-transform duration-200 hover:scale-[1.02] ${className}`}
    >
      {/* CENLIX brand mark */}
      <Image
        src={cenlixMark}
        alt=""
        aria-hidden="true"
        priority
        sizes="48px"
        className={`shrink-0 object-contain ${iconSizes[size]}`}
      />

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
