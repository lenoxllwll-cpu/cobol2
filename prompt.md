Crie um projeto front-end completo, mobile-first, usando exclusivamente:

- HTML
- Tailwind CSS
- JavaScript puro
- Supabase
- ApexCharts.js

Não use React, Vue, Next, jQuery, Alpine ou frameworks extras.

Objetivo do projeto:
1. Criar um formulário multi-etapas de captura e qualificação
2. Criar uma landing page editorial com o artigo completo
3. Entregar também um arquivo SQL para setup do Supabase

REGRAS GERAIS
- Prioridade máxima para mobile
- Nunca usar emojis
- Sempre usar SVG inline
- Código limpo, modular e fácil de manter
- Separar bem lógica do formulário, integração com Supabase, gráficos e utilitários
- Todo conteúdo com números relevantes deve ser representado também com ApexCharts.js
- Os tipos de gráfico podem ser escolhidos livremente conforme fizer mais sentido visual e funcional

TEMA E IDENTIDADE VISUAL

Formulários:
- tema base light
- predominância do azul
- sem amarelo na interface base do formulário
- usar:
  - azul principal: #005CA5
  - branco: #FFFFFF
  - preto: #000000

Landing page:
- suporte a light e dark mode
- botão de alternância no canto superior direito
- usar SVG inline de sol para light e SVG inline de lua para dark

Tema light:
- títulos em variações entre azul e preto
- subtítulos, descrições e conteúdos conforme a linguagem visual definida
- visual limpo e claro

Tema dark:
- títulos em variações entre branco e amarelo
- textos em branco
- amarelo: #EFCE00

Gráficos:
- verde para positivo
- azul para equilibrado
- amarelo (#EFCE00) para negativo ou aceitável

FORMULÁRIO MULTI-ETAPAS

Criar um fluxo com as seguintes etapas:

Etapa 1:
Texto: “Antes de continuar, se apresente”
Campo obrigatório:
- nome (primeiro nome ou apelido)
Botão:
- continuar

Etapa 2:
Texto: “Ok {nome}. Agora me diga, por que você quer ler o artigo?”
Opções de resposta única:
- Só quero entender, sou apenas um curioso
- Talvez isso possa me dar uma visão de carreira
- Gosto de programação e isso me chamou atenção
- Busco uma área no digital que me traga segurança e estabilidade no futuro

Etapa 3:
Texto: “Certo {nome}. Agora seja sincero, você já ganha dinheiro com a internet?”
Opções de resposta única:
- Ainda sou CLT mas quero esse caminho
- Sou autônomo digital e presto serviços online
- Vivo 100% do digital com produtos e serviços
- Já ganho dinheiro com a internet mas preciso escalar

Etapa 4:
Texto: “Perfeito {nome}. Se quiser uma ajuda no futuro deixe seu WhatsApp, entrarei em contato.”
Campo:
- WhatsApp com DDD
Aplicar máscara e validação
Deixar a regra fácil de alterar entre opcional e obrigatório

Etapa 5:
Texto: “Boa meu sobrinho. Você será redirecionado para o artigo em...”
Exibir contador visual de 6 segundos
Depois redirecionar automaticamente para a landing page do artigo

REQUISITOS DE UX DO FORMULÁRIO
- progresso visível entre etapas
- botões grandes para toque
- inputs confortáveis para mobile
- validação clara
- salvar estado local para evitar perda de dados
- experiência fluida e rápida

SUPABASE
Criar integração com Supabase para salvar os leads.

Tabela sugerida:
leads_article_cobol

Campos sugeridos:
- id
- name
- reading_intent
- internet_income_stage
- whatsapp
- created_at
- session_id
- source
- metadata

Entregar também um arquivo:
- supabase-setup.sql

Esse arquivo deve conter o SQL necessário para criar a tabela e estrutura mínima necessária no SQL Editor do Supabase.

LANDING PAGE DO ARTIGO

Criar uma landing page editorial, mobile-first, com leitura escaneável, visual premium e CTA final.

A página deve conter os seguintes blocos:
1. Hero
2. O fato curioso sobre COBOL
3. O problema invisível dos sistemas legados
4. A oportunidade aparente
5. O banho de realidade
6. A virada mental
7. Reenquadramento
8. Introdução da Estrutura TJ
9. O que compõe a Estrutura TJ
10. Como funciona
11. Fechamento e CTA

Use o artigo abaixo exatamente como base de conteúdo textual, organizando em seções claras e responsivas:

[COLE AQUI O ARTIGO FINAL]

GRÁFICOS NA LANDING
Todo trecho com número relevante deve ter apoio visual com ApexCharts.js.
Os estilos e tipos de gráfico podem ser escolhidos livremente, desde que:
- sejam responsivos
- não poluam a leitura
- reforcem o entendimento do conteúdo

CTA FINAL
Apontar para:
https://forms.ecossistemadotiojack.online

ARQUIVOS ESPERADOS
Organize o projeto com algo próximo disso:

/project-root
  index.html
  article.html
  /assets
    /js
      form-flow.js
      supabase-client.js
      charts.js
      article-charts.js
      utils.js
    /css
      input.css
  supabase-setup.sql

RESULTADO ESPERADO
Entregar:
1. formulário multi-etapas funcional
2. landing page do artigo funcional
3. integração com Supabase
4. arquivo SQL de setup do Supabase
5. tema claro/escuro com toggle por SVG inline
6. ApexCharts.js em todos os pontos numéricos relevantes
7. código limpo, organizado e fácil de manter