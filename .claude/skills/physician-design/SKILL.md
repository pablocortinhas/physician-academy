---
name: physician-design
description: Regras visuais do Physician Academy & Library (design system v2) — tokens, componentes, papéis das cores, telas irmãs, 4 idiomas e armadilhas. Usar em qualquer pedido de tela, layout, cor, tipografia, botão, card, "melhore o visual", tela nova ou print de referência.
---

# Design do Physician Academy & Library (v2)

A referência completa é `docs/design-system.md`: ler a seção do assunto antes de mexer. Esta skill só lembra o
que mais se erra. Base geral: `C:\Users\Pablo\Claude\06-PADRAO-DE-UI.md`.

## Onde mexer

- Visual: `assets/css/styles.css`, tokens no `:root`. HTML das telas: funções `render*` em `assets/js/views.js`.
- Texto de tela: `T('chave')`, com a chave nas 4 línguas (pt, en, es, fr) em `assets/js/i18n-v2.js` (chaves
  novas) ou `i18n.js` (originais). Conteúdo de usuário passa por `esc()` e fica no idioma original.
- Ícones: `icon(nome, tamanho)` de `assets/js/icons.js`; não colar SVG solto.
- Mudou CSS ou JS: aumentar o `?v=` de todos os links no `index.html`.

## Papéis das cores (não trocar)

- Azul (`--blue-600`) = ação e navegação: botão principal, link, menu ativo.
- Verde (`--green-600`) = dinheiro e sucesso: preço, comprar, adicionar ao carrinho, confirmação. No máximo um
  botão verde por card ou bloco.
- Laranja (`--orange-500`) = só o selo GRATUITO.
- Texto nunca preto puro: `--text`, `--text-2`, `--text-3`.
- Cores das categorias do fórum só no ícone da categoria (`.cat-<id>`); é a única exceção a "nenhum hex novo".

## Componentes que já existem

Reaproveitar antes de criar: `.btn` + `.btn-primary` / `.btn-success` / `.btn-outline` / `.btn-white` /
`.btn-light`, `.badge-cat`, `.badge-free`, `.tag`, `.pill`, `.pill-green`, `.hero` + variante, `.tabs`,
`.course-card`. Raio: `--radius-sm` (selos), 8px (botões, inputs), `--radius-lg` (cards). Sombra: `--shadow-sm`,
`--shadow`, `--shadow-lg` conforme a seção 4.

## Telas irmãs (mudam juntas)

Library e tópico; Academy e página do curso; Meus cursos e certificado; login e criação de conta; Termos e
Privacidade. Cabeçalho e rodapé são os mesmos em todas.

## Armadilhas

- Print de referência (as 6 telas em `docs/referencias/`) é réplica medida, não inspiração.
- Não há tema escuro; conferir no código as larguras 390 e 1440 px. O menu vira painel abaixo de 1020 px.
- Cuidado com hover que só existe no desktop (ex.: "Ver Detalhes" que vira "Adicionar ao Carrinho" no
  `.course-card`): no celular a ação precisa estar visível.

## Checklist (seção 8 do design system)

Só variáveis do `:root`; botão principal azul e verde só para compra/sucesso; cards com `--radius-lg` e sombra do
sistema; todo texto no dicionário nas 4 línguas; 390 e 1440 px conferidos. Decisão nova do Pablo entra em
`docs/design-system.md` no mesmo commit.
