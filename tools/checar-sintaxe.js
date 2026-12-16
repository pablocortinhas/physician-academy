// Gancho PostToolUse do Claude Code (.claude/settings.json): depois de cada edição, roda `node --check` no
// arquivo .js editado. Se a sintaxe quebrou, sai com código 2 e o erro vai para a IA, que corrige na hora.
// Recebe pela entrada padrão o JSON do gancho ({ tool_input: { file_path } }); outros arquivos passam direto.
const { execFileSync } = require('node:child_process');

let entrada = '';
process.stdin.on('data', (parte) => { entrada += parte; });
process.stdin.on('end', () => {
  let arquivo;
  try {
    arquivo = JSON.parse(entrada).tool_input?.file_path;
  } catch (erro) {
    console.error(`checar-sintaxe: entrada do gancho não é JSON (${erro.message})`);
    process.exit(1);
  }
  if (!arquivo || !/\.(c|m)?js$/i.test(arquivo)) process.exit(0);
  try {
    execFileSync(process.execPath, ['--check', arquivo], { stdio: ['ignore', 'ignore', 'pipe'] });
  } catch (erro) {
    console.error(`Erro de sintaxe em ${arquivo}:\n${erro.stderr ? erro.stderr.toString() : erro.message}`);
    process.exit(2);
  }
});
