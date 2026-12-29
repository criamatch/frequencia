# Requisitos do Produto — Landing Page Kit Frequência (v1)

## Objetivo
Criar a versão 1 da landing page de alta conversão do **Kit Frequência** (Amanda Tobias / Rascunho), aproveitando integralmente a identidade visual, os textos-base e as imagens extraídas do PDF fornecido, incorporando todas as melhorias de estrutura, UX e conversão recomendadas na análise.

## Requisitos Funcionais e de Conteúdo

1. **Identidade e Ativos do PDF**:
   - Preservar a paleta editorial original (off-white quente `#ECE7DF`, vermelho telha `#C63222`, carvão `#221E1C` e amarelo das células editáveis `#FDF2A6`).
   - Incluir a foto oficial da Amanda Tobias segurando o caderno da Rascunho (`amanda-hero.jpg`).
   - Incluir todos os 5 prints reais de depoimentos de WhatsApp recompostos a partir das páginas 3 e 4 do PDF (`depoimento-1.png` a `depoimento-5.png`), com opção de ampliação (lightbox).
   - Preservar o conteúdo fiel das 8 planilhas (`01 Teia da vida`, `02 Quem eu sou`, `03 Projetos abertos`, `04 Sonhos e realidade`, `05 Financeiro`, `06 O que me limita`, `07 Mapa do ano`, `08 Plano 90 dias`).

2. **Estrutura de Conversão Aprimorada**:
   - **Navbar fixa minimalista**: Logo `F' FREQUÊNCIA`, links de âncora (`O Kit`, `Planilhas`, `Como funciona`, `Depoimentos`, `Dúvidas`) e CTA `Quero meu kit`.
   - **Hero refinado**: Headline *"Ideia na cabeça não vira realidade."*, subtítulo padronizado (*"A cabeça é boa pra ter ideia, não pra executar. Coloque onde dá pra ver e comece no mês em que você está."*), CTA principal + resumo imediato dos 3 entregáveis e foto da Amanda.
   - **Faixa Carvão dos 3 Pilares**: `8 planilhas`, `1 caderno da Rascunho`, `1h comigo`.
   - **Bloco de Identificação ("Para quem é")**: Espelhar as dores de excesso de ideias, projetos abertos pela metade, névoa financeira e paralisia por perfeccionismo.
   - **Vitrine Interativa das 8 Planilhas**: Navegação por etapas (`Clareza`, `Destravamento`, `Financeiro`, `Execução`) e seletor `01` a `08`, renderizando previews ultra-nítidos e responsivos de cada planilha fiel ao PDF — com destaque interativo na *Teia da Vida* (gráfico radar dinâmico onde a visitante pode testar alterar uma nota nas células amarelas) e no *Financeiro*.
   - **Seção Caderno Físico da Rascunho + Sessão Individual de 1h**: Valorizar os dois diferenciais tangíveis que justificam o investimento de R$ 380, com mockup editorial do caderno aberto no *Mapa do Ano* e detalhamento claro do que acontece na chamada de 1 hora.
   - **Linha do Tempo "Como funciona na prática"**: 4 passos objetivos do contato no WhatsApp até o plano de 90 dias em execução.
   - **Seção "Sobre Amanda Tobias"**: Apresentar a criadora da Rascunho e do método Frequência com posicionamento editorial (deixando claro onde Michel poderá complementar a bio exata e o `@` final do Instagram).
   - **Prova Social (O que elas dizem)**: Cards com frase de impacto extraída (pull-quote) acima de cada print real do WhatsApp + clique para ampliar.
   - **Bloco de Investimento Estruturado**: Card completo destacando `R$ 380`, pagamento único via Pix, checklist visual de tudo o que está incluso e botão direto para o WhatsApp `(15) 99177-4143` com mensagem pré-preenchida.
   - **FAQ Interativo**: Responder às principais objeções (precisa saber Excel/planilhas, como funciona a 1h, envio do caderno físico, quando começar, formato de acesso e pagamento).
   - **Rodapé**: Assinatura Amanda Tobias, WhatsApp `(15) 99177-4143`, `@ord.agencia` e espaço sinalizado para o Instagram da Amanda.

3. **Qualidade Técnica e Responsividade**:
   - Experiência fluida em desktop e mobile, sem overflow horizontal.
   - `client/public/manus-routes.json` servindo HTTP 200 JSON.
   - `app.config.ts` configurado com `logoUrl: "./assets/images/icon.png"`.
   - Botão flutuante discreto de WhatsApp no canto inferior (mobile/desktop) com link `https://wa.me/5515991774143?text=...`.
