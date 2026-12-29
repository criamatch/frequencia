import React from "react";

interface BrandMarkProps {
  variant?: "default" | "light";
  className?: string;
}

export function BrandMark({ variant = "default", className = "" }: BrandMarkProps) {
  const isLight = variant === "light";

  return (
    <a
      href="#"
      className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}
      aria-label="Kit Frequência — Início"
    >
      <span
        className={`relative inline-flex items-center justify-center font-extrabold tracking-tight leading-none text-2xl select-none transition-transform duration-200 group-hover:-translate-y-0.5 ${
          isLight ? "text-[#FAF8F5]" : "text-[#C63222]"
        }`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        F
        <span
          className={`inline-block ml-0.5 -mt-2 text-lg leading-none ${
            isLight ? "text-[#FDF2A6]" : "text-[#C63222]"
          }`}
          aria-hidden="true"
        >
          ’
        </span>
      </span>
      <span
        className={`text-[13px] font-bold tracking-[0.22em] uppercase ${
          isLight ? "text-[#FAF8F5]/95" : "text-[#C63222]"
        }`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        FREQUÊNCIA
      </span>
    </a>
  );
}
