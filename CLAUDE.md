# Physician Academy & Library — instruções para a IA

O padrão geral do Pablo vale aqui: `.padrao/REGRAS-ESSENCIAIS.md` (`.padrao` é o vínculo que o instalador do padrão
cria em cada computador, fora do git). Este arquivo traz só o que é
deste projeto e, quando conflita com o padrão geral, este vence. Responder em português.

**Este repositório é público.** Nada de senha, chave, token, dado de aluno ou valor da proposta comercial em
arquivo, commit ou mensagem de commit.

## O que é

Site de medicina do esporte com duas partes: **Physician Library** (fórum clínico gratuito) e **Physician
Academy** (cursos pagos com certificado). Quem usa são médicos e profissionais de saúde do esporte; quem paga é o
cliente médico dono do site.

- **Fase 1 (entregue):** site e design em modo de apresentação. Contas, compras e progresso ficam no navegador
  (`localStorage`); o checkout é simulado e o bloqueio das aulas é só visual.
- **Fase 2 (a fazer):** login e banco reais (Supabase), pagamento por Pix, cartão e boleto (Mercado Pago, com
  webhook que libera o curso), vídeos protegidos (Bunny Stream, link assinado por aluno) e e-mails. A interface
  já chama tudo pelo objeto `DB` de `assets/js/db.js`: a Fase 2 troca essas funções por chamadas ao backend.

## Técnico

- Site **estático**: HTML, CSS e JavaScript puros, sem build e sem dependências. Abre por `index.html` ou pelo
  GitHub Pages.
- Idioma do código: português nos comentários e nomes de conteúdo. Interface em **4 idiomas (pt, en, es, fr)**:
  todo texto de tela passa pelos dicionários `assets/js/i18n.js` e `assets/js/i18n-v2.js`, nas 4 línguas.
- Estrutura (detalhe no `README.md`):
  - `index.html`: página única; a **ordem dos `<script>` importa** (cada arquivo usa o que os anteriores definem);
  - `assets/css/styles.css`: todo o visual, tokens no `:root`;
  - `assets/js/`: `config.js` (analytics, vídeo, contatos), `data.js` (conteúdo), `db.js` (banco de
    demonstração), `views.js` (uma função `render*` por tela), `app.js` (rotas, login, carrinho, eventos);
  - `docs/design-system.md` e `docs/referencias/` (as 6 telas que definiram o design).
- Dado sensível: na Fase 1, nenhum dado real sai do navegador. Na Fase 2 haverá dado pessoal e de pagamento de
  alunos: segredos só em variáveis do serviço (Supabase, Mercado Pago), nunca no repositório; permissão checada
  no servidor (regras de acesso do banco e webhook), não só na tela.

## Comandos

- Checar sintaxe: `node --check assets/js/<arquivo>.js` (em todos os arquivos que mudaram).
- Rodar localmente: dois cliques no `index.html`, ou `python -m http.server 8000` e abrir http://localhost:8000.
- Conta de teste da demonstração: usuário `teste`, senha `teste` (administradora). Só existe no `localStorage`
  do navegador; quando houver login real, nenhuma conta padrão vai para o ar.
- Testes: `node --test "testes/*.test.js"`; `visual.test.js` recusa letra, espaço, cor ou ícone fora do design
  system. Regra nova de lógica (preço, acesso ao curso, progresso, certificado) ganha teste junto, na mesma pasta.

## Como entregar

1. **Padrões de tela:** seguir `docs/design-system.md` (cores, tipografia, componentes e o checklist da seção 8).
   Só variáveis do `:root`, nenhum hex novo; botão principal azul, verde só para compra ou sucesso. Print de
   referência = réplica medida da anatomia inteira. Decisão nova do Pablo entra no design system no mesmo commit.
2. **Telas irmãs** (mudam juntas): Library (fórum) e tópico; Academy (catálogo) e página do curso; Meus cursos e
   certificado; login e criação de conta; Termos e Privacidade. O cabeçalho e o rodapé são os mesmos em todas.
3. **Conferir antes de entregar:** `node --check` nos JS alterados; texto novo nas 4 línguas; larguras 390 e
   1440 no código (sem gerar print, salvo pedido do Pablo).
4. **Cache do GitHub Pages:** mudança em CSS ou JS aumenta o `?v=` dos links no `index.html`, senão quem já
   abriu o site fica com a versão antiga por até 10 minutos.
5. **Revisão:** entrega com mais de um item ou mais de uma tela passa por uma revisão dedicada (agente revisor ou
   passada separada com o checklist do design system). Na Fase 2, mudança em login, pagamento, acesso aos cursos
   ou dado de aluno passa também por revisão de segurança.
   Agentes em `.claude/agents/`; quem entra em cada etapa está no mapa `.claude/FLUXO-DO-PEDIDO.md` (papéis em
   `.padrao/03-AGENTES.md`). Por regra: `validador` (entrega com mais de um item), `revisor-design`
   (mudança visual), `auditor-traducao` (texto novo), `revisor-arquitetura` (antes de mudança grande),
   `revisor-servidor` (Fase 2). Redesign segue a skill `equipe-design`; regras de tela na skill `physician-design`.
   Ganchos: `.claude/settings.json` roda `node tools/checar-sintaxe.js` depois de cada edição; o
   `tools/git-hooks/prepare-commit-msg` acrescenta "Maquina:" ao commit (ativar em cada clone com
   `git config core.hooksPath tools/git-hooks`).
6. Pendência ou ideia para depois vai para o `DEMANDAS.md` e é dita na resposta.
7. **Funcionalidade nova:** skills `entrevistar` → `escrever-prd` → `fatiar-tarefas` → `tdd`; planos em
   `docs/planos/<assunto>/`, apagados ao fechar (`.padrao/11-DA-IDEIA-AO-CODIGO.md`). O repositório é público:
   nada de valor comercial nem fala do cliente no plano.

## Git e publicação

- Branch de trabalho e no ar: `main`. Mudança grande (por exemplo, a Fase 2) começa em branch própria; merge no
  `main` só com aprovação do Pablo.
- Rotina: `git pull --no-rebase` → commit pequeno, um assunto → push para `origin`.
- Publicação: o GitHub Pages publica sozinho o `main` em `pablocortinhas.github.io/physician-academy` em cerca
  de 1 minuto depois do push. Tudo que entra no `main` vai para o ar.
- Nunca `--no-verify`, `push --force` ou `reset --hard` sem pedido explícito.
- `legacy/` (versão antiga) e `materiais/` (apresentação de 31 MB) não vão para o repositório.
