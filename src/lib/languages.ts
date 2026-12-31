import type { Component } from 'vue';
import JavaScriptHero from '../art/JavaScriptHero.vue';
import LuaHero from '../art/LuaHero.vue';
import PhpHero from '../art/PhpHero.vue';
import PythonHero from '../art/PythonHero.vue';
import SqlHero from '../art/SqlHero.vue';
import TypeScriptHero from '../art/TypeScriptHero.vue';
import type { Lang } from '../engine/types';

interface Language {
  name: string;
  hero: Component;
  file: string;
  /** Das steht zuerst auf der Spielwiese */
  playground: string;
}

export const languages: Record<Lang, Language> = {
  javascript: {
    name: 'JavaScript',
    hero: JavaScriptHero,
    file: 'code.js',
    playground: `const kekse = ['Zimt', 'Schoko', 'Vanille'];
let satt = 0;

for (const keks of kekse) {
  satt += keks.length;
  console.log(\`\${keks} gegessen, Sättigung: \${satt}\`);
}
`,
  },
  typescript: {
    name: 'TypeScript',
    hero: TypeScriptHero,
    file: 'code.ts',
    playground: `interface Keks {
  sorte: string;
  kruemel: number;
}

const dose: Keks[] = [
  { sorte: 'Zimt', kruemel: 12 },
  { sorte: 'Schoko', kruemel: 30 },
];

const sauberster = dose.toSorted((a, b) => a.kruemel - b.kruemel)[0];
console.log(sauberster.sorte);
`,
  },
  python: {
    name: 'Python',
    hero: PythonHero,
    file: 'code.py',
    playground: `kekse = {"Zimt": 3, "Schoko": 5}

for sorte, anzahl in kekse.items():
    print(f"{sorte}: {'🍪' * anzahl}")
`,
  },
  php: {
    name: 'PHP',
    hero: PhpHero,
    file: 'code.php',
    playground: `<?php

$dose = ['Zimt' => 3, 'Schoko' => 5];

foreach ($dose as $sorte => $anzahl) {
    $rest = $anzahl - 1;
    echo "$sorte: noch $rest übrig\\n";
}
`,
  },
  sql: {
    name: 'SQL',
    hero: SqlHero,
    file: 'code.sql',
    playground: `CREATE TABLE dose (sorte TEXT, anzahl INTEGER);
INSERT INTO dose VALUES ('Zimt', 3), ('Schoko', 5);

UPDATE dose SET anzahl = anzahl - 1 WHERE sorte = 'Schoko';

SELECT sorte, anzahl FROM dose ORDER BY anzahl DESC;
`,
  },
  lua: {
    name: 'Lua',
    hero: LuaHero,
    file: 'code.lua',
    playground: `local dose = { 'Zimt', 'Schoko', 'Vanille' }

for nummer, keks in ipairs(dose) do
  print(nummer .. '. ' .. keks)
end
`,
  },
};

export const langs = Object.keys(languages) as Lang[];

export const levelName = (level: number) => ['Aufwärmen', 'Dranbleiben', 'Knobeln'][level - 1] ?? 'Für Mutige';
