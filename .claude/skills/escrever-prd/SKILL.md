---
name: escrever-prd
description: Escreve o PRD (documento de destino) de uma funcionalidade a partir da entrevista, em docs/planos/<assunto>/PRD.md. Usar depois da skill entrevistar, ou quando o Pablo pedir "escreve o PRD" ou "documenta onde queremos chegar".
---

# Escrever o PRD

O PRD resume o entendimento comum. Não inventa decisão: o que não foi decidido vai para "Pendências".
Se não houve entrevista nesta conversa, fazer antes a skill `entrevistar` (curta, se o pedido já é claro).

## Passos

1. Propor os **módulos** que vão mudar ou nascer, e a interface de cada um (o que entra, o que sai). Preferir
   módulos profundos: interface pequena, muita lógica dentro, testável por fora
   (`07-CODIGO-TESTES-E-SEGURANCA.md`). Mostrar ao Pablo e ajustar.
2. Gravar `docs/planos/<assunto>/PRD.md` com o modelo abaixo.
3. Não pedir ao Pablo que leia tudo: dizer em três linhas o que o PRD fixa e o que ficou pendente.

## Modelo

```markdown
# PRD · <nome da funcionalidade>

## Problema
<O que o usuário enfrenta hoje, com as palavras dele.>

## Solução
<O que vai existir, em um parágrafo.>

## Histórias de uso
1. Como <perfil>, quero <ação>, para <resultado>.
…

## Decisões de implementação
- <regra, cálculo, limite, dado antigo, permissões>

## Módulos
| Módulo | Novo ou muda | Interface (entra → sai) | Testado por |
|---|---|---|---|

## Testes
- <o que precisa de teste de unidade, de rota, de navegador; casos de borda>

## Fora do escopo
- <o que não será feito agora — é isso que define o "pronto">

## Pendências
- <decisão que ficou aberta e de quem depende>
```

Depois: skill `fatiar-tarefas`.
