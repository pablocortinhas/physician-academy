// Garante que a publicação leva só o site (index.html e assets/), nunca banco, funções, planos ou testes.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { montarSite } = require('../tools/montar-site.js');

const raiz = path.join(__dirname, '..');

test('a pasta publicada tem o site e mais nada', () => {
  const destino = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
  try {
    montarSite(raiz, destino);
    assert.deepStrictEqual(fs.readdirSync(destino).sort(), ['assets', 'index.html']);
    assert.ok(fs.existsSync(path.join(destino, 'assets/css/styles.css')));
    assert.ok(fs.existsSync(path.join(destino, 'assets/js/app.js')));
  } finally {
    fs.rmSync(destino, { recursive: true, force: true });
  }
});

test('todo arquivo que o index.html carrega do próprio site vai junto', () => {
  const destino = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
  try {
    montarSite(raiz, destino);
    const html = fs.readFileSync(path.join(destino, 'index.html'), 'utf8');
    const locais = [...html.matchAll(/(?:src|href)="(assets\/[^"?#]+)/g)].map(m => m[1]);
    assert.ok(locais.length > 0);
    const faltando = locais.filter(p => !fs.existsSync(path.join(destino, p)));
    assert.deepStrictEqual(faltando, []);
  } finally {
    fs.rmSync(destino, { recursive: true, force: true });
  }
});

test('montar de novo apaga o que sobrou da vez anterior', () => {
  const destino = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
  try {
    fs.writeFileSync(path.join(destino, 'sobra.txt'), 'x');
    montarSite(raiz, destino);
    assert.ok(!fs.existsSync(path.join(destino, 'sobra.txt')));
  } finally {
    fs.rmSync(destino, { recursive: true, force: true });
  }
});
