import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { label: "Para quem é", href: "#para-quem-e" },
  { label: "As 8 planilhas", href: "#planilhas" },
  { label: "Caderno + 1h", href: "#caderno-e-encontro" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas", href: "#duvidas" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#ECE7DF]/90 backdrop-blur-md border-b border-[#D9D1C5]/80">
      <div className="container h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <BrandMark />

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4A433E] hover:text-[#C63222] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#investimento"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#C63222] hover:bg-[#A52618] text-[#FAF8F5] text-sm font-semibold px-5 py-2.5 shadow-sm transition-all duration-200 hover:shadow-md"
          >
            Quero o meu kit
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4CBBF] bg-[#FAF8F5]/80 text-[#221E1C] hover:border-[#C63222] hover:text-[#C63222] transition-colors"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D9D1C5] bg-[#FAF8F5] px-5 py-5 shadow-lg">
          <nav className="flex flex-col gap-3" aria-label="Navegação mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-[#221E1C] hover:text-[#C63222] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#investimento"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C63222] hover:bg-[#A52618] text-[#FAF8F5] text-sm font-semibold px-5 py-3 transition-colors"
            >
              Quero o meu kit — R$ 380
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
