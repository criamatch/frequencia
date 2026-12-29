import React from "react";
import { motion } from "framer-motion";
import { PAIN_POINTS } from "@/data/kitData";

export function PainPointsSection() {
  return (
    <section id="para-quem-e" className="py-18 sm:py-24 bg-[#FAF8F5] border-b border-[#DED6CA]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222] mb-3">
              Para quem é o Kit Frequência
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#221E1C]">
              Você não precisa de mais ideias. Precisa de um lugar claro para decidir e executar.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-[17px] leading-relaxed text-[#524A44]">
              O método foi criado para mulheres que querem crescer na carreira, nos negócios e na
              vida pessoal — mas cansaram de começar empolgadas e perder o ritmo na terceira semana.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PAIN_POINTS.map((point, index) => (
            <motion.article
              key={point.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group rounded-2xl bg-[#ECE7DF]/55 hover:bg-[#ECE7DF] border border-[#DDD5C9] p-6 sm:p-8 transition-colors duration-200"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <span
                  className="text-2xl sm:text-3xl font-extrabold text-[#C63222]/55 group-hover:text-[#C63222] transition-colors leading-none pt-0.5 tabular-nums"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {point.number}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#221E1C] tracking-[-0.015em]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#524A44]">
                    {point.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Editorial transition callout */}
        <div className="mt-8 rounded-2xl bg-[#221E1C] text-[#FAF8F5] px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-base sm:text-lg leading-snug max-w-[62ch]">
            <span className="font-editorial italic text-xl sm:text-2xl text-[#FDF2A6] mr-2">
              Em vez de um aplicativo cheio de botões,
            </span>
            você recebe um sistema enxuto que já pensa a estrutura por você — e ainda aprende cada
            aba ao vivo comigo.
          </p>
          <a
            href="#planilhas"
            className="shrink-0 inline-flex items-center justify-center rounded-full bg-[#FDF2A6] hover:bg-[#F7E782] text-[#221E1C] font-bold text-sm px-5 py-2.5 transition-colors"
          >
            Explorar as 8 planilhas
          </a>
        </div>
      </div>
    </section>
  );
}
