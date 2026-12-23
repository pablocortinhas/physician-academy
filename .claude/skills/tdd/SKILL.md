---
name: tdd
description: Implementa uma tarefa por desenvolvimento guiado por testes (vermelho, verde, arrumar), um comportamento de cada vez, e roda os laços de conferência do projeto antes do commit. Usar ao implementar regra de negócio, rota ou fatia do TAREFAS.md, e ao corrigir bug.
---

# TDD: vermelho, verde, arrumar

Por que: escrevendo o teste depois, a IA testa o que fez (e às vezes ajusta o teste para passar). Escrevendo
antes, o teste diz o que precisa acontecer e o código tem que obedecer.

## Ciclo

1. **Escolher um comportamento** da tarefa (o menor que tenha sentido para o usuário).
2. **Vermelho:** escrever **um** teste para ele, pela interface pública do módulo. Rodar e ver falhar pelo motivo
   certo (não por erro de digitação ou import).
3. **Verde:** o mínimo de código para passar. Rodar.
4. Repetir 1–3 até a tarefa estar coberta.
5. **Arrumar:** com tudo verde, melhorar nomes, tirar repetição, aprofundar o módulo. Rodar de novo.
6. **Laços do projeto:** testes da área, tipos, lint, checagem de sintaxe (comandos no `CLAUDE.md`). Só então
   commit.

## Regras

- Testar pela borda do módulo (a interface dele), não cada funçãozinha por dentro; evitar mock do que é do
  próprio projeto. Banco em memória ou temporário para rota.
- Bug: primeiro o teste que reproduz o bug (vermelho), depois a correção.
- Nunca mudar ou apagar um teste para ele passar; se o teste estava errado, dizer por quê na resposta.
- Tela: o que dá para testar é a regra por trás (filtro, soma, permissão). O visual é conferido pelo Pablo.
- Se não há como testar a área (sem estrutura de teste), dizer e registrar no `DEMANDAS.md`; não fingir.
