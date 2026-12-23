# Physician Academy & Library: design system (v3)

Os valores estão no `:root` de `assets/css/styles.css`. Ao criar algo novo, usar sempre as variáveis;
`testes/visual.test.js` recusa tamanho, espaço, cor, ícone ou estilo solto. As 6 telas em `docs/referencias/` definiram
a estrutura das páginas; o acabamento delas (cards com sombra, ícones coloridos, pílulas) foi substituído por este documento.

## 1. Conceito

Página de publicação médica: texto e fotos reais em primeiro plano, fundo branco, linhas finas para separar.
A hierarquia vem do tamanho da letra e do alinhamento, não de caixa, cor ou ícone. Azul é a marca e a ação; verde é
dinheiro e sucesso.

## 2. Cores

| Token | Uso |
|---|---|
| `--blue-600` / `--blue-700` | Botão principal, link, aba ativa / hover |
| `--blue-800` / `--navy-900` | Segunda linha do logotipo / degradê sobre foto, aviso, barra de cookies |
| `--green-600` / `--green-700` | Preço, "Comprar agora", confirmação |
| `--star` | Estrelas, só com avaliação real |
| `--warn-*` / `--danger` | Aviso / erro |
| `--text` / `--text-2` / `--text-3` | Texto principal / secundário / metadado |
| `--bg-soft` | Item selecionado ou sob o mouse, nota clínica. Nunca fundo de página ou de seção |
| `--border` / `--border-strong` | Linha e caixa / campo e botão secundário |

- Título de curso e de tópico é `--text`, não azul. No máximo **um botão verde** por bloco, e só quando há compra:
  "Ir para o curso" é navegação, portanto azul.

## 3. Letra: 8 tamanhos, nenhum outro

Fonte Inter; pesos 400 (texto), 500 (rótulo), 600 (título e botão), 700 (só o logotipo).

| Token | Computador | Celular | Uso |
|---|---|---|---|
| `--fs-3xl` | 40 | 32 | Título sobre foto |
| `--fs-2xl` | 32 | 24 | Título de página, preço na página do curso |
| `--fs-xl` | 24 | 20 | Título de seção e de janela |
| `--fs-lg` | 20 | 20 | Título de bloco, de curso e de tópico na lista; frase sob o título na foto |
| `--fs-md` | 16 | 16 | Corpo, campo, botão |
| `--fs-sm` | 14 | 14 | Rótulo, metadado, botão pequeno |
| `--fs-xs` | 13 | 13 | Etiqueta e dica |
| `--fs-2xs` | 12 | 12 | Contador do carrinho e iniciais do avatar pequeno |

Só a primeira palavra leva maiúscula ("Criar tópico", não "Criar Tópico"), salvo nome próprio e título de curso.
Sem texto todo em maiúsculas. Preço, duração e progresso com `tabular-nums`.

## 4. Espaço e forma

- Espaço pela escala `--e-1` a `--e-10`: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.
- Dentro da caixa 20. Entre colunas 32. Entre itens de lista 16 a 20, com linha fina. Do cabeçalho ao conteúdo 32.
- Conteúdo com 1200 de largura; coluna lateral sempre 300; texto corrido no máximo 72 caracteres.
- Raio: 4 (botão, campo, etiqueta), 6 (caixa, foto), 8 (janela). Redondo só em avatar, contador e botão de vídeo.
- Sombra só no que flutua: menu, resultado da busca, janela e aviso.

## 5. Componentes

| Componente | Classe | Regra |
|---|---|---|
| Botão | `.btn` + `-primary`, `-success`, `-outline`, `-white`, `-light` | Um tamanho (44). `.btn-sm` (36; 44 no celular) só dentro de lista ou formulário secundário |
| Título de página | `.page-title` + `.page-sub` | Igual em todas as telas internas, com `.crumbs` acima |
| Foto com título | `.hero` | Home, catálogo e conteúdo gratuito; texto à esquerda, na margem do conteúdo |
| Lista com linhas | `.line-list` / `.line-item`, `.topic-row`, `.mod` | Primeira escolha para conjunto de itens. Curso leva a foto à esquerda (`.with-thumb`) |
| Caixa | `.card.card-pad`, `.aside-box` | Só formulário e chamada lateral. Nunca caixa dentro de caixa |
| Etiqueta / categoria | `.tag` / `.cat` | Contorno fino / texto simples acima do título |
| Pessoa | `.who-line`, `.author-block`, `.instr-big`, `.instr-mini` | Foto, nome e função; avatar em 24, 40 ou 80 |
| Abas | `.tabs`, `.ud-tabs` | Sublinhado azul de 2 |

**Ícones:** só busca, carrinho, sino, menu, fechar, play, cadeado e as setas de abrir, de seletor e de caminho da
página. Botão com texto não leva ícone; rede social, categoria, benefício e número são escritos.

**Não usar:** grade de cartões iguais com ícone, título e frase; ilustração genérica; degradê fora de foto; seta em
link; pílula colorida; metadados unidos por ponto médio.

## 6. Cabeçalho e rodapé

- Cabeçalho branco fixo de 64: logotipo, menu, busca, carrinho, avisos e conta. Item ativo com sublinhado azul de 2.
- Abaixo de 1020 o menu vira painel vertical, com a busca no topo.
- Rodapé em 4 colunas de texto, com linha fina acima; redes sociais na coluna de contato.

## 7. Idiomas

Todo texto de interface passa por `T('chave')` e existe nas 4 línguas: chaves originais em `assets/js/i18n.js` e as
demais em `assets/js/i18n-v2.js`. O que o usuário escreve fica no idioma original.

## 8. Checklist para uma tela nova

- [ ] `node --test "testes/*.test.js"` passa?
- [ ] Título, margem e coluna lateral iguais aos das outras telas?
- [ ] Botão principal azul; verde só para compra ou sucesso?
- [ ] Dá para tirar uma caixa, um ícone ou uma cor sem perder informação? Tirar.
- [ ] Todo texto no dicionário, nas 4 línguas?
- [ ] Nenhum depoimento, nota ou número inventado? Sem dado real, o elemento não aparece.
- [ ] Nada cortado em 360, 390, 720, 1366 e 1920?
