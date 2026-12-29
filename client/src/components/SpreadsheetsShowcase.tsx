import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  RotateCcw,
} from "lucide-react";
import { SHEETS_META, PHASE_LABELS, type SheetPhase } from "@/data/kitData";

/* ----------------------------- 01 TEIA DA VIDA ----------------------------- */
const INITIAL_TEIA = [
  { area: "Saúde e energia", short: "Saúde", score: 6, note: "Cansaço no fim do dia" },
  { area: "Finanças", short: "Finanças", score: 5, note: "Sobra pouco no mês" },
  { area: "Carreira e trabalho", short: "Carreira", score: 7, note: "Gosto, mas me cobro demais" },
  { area: "Família", short: "Família", score: 8, note: "Presente e perto" },
  { area: "Relacionamento", short: "Relação", score: 7, note: "Ótimo" },
  { area: "Amizades e comunidade", short: "Amizades", score: 6, note: "Poucos encontros" },
  { area: "Espiritualidade", short: "Espirit.", score: 4, note: "Fui me afastando" },
  { area: "Lazer e descanso", short: "Lazer", score: 5, note: "Sem tempo pra mim" },
  { area: "Crescimento pessoal", short: "Crescim.", score: 6, note: "Quero aprender mais" },
  { area: "Casa e organização", short: "Casa", score: 5, note: "Casa bagunçada" },
];

function Sheet01Teia() {
  const [rows, setRows] = useState(INITIAL_TEIA);

  const avg = useMemo(() => {
    const sum = rows.reduce((acc, r) => acc + r.score, 0);
    return (sum / rows.length).toFixed(1).replace(".", ",");
  }, [rows]);

  const updateScore = (idx: number, delta: number) => {
    setRows((prev) =>
      prev.map((row, i) =>
        i === idx ? { ...row, score: Math.max(0, Math.min(10, row.score + delta)) } : row
      )
    );
  };

  const isModified = rows.some((r, idx) => r.score !== INITIAL_TEIA[idx].score);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center">
      <div className="xl:col-span-7 overflow-x-auto">
        <table className="w-full text-xs sm:text-[13px] border-collapse">
          <thead>
            <tr className="bg-[#C63222] text-white text-left">
              <th className="py-2.5 px-3 font-semibold rounded-tl-lg">Área</th>
              <th className="py-2.5 px-2.5 font-semibold text-center whitespace-nowrap">
                1) Nota hoje
              </th>
              <th className="py-2.5 px-2.5 font-semibold text-center whitespace-nowrap hidden sm:table-cell">
                2) Fim 90 dias
              </th>
              <th className="py-2.5 px-3 font-semibold rounded-tr-lg">
                O que está por trás dessa nota
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4DDD3]">
            {rows.map((row, idx) => (
              <tr key={row.area} className="bg-white">
                <td className="py-1.5 px-3 font-medium text-[#221E1C] whitespace-nowrap">
                  {row.area}
                </td>
                <td className="py-1 px-2 text-center yellow-cell border-x border-[#E5D46B]">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateScore(idx, -1)}
                      className="w-5 h-5 rounded bg-white/80 hover:bg-white border border-[#D4C364] text-[#221E1C] font-bold leading-none flex items-center justify-center transition-colors"
                      aria-label={`Diminuir nota de ${row.area}`}
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-bold tabular-nums text-[#221E1C]">
                      {row.score}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateScore(idx, 1)}
                      className="w-5 h-5 rounded bg-white/80 hover:bg-white border border-[#D4C364] text-[#221E1C] font-bold leading-none flex items-center justify-center transition-colors"
                      aria-label={`Aumentar nota de ${row.area}`}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="py-1.5 px-2 text-center bg-[#EFECE8] text-[#9A9188] text-[11px] hidden sm:table-cell">
                  90d
                </td>
                <td className="py-1.5 px-3 yellow-cell text-[#3E3833]">{row.note}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#FAF8F5] border-t-2 border-[#D4CBBF] font-bold text-[#221E1C]">
              <td className="py-2 px-3">Média geral</td>
              <td className="py-2 px-2 text-center tabular-nums text-[#C63222] text-sm">{avg}</td>
              <td className="hidden sm:table-cell" />
              <td className="py-2 px-3 text-right">
                {isModified && (
                  <button
                    type="button"
                    onClick={() => setRows(INITIAL_TEIA)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C63222] hover:underline"
                  >
                    <RotateCcw className="w-3 h-3" /> Restaurar exemplo
                  </button>
                )}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="xl:col-span-5 flex flex-col items-center justify-center rounded-xl bg-[#FAF8F5] border border-[#E5DDD2] p-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5E5650] mb-1">
          Sua teia (em tempo real)
        </p>
        <div className="w-full h-[270px] sm:h-[290px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="72%" data={rows}>
              <PolarGrid stroke="#D6CEC3" />
              <PolarAngleAxis
                dataKey="short"
                tick={{ fill: "#3B3530", fontSize: 11, fontWeight: 500 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 10]}
                tick={false}
                axisLine={false}
              />
              <Radar
                name="Hoje"
                dataKey="score"
                stroke="#C63222"
                strokeWidth={2.2}
                strokeDasharray="5 3"
                fill="#C63222"
                fillOpacity={0.2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-[#6B625B] text-center">
          Média atual: <strong className="text-[#C63222]">{avg}</strong> · Clique em{" "}
          <span className="font-semibold">- / +</span> nas células amarelas para testar
        </p>
      </div>
    </div>
  );
}

/* ----------------------------- 02 QUEM EU SOU ------------------------------ */
const QUEM_EU_SOU_ROWS = [
  {
    q: "O que me move de verdade?",
    a: "Liberdade e ver as pessoas evoluindo",
  },
  {
    q: "Quais são meus 3 pontos fortes?",
    a: "Comunicação, disciplina e criatividade",
  },
  {
    q: "O que eu faço tão bem que nem percebo?",
    a: "Organizar ideias de forma simples",
  },
  {
    q: "O que mais me trava hoje?",
    a: "Cobrar perfeição antes de postar",
  },
  {
    q: "Quando eu estou no meu melhor, como é meu dia?",
    a: "Acordo cedo, treino, trabalho focado e termino sem culpa",
  },
];

function Sheet02QuemEuSou() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs sm:text-sm border-collapse">
        <thead>
          <tr className="bg-[#C63222] text-white text-left">
            <th className="py-3 px-4 font-semibold w-[44%] rounded-tl-lg">Pergunta</th>
            <th className="py-3 px-4 font-semibold rounded-tr-lg">Minha resposta</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E4DDD3]">
          {QUEM_EU_SOU_ROWS.map((row) => (
            <tr key={row.q}>
              <td className="py-3.5 px-4 bg-[#FAF8F5] font-semibold text-[#221E1C] align-top">
                {row.q}
              </td>
              <td className="py-3.5 px-4 yellow-cell text-[#2F2A27] border-l border-[#E5D46B]">
                {row.a}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* --------------------------- 03 PROJETOS ABERTOS --------------------------- */
type Decision = "Terminar" | "Pausar" | "Largar";

const INITIAL_PROJECTS: {
  name: string;
  area: string;
  decision: Decision;
  due: string;
  nextStep: string;
  status: string;
}[] = [
  {
    name: "Lançar curso online",
    area: "Carreira",
    decision: "Terminar",
    due: "20/03",
    nextStep: "Gravar as 2 últimas aulas",
    status: "Em andamento",
  },
  {
    name: "Reformar o escritório",
    area: "Casa",
    decision: "Pausar",
    due: "01/06",
    nextStep: "Retomar após o orçamento",
    status: "Não iniciado",
  },
  {
    name: "Canal no YouTube",
    area: "Carreira",
    decision: "Largar",
    due: "—",
    nextStep: "Não é prioridade agora",
    status: "Não iniciado",
  },
  {
    name: "Organizar as finanças",
    area: "Finanças",
    decision: "Terminar",
    due: "15/02",
    nextStep: "Preencher a planilha Financeiro",
    status: "Em andamento",
  },
  {
    name: "Voltar a treinar",
    area: "Saúde",
    decision: "Terminar",
    due: "10/02",
    nextStep: "Matrícula na academia",
    status: "Em andamento",
  },
];

const DECISION_ORDER: Decision[] = ["Terminar", "Pausar", "Largar"];
const DECISION_STYLES: Record<Decision, string> = {
  Terminar: "bg-[#CDEBD9] text-[#14532D] border-[#9BD6B3]",
  Pausar: "bg-[#FCE8B2] text-[#78350F] border-[#E8C56E]",
  Largar: "bg-[#FAD1CE] text-[#991B1B] border-[#EA9C96]",
};

function Sheet03Projetos() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);

  const cycleDecision = (idx: number) => {
    setProjects((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        const nextIdx = (DECISION_ORDER.indexOf(item.decision) + 1) % DECISION_ORDER.length;
        return { ...item, decision: DECISION_ORDER[nextIdx] };
      })
    );
  };

  const counts = useMemo(
    () => ({
      Terminar: projects.filter((p) => p.decision === "Terminar").length,
      Pausar: projects.filter((p) => p.decision === "Pausar").length,
      Largar: projects.filter((p) => p.decision === "Largar").length,
    }),
    [projects]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      <div className="xl:col-span-9 overflow-x-auto">
        <table className="w-full text-xs sm:text-[13px] border-collapse min-w-[560px]">
          <thead>
            <tr className="bg-[#C63222] text-white text-left">
              <th className="py-2.5 px-3 font-semibold rounded-tl-lg">Projeto</th>
              <th className="py-2.5 px-3 font-semibold">Área</th>
              <th className="py-2.5 px-3 font-semibold">Decisão</th>
              <th className="py-2.5 px-3 font-semibold">Prazo</th>
              <th className="py-2.5 px-3 font-semibold">Próximo passo</th>
              <th className="py-2.5 px-3 font-semibold rounded-tr-lg">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4DDD3]">
            {projects.map((p, idx) => (
              <tr key={p.name}>
                <td className="py-2.5 px-3 yellow-cell font-medium text-[#221E1C]">{p.name}</td>
                <td className="py-2.5 px-3 yellow-cell text-[#4A433E] border-l border-[#E5D46B]/70">
                  {p.area}
                </td>
                <td className="py-2 px-3 bg-white border-l border-[#E4DDD3]">
                  <button
                    type="button"
                    onClick={() => cycleDecision(idx)}
                    className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-bold transition-transform active:scale-95 ${DECISION_STYLES[p.decision]}`}
                    title="Clique para alternar a decisão"
                  >
                    {p.decision}
                  </button>
                </td>
                <td className="py-2.5 px-3 yellow-cell tabular-nums text-[#3E3833] border-l border-[#E5D46B]/70">
                  {p.due}
                </td>
                <td className="py-2.5 px-3 yellow-cell text-[#2F2A27] border-l border-[#E5D46B]/70">
                  {p.nextStep}
                </td>
                <td className="py-2.5 px-3 bg-[#FAF8F5] text-[#524A44] border-l border-[#E4DDD3] whitespace-nowrap">
                  {p.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="xl:col-span-3 rounded-xl bg-[#FAF8F5] border border-[#E5DDD2] p-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5E5650] mb-3">
          Resumo automático
        </p>
        <div className="space-y-2.5">
          {DECISION_ORDER.map((dec) => (
            <div
              key={dec}
              className="flex items-center justify-between rounded-lg bg-white border border-[#E8E1D7] px-3 py-2"
            >
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded border ${DECISION_STYLES[dec]}`}
              >
                {dec}
              </span>
              <span className="text-base font-extrabold tabular-nums text-[#221E1C]">
                {counts[dec]}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-[#6B625B] leading-snug">
          Clique nas tags de decisão na tabela para ver o resumo atualizar automaticamente.
        </p>
      </div>
    </div>
  );
}

/* -------------------------- 04 SONHOS E REALIDADE -------------------------- */
const SONHOS_ROWS = [
  { area: "Saúde e energia", sonho: "Corpo forte e energia", hoje: "Treino quando dá", nSonho: 8, nHoje: 5 },
  { area: "Finanças", sonho: "Reserva de 6 meses", hoje: "Tenho 2 meses", nSonho: 9, nHoje: 4 },
  { area: "Carreira e trabalho", sonho: "Trabalho que eu amo", hoje: "Gosto, mas me sobrecarrego", nSonho: 9, nHoje: 7 },
  { area: "Família", sonho: "Viajar com a família", hoje: "Sem data nem orçamento", nSonho: 9, nHoje: 6 },
  { area: "Relacionamento", sonho: "Mais tempo a dois", hoje: "Só no fim de semana", nSonho: 8, nHoje: 5 },
];

function Sheet04Sonhos() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs sm:text-[13px] border-collapse min-w-[580px]">
        <thead>
          <tr className="bg-[#C63222] text-white text-left">
            <th className="py-2.5 px-3 font-semibold rounded-tl-lg">Área</th>
            <th className="py-2.5 px-3 font-semibold">Meu sonho</th>
            <th className="py-2.5 px-3 font-semibold">Como está hoje</th>
            <th className="py-2.5 px-2.5 font-semibold text-center">Sonho</th>
            <th className="py-2.5 px-2.5 font-semibold text-center">Hoje</th>
            <th className="py-2.5 px-3 font-semibold text-center rounded-tr-lg">Distância</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E4DDD3]">
          {SONHOS_ROWS.map((row) => {
            const dist = row.nSonho - row.nHoje;
            const isPriority = dist >= 5;
            return (
              <tr key={row.area}>
                <td className="py-2.5 px-3 bg-[#FAF8F5] font-semibold text-[#221E1C]">
                  {row.area}
                </td>
                <td className="py-2.5 px-3 yellow-cell text-[#2F2A27] border-l border-[#E5D46B]/70">
                  {row.sonho}
                </td>
                <td className="py-2.5 px-3 yellow-cell text-[#3E3833] border-l border-[#E5D46B]/70">
                  {row.hoje}
                </td>
                <td className="py-2.5 px-2.5 yellow-cell text-center font-semibold tabular-nums border-l border-[#E5D46B]/70">
                  {row.nSonho}
                </td>
                <td className="py-2.5 px-2.5 yellow-cell text-center font-semibold tabular-nums border-l border-[#E5D46B]/70">
                  {row.nHoje}
                </td>
                <td
                  className={`py-2.5 px-3 text-center font-extrabold tabular-nums border-l border-[#E4DDD3] ${
                    isPriority
                      ? "bg-[#FAD1CE] text-[#991B1B]"
                      : "bg-white text-[#221E1C]"
                  }`}
                >
                  {dist}
                  {isPriority && (
                    <span className="ml-1.5 text-[10px] font-bold uppercase tracking-wider">
                      Foco
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------ 05 FINANCEIRO ------------------------------ */
const ENTRADAS = [
  { label: "Salário", value: 6500 },
  { label: "Freelas", value: 1200 },
];

const FIXOS = [
  { label: "Aluguel", value: 2200 },
  { label: "Mercado", value: 1200 },
  { label: "Transporte", value: 450 },
  { label: "Internet e celular", value: 250 },
  { label: "Academia", value: 120 },
];

function formatBRL(val: number) {
  return val.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}

function Sheet05Financeiro() {
  const [savePct, setSavePct] = useState(10);

  const totalIn = 7700;
  const totalFixed = 4220;
  const guardValue = (totalIn * savePct) / 100;
  const leftMonth = totalIn - totalFixed - guardValue;
  const leftWeek = leftMonth / 4;
  const leftDay = leftMonth / 30;
  const reserveHave = 9000;
  const reserveGoal = totalFixed * 6;
  const reserveMissing = Math.max(0, reserveGoal - reserveHave);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Entradas */}
        <div className="rounded-lg overflow-hidden border border-[#E4DDD3]">
          <div className="bg-[#C63222] text-white text-xs font-semibold px-3.5 py-2.5 flex justify-between">
            <span>Entradas do mês</span>
            <span>Valor (R$)</span>
          </div>
          <div className="divide-y divide-[#E5D46B]/80 yellow-cell text-xs sm:text-[13px]">
            {ENTRADAS.map((item) => (
              <div key={item.label} className="px-3.5 py-2 flex justify-between">
                <span className="font-medium text-[#221E1C]">{item.label}</span>
                <span className="font-semibold tabular-nums">{formatBRL(item.value)}</span>
              </div>
            ))}
          </div>
          <div className="bg-[#FAF8F5] px-3.5 py-2.5 flex justify-between text-xs sm:text-[13px] font-bold border-t border-[#D9D1C5]">
            <span>Total que entra</span>
            <span className="tabular-nums text-[#221E1C]">{formatBRL(totalIn)}</span>
          </div>
        </div>

        {/* Gastos fixos */}
        <div className="rounded-lg overflow-hidden border border-[#E4DDD3]">
          <div className="bg-[#C63222] text-white text-xs font-semibold px-3.5 py-2.5 flex justify-between">
            <span>Gastos fixos</span>
            <span>Valor (R$)</span>
          </div>
          <div className="divide-y divide-[#E5D46B]/80 yellow-cell text-xs sm:text-[13px]">
            {FIXOS.map((item) => (
              <div key={item.label} className="px-3.5 py-1.5 flex justify-between">
                <span className="font-medium text-[#221E1C]">{item.label}</span>
                <span className="font-semibold tabular-nums">{formatBRL(item.value)}</span>
              </div>
            ))}
          </div>
          <div className="bg-[#FAF8F5] px-3.5 py-2.5 flex justify-between text-xs sm:text-[13px] font-bold border-t border-[#D9D1C5]">
            <span>Total de fixos</span>
            <span className="tabular-nums text-[#221E1C]">{formatBRL(totalFixed)}</span>
          </div>
        </div>
      </div>

      {/* Automatic calculations + interactive % selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#FAF8F5] border border-[#E4DDD3] p-4 space-y-2.5 text-xs sm:text-[13px]">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E4DDD3]">
            <span className="font-semibold text-[#221E1C]">% que quero guardar</span>
            <div className="inline-flex items-center gap-1 yellow-cell border border-[#E5D46B] rounded-lg p-1">
              {[5, 10, 15, 20].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setSavePct(pct)}
                  className={`px-2 py-0.5 rounded text-xs font-bold tabular-nums transition-colors ${
                    savePct === pct
                      ? "bg-[#C63222] text-white"
                      : "text-[#221E1C] hover:bg-white/70"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <span className="text-[#524A44]">Valor para guardar</span>
            <span className="font-bold tabular-nums">{formatBRL(guardValue)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#524A44]">Sobra para gastar no mês</span>
            <span className="font-bold tabular-nums">{formatBRL(leftMonth)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#524A44]">Dá para gastar por semana</span>
            <span className="font-bold tabular-nums">{formatBRL(leftWeek)}</span>
          </div>
          <div className="flex justify-between items-center rounded-lg bg-[#221E1C] text-[#FAF8F5] px-3 py-2 mt-1">
            <span className="font-semibold">Dá para gastar por dia</span>
            <span className="text-sm font-extrabold tabular-nums text-[#FDF2A6]">
              {formatBRL(leftDay)}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-[#FAF8F5] border border-[#E4DDD3] p-4 flex flex-col justify-between text-xs sm:text-[13px]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C63222] mb-3">
              Reserva de emergência
            </p>
            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-[#524A44]">Quanto tenho guardado</span>
                <span className="yellow-cell border border-[#E5D46B] px-2.5 py-0.5 rounded font-bold tabular-nums">
                  {formatBRL(reserveHave)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#524A44]">Meta (6 meses de fixos)</span>
                <span className="font-bold tabular-nums">{formatBRL(reserveGoal)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E4DDD3]">
                <span className="font-semibold text-[#221E1C]">Quanto falta</span>
                <span className="font-extrabold tabular-nums text-[#C63222]">
                  {formatBRL(reserveMissing)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="h-2 rounded-full bg-[#E4DDD3] overflow-hidden">
              <div
                className="h-full bg-[#C63222] rounded-full"
                style={{ width: `${Math.round((reserveHave / reserveGoal) * 100)}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-[#6B625B]">
              {Math.round((reserveHave / reserveGoal) * 100)}% da meta de 6 meses construída
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- 06 O QUE ME LIMITA --------------------------- */
const LIMITA_ROWS = [
  {
    limita: "Medo de postar sem estar perfeito",
    tipo: "Perfeccionismo",
    comoAparece: "Adio e nunca publico",
    sugestao:
      '1) Defina antes o que é "bom o suficiente" e pare nesse ponto. 2) Publique ou entregue uma versão 70% pronta e ajuste depois.',
    acao: "Publicar 1 vez por semana, mesmo sem estar perfeito",
    primeiroPasso: "Gravar hoje e postar amanhã",
    prazo: "15/02",
  },
  {
    limita: "Não tenho tempo pra nada",
    tipo: "Falta de tempo",
    comoAparece: "Celular 4h por dia",
    sugestao:
      "1) Liste o que ocupa sua semana e corte ou delegue uma coisa. 2) Reserve 30 minutos fixos por semana só pra isso.",
    acao: "Limite de 1h de celular por dia",
    primeiroPasso: "Ativar o limite no celular",
    prazo: "10/02",
  },
  {
    limita: "Dinheiro some no fim do mês",
    tipo: "Falta de dinheiro",
    comoAparece: "Compras por impulso",
    sugestao:
      "1) Veja na aba Financeiro quanto dá pra separar por dia e comece pequeno. 2) Escolha uma ação de custo zero que já avance.",
    acao: "Esperar 48h antes de comprar",
    primeiroPasso: "Anotar o que quero comprar",
    prazo: "10/02",
  },
];

function Sheet06Limita() {
  return (
    <div className="space-y-3">
      {LIMITA_ROWS.map((item) => (
        <div
          key={item.limita}
          className="rounded-xl border border-[#E4DDD3] overflow-hidden bg-white"
        >
          <div className="bg-[#C63222] text-white px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold">{item.limita}</span>
            <span className="rounded-full bg-white/18 px-2.5 py-0.5 font-semibold">
              Tipo: {item.tipo}
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4DDD3] text-xs sm:text-[13px]">
            <div className="lg:col-span-3 p-3.5 yellow-cell">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B625B] mb-1">
                Como aparece no dia
              </p>
              <p className="font-medium text-[#221E1C]">{item.comoAparece}</p>
            </div>
            <div className="lg:col-span-5 p-3.5 bg-[#FAF8F5]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#C63222] mb-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Sugestão automática
              </p>
              <p className="text-[#3E3833] leading-relaxed">{item.sugestao}</p>
            </div>
            <div className="lg:col-span-4 p-3.5 yellow-cell">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B625B] mb-1">
                Sua ação · Prazo {item.prazo}
              </p>
              <p className="font-semibold text-[#221E1C]">{item.acao}</p>
              <p className="mt-1 text-[11px] text-[#524A44]">
                1º passo: {item.primeiroPasso}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------- 07 MAPA DO ANO ------------------------------ */
const MAPA_ROWS = [
  { label: "Neste ano eu decidi ser...", value: "uma mulher que termina o que começa" },
  { label: "O que eu deixo para trás", value: "Perfeccionismo e procrastinação" },
  { label: "O que eu levo comigo", value: "Disciplina e o hábito de planejar" },
  { label: "Minha palavra de intenção", value: "Frequência" },
  { label: "Meta 1", value: "Lançar o curso online" },
  { label: "Meta 2", value: "Construir minha reserva de 6 meses" },
  { label: "Meta 3", value: "Manter rotina de treino e descanso sem culpa" },
];

function Sheet07Mapa() {
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-[#C63222] text-white text-left">
              <th className="py-2.5 px-4 font-semibold w-[40%] rounded-tl-lg">Direção do ano</th>
              <th className="py-2.5 px-4 font-semibold rounded-tr-lg">Minha resposta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4DDD3]">
            {MAPA_ROWS.map((row) => (
              <tr key={row.label}>
                <td className="py-3 px-4 bg-[#FAF8F5] font-semibold text-[#221E1C]">
                  {row.label}
                </td>
                <td className="py-3 px-4 yellow-cell text-[#221E1C] border-l border-[#E5D46B] font-medium">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-xl bg-[#221E1C] text-[#FAF8F5] px-4 py-3 flex items-center gap-3 text-xs sm:text-sm">
        <BookOpen className="w-4 h-4 text-[#FDF2A6] shrink-0" />
        <span>
          Depois de preencher esta aba, você escreve o seu <strong>Mapa do Ano à mão</strong> na
          primeira folha do caderno físico da Rascunho.
        </span>
      </div>
    </div>
  );
}

/* ----------------------------- 08 PLANO 90 DIAS ---------------------------- */
type WeekStatus = "Sim" | "Em parte" | "Pendente";

const INITIAL_WEEKS: {
  week: number;
  month: string;
  goal: string;
  action: string;
  due: string;
  done: WeekStatus;
}[] = [
  { week: 1, month: "Janeiro", goal: "Meta 1", action: "Montar a planilha Financeiro", due: "08/01", done: "Sim" },
  { week: 2, month: "Janeiro", goal: "Meta 1", action: "Gravar as 2 últimas aulas", due: "15/01", done: "Sim" },
  { week: 3, month: "Janeiro", goal: "Meta 2", action: "Separar 10% do salário", due: "22/01", done: "Sim" },
  { week: 4, month: "Janeiro", goal: "Meta 3", action: "Matrícula na academia", due: "29/01", done: "Em parte" },
  { week: 5, month: "Janeiro", goal: "Meta 1", action: "Página de vendas do curso", due: "05/02", done: "Pendente" },
  { week: 6, month: "Fevereiro", goal: "Meta 1", action: "Abrir inscrições da primeira turma", due: "12/02", done: "Pendente" },
  { week: 7, month: "Fevereiro", goal: "Meta 2", action: "Revisão quinzenal + aporte reserva", due: "19/02", done: "Pendente" },
];

const STATUS_CYCLE: WeekStatus[] = ["Sim", "Em parte", "Pendente"];
const STATUS_STYLE: Record<WeekStatus, string> = {
  Sim: "bg-[#CDEBD9] text-[#14532D] border-[#9BD6B3]",
  "Em parte": "bg-[#FCE8B2] text-[#78350F] border-[#E8C56E]",
  Pendente: "bg-[#F3EFE9] text-[#6B625B] border-[#DDD5C9]",
};

function Sheet08Plano90() {
  const [weeks, setWeeks] = useState(INITIAL_WEEKS);

  const toggleStatus = (idx: number) => {
    setWeeks((prev) =>
      prev.map((w, i) => {
        if (i !== idx) return w;
        const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(w.done) + 1) % STATUS_CYCLE.length];
        return { ...w, done: next };
      })
    );
  };

  const completed = weeks.filter((w) => w.done === "Sim").length;
  const pct = Math.round((completed / 13) * 100);

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-[13px] border-collapse min-w-[560px]">
          <thead>
            <tr className="bg-[#C63222] text-white text-left">
              <th className="py-2.5 px-3 font-semibold rounded-tl-lg">Sem.</th>
              <th className="py-2.5 px-3 font-semibold">Mês</th>
              <th className="py-2.5 px-3 font-semibold">Meta</th>
              <th className="py-2.5 px-3 font-semibold">Ação da semana</th>
              <th className="py-2.5 px-3 font-semibold">Prazo</th>
              <th className="py-2.5 px-3 font-semibold rounded-tr-lg">Feito?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4DDD3]">
            {weeks.map((w, idx) => (
              <tr key={w.week}>
                <td className="py-2 px-3 bg-[#FAF8F5] font-bold tabular-nums text-[#524A44]">
                  {w.week}
                </td>
                <td className="py-2 px-3 yellow-cell text-[#3E3833] border-l border-[#E5D46B]/70">
                  {w.month}
                </td>
                <td className="py-2 px-3 yellow-cell font-semibold text-[#221E1C] border-l border-[#E5D46B]/70 whitespace-nowrap">
                  {w.goal}
                </td>
                <td className="py-2 px-3 yellow-cell text-[#221E1C] border-l border-[#E5D46B]/70">
                  {w.action}
                </td>
                <td className="py-2 px-3 yellow-cell tabular-nums text-[#3E3833] border-l border-[#E5D46B]/70">
                  {w.due}
                </td>
                <td className="py-1.5 px-3 bg-white border-l border-[#E4DDD3]">
                  <button
                    type="button"
                    onClick={() => toggleStatus(idx)}
                    className={`rounded-md border px-2.5 py-0.5 text-xs font-bold transition-transform active:scale-95 ${STATUS_STYLE[w.done]}`}
                  >
                    {w.done}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#FAF8F5] border border-[#E4DDD3] px-4 py-3 text-xs sm:text-sm">
        <span className="text-[#524A44]">
          Ciclo completo de <strong>13 semanas</strong> (mostrando semanas 1 a 7)
        </span>
        <div className="flex items-center gap-5">
          <span>
            Ações feitas: <strong className="tabular-nums text-[#221E1C]">{completed}</strong>
          </span>
          <span className="rounded-full bg-[#C63222] text-white font-bold px-3 py-1 tabular-nums text-xs">
            {pct}% cumprido
          </span>
        </div>
      </div>
    </div>
  );
}

/* ========================= MAIN SHOWCASE COMPONENT ========================= */
export function SpreadsheetsShowcase() {
  const [activePhase, setActivePhase] = useState<SheetPhase | "all">("all");
  const [activeSheetId, setActiveSheetId] = useState<string>(SHEETS_META[0].id);

  const visibleSheets = useMemo(() => {
    if (activePhase === "all") return SHEETS_META;
    return SHEETS_META.filter((s) => s.phase === activePhase);
  }, [activePhase]);

  const currentIndex = SHEETS_META.findIndex((s) => s.id === activeSheetId);
  const currentSheet = SHEETS_META[currentIndex] ?? SHEETS_META[0];

  const handlePhaseChange = (phase: SheetPhase | "all") => {
    setActivePhase(phase);
    if (phase !== "all") {
      const firstInPhase = SHEETS_META.find((s) => s.phase === phase);
      if (firstInPhase) setActiveSheetId(firstInPhase.id);
    }
  };

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + SHEETS_META.length) % SHEETS_META.length;
    setActiveSheetId(SHEETS_META[prevIdx].id);
    setActivePhase("all");
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % SHEETS_META.length;
    setActiveSheetId(SHEETS_META[nextIdx].id);
    setActivePhase("all");
  };

  const renderActiveSheet = () => {
    switch (currentSheet.id) {
      case "teia-da-vida":
        return <Sheet01Teia />;
      case "quem-eu-sou":
        return <Sheet02QuemEuSou />;
      case "projetos-abertos":
        return <Sheet03Projetos />;
      case "sonhos-e-realidade":
        return <Sheet04Sonhos />;
      case "financeiro":
        return <Sheet05Financeiro />;
      case "o-que-me-limita":
        return <Sheet06Limita />;
      case "mapa-do-ano":
        return <Sheet07Mapa />;
      case "plano-90-dias":
        return <Sheet08Plano90 />;
      default:
        return <Sheet01Teia />;
    }
  };

  return (
    <section id="planilhas" className="py-18 sm:py-24 bg-[#ECE7DF] paper-grain">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C63222] mb-3">
            Dentro do kit · As 8 planilhas, uma por uma
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#221E1C]">
            Você preenche só as{" "}
            <span className="inline-block rounded-lg yellow-cell border border-[#E5D46B] px-2.5 py-0.5 text-[#221E1C]">
              células amarelas
            </span>
            . O resto funciona sozinho.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#524A44]">
            Abaixo você navega por exemplos preenchidos reais do método. No seu kit elas vêm em
            branco, prontas para você preencher — sem precisar criar fórmula nenhuma.
          </p>
        </div>

        {/* Phase Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-7">
          <button
            type="button"
            onClick={() => handlePhaseChange("all")}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
              activePhase === "all"
                ? "bg-[#221E1C] text-[#FAF8F5] shadow-sm"
                : "bg-[#FAF8F5] text-[#524A44] border border-[#D8D0C4] hover:border-[#221E1C]"
            }`}
          >
            Todas as 8 planilhas
          </button>
          {(Object.keys(PHASE_LABELS) as SheetPhase[]).map((phase) => (
            <button
              key={phase}
              type="button"
              onClick={() => handlePhaseChange(phase)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                activePhase === phase
                  ? "bg-[#C63222] text-[#FAF8F5] shadow-sm"
                  : "bg-[#FAF8F5] text-[#524A44] border border-[#D8D0C4] hover:border-[#C63222] hover:text-[#C63222]"
              }`}
            >
              {PHASE_LABELS[phase].label}
            </button>
          ))}
        </div>

        {/* Interactive Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Selector Rail */}
          <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-1 px-1">
            {visibleSheets.map((sheet) => {
              const isSelected = sheet.id === currentSheet.id;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => setActiveSheetId(sheet.id)}
                  className={`shrink-0 lg:shrink text-left rounded-xl px-4 py-3.5 border transition-all duration-200 flex items-center gap-3.5 min-w-[200px] lg:min-w-0 ${
                    isSelected
                      ? "bg-[#221E1C] text-[#FAF8F5] border-[#221E1C] shadow-md"
                      : "bg-[#FAF8F5]/90 text-[#221E1C] border-[#D9D1C5] hover:bg-white hover:border-[#C63222]/50"
                  }`}
                >
                  <span
                    className={`text-lg font-extrabold tabular-nums leading-none ${
                      isSelected ? "text-[#E06B58]" : "text-[#C63222]/60"
                    }`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {sheet.number}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-sm leading-tight truncate">{sheet.title}</p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        isSelected ? "text-[#C9C1B8]" : "text-[#6E655E]"
                      }`}
                    >
                      Fase: {sheet.phaseLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Spreadsheet Preview Window */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-white border border-[#D8D0C4] shadow-[0_20px_50px_-24px_rgba(34,30,28,0.22)] overflow-hidden">
              {/* Top Window Header */}
              <div className="bg-[#FAF8F5] border-b border-[#E5DDD2] px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#C63222]/10 text-[#C63222] font-extrabold text-sm tabular-nums">
                    {currentSheet.number}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#221E1C] leading-tight">
                      {currentSheet.title}
                    </h3>
                    <p className="text-xs text-[#6B625B] mt-0.5">{currentSheet.sheetSubtitle}</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E4DDD3] px-3 py-1 text-[11px] font-semibold text-[#3E3833]">
                  <span className="w-3 h-3 rounded-sm yellow-cell border border-[#E5D46B]" />
                  Célula amarela = você preenche
                </div>
              </div>

              {/* Description Strip */}
              <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#F0EAE1]">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#3E3833]">
                  {currentSheet.description}
                </p>
                <p className="mt-2 text-xs font-medium text-[#C63222] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  {currentSheet.highlightNote}
                </p>
              </div>

              {/* Interactive Sheet Body */}
              <div className="p-4 sm:p-6 bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSheet.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    {renderActiveSheet()}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Sheet Navigation */}
              <div className="bg-[#FAF8F5] border-t border-[#E5DDD2] px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3E3833] hover:text-[#C63222] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Anterior
                </button>
                <span className="text-xs font-semibold tabular-nums text-[#6B625B]">
                  Planilha {currentSheet.number} de 08
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#C63222] hover:text-[#A52618] transition-colors"
                >
                  Próxima planilha
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
