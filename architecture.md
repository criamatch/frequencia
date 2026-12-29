# Arquitetura e Design — Kit Frequência (Amanda Tobias)

## 1. Visão Geral Técnica

- **Stack**: React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Recharts + Lucide React (template `web-db-user` em modo estático, sem necessidade de backend ou banco de dados).
- **Servindo arquivos**: `pnpm dev:static` na porta `3000` (Preview) e build estático via `pnpm build:static` para `dist/public`.
- **Rotas**: Página única em `/` (declarada em `client/public/manus-routes.json`) com navegação suave por âncoras (`#o-kit`, `#planilhas`, `#caderno-e-encontro`, `#como-funciona`, `#sobre`, `#depoimentos`, `#investimento`, `#duvidas`) e fallback `/404` preservado.
- **Estrutura de diretórios do frontend**:
  - `client/src/pages/Home.tsx`: Composição principal da landing page.
  - `client/src/data/kitData.ts`: Dados estruturados das 8 planilhas (conteúdo fiel aos exemplos do PDF), fases do método, depoimentos com pull-quotes, passos da jornada e FAQ.
  - `client/src/components/Navbar.tsx`: Cabeçalho editorial minimalista fixo com logo vetorial `F' FREQUÊNCIA`, âncoras e CTA.
  - `client/src/components/HeroSection.tsx`: Hero assimétrico com foto oficial da Amanda Tobias extraída do PDF, headline editorial e resumo visual dos 3 entregáveis.
  - `client/src/components/SpreadsheetsShowcase.tsx`: Vitrine interativa das 8 planilhas organizada por 4 fases, com visualizador nítido em UI web, gráfico radar real (Recharts) na *Teia da Vida* e microinteração demonstrativa de preenchimento das células amarelas.
  - `client/src/components/PhysicalAndLiveSection.tsx`: Bloco dedicado ao caderno físico da Rascunho (com mockup tátil da folha inicial *Mapa do Ano*) e à dinâmica da sessão individual de 1h com Amanda Tobias.
  - `client/src/components/TestimonialsSection.tsx`: Prova social com os 5 prints reais de WhatsApp recompostos do PDF, frases de impacto extraídas no topo de cada card e modal de ampliação (lightbox).
  - `client/src/components/OfferAndFaqSection.tsx`: Card estruturado de investimento (`R$ 380` via Pix) com checklist completo de entregáveis, CTA para WhatsApp com mensagem pré-preenchida e acordeão de perguntas frequentes.
  - `client/public/images/`: Foto da Amanda (`amanda-hero.jpg`) e os 5 prints recompostos de WhatsApp (`depoimento-1.png` a `depoimento-5.png`).

---

## 2. Sistema de Design

- **Movimento de Design**: **Editorial Contemporâneo Tátil (Print-Meets-Digital)** — inspirado em papelaria independente de alto padrão, revistas de negócios autorais e sistemas suíços de clareza visual, preservando 100% do DNA já estabelecido no PDF do Kit Frequência.
- **Princípios Centrais**:
  1. **Clareza antes do enfeite**: Cada seção tem hierarquia imediata, espaços generosos de respiro e zero ruído visual de infoproduto genérico.
  2. **Tatilidade entre papel e tela**: Superfícies que remetem a papel algodão aquecido (`#ECE7DF`) contrapostas a cartões brancos limpos e blocos em carvão profundo (`#221E1C`).
  3. **Cor como função, não só decoração**: O vermelho telha conduz a atenção e os CTAs; o amarelo suave (`#FDF2A6`) existe especificamente para sinalizar o conceito central do método (*"você preenche só as células amarelas"*).
  4. **Legibilidade impecável no mobile**: As 8 planilhas são reconstruídas como interfaces reais interativas e responsivas, eliminando prints ilegíveis.
- **Filosofia de Cores**:
  - **Fundo Editorial Principal (`#ECE7DF`)**: Off-white quente/areia que traz calma, proximidade humana e estética de papelaria autoral.
  - **Cor Assinatura da Marca — Vermelho Frequência (`#C63222`, hover `#A9281A`)**: Energia de decisão, corte na procrastinação e presença marcante.
  - **Carvão Profundo (`#221E1C`)**: Contraste sofisticado para a faixa dos 3 pilares, seções de foco e tipografia forte, evitando preto puro chapado.
  - **Amarelo Célula (`#FDF2A6` com borda `#E6D473`)**: Código visual exclusivo das células editáveis das planilhas, criando reconhecimento instantâneo do método.
  - **Superfícies Elevadas (`#FAF8F5` e `#FFFFFF`)**: Cartões limpos com bordas sutis em `#DDD6CC` para separar dados, depoimentos e checklist da oferta.
- **Paradigma de Layout**:
  - Composições assimétricas inspiradas em páginas editoriais: Hero dividido (coluna de texto generosa à esquerda + retrato vertical da Amanda à direita), faixa horizontal em carvão de largura total, vitrine interativa em painel duplo (navegação lateral das 8 planilhas + prévia interativa em destaque), blocos intercalados para o caderno da Rascunho e a sessão de 1h, e grid de depoimentos equilibrado com pull-quotes.
- **Elementos Assinatura**:
  1. **Selo `F'` com apóstrofo amarelo-célula** e numeração editorial (`01` a `08`) em vermelho suavizado.
  2. **Pílula interativa das células amarelas**, que permite ao visitante testar como a planilha reage ao preencher só os campos destacados.
  3. **Mockup tátil do caderno espiral da Rascunho** aberto na folha do *Mapa do Ano*, conectando o mundo digital das planilhas ao ritual manual de escrita.
- **Filosofia de Interação**:
  - Interações rápidas, táteis e úteis — cada clique mostra valor concreto do produto (trocar entre as 8 planilhas, ajustar uma nota na *Teia da Vida* e ver o gráfico radar se redesenhar, ampliar um depoimento real de WhatsApp, abrir dúvidas frequentes).
- **Animações**:
  - Transições suaves e contidas via Framer Motion (`opacity` + `translateY` de 16–20px em `0.45s` com easing `[0.22, 1, 0.36, 1]`, `viewport={{ once: true, amount: 0.15 }}`), sem efeitos chamativos ou distrativos.
- **Sistema Tipográfico**:
  - **Display / Títulos**: `Plus Jakarta Sans` (pesos `700` e `800`, tracking apertado `-0.03em`) — mantém a força geométrica e moderna das manchetes do PDF com acabamento refinado.
  - **Corpo e UI**: `DM Sans` (pesos `400`, `500` e `600`) — leitura limpa, quente e excelente em tabelas e dados numéricos (`tabular-nums`).
  - **Detalhe Editorial / Manuscrito Sutil**: `Instrument Serif` (itálico pontual para citações/frases de impacto e a folha do *Mapa do Ano* no caderno).
- **Essência da Marca**:
  - *Posicionamento*: Um sistema prático em três camadas (8 planilhas automatizadas, 1 caderno físico da Rascunho e 1 hora de orientação individual) para mulheres que querem sair da sobrecarga mental e executar um plano real de 90 dias.
  - *Personalidade*: Direta, lúcida, acolhedora sem romantização.
- **Voz da Marca**:
  - Conversa franca, próxima, sem jargão corporativo nem promessas milagrosas.
  - *Exemplos*: *"A cabeça é boa pra ter ideia, não pra executar."* / *"Você preenche só as células amarelas — o resto se organiza na sua frente."*
- **Wordmark & Logo**:
  - Marca geométrica `F'` em vermelho `#C63222` (com o traço do apóstrofo em detalhe funcional) seguida de `FREQUÊNCIA` em caixa alta com espaçamento amplo (`tracking-[0.16em]`).
- **Cor Assinatura da Marca**:
  - Vermelho Frequência `#C63222`.
