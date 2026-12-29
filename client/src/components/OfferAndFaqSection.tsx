import React from "react";
import { motion } from "framer-motion";
import { Check, MessageCircle, ShieldCheck, ArrowUpRight, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  OFFER_CHECKLIST,
  FAQ_ITEMS,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
  trackWhatsAppClick,
} from "@/data/kitData";
import { BrandMark } from "./BrandMark";

export function OfferAndFaqSection() {
  const whatsappHref = getWhatsAppUrl(
    "Oi Amanda! Vi a página do Kit Frequência e quero garantir o meu (R$ 380 via Pix)."
  );

  return (
    <>
      {/* Structured Investment Section */}
      <section id="investimento" className="py-18 sm:py-24 bg-[#FAF8F5] border-t border-[#DED6CA]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] bg-[#221E1C] text-[#FAF8F5] overflow-hidden shadow-[0_30px_70px_-28px_rgba(34,30,28,0.45)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Value Stack */}
              <div className="lg:col-span-7 p-8 sm:p-11 lg:p-12">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDF2A6] mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Kit completo · Digital + Físico + Ao vivo
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                  Tudo o que você recebe no Kit Frequência
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#C9C1B8] max-w-xl">
                  Sem assinaturas recorrentes e sem ferramentas pagas extras. Você adquire uma vez e
                  já sai com o sistema inteiro pronto para rodar nos próximos 90 dias.
                </p>

                <ul className="mt-8 space-y-4">
                  {OFFER_CHECKLIST.map((item) => (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#C63222] text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                      </span>
                      <div>
                        <p className="font-bold text-[15px] sm:text-base text-white leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-[#BEB6AC] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Price & Action Card */}
              <div className="lg:col-span-5 bg-[#FAF8F5] text-[#221E1C] p-8 sm:p-11 lg:p-12 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222]">
                  Investimento
                </p>

                <div className="mt-3 flex items-baseline gap-2">
                  <span
                    className="text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-[#C63222] tabular-nums"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    R$ 380
                  </span>
                </div>

                <p className="mt-3 text-sm sm:text-[15px] font-semibold text-[#221E1C]">
                  Pagamento único via Pix.
                </p>
                <p className="mt-1 text-sm text-[#5E5650]">
                  8 planilhas + 1 caderno da Rascunho + 1 hora individual comigo.
                </p>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("oferta_investimento")}
                  className="mt-7 w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C63222] hover:bg-[#A52618] text-[#FAF8F5] font-bold text-base px-7 py-4 shadow-[0_14px_30px_-10px_rgba(198,50,34,0.55)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chamar no WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="mt-6 pt-5 border-t border-[#E4DDD3] space-y-2.5 text-xs text-[#5E5650]">
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#C63222] shrink-0" />
                    Atendimento direto pelo WhatsApp {WHATSAPP_DISPLAY}
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C63222] shrink-0" />
                    Agendamento da 1h ao vivo e envio do caderno combinados na hora
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="duvidas" className="py-16 sm:py-22 bg-[#ECE7DF]">
        <div className="container max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222] mb-3">
              Perguntas frequentes
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#221E1C]">
              Dúvidas antes de começar?
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <AccordionItem
                key={item.question}
                value={`faq-${idx}`}
                className="rounded-2xl bg-[#FAF8F5] border border-[#D8D0C4] px-5 sm:px-6 data-[state=open]:border-[#C63222]/45 transition-colors"
              >
                <AccordionTrigger className="py-5 text-left text-base sm:text-[17px] font-bold text-[#221E1C] hover:no-underline hover:text-[#C63222]">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm sm:text-[15px] leading-relaxed text-[#524A44]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-10 text-center">
            <p className="text-sm text-[#524A44]">
              Ficou com alguma dúvida específica sobre o kit ou sobre o envio do caderno?{" "}
              <a
                href={getWhatsAppUrl(
                  "Oi Amanda! Tenho uma dúvida rápida sobre o Kit Frequência."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("faq_duvidas")}
                className="font-bold text-[#C63222] underline underline-offset-4 hover:text-[#A52618]"
              >
                Pergunte direto no WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Signature Vermilion Footer (Faithful to PDF Page 4) */}
      <footer className="bg-[#C63222] text-[#FAF8F5]">
        <div className="container py-10 sm:py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <BrandMark variant="light" className="mb-3" />
              <p className="text-lg font-extrabold tracking-tight text-white">Amanda Tobias</p>
              <p className="text-sm text-[#FAF8F5]/85">
                Criadora da Rascunho e do método Frequência
              </p>
            </div>

            <div className="flex flex-col md:items-end gap-2 text-sm text-[#FAF8F5]/90">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("rodape")}
                  className="font-semibold hover:underline underline-offset-4"
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                <span aria-hidden="true" className="opacity-60">
                  ·
                </span>
                <a
                  href="https://instagram.com/ord.agencia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  @ord.agencia
                </a>
              </div>
              <p className="text-xs text-[#FAF8F5]/70">
                © {new Date().getFullYear()} Kit Frequência · Todos os direitos reservados
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp CTA */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("botao_flutuante")}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#221E1C] hover:bg-[#C63222] text-[#FAF8F5] text-xs sm:text-sm font-bold px-4 py-3 shadow-[0_12px_30px_-8px_rgba(34,30,28,0.5)] border border-white/15 transition-all duration-200 hover:-translate-y-0.5"
        aria-label="Chamar Amanda Tobias no WhatsApp"
      >
        <MessageCircle className="w-4 h-4 text-[#FDF2A6]" />
        <span className="hidden sm:inline">Garantir no WhatsApp</span>
      </a>
    </>
  );
}
