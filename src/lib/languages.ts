import type { Component } from 'vue';
import { t } from './i18n';
import JavaScriptHero from '../art/JavaScriptHero.vue';
import PhpHero from '../art/PhpHero.vue';
import PythonHero from '../art/PythonHero.vue';
import SqlHero from '../art/SqlHero.vue';
import TypeScriptHero from '../art/TypeScriptHero.vue';
import type { Lang } from '../engine/types';

interface Language {
  name: string;
  hero: Component;
  file: string;
  /** What the playground starts with */
  playground: string;
}

export const languages: Record<Lang, Language> = {
  javascript: {
    name: 'JavaScript',
    hero: JavaScriptHero,
    file: 'code.js',
    playground: t(`const kekse = ['Zimt', 'Schoko', 'Vanille'];
let satt = 0;

for (const keks of kekse) {
  satt += keks.length;
  console.log(\`\${keks} gegessen, Sättigung: \${satt}\`);
}
`, `const cookies = ['Cinnamon', 'Chocolate', 'Vanilla'];
let fullness = 0;

for (const cookie of cookies) {
  fullness += cookie.length;
  console.log(\`\${cookie} eaten, fullness: \${fullness}\`);
}
`),
  },
  typescript: {
    name: 'TypeScript',
    hero: TypeScriptHero,
    file: 'code.ts',
    playground: t(`interface Keks {
  sorte: string;
  kruemel: number;
}

const dose: Keks[] = [
  { sorte: 'Zimt', kruemel: 12 },
  { sorte: 'Schoko', kruemel: 30 },
];

const sauberster = dose.toSorted((a, b) => a.kruemel - b.kruemel)[0];
console.log(sauberster.sorte);
`, `interface Cookie {
  kind: string;
  crumbs: number;
}

const jar: Cookie[] = [
  { kind: 'Cinnamon', crumbs: 12 },
  { kind: 'Chocolate', crumbs: 30 },
];

const cleanest = jar.toSorted((a, b) => a.crumbs - b.crumbs)[0];
console.log(cleanest.kind);
`),
  },
  python: {
    name: 'Python',
    hero: PythonHero,
    file: 'code.py',
    playground: t(`kekse = {"Zimt": 3, "Schoko": 5}

for sorte, anzahl in kekse.items():
    print(f"{sorte}: {'🍪' * anzahl}")
`, `cookies = {"Cinnamon": 3, "Chocolate": 5}

for kind, amount in cookies.items():
    print(f"{kind}: {'🍪' * amount}")
`),
  },
  php: {
    name: 'PHP',
    hero: PhpHero,
    file: 'code.php',
    playground: t(`<?php

$dose = ['Zimt' => 3, 'Schoko' => 5];

foreach ($dose as $sorte => $anzahl) {
    $rest = $anzahl - 1;
    echo "$sorte: noch $rest übrig\\n";
}
`, `<?php

$jar = ['Cinnamon' => 3, 'Chocolate' => 5];

foreach ($jar as $kind => $amount) {
    $left = $amount - 1;
    echo "$kind: $left left\\n";
}
`),
  },
  sql: {
    name: 'SQL',
    hero: SqlHero,
    file: 'code.sql',
    playground: t(`CREATE TABLE dose (sorte TEXT, anzahl INTEGER);
INSERT INTO dose VALUES ('Zimt', 3), ('Schoko', 5);

UPDATE dose SET anzahl = anzahl - 1 WHERE sorte = 'Schoko';

SELECT sorte, anzahl FROM dose ORDER BY anzahl DESC;
`, `CREATE TABLE jar (kind TEXT, amount INTEGER);
INSERT INTO jar VALUES ('Cinnamon', 3), ('Chocolate', 5);

UPDATE jar SET amount = amount - 1 WHERE kind = 'Chocolate';

SELECT kind, amount FROM jar ORDER BY amount DESC;
`),
  },
};

export const langs = Object.keys(languages) as Lang[];

export const levelName = (level: number) => t(['Aufwärmen', 'Dranbleiben', 'Knobeln'], ['Warming up', 'Keeping at it', 'Puzzling'])[level - 1] ?? t('Für Mutige', 'For the brave');
