import React, { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn, Quote } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { TESTIMONIALS, type TestimonialItem } from "@/data/kitData";

export function TestimonialsSection() {
  const [selected, setSelected] = useState<TestimonialItem | null>(null);

  return (
    <section id="depoimentos" className="py-18 sm:py-24 bg-[#ECE7DF]">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222] mb-3">
              O que elas dizem
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#221E1C]">
              Quem já passou pelo método.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#524A44] max-w-md">
            Mensagens reais de alunas enviadas no WhatsApp, com os nomes cobertos. Clique em
            qualquer print para ler ampliado.
          </p>
        </div>

        {/* Balanced 3-Column Editorial Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="break-inside-avoid rounded-2xl bg-[#FAF8F5] border border-[#D8D0C4] overflow-hidden shadow-[0_12px_30px_-20px_rgba(34,30,28,0.22)] hover:shadow-[0_18px_38px_-18px_rgba(34,30,28,0.3)] transition-shadow"
            >
              {/* Pull-Quote Header */}
              <div className="p-5 pb-4 border-b border-[#EAE3D8]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C63222]">
                    <Quote className="w-3.5 h-3.5" />
                    {item.context}
                  </span>
                </div>
                <p className="text-[15px] sm:text-base font-bold leading-snug text-[#221E1C]">
                  {item.pullQuote}
                </p>
              </div>

              {/* Real WhatsApp Screenshot from PDF */}
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group relative block w-full text-left bg-[#F3EFE9] p-3 focus:outline-none"
                aria-label={`Ampliar depoimento: ${item.context}`}
              >
                <div className="relative rounded-xl overflow-hidden border border-[#DFD8CE] bg-white">
                  <img
                    src={item.image}
                    alt={`Mensagem real de aluna no WhatsApp: ${item.pullQuote}`}
                    loading="lazy"
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#221E1C]/85 text-white text-[11px] font-semibold px-2.5 py-1 opacity-90 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3 h-3" />
                    Ampliar
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg sm:max-w-xl bg-[#FAF8F5] border-[#D8D0C4] max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-base sm:text-lg font-extrabold text-[#221E1C] pr-6">
                  {selected.pullQuote}
                </DialogTitle>
                <DialogDescription className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C63222]">
                  {selected.context} · Print original do WhatsApp
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2 rounded-xl overflow-hidden border border-[#DFD8CE] bg-white">
                <img
                  src={selected.image}
                  alt={`Depoimento ampliado: ${selected.pullQuote}`}
                  className="w-full h-auto block"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
