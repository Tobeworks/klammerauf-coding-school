## Geliehene Typen
TypeScript ist sicher: `alter` ist eine Zahl. Was sagt das laufende Programm?
```ts
const person = JSON.parse('{ "alter": "zwölf" }') as { alter: number };
console.log(typeof person.alter);
```
```ausgabe
string
```
Typen verschwinden, bevor der Code läuft. `as` prüft nichts, es ist nur dein Versprechen. Daten von außen musst du also wirklich kontrollieren.

### Jetzt du
Nächstes Jahr wird das Kind 13, nicht 121. Mach aus dem Alter erst eine echte Zahl.
```ts
const kind = JSON.parse('{ "alter": "12" }') as { alter: number };
console.log(kind.alter + 1);
```
```ausgabe
13
```
```loesung
const kind = JSON.parse('{ "alter": "12" }') as { alter: string };
console.log(Number(kind.alter) + 1);
```

## Prüfen, ohne zu vergessen
Ein Wert ist Text, einer eine Liste. Weiß TypeScript noch, welcher welcher ist?
```ts
const farben = {
  rot: '#f00',
  blau: [0, 0, 255],
} satisfies Record<string, string | number[]>;

console.log(farben.rot.toUpperCase(), farben.blau.length);
```
```ausgabe
#F00 3
```
`satisfies` prüft gegen den Typ, behält aber das genaue Wissen. Mit `const farben: Record<…>` wüsste TypeScript nur noch „Text oder Liste“ und würde `toUpperCase()` ablehnen.

### Jetzt du
Schreib Rot in Großbuchstaben und verbinde die Zahlen von Blau mit Bindestrichen.
```ts
const farben = {
  rot: '#f00',
  blau: [0, 0, 255],
} satisfies Record<string, string | number[]>;

console.log(farben.rot, farben.blau);
```
```ausgabe
#F00 0-0-255
```
```loesung
const farben = {
  rot: '#f00',
  blau: [0, 0, 255],
} satisfies Record<string, string | number[]>;

console.log(farben.rot.toUpperCase(), farben.blau.join('-'));
```

## Eine Liste wird zum Typ
Hier entsteht ein Typ aus einem Wert. An welcher Stelle steht `'M'`?
```ts
const groessen = ['S', 'M', 'L'] as const;
type Groesse = (typeof groessen)[number];

const meine: Groesse = 'M';
console.log(groessen.indexOf(meine));
```
```ausgabe
1
```
`as const` merkt sich die genauen Texte. `Groesse` ist damit `'S' | 'M' | 'L'`, und du pflegst die Liste nur an einer Stelle.

### Jetzt du
Es gibt jetzt auch XL. Nimm die Größe auf und bestell sie.
```ts
const groessen = ['S', 'M', 'L'] as const;
type Groesse = (typeof groessen)[number];

const meine: Groesse = 'L';
console.log(groessen.length, meine);
```
```ausgabe
4 XL
```
```loesung
const groessen = ['S', 'M', 'L', 'XL'] as const;
type Groesse = (typeof groessen)[number];

const meine: Groesse = 'XL';
console.log(groessen.length, meine);
```

## Wenn es quakt wie eine Ente
Der Roboter hat nie gesagt, dass er eine Ente ist. Darf er trotzdem mitmachen?
```ts
interface Ente {
  quaken(): string;
}

const roboter = { quaken: () => 'Quak.exe', akku: 80 };
const hoerZu = (ente: Ente) => ente.quaken();
console.log(hoerZu(roboter));
```
```ausgabe
Quak.exe
```
TypeScript schaut auf die Form, nicht auf den Namen. Wer alles Nötige mitbringt, passt. Ein `implements` ist dafür nicht nötig.

### Jetzt du
Bau eine Gummiente, die quietscht, und lass `hoerZu` auch ihr zuhören.
```ts
interface Ente {
  quaken(): string;
}

const roboter = { quaken: () => 'Quak.exe' };
const hoerZu = (ente: Ente) => ente.quaken();
console.log(hoerZu(roboter));
```
```ausgabe
Quak.exe
Quietsch
```
```loesung
interface Ente {
  quaken(): string;
}

const roboter = { quaken: () => 'Quak.exe' };
const gummi = { quaken: () => 'Quietsch' };
const hoerZu = (ente: Ente) => ente.quaken();
console.log(hoerZu(roboter));
console.log(hoerZu(gummi));
```

## Schreibgeschützt, aber nur auf dem Papier
Die Liste ist `readonly`. Wie lang ist sie am Ende?
```ts
const liste: readonly number[] = [1, 2];
(liste as number[]).push(3);
console.log(liste);
```
```ausgabe
[1, 2, 3]
```
`readonly` hält dich nur im Editor auf. Beim Laufen ist es eine normale Liste. Echten Schutz gibt `Object.freeze`.

### Jetzt du
`neu` soll eine 3 mehr haben, `liste` bleibt unberührt. Ganz ohne `as`.
```ts
const liste: readonly number[] = [1, 2];
const neu = liste;
console.log(liste, neu);
```
```ausgabe
[1, 2] [1, 2, 3]
```
```loesung
const liste: readonly number[] = [1, 2];
const neu = [...liste, 3];
console.log(liste, neu);
```
