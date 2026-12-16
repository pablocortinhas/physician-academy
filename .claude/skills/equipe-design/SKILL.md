---
name: equipe-design
description: Fluxo da equipe de agentes de design do Physician Academy & Library (pesquisador-ux, diretor-arte, arquiteto-css, designer-autoral, revisor-design, auditor-acessibilidade, coletor-evidencias). Usar quando o Pablo pedir redesign, tela nova ou melhoria visual de uma tela com a equipe.
---

# Equipe de design

Todos seguem a skill `physician-design` e o `docs/design-system.md`; print de referência e as 6 telas de
`docs/referencias/` são réplica medida. Agentes em `.claude/agents/`:

| Agente | Papel | Edita? |
|---|---|---|
| `pesquisador-ux` | Percurso de uso por perfil: o que cada um precisa ver primeiro | não |
| `diretor-arte` | Direção visual escrita (estrutura, medidas → tokens); esboço só se o Pablo pedir | não |
| `arquiteto-css` | Implementa a direção aprovada com componentes e tokens | sim |
| `designer-autoral` | Atalho para "melhore o design" ou "faça igual ao print": decide e implementa sozinho | sim |
| `revisor-design` | Revisão contra o design system e o documento de padrões (pelo código) | não |
| `auditor-acessibilidade` | Contraste WCAG calculado dos tokens, foco, toque, movimento | não |
| `coletor-evidencias` | Prints nas larguras do projeto, **só quando o Pablo pedir prints** | não |

## Fluxo por tela

1. **Entender:** ler o documento de padrões e os comentários do trecho. Com print de referência, a direção é a
   **réplica da anatomia** do print (medida), não uma releitura. Em paralelo, `pesquisador-ux` se a pergunta for
   "o que mostrar".
2. **Direção:** `diretor-arte` entrega a direção em texto. Mudança grande (várias telas): **parar e mostrar ao
   Pablo** antes de implementar, em branch própria. Ajuste com print ou instrução clara: seguir direto (ou
   `designer-autoral` sozinho, se for uma tela só).
3. **Implementação:** `arquiteto-css`. Ajuste vai no `main` (que publica sozinho); redesign de várias telas em
   branch própria, merge só com aprovação do Pablo. Telas irmãs mudam juntas.
4. **Revisão:** `revisor-design` e `auditor-acessibilidade` em paralelo, sobre o código.
5. **Ajustes:** `arquiteto-css` corrige o que bloqueia; repetir 4.
6. **Entrega:** dizer ao Pablo o que mudou em cada bloco e o que não foi replicado e por quê.

Quem orquestra (a conversa principal) consolida os relatórios, decide o que entra e fala com o Pablo; os agentes
não falam entre si nem fazem commit. Equipe inteira custa caro (cada agente relê o que precisa): para ajuste de
um item, basta a conversa principal e, se o item for visual, o `revisor-design`.
