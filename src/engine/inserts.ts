/** Collects insertions into source code. Never inserts a line break, so line numbers stay valid. */
export class Inserts {
  private list: [number, string][] = [];

  add(position: number, text: string) {
    this.list.push([position, text]);
  }

  apply(source: string) {
    // sort is stable: the same position keeps the order of insertion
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
