// Legt Python, PHP und die TypeScript-Typen nach public/laufzeit, damit alles ohne Internet läuft.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const from = (path) => new URL(`../node_modules/${path}`, import.meta.url);
const to = (path) => new URL(`../public/laufzeit/${path}`, import.meta.url);

mkdirSync(to('python/'), { recursive: true });
for (const file of ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']) {
  copyFileSync(from(`pyodide/${file}`), to(`python/${file}`));
}

mkdirSync(to('php/'), { recursive: true });
const php = readFileSync(from('php-wasm/php8.4-web.mjs'), 'utf8');
const wasm = php.match(/[0-9a-f]{40}\.wasm/)[0];
for (const file of ['PhpBase.mjs', 'OutputBuffer.mjs', '_Event.mjs', 'fsOps.mjs', 'resolveDependencies.mjs', 'php8.4-web.mjs', wasm]) {
  copyFileSync(from(`php-wasm/${file}`), to(`php/${file}`));
}

const lib = from('typescript/lib/');
const names = readdirSync(lib).filter((name) => /^lib\.(es5|es20(1\d|2[0-3])|decorators)\b.*\.d\.ts$/.test(name) && !name.includes('.full.'));
writeFileSync(to('ts-libs.json'), JSON.stringify(Object.fromEntries(names.map((name) => [name, readFileSync(new URL(name, lib), 'utf8')]))));
