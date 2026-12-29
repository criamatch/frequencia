export const WHATSAPP_NUMBER = "5515991774143";
export const WHATSAPP_DISPLAY = "(15) 99177-4143";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackWhatsAppClick(origem: string): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "clique_whatsapp",
    whatsapp_origem: origem,
  });
}

export function getWhatsAppUrl(
  message = "Oi Amanda! Vim pela página do Kit Frequência e quero garantir o meu."
): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type SheetPhase = "clareza" | "destravamento" | "financeiro" | "execucao";

export interface SheetMeta {
  id: string;
  number: string;
  title: string;
  phase: SheetPhase;
  phaseLabel: string;
  description: string;
  sheetSubtitle: string;
  highlightNote: string;
}

export const PHASE_LABELS: Record<SheetPhase, { label: string; tagline: string }> = {
  clareza: {
    label: "1. Clareza",
    tagline: "Diagnóstico real da sua vida e padrões",
  },
  destravamento: {
    label: "2. Destravamento",
    tagline: "Corte do excesso e foco no essencial",
  },
  financeiro: {
    label: "3. Financeiro",
    tagline: "Números limpos sem complicação",
  },
  execucao: {
    label: "4. Execução",
    tagline: "Identidade, 3 metas e ação semanal",
  },
};

export const SHEETS_META: SheetMeta[] = [
  {
    id: "teia-da-vida",
    number: "01",
    title: "Teia da vida",
    phase: "clareza",
    phaseLabel: "Clareza",
    description:
      "Uma nota de 0 a 10 para cada área da vida. O gráfico desenha a sua teia automaticamente e mostra onde você está mais frágil. No fim dos 90 dias, você refaz e compara.",
    sheetSubtitle:
      "Dê uma nota de 0 a 10 para cada área. Agora preencha só a coluna 1. A coluna 2 fica cinza até o fim dos 90 dias.",
    highlightNote: "Experimente alterar qualquer nota amarela abaixo para ver a teia se redesenhar ao vivo.",
  },
  {
    id: "quem-eu-sou",
    number: "02",
    title: "Quem eu sou",
    phase: "clareza",
    phaseLabel: "Clareza",
    description:
      "Perguntas sobre o que te move, seus pontos fortes, o que te trava e a sua rotina. Você responde em casa, sem pressa, e na nossa hora ao vivo buscamos os padrões juntas.",
    sheetSubtitle:
      "Responda em casa, sem pressa e sem julgamento. No encontro, buscamos os padrões juntas.",
    highlightNote: "Base para descobrir o que realmente te energiza — e o que está roubando sua constância.",
  },
  {
    id: "projetos-abertos",
    number: "03",
    title: "Projetos abertos",
    phase: "destravamento",
    phaseLabel: "Destravamento",
    description:
      "Tudo o que você começou e não terminou — trabalho, casa, estudos e vida pessoal. Para cada um, você decide: terminar, pausar ou largar, com cor e próximo passo.",
    sheetSubtitle:
      "Tudo o que está começado: trabalho, casa, estudos e vida pessoal. Decida: terminar, pausar ou largar.",
    highlightNote: "Clique nas decisões (Terminar / Pausar / Largar) para testar a contagem automática.",
  },
  {
    id: "sonhos-e-realidade",
    number: "04",
    title: "Sonhos e realidade",
    phase: "destravamento",
    phaseLabel: "Destravamento",
    description:
      "O que você sonha para cada área e como ela está hoje. A planilha calcula a distância entre os dois e destaca em vermelho exatamente por onde faz mais sentido começar.",
    sheetSubtitle:
      "O que você sonha para cada área e como ela está hoje. A distância mostra onde focar primeiro.",
    highlightNote: "O maior número na coluna Distância aponta sua prioridade real — sem achismo.",
  },
  {
    id: "financeiro",
    number: "05",
    title: "Financeiro",
    phase: "financeiro",
    phaseLabel: "Financeiro",
    description:
      "O que entra, o que sai e quanto você guarda. A planilha calcula sozinha quanto dá para gastar por semana e por dia, além de quanto falta para a sua reserva de emergência.",
    sheetSubtitle:
      "O que você recebe, paga e guarda todo mês. Preencha as células amarelas.",
    highlightNote: "Altere a porcentagem que deseja guardar na célula amarela e veja o cálculo semanal e diário mudar na hora.",
  },
  {
    id: "o-que-me-limita",
    number: "06",
    title: "O que me limita",
    phase: "destravamento",
    phaseLabel: "Destravamento",
    description:
      "Escreva o que te segura e escolha o tipo na lista. A sugestão prática de como resolver aparece sozinha, e você decide a sua ação com prazo definido.",
    sheetSubtitle:
      "Escreva o que te segura e escolha o tipo na lista. A sugestão aparece sozinha. Depois decida o que VOCÊ vai fazer.",
    highlightNote: "Sugestões automáticas para Perfeccionismo, Falta de tempo, Falta de dinheiro e mais.",
  },
  {
    id: "mapa-do-ano",
    number: "07",
    title: "Mapa do ano",
    phase: "execucao",
    phaseLabel: "Execução",
    description:
      "Quem você decidiu ser, o que deixa para trás, o que leva consigo e as suas 3 metas centrais. É a página que você transcreve à mão para a primeira folha do seu caderno da Rascunho.",
    sheetSubtitle:
      "Quem você decidiu ser, o que deixa para trás e suas 3 metas. Vai na primeira página do seu caderno.",
    highlightNote: "A ponte exata entre o diagnóstico digital nas planilhas e o compromisso escrito à mão.",
  },
  {
    id: "plano-90-dias",
    number: "08",
    title: "Plano 90 dias",
    phase: "execucao",
    phaseLabel: "Execução",
    description:
      "Uma ação concreta por semana, ligada diretamente às suas metas. Você escolhe o mês em que começa, marca o que cumpriu e revisa a cada 15 dias.",
    sheetSubtitle:
      "Uma ação por semana, ligada às suas metas. Marque o que fez. A cada 15 dias, revise e ajuste.",
    highlightNote: "Clique no status das semanas abaixo para ver o percentual de execução se atualizar.",
  },
];

export const PAIN_POINTS = [
  {
    number: "01",
    title: "Cabeça cheia, pouco movimento",
    description:
      "Você acorda com ideias boas, anota em dez lugares diferentes e termina a semana sentindo que trabalhou muito, mas não avançou no que importa.",
  },
  {
    number: "02",
    title: "Projetos abertos puxando energia",
    description:
      "Cursos pela metade, planos de carreira engavetados e tarefas da casa acumuladas ocupam espaço mental — porque você não decidiu se termina, pausa ou larga.",
  },
  {
    number: "03",
    title: "Névoa no dinheiro do mês",
    description:
      "Você até sabe quanto ganha, mas no fim do mês não entende para onde foi, quanto pode gastar na semana sem culpa nem quanto falta para sua reserva.",
  },
  {
    number: "04",
    title: "Perfeccionismo que adia o começo",
    description:
      "Você espera a segunda-feira ideal, o mês novo ou o plano perfeito para agir — quando na verdade só precisava de um método simples para começar hoje.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Garanta no WhatsApp",
    description:
      "Você chama direto no WhatsApp, tira qualquer dúvida rápida e confirma o pagamento único de R$ 380 via Pix.",
  },
  {
    step: "02",
    title: "Acesso imediato + envio do caderno",
    description:
      "Na sequência você recebe as 8 planilhas prontas para preencher só nas células amarelas, e combinamos o envio do seu caderno físico da Rascunho.",
  },
  {
    step: "03",
    title: "1 hora ao vivo com a Amanda",
    description:
      "Marcamos seu encontro individual. Eu te explico cada planilha, olhamos seus padrões juntas e você sai sabendo usar o sistema inteiro sem travar.",
  },
  {
    step: "04",
    title: "Seu Plano de 90 dias rodando",
    description:
      "Com o Mapa do Ano escrito na primeira folha do seu caderno e uma ação por semana no Plano 90 dias, você executa no mês em que está — e compara sua evolução ao final do ciclo.",
  },
];

export interface TestimonialItem {
  id: number;
  pullQuote: string;
  context: string;
  image: string;
  aspectHint: "tall" | "compact" | "medium";
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    pullQuote:
      "“No dia a dia, com simples atitudes já coloquei em prática o que falamos no primeiro encontro.”",
    context: "Comunicação clara, objetiva e ação imediata",
    image: "/images/depoimento-1.png",
    aspectHint: "tall",
  },
  {
    id: 3,
    pullQuote:
      "“Com sua ajuda, saber e empurrões/puxões de orelha eu tomei coragem de seguir o que pensava — e tem dado muito certo.”",
    context: "Clareza de direção e coragem para executar",
    image: "/images/depoimento-3.png",
    aspectHint: "medium",
  },
  {
    id: 5,
    pullQuote:
      "“Fez eu enxergar que um simples negócio pode virar um grande negócio.”",
    context: "Visão estratégica logo na primeira sessão",
    image: "/images/depoimento-5.png",
    aspectHint: "compact",
  },
  {
    id: 2,
    pullQuote:
      "“Hoje já foi lindo, sinto que estou começando num momento que nem eu sabia que precisava tanto.”",
    context: "Recomeço leve e intencional",
    image: "/images/depoimento-2.png",
    aspectHint: "compact",
  },
  {
    id: 4,
    pullQuote:
      "“Me sinto mais confiante para fazer a minha marca crescer.”",
    context: "Confiança para tirar projetos do papel",
    image: "/images/depoimento-4.png",
    aspectHint: "compact",
  },
];

export const OFFER_CHECKLIST = [
  {
    title: "8 planilhas prontas e automatizadas",
    detail:
      "Teia da vida, Quem eu sou, Projetos abertos, Sonhos e realidade, Financeiro, O que me limita, Mapa do ano e Plano 90 dias.",
  },
  {
    title: "1 caderno físico da Rascunho",
    detail:
      "Papelaria autoral feita para você escrever seu Mapa do Ano à mão na primeira página e acompanhar sua rotina fora das telas.",
  },
  {
    title: "1 hora de encontro individual ao vivo comigo",
    detail:
      "Explicação prática de cada planilha, leitura dos seus padrões na aba Quem eu sou e direção para começar seus 90 dias sem travar.",
  },
  {
    title: "Comece em qualquer mês do ano",
    detail:
      "Sem precisar esperar janeiro ou a segunda-feira perfeita — o Plano 90 dias se adapta ao mês em que você decidir começar.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Eu não entendo nada de planilhas. Vou conseguir usar?",
    answer:
      "Sim. Esse foi exatamente o motivo pelo qual o Kit foi desenhado com a regra das células amarelas: todas as fórmulas, gráficos e sugestões automáticas já vêm prontas. Você só digita nas células amarelas — e ainda temos 1 hora ao vivo juntas para eu te mostrar cada aba na prática.",
  },
  {
    question: "Onde as planilhas funcionam? Preciso pagar algum programa?",
    answer:
      "As planilhas funcionam em formato acessível e gratuito (como Google Sheets e Excel), podendo ser abertas no computador ou acompanhadas no celular sem custo extra de assinatura.",
  },
  {
    question: "Como funciona a 1 hora individual com a Amanda?",
    answer:
      "Depois da confirmação no WhatsApp, combinamos juntas o melhor dia e horário para o nosso encontro online ao vivo (duração de 1 hora). Você pode já responder a aba “Quem eu sou” antes ou trazer suas dúvidas para estruturarmos tudo juntas.",
  },
  {
    question: "Como recebo o caderno físico da Rascunho?",
    answer:
      "O caderno físico da Rascunho é enviado diretamente para o seu endereço. Assim que você chama no WhatsApp para fechar o kit, alinhamos os dados de entrega e os detalhes do envio para a sua cidade.",
  },
  {
    question: "Posso começar em qualquer época do ano?",
    answer:
      "Com certeza. O Kit Frequência não depende de virada de ano: no Plano 90 dias você escolhe o mês em que está hoje e inicia um ciclo completo de 13 semanas, com revisão quinzenal e comparativo final na Teia da Vida.",
  },
  {
    question: "Como é feito o pagamento?",
    answer:
      "O investimento é de R$ 380 em pagamento único via Pix, diretamente pelo atendimento no WhatsApp — sem mensalidades, taxas escondidas ou renovação automática.",
  },
];
