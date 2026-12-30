// Monta a pasta que vai para o ar: só o index.html e a pasta assets/.
// O repositório também guarda banco, funções de pagamento, planos e testes (supabase/, docs/, testes/), que não
// podem ser servidos pelo site. A hospedagem (Cloudflare Pages) roda este arquivo e publica só a pasta _site/.
// Uso: node tools/montar-site.js
const fs = require('node:fs');
const path = require('node:path');

const DO_SITE = ['index.html', 'assets'];

function montarSite(raiz, destino) {
  fs.rmSync(destino, { recursive: true, force: true });
  fs.mkdirSync(destino, { recursive: true });
  for (const item of DO_SITE) {
    fs.cpSync(path.join(raiz, item), path.join(destino, item), { recursive: true });
  }
}

if (require.main === module) {
  const raiz = path.join(__dirname, '..');
  const destino = path.join(raiz, '_site');
  montarSite(raiz, destino);
  console.log(`Site montado em ${destino}`);
}

module.exports = { montarSite };
