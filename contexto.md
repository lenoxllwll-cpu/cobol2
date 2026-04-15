1) Escopo do formulário
Objetivo

Criar um fluxo multi-etapas, mobile-first, com:

captura de nome
mini quiz em etapas
captura de WhatsApp
tela final com contador de 6 segundos
envio dos dados para Supabase
redirecionamento para a landing do artigo

Stack obrigatória
HTML
Tailwind CSS
JavaScript puro
Supabase
ApexCharts.js
Regras obrigatórias
priorizar mobile
nunca usar emojis
sempre usar SVG inline
sem React, Vue, Next, jQuery ou frameworks extras
código limpo, modular e fácil de manter
entregar também um arquivo supabase-setup.sql com o SQL necessário para criar as tabelas no SQL Editor do Supabase
Tema visual do formulário
Tema base

formulários em tema light
identidade com predominância de azul
sem amarelo na interface base do formulário
Cores

azul principal: #005CA5
branco: #FFFFFF
preto: #000000

Comportamento visual
botão/toggle de tema no canto superior direito
ícone de sol em SVG inline para light
ícone de lua em SVG inline para dark
Tema light
fundo claro
títulos em variações entre azul e preto
textos auxiliares claros e legíveis
interface limpa, moderna, sem visual infantil
Tema dark
pode existir como opção de alternância
títulos em variações entre branco e amarelo #EFCE00
textos em branco
manter contraste alto e legibilidade
Fluxo
Etapa 1

Texto:
Antes de continuar, se apresente

Campo:

nome (primeiro nome ou apelido) obrigatório

Botão:

continuar
Etapa 2

Texto:
Ok {nome}. Agora me diga, por que você quer ler o artigo?

Opções:

Só quero entender, sou apenas um curioso
Talvez isso possa me dar uma visão de carreira
Gosto de programação e isso me chamou atenção
Busco uma área no digital que me traga segurança e estabilidade no futuro
Etapa 3

Texto:
Certo {nome}. Agora seja sincero, você já ganha dinheiro com a internet?

Opções:

Ainda sou CLT mas quero esse caminho
Sou autônomo digital e presto serviços online
Vivo 100% do digital com produtos e serviços
Já ganho dinheiro com a internet mas preciso escalar
Etapa 4

Texto:
Perfeito {nome}. Se quiser uma ajuda no futuro deixe seu WhatsApp, entrarei em contato.

Campo:

WhatsApp com DDD
Etapa 5

Texto:
Boa meu sobrinho. Você será redirecionado para o artigo em...

Comportamento:

contador visual de 6 segundos
depois redireciona automaticamente para a landing do artigo
Regras de UX
botões grandes para toque
inputs confortáveis para mobile
progresso visível entre etapas
validação clara
salvar estado local para evitar perda de dados
máscara de telefone brasileiro
interface rápida e fluida
Supabase

Criar tabela para salvar:

id
name
reading_intent
internet_income_stage
whatsapp
created_at
session_id
source
metadata
Arquivos esperados
index.html
app.js ou scripts separados
supabase-client.js
utils.js
charts.js
supabase-setup.sql
2) Escopo da landing page do artigo
Objetivo

Criar uma landing page editorial, mobile-first, com:

artigo completo dividido em blocos
leitura escaneável
visual premium e limpo
gráficos com ApexCharts em todo ponto com número relevante
CTA final apontando para formulário externo
Stack obrigatória
HTML
Tailwind CSS
JavaScript puro
ApexCharts.js
Estrutura da página
Hero
O fato curioso sobre COBOL
O problema invisível dos sistemas legados
A oportunidade aparente
O banho de realidade
A virada mental
Reenquadramento
Introdução da Estrutura TJ
O que compõe a Estrutura TJ
Como funciona
Fechamento e CTA
Regras visuais
mobile-first real
nunca usar emojis
sempre SVG inline
seções bem divididas
hierarquia visual forte
largura de leitura confortável
visual dark/técnico/minimalista
sem cara de template genérico
sem exagero futurista
Tema e paleta
Tema light
títulos em variações entre azul e preto
subtítulos, descrições e conteúdos conforme sua diretriz
botão de troca de tema com SVG de sol/lua
Tema dark
títulos em variações entre branco e amarelo #EFCE00
textos em branco
contraste forte
Cores dos gráficos
verde para positivo
azul para equilibrado
amarelo #EFCE00 para negativo ou aceitável
Gráficos

Todo conteúdo com número relevante deve ser acompanhado de gráfico ApexCharts.

Exemplos:

1959
6 segundos do contador
número de etapas do fluxo
comparativos visuais
qualquer dado numérico citado no artigo

Obs:

o Claude pode decidir o tipo de gráfico mais adequado
os gráficos devem ser responsivos e limpos
sem poluir a leitura
CTA final

Apontar para:
https://forms.ecossistemadotiojack.online