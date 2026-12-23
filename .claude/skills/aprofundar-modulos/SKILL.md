---
name: aprofundar-modulos
description: Varre o código atrás de módulos rasos (muitos arquivos pequenos e acoplados, difíceis de testar) e propõe juntá-los em módulos profundos, com interface pequena e testáveis por fora. Só propõe, não edita. Usar quando o Pablo pedir "melhora a arquitetura", quando a IA erra muito numa área, ou antes de refatorar.
---

# Aprofundar módulos

Módulo **profundo**: interface pequena e simples, muita funcionalidade dentro. Módulo **raso**: interface quase
do tamanho do que faz. Código com muitos módulos rasos e acoplados é difícil para a IA navegar (precisa seguir o
grafo todo) e difícil de testar (onde fica a borda do teste?). Com módulos profundos, um teste na borda pega muito
comportamento, e o Pablo só precisa conhecer a forma de cada módulo, não o miolo.

## Passos (só leitura)

1. Mapear a área pedida (ou o projeto todo) por um agente investigador: arquivos, o que cada um exporta, quem
   chama quem.
2. Achar grupos de arquivos que sempre mudam juntos, que se chamam em cadeia ou que só fazem sentido juntos.
3. Para cada candidato, devolver:
   - **Nome** do módulo proposto e os arquivos que ele junta;
   - **Interface** proposta (o que entra e sai);
   - **Por que estão acoplados** hoje;
   - **Dependências** e se dá para substituir no teste (ex.: banco em memória);
   - **Testes hoje** (quantos, onde) e a lacuna;
   - **Ganho** e **risco**.
4. Ordenar pelo ganho (lacuna de teste maior primeiro). Não editar.

Aprovado um candidato, ele vira uma funcionalidade comum: PRD curto e fatias (`11-DA-IDEIA-AO-CODIGO.md`).
