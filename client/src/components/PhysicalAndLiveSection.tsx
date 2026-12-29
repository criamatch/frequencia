import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Video, CheckCircle2, PenTool, Calendar } from "lucide-react";

const LIVE_SESSION_ITEMS = [
  {
    step: "1",
    title: "Tour prático por cada uma das 8 planilhas",
    text: "Passamos juntas pela lógica de preenchimento para você nunca olhar para uma aba sem saber o que fazer.",
  },
  {
    step: "2",
    title: "Leitura dos seus padrões na aba Quem eu sou",
    text: "Olhamos juntas para o que te move, o que mais te trava hoje e onde sua energia está vazando.",
  },
  {
    step: "3",
    title: "Saída com suas 3 metas e semana 1 definida",
    text: "Você encerra a chamada sabendo exatamente qual é o próximo passo dos seus próximos 90 dias.",
  },
];

export function PhysicalAndLiveSection() {
  return (
    <section
      id="caderno-e-encontro"
      className="py-18 sm:py-24 bg-[#FAF8F5] border-y border-[#DED6CA]"
    >
      <div className="container">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222] mb-3">
            Muito além de planilhas
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#221E1C]">
            Digital para organizar. Papel para sustentar. Encontro ao vivo para destravar.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#524A44]">
            Planilha solta vira arquivo esquecido na pasta de downloads. Por isso o Kit Frequência
            combina três formatos que se reforçam todos os dias.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Card 1: O Caderno Físico da Rascunho */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-[#ECE7DF] border border-[#D8D0C4] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#D8D0C4] px-3.5 py-1.5 text-xs font-bold text-[#221E1C] mb-5">
                <BookOpen className="w-3.5 h-3.5 text-[#C63222]" />
                Item físico incluso no kit
              </div>

              <h3 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-[-0.025em] text-[#221E1C] leading-tight">
                1 caderno físico da Rascunho
              </h3>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#4E4640]">
                Escrever à mão muda a relação com as suas metas. Na primeira folha do seu caderno
                espiral <strong className="text-[#221E1C]">Escreva Aqui</strong>, você passa a limpo
                o seu <strong className="text-[#221E1C]">Mapa do Ano</strong> — para lembrar quem
                decidiu ser antes mesmo de abrir o celular.
              </p>

              {/* Tactile Editorial Mockup of the Rascunho Notebook (Open to Page 1: Mapa do Ano) */}
              <div className="mt-7 relative rounded-2xl bg-[#FAF8F5] border border-[#D6CEC2] shadow-[0_18px_40px_-20px_rgba(34,30,28,0.25)] overflow-hidden">
                <div className="grid grid-cols-12">
                  {/* Spiral Spine + Cover Edge */}
                  <div className="col-span-3 sm:col-span-3 bg-[#221E1C] text-[#FAF8F5] p-3.5 flex flex-col justify-between border-r-4 border-dashed border-[#A89E93]/40">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C9C1B8]">
                      Rascunho
                    </span>
                    <div className="my-4">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-[#E06B58] font-bold">
                        Aqui
                      </p>
                      <p
                        className="text-lg sm:text-xl font-extrabold tracking-tight leading-none text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        ESCREVA
                      </p>
                    </div>
                    <span className="text-[9px] text-[#9F968C] leading-tight">
                      Anote para não esquecer
                    </span>
                  </div>

                  {/* Open Page 1 — Mapa do Ano */}
                  <div className="col-span-9 sm:col-span-9 p-5 sm:p-6 bg-[#FFFDF9] relative">
                    <div className="flex items-center justify-between border-b border-[#E8E0D5] pb-2 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C63222]">
                        Folha 01 · Mapa do Ano
                      </span>
                      <PenTool className="w-3.5 h-3.5 text-[#8A8076]" />
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-[13px]">
                      <div className="border-b border-dotted border-[#DDD5C9] pb-1.5">
                        <span className="text-[10px] uppercase tracking-wider text-[#7A7067] block">
                          Neste ano eu decidi ser...
                        </span>
                        <span className="font-editorial italic text-base sm:text-lg text-[#221E1C]">
                          uma mulher que termina o que começa.
                        </span>
                      </div>
                      <div className="border-b border-dotted border-[#DDD5C9] pb-1.5">
                        <span className="text-[10px] uppercase tracking-wider text-[#7A7067] block">
                          Minha palavra de intenção
                        </span>
                        <span className="font-editorial italic text-base sm:text-lg text-[#C63222]">
                          Frequência
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-0.5 text-[11px] text-[#524A44]">
                        <span>3 metas claras + revisão quinzenal</span>
                        <span className="rounded bg-[#FDF2A6] px-2 py-0.5 font-semibold text-[#221E1C]">
                          No papel
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-6 pt-5 border-t border-[#D8D0C4] space-y-2 text-sm text-[#4A433E]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C63222] shrink-0" />
                Caderno espiral autoral da marca Rascunho enviado para você
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C63222] shrink-0" />
                Ideal para manter aberto na mesa durante os seus 90 dias
              </li>
            </ul>
          </motion.div>

          {/* Card 2: 1 Hora Individual ao Vivo com Amanda Tobias */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl bg-[#221E1C] text-[#FAF8F5] p-7 sm:p-9 flex flex-col justify-between shadow-[0_24px_60px_-24px_rgba(34,30,28,0.45)]"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-[#FDF2A6] mb-5">
                <Video className="w-3.5 h-3.5" />
                Encontro individual · Não é aula gravada
              </div>

              <h3 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-[-0.025em] text-[#FAF8F5] leading-tight">
                1 hora ao vivo comigo
              </h3>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#CFC8BF]">
                O maior motivo de abandono de qualquer método é ficar sozinha na hora de começar. No
                nosso encontro individual, eu sento com você online para transformar o kit no{" "}
                <strong className="text-white">seu plano real</strong>.
              </p>

              <div className="mt-7 space-y-4">
                {LIVE_SESSION_ITEMS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 flex items-start gap-3.5"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-full bg-[#C63222] text-white text-xs font-extrabold flex items-center justify-center mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm sm:text-[15px] text-white leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-[13.5px] leading-relaxed text-[#C2BAB0]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/12 flex items-center justify-between gap-3 text-xs sm:text-sm text-[#CFC8BF]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#E06B58] shrink-0" />
                Horário combinado diretamente no WhatsApp
              </span>
              <span className="shrink-0 font-bold text-[#FDF2A6]">Incluso nos R$ 380</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
