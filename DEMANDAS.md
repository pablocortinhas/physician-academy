# Demandas do Physician Academy & Library

Levantamento de 23/12/2026, feito pela leitura do código. Repositório público: nada de senha, valor de proposta ou
dado de aluno aqui.

## Feito

- [x] 23/12/2026: retirados os depoimentos, notas, contagens de alunos e números de membros que eram exemplo. Nota,
  alunos e a aba Avaliações voltam sozinhos quando houver dado real em `assets/js/data.js`.

## Decisão do Pablo ou do cliente

- [ ] **Fórum:** os tópicos e respostas de exemplo levam nome de médicos, visualizações, curtidas e um resultado
  clínico ("reduzimos lesões em cerca de 30%"). Confirmar quem é real; trocar ou retirar o resto.
- [ ] **Carga horária dos cursos:** a anunciada não bate com as aulas listadas, e a do certificado usa a anunciada.
  Medicina do Esporte: 9 h anunciadas, 22 aulas somando cerca de 3 h. Antidoping: 4 h, 4 aulas, 24 min.
  Controle de Carga: 5 h, 4 aulas, 28 min.
- [ ] **Promessas a confirmar:** "maior fórum médico gratuito", "Certificado reconhecido", "Garantia de 30 dias",
  "Acesso vitalício" e "Suporte direto com instrutores".
- [ ] **Termos e Privacidade:** o texto é um modelo; falta revisão de advogado.
- [ ] **Domínio próprio:** definir; depois atualizar as tags `og:` do `index.html` e o analytics em `config.js`.

## Conteúdo a receber do cliente

- [ ] Vídeos das aulas (os 3 cursos usam o mesmo vídeo de amostra).
- [ ] Vídeos, PDFs e quizzes do conteúdo gratuito (hoje todo item abre o vídeo de amostra).
- [ ] Avaliações reais, com autorização de quem escreveu.
- [ ] "O que você vai aprender" dos cursos de Antidoping e de Controle de Carga (a lista atual é do curso de Medicina do
  Esporte e saiu dos outros dois).
- [ ] **Fotos reais** do Dr. Selênio em atendimento, aula e campo. As capas dos cursos e de alguns conteúdos gratuitos são
  imagens genéricas, e são o que ainda deixa o site com aparência artificial.

## Ajustes do site

- [ ] Termos, Privacidade e certificado em en, es e fr (hoje só em português; traduzir os textos legais depois da
  revisão do advogado).

## Fase 2

Plano em `docs/fase-2.md`, na branch `fase-2`.

- [ ] Login e banco reais, com recuperação de senha e sem a conta `teste`
- [ ] Pagamento por Pix, cartão e boleto, com webhook que libera o curso
- [ ] Vídeos protegidos
- [ ] E-mails e formulário de contato com envio real
- [ ] Certificado com código verificável
- [ ] Testes automáticos das regras de preço, acesso, progresso e certificado
