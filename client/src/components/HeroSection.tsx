import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Sparkles, Check } from "lucide-react";

const PILLARS = [
  {
    value: "8",
    label: "planilhas",
    detail:
      "Teia da vida, projetos abertos, financeiro, o que me limita e mais. Você preenche só as células amarelas.",
  },
  {
    value: "1",
    label: "caderno da Rascunho",
    detail:
      "Papelaria física autoral para escrever o seu Mapa do Ano à mão e tirar suas metas das telas.",
  },
  {
    value: "1h",
    label: "comigo ao vivo",
    detail:
      "Encontro individual para eu te explicar cada planilha, ler seus padrões e você sair sabendo usar.",
  },
];

export function HeroSection() {
  return (
    <section id="o-kit" className="relative overflow-hidden">
      {/* Main Hero */}
      <div className="container pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4CBBF] bg-[#FAF8F5]/90 px-3.5 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C63222]" />
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C63222]">
                Kit Frequência · Método 90 dias
              </span>
            </div>

            <h1 className="text-[2.65rem] sm:text-[3.5rem] lg:text-[4.15rem] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#C63222] max-w-[14ch]">
              Ideia na cabeça não vira realidade.
            </h1>

            <p className="mt-6 text-lg sm:text-[1.22rem] leading-[1.58] text-[#2F2A27] max-w-[50ch]">
              A cabeça é boa pra ter ideia, não pra executar. Coloque onde dá pra ver e comece no mês
              em que você está — com um sistema simples que une{" "}
              <span className="font-semibold text-[#221E1C]">
                planilhas prontas, papel e orientação individual
              </span>
              .
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#investimento"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C63222] hover:bg-[#A52618] text-[#FAF8F5] font-semibold text-base px-7 py-4 shadow-[0_10px_25px_-8px_rgba(198,50,34,0.45)] transition-all duration-200 hover:-translate-y-0.5"
              >
                Quero o meu kit
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#planilhas"
                className="inline-flex items-center gap-2 rounded-full border border-[#C9BFB2] bg-[#FAF8F5]/80 hover:bg-[#FAF8F5] hover:border-[#221E1C] text-[#221E1C] font-semibold text-sm sm:text-base px-6 py-4 transition-all duration-200"
              >
                Ver as 8 planilhas por dentro
                <ArrowDownRight className="w-4 h-4 text-[#C63222]" />
              </a>
            </div>

            {/* Value micro-trust row */}
            <div className="mt-8 pt-6 border-t border-[#D8D0C4] w-full max-w-[540px] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#4D4640]">
              <span className="inline-flex items-center gap-2 font-medium text-[#221E1C]">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FDF2A6] border border-[#E5D46B]">
                  <Check className="w-3 h-3 text-[#221E1C]" />
                </span>
                Preencha só as células amarelas
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C63222]" />
                <span>
                  <strong className="text-[#221E1C]">R$ 380</strong> · pagamento único via Pix
                </span>
              </span>
            </div>
          </motion.div>

          {/* Right Portrait Column — Official PDF Photo of Amanda Tobias */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[400px] lg:max-w-[430px]">
              {/* Subtle architectural offset frame */}
              <div
                className="hidden sm:block absolute -inset-3 rounded-[2.25rem] border border-[#D4CBBF] bg-[#FAF8F5]/40 -z-10 translate-x-2 translate-y-2"
                aria-hidden="true"
              />

              <div className="relative rounded-[2rem] overflow-hidden shadow-[0_24px_60px_-20px_rgba(34,30,28,0.28)] bg-[#E3DCD3] aspect-[2/3]">
                <img
                  src="/images/amanda-hero.jpg"
                  alt="Amanda Tobias segurando o caderno físico Escreva Aqui da Rascunho"
                  className="w-full h-full object-cover object-center"
                />

                {/* Clean subtle caption overlay at bottom */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#221E1C]/88 backdrop-blur-md px-4 py-3 text-[#FAF8F5] flex items-center justify-between gap-3 border border-white/10">
                  <div>
                    <p className="text-sm font-bold leading-tight">Amanda Tobias</p>
                    <p className="text-xs text-[#D8D0C4] mt-0.5">
                      Criadora da Rascunho e do método Frequência
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#FDF2A6] text-[#221E1C] text-[11px] font-bold px-2.5 py-1">
                    +1h ao vivo
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Signature Dark Charcoal 3-Pillar Bar (Direct evolution from PDF) */}
      <div className="bg-[#221E1C] text-[#FAF8F5] border-y border-white/10">
        <div className="container py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-0 md:divide-x md:divide-white/12">
            {PILLARS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`${idx === 0 ? "md:pr-9" : idx === 1 ? "md:px-9" : "md:pl-9"}`}
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className="text-5xl sm:text-[3.5rem] font-extrabold leading-none tracking-[-0.03em] text-[#E06B58]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.value}
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-[#FAF8F5]">
                    {item.label}
                  </span>
                </div>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#C9C1B8]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
