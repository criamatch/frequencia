import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/kitData";

export function JourneyAndAboutSection() {
  return (
    <>
      {/* Como funciona na prática */}
      <section id="como-funciona" className="py-18 sm:py-24 bg-[#ECE7DF]">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222] mb-3">
                Como funciona na prática
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#221E1C]">
                Do primeiro clique aos seus 90 dias rodando sem enrolação.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#524A44] max-w-sm">
              Sem burocracia, sem login complicado e sem esperar o mês perfeito para começar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="relative rounded-2xl bg-[#FAF8F5] border border-[#D8D0C4] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="text-3xl font-extrabold text-[#C63222] leading-none tabular-nums"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.step}
                    </span>
                    {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#B5AAA0] hidden lg:block" />
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#221E1C] leading-snug">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#524A44]">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 h-1 w-10 rounded-full bg-[#C63222]/25" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre Amanda Tobias */}
      <section id="sobre" className="py-18 sm:py-22 bg-[#FAF8F5] border-y border-[#DED6CA]">
        <div className="container">
          <div className="rounded-3xl bg-[#ECE7DF]/75 border border-[#D8D0C4] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#221E1C] text-[#FAF8F5] p-7 sm:p-8 relative overflow-hidden">
                <div
                  className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#C63222]/25 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E06B58]">
                  Quem está por trás
                </p>
                <h3 className="mt-2 text-3xl sm:text-[2.15rem] font-extrabold tracking-[-0.03em] leading-tight">
                  Amanda Tobias
                </h3>
                <p className="mt-1.5 text-sm text-[#CFC8BF]">
                  Criadora da Rascunho e do método Frequência
                </p>

                <blockquote className="mt-6 pt-6 border-t border-white/12 font-editorial italic text-xl sm:text-2xl leading-snug text-[#FDF2A6]">
                  “A cabeça é ótima para criar, mas péssima para guardar e executar. Clareza é
                  colocar tudo onde dá para ver — e agir toda semana.”
                </blockquote>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222]">
                Sobre a criadora
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#221E1C]">
                Comunicação direta, olhar estratégico e método que cabe na vida real.
              </h2>
              <p className="text-[15.5px] sm:text-base leading-relaxed text-[#4A433E]">
                Amanda Tobias uniu a paixão por papelaria autoral — à frente da{" "}
                <strong className="text-[#221E1C]">Rascunho</strong> — com a experiência prática em
                mentorias individuais para criar o{" "}
                <strong className="text-[#221E1C]">método Frequência</strong>.
              </p>
              <p className="text-[15.5px] sm:text-base leading-relaxed text-[#4A433E]">
                Quem passa pelos encontros com a Amanda destaca sempre a mesma combinação:
                comunicação clara e objetiva, zero romantização e aqueles direcionamentos certeiros
                que destravam atitudes práticas já a partir da primeira conversa.
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <span className="rounded-full bg-white border border-[#D8D0C4] px-4 py-1.5 text-xs font-semibold text-[#221E1C]">
                  Fundadora da Rascunho
                </span>
                <span className="rounded-full bg-white border border-[#D8D0C4] px-4 py-1.5 text-xs font-semibold text-[#221E1C]">
                  Criadora do método Frequência
                </span>
                <span className="rounded-full bg-white border border-[#D8D0C4] px-4 py-1.5 text-xs font-semibold text-[#221E1C]">
                  Mentoria prática e direta ao ponto
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
