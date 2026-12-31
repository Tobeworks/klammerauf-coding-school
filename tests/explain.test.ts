import { expect, test } from 'vitest';
import type { Val } from '../src/engine/types';
import { explainDifference } from '../src/lib/explain';
import { setLocale } from '../src/lib/i18n';

const text = (v: string): Val => ({ t: 'text', v });
const zahl = (v: number | string): Val => ({ t: 'zahl', v: String(v) });
const liste = (...items: Val[]): Val => ({ t: 'liste', items: items.map((item, i) => [String(i), item]) });
const map = (items: [string, Val][]): Val => ({ t: 'map', items });
const tabelle = (...rows: Val[][]): Val => ({ t: 'tabelle', cols: ['a'], rows });

test.each<[Val, Val, string | undefined]>([
  [text('a'), { t: 'leer', v: 'undefined' }, 'Hier kommt nichts zurück. Fehlt ein return, oder wird es in diesem Fall nie erreicht?'],
  [zahl(15), text('15'), 'Der Inhalt stimmt, der Typ nicht: Erwartet ist eine Zahl, bei dir ist es ein Text.'],
  [liste(), text('x'), 'Erwartet ist eine Liste, bei dir ist es ein Text.'],
  [zahl('3.0'), zahl(3), 'Der Wert stimmt, aber das eine ist eine ganze Zahl, das andere eine Kommazahl.'],
  [zahl(7), zahl(6), 'Genau um eins daneben. Schau dir Anfang und Ende deiner Zählung an.'],
  [zahl(7), zahl(99), undefined],
  [text('Hallo, Ada!'), text('hallo,Ada!'), 'Fast! Nur Leerzeichen oder Groß- und Kleinschreibung stimmen nicht.'],
  [text('Hallo!'), text('Hallo'), 'Der Anfang stimmt, am Ende fehlt „!“.'],
  [text('Hallo'), text('Hallo du'), 'Der Anfang stimmt, am Ende ist „ du“ zu viel.'],
  [text('Hallo'), text('Hase'), 'Bis „Ha“ stimmt es, danach weicht es ab.'],
  [liste(zahl(1), zahl(2)), liste(zahl(1)), 'Die Anzahl der Einträge stimmt nicht: erwartet 2, bekommen 1.'],
  [liste(zahl(1), zahl(2)), liste(zahl(2), zahl(1)), 'Alles da, nur die Reihenfolge stimmt nicht.'],
  [liste(zahl(1), zahl(2)), liste(zahl(1), zahl(5)), 'Eintrag Nummer 2 stimmt noch nicht.'],
  [tabelle([zahl(1)]), tabelle(), 'Die Anzahl der Zeilen stimmt nicht: erwartet 1, bekommen 0.'],
  [map([['a', zahl(1)]]), map([]), 'Der Schlüssel a fehlt.'],
  [map([]), map([['b', zahl(1)]]), 'Der Schlüssel b ist zu viel.'],
  [map([['a', zahl(1)]]), map([['a', zahl(4)]]), 'Bei a steht der falsche Wert.'],
])('difference %#', (want, got, hint) => expect(explainDifference(want, got)).toBe(hint));

test('explains in English too', () => {
  setLocale('en');
  expect(explainDifference(liste(zahl(1), zahl(2)), liste(zahl(2), zahl(1)))).toBe('Everything is there, only the order is wrong.');
  expect(explainDifference(tabelle([zahl(1)]), tabelle())).toBe('The number of rows is off: expected 1, got 0.');
  setLocale('de');
});
