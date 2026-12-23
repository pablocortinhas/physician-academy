---
name: fatiar-tarefas
description: Quebra um PRD em fatias verticais (balas traçadoras) independentes, com bloqueios e tipo (IA sozinha ou com o Pablo), em docs/planos/<assunto>/TAREFAS.md. Usar depois do PRD, ou quando o Pablo pedir "quebra em tarefas" ou "monta o plano de implementação".
---

# Fatiar em tarefas

## Regras da fatia

- **Vertical:** cada fatia atravessa as camadas que precisa (banco, regra, rota, tela) e termina com algo que se
  vê e se testa. Fatia só de banco, só de serviço ou só de tela é horizontal: refazer.
- **A primeira fatia é a mais fina possível de ponta a ponta** (ex.: "ganhar pontos ao concluir aula e ver o total
  no painel"). As seguintes engordam o que já funciona.
- **Pequena:** cabe numa conversa sem passar da zona esperta (~100 mil tokens). Na dúvida, dividir.
- **Independente:** dá para pegar sem ler as outras; diz o que precisa estar pronto antes ("bloqueada por").
- Tipo **IA sozinha** quando não precisa de decisão nem de olho humano no meio; **com o Pablo** quando precisa
  (escolher protótipo, conferir visual, dado do cliente).

## Passos

1. Ler o `PRD.md` (e explorar o código, se a conversa é nova).
2. Propor as fatias ao Pablo em tabela curta: nº, título, bloqueada por, tipo. Corrigir o que ele apontar.
3. Gravar `docs/planos/<assunto>/TAREFAS.md`:

```markdown
# Tarefas · <assunto>
PRD: ./PRD.md · Branch: feat/<assunto>

## 01 · <título>
- Tipo: IA sozinha | com o Pablo
- Bloqueada por: — | 02, 03
- Entrega: <o que passa a funcionar, visível onde>
- Pronto quando: <teste e conferência>
- Estado: a fazer | feita (<hash>)
```

Tarefa que nascer da conferência do Pablo entra no fim da lista, com o próximo número e o bloqueio dela.
Depois: implementar uma tarefa por conversa (`11-DA-IDEIA-AO-CODIGO.md`, etapa 4, skill `tdd`).
