/** Sammelt Einfügungen in einen Quelltext. Eingefügt wird nie ein Zeilenumbruch, so bleiben Zeilennummern gültig. */
export class Inserts {
  private list: [number, string][] = [];

  add(position: number, text: string) {
    this.list.push([position, text]);
  }

  apply(source: string) {
    // sort ist stabil: Gleiche Position heißt gleiche Reihenfolge wie beim Einfügen
    const sorted = this.list.sort((a, b) => a[0] - b[0]);
    let result = '';
    let last = 0;
    for (const [position, text] of sorted) {
      result += source.slice(last, position) + text;
      last = position;
    }
    return result + source.slice(last);
  }
}
