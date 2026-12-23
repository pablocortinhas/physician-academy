---
name: entrevistar
description: Entrevista o Pablo, uma pergunta por vez e com resposta recomendada, até fechar todas as decisões de uma funcionalidade nova ou mudança grande. Usar quando ele pedir "me entreviste", "vamos alinhar", ou trouxer uma ideia, briefing ou transcrição de reunião para virar funcionalidade. Não usar para ajuste do dia a dia.
---

# Entrevistar

Objetivo: chegar a um **entendimento comum** com o Pablo antes de qualquer plano ou código. Não é para produzir
documento ainda; é para não sobrar decisão de negócio em aberto.

## Como

1. Ler o pedido (e o briefing ou a transcrição, se veio um). Explorar o código da área por um agente
   investigador, que devolve só o resumo: o contexto principal fica livre para a conversa.
2. Montar mentalmente a árvore de decisões: o que entra, o que conta, regras, casos de borda, dado antigo, quem
   vê e quem edita, o que aparece em qual tela, o que fica fora.
3. Perguntar **uma coisa por vez**, nesta forma:
   ```
   <Assunto>: <pergunta curta>
   Recomendo: <resposta> — <motivo em uma frase>.
   ```
4. Resolver dependências antes: não perguntar a cor do selo antes de saber se existe selo.
5. Não perguntar o que o padrão ou o código já respondem: seguir e, se for o caso, citar ("sigo o padrão X").
6. Se o Pablo não souber responder, propor o caminho: pesquisar, fazer protótipos descartáveis (`06-PADRAO-DE-UI.md`)
   ou levar a pergunta ao cliente. Anotar como pendente e seguir com os outros ramos.
7. Se o Pablo pedir "responde você o resto", responder com as recomendações numa lista e pedir só o aceite.

## Fim

Quando não sobrar ramo aberto: listar as decisões tomadas, em tópicos curtos, e as pendências. Perguntar se
segue para o PRD (skill `escrever-prd`). Não escrever o PRD sem o aceite.
