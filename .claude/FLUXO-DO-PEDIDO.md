# Do pedido ao ar: o fluxo do Physician Academy & Library

Mapa do caminho que um pedido do Pablo percorre até estar no ar, e de quais agentes entram em cada etapa.
Modelo geral: `.padrao/modelos/FLUXO-DO-PEDIDO.md`; exemplo medido: o do MAESTRO. Agente, gancho ou
etapa nova muda este mapa no mesmo commit.

## 1. O caminho

```mermaid
flowchart TD
  A[Pedido do Pablo no VS Code] --> B[Claude Code monta o contexto]
  B --> C{Precisa perguntar?}
  C -- decisão dele --> A
  C -- não --> D[Lista de tarefas]
  D --> E[Ler design system e código: Grep, Read, investigador]
  E --> F[Editar: Edit, Write]
  F --> G[Gancho: node tools/checar-sintaxe.js]
  G --> H[Testes: node --test testes/]
  H --> I{Revisão}
  I -- +1 item ou +1 tela --> V[validador]
  I -- redesign ou tela nova --> Q[equipe de design]
  I -- Fase 2: login, pagamento, acesso, dado de aluno --> R[revisor-servidor]
  V --> J
  Q --> J
  R --> J
  I -- pequena --> J[design-system.md e DEMANDAS.md]
  J --> K[?v= aumentado, git pull, commit com gancho Maquina, push]
  K --> L[GitHub Pages publica o main em ~1 min]
  L --> O[Resposta: feito, conferido, não conferido, pendências]
```

| # | Etapa | O que entra | Onde está |
|---|---|---|---|
| 1 | **Pedido** | O texto do Pablo, prints, o arquivo aberto no VS Code | — |
| 2 | **Contexto** | `~/.claude/CLAUDE.md` → `REGRAS-ESSENCIAIS.md`; `CLAUDE.md`; memória; a descrição de cada skill e agente; o estado do git | Toda chamada ao modelo |
| 3 | **Decisão** | Perguntar só se a decisão é do Pablo; pedido com várias partes vira lista de tarefas | `CLAUDE.md` |
| 4 | **Leitura** | Tela: skill `physician-design` e `docs/design-system.md`. Código: busca por `function render` em `views.js`, chave de texto nos dicionários; `investigador` e `diagnosticador` em busca grande | `.claude/skills/`, `.claude/agents/` |
| 5 | **Mudança** | `Edit`/`Write`; o gancho roda `node --check` em cada JS editado | `.claude/settings.json`, `tools/checar-sintaxe.js` |
| 6 | **Testes** | `node --test testes/` (a pasta nasce com o primeiro teste); regra nova de preço, acesso, progresso ou certificado ganha teste (`testador-funcional`) | `testes/` |
| 7 | **Revisão** | Ver tabela abaixo | `CLAUDE.md`, "Como entregar" |
| 8 | **Registro** | Decisão nova → `docs/design-system.md`; pendência → `DEMANDAS.md` | raiz e `docs/` |
| 9 | **Publicação** | `?v=` aumentado se mudou CSS/JS; `git pull --no-rebase`, commit (gancho "Maquina:"), push no `main` | `tools/git-hooks/` |
| 10 | **No ar** | GitHub Pages publica o `main` em ~1 min; o `publicador` confere o `?v=` no ar | `pablocortinhas.github.io/physician-academy` |
| 11 | **Resposta** | Feito, conferido e como, não conferido, o que ficou no `DEMANDAS.md` | `REGRAS-ESSENCIAIS.md` |

Funcionalidade nova passa antes pelas skills `entrevistar` → `escrever-prd` → `fatiar-tarefas`, e cada fatia segue a
`tdd` (`.padrao/11-DA-IDEIA-AO-CODIGO.md`). A `aprofundar-modulos` só propõe, quando a arquitetura atrapalha.

### Agentes e quando entram

| Agente | Entra quando | Modelo |
|---|---|---|
| `validador` | Por regra: entrega com mais de um item ou mais de uma tela | o da sessão |
| `revisor-design` | Mudança visual | o da sessão |
| `pesquisador-ux`, `diretor-arte`, `arquiteto-css`, `auditor-acessibilidade` | Redesign e tela nova (skill `equipe-design`) | o da sessão |
| `designer-autoral` | "Melhore o design" ou "faça igual ao print" de uma tela | Opus |
| `auditor-traducao` | Depois de tela ou função nova com texto (4 línguas) | Sonnet |
| `investigador`, `diagnosticador` | Busca grande no código, causa de bug | Sonnet |
| `testador-funcional` | Teste de regra nova ou de bug corrigido | o da sessão |
| `revisor-arquitetura` | Antes de mudança grande (a Fase 2 inteira começa por ele) | Opus |
| `revisor-servidor` | Fase 2: login, pagamento, acesso aos cursos, dado de aluno | o da sessão |
| `auditor-seguranca` | Antes de abrir a Fase 2 para alunos reais, ou a pedido | Opus |
| `publicador` | "Publicar", "está no ar?" | Sonnet |
| `coletor-evidencias` | Só quando o Pablo pede prints | o da sessão |
| `consultor-ia` | Melhorar pedido, agente ou skill; entrega errada ou cara | o da sessão |
| `organizador-demandas` | Organizar o `DEMANDAS.md` | o da sessão |

## 2. Quanto um pedido consome

Medir na raiz do projeto: `python .padrao/ferramentas/medir_tokens.py`.

Primeira medida, 16/12/2026 (UTC), 11 pedidos, todos da conversa que montou esta estrutura: mediana de 1,04
milhão de tokens por pedido (média 1,27 milhão, maior 4,3 milhões), quase tudo releitura de contexto; mediana de
12 chamadas ao modelo por pedido. Refazer com uso normal do projeto.

## 3. Gastar menos e acertar mais

As regras estão no modelo geral (`.padrao/modelos/FLUXO-DO-PEDIDO.md`, seções 3 e 4). As que mais
pesam aqui: uma conversa por assunto; arquivo grande (`views.js`, `app.js`, `styles.css`) lido por trecho; dizer a
tela e a parte exatas e o que fica igual; equipe de design inteira só em redesign, não em ajuste de um item.
