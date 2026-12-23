// Garante a padronização visual: letra, espaço e cor saem só das variáveis do :root (docs/design-system.md).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const raiz = path.join(__dirname, '..');
const ler = p => fs.readFileSync(path.join(raiz, p), 'utf8');

const css = ler('assets/css/styles.css').replace(/\/\*[\s\S]*?\*\//g, '');
const fimTokens = css.indexOf('@media (max-width:720px){ :root');
const regras = css.slice(css.indexOf('}', css.indexOf('}', fimTokens) + 1) + 1);
const telas = ['views', 'app'].map(f => ler(`assets/js/${f}.js`)).join('\n');

const declaracoes = prop => [...regras.matchAll(new RegExp(`(?<![\\w-])(?:${prop})\\s*:\\s*([^;}]+)`, 'g'))].map(m => m[1].trim());

test('tamanho de letra só por variável --fs-*', () => {
  const soltos = declaracoes('font-size').filter(v => !/^var\(--fs-[\w]+\)$/.test(v));
  assert.deepStrictEqual(soltos, []);
});

test('margem, respiro e distância só pela escala --e-*', () => {
  // 260px: altura reservada para a barra de cookies no login do celular.
  const soltos = declaracoes('margin(?:-\\w+)?|padding(?:-\\w+)?|gap').filter(v => /\d(px|rem|em)\b/.test(v) && v !== '260px');
  assert.deepStrictEqual(soltos, []);
});

test('nenhuma cor hexadecimal fora do :root', () => {
  assert.deepStrictEqual(regras.match(/#[0-9a-fA-F]{3,8}\b/g) || [], []);
});

test('telas sem estilo solto: só imagem de fundo e largura do progresso', () => {
  const soltos = [...telas.matchAll(/style="([^"]{0,60})/g)].map(m => m[1]).filter(s => !/^(background-image:url|width:\$\{)/.test(s));
  assert.deepStrictEqual(soltos, []);
});

test('ícones: só os da lista permitida', () => {
  const permitidos = ['search', 'cart', 'bell', 'menu', 'x', 'play', 'lock', 'chevronRight', 'chevronDown', 'chevronUp'];
  const chamadas = [...telas.matchAll(/icon\(([^,]+),/g)].flatMap(m => [...m[1].matchAll(/'(\w+)'/g)].map(n => n[1]));
  assert.deepStrictEqual([...new Set(chamadas)].filter(n => !permitidos.includes(n)), []);
});

test('toda classe usada nas telas existe no CSS', () => {
  const existe = new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1]));
  const usadas = new Set([...telas.matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].replace(/\$\{[^}]*\}/g, ' ').split(/\s+/)).filter(c => /^[a-z][\w-]*[a-z0-9]$/.test(c)));
  assert.deepStrictEqual([...usadas].filter(c => !existe.has(c)), []);
});
