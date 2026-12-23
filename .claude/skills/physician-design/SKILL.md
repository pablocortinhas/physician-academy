---
name: physician-design
description: Regras visuais do Physician Academy & Library (design system v3) — tokens, componentes, papéis das cores, telas irmãs, 4 idiomas e armadilhas. Usar em qualquer pedido de tela, layout, cor, tipografia, botão, card, "melhore o visual", tela nova ou print de referência.
---

# Design do Physician Academy & Library (v3)

A referência completa é `docs/design-system.md`: ler a seção do assunto antes de mexer. Esta skill só lembra o
que mais se erra. Base geral: `.padrao/06-PADRAO-DE-UI.md`.

## Onde mexer

- Visual: `assets/css/styles.css`, tokens no `:root`. HTML das telas: funções `render*` em `assets/js/views.js`.
- Texto de tela: `T('chave')`, com a chave nas 4 línguas (pt, en, es, fr) em `assets/js/i18n-v2.js` (chaves
  novas) ou `i18n.js` (originais). Conteúdo de usuário passa por `esc()` e fica no idioma original.
- Ícones: `icon(nome, tamanho)` de `assets/js/icons.js`; não colar SVG solto.
- Mudou CSS ou JS: aumentar o `?v=` de todos os links no `index.html`.

## Papéis das cores (não trocar)

- Azul (`--blue-600`) = ação e navegação. Verde (`--green-600`) = preço, compra e sucesso, no máximo um botão por bloco.
- Título é `--text`. Fundo é branco; `--bg-soft` só em item selecionado.

## Componentes que já existem

Reaproveitar antes de criar: `.btn` e variantes, `.page-title` + `.page-sub`, `.hero`, `.line-list`, `.topic-row`,
`.course-card`, `.aside-box`, `.card.card-pad`, `.tag`, `.cat`, `.who-line`, `.tabs`. Letra só por `--fs-*`, espaço só por
`--e-*`. Ícone só os da lista da seção 5; botão com texto não leva ícone.

## Telas irmãs (mudam juntas)

Library e tópico; Academy e página do curso; Meus cursos e certificado; login e criação de conta; Termos e
Privacidade. Cabeçalho e rodapé são os mesmos em todas.

## Armadilhas

- Print de referência (as 6 telas em `docs/referencias/`) é réplica medida, não inspiração.
- Não há tema escuro; conferir no código as larguras 360, 390, 720, 1366 e 1920. O menu vira painel abaixo de 1020 px.
- Ação que só aparece com o mouse não existe no celular: deixar sempre visível.

## Checklist (seção 8 do design system)

Rodar `node --test "testes/*.test.js"`, que recusa letra, espaço, cor, ícone ou estilo solto. Todo texto nas 4 línguas.
Decisão nova do Pablo entra em `docs/design-system.md` no mesmo commit.
