import { Marked } from 'marked';

// Der Text kommt nur aus den eigenen Dateien in aufgaben/, deshalb darf er als HTML auf die Seite
const marked = new Marked({
  renderer: {
    link({ href, tokens }) {
      return `<a href="${href}" target="_blank" rel="noreferrer">${this.parser.parseInline(tokens)}</a>`;
    },
  },
});

export const markdown = (source: string) => marked.parse(source, { async: false });
export const inline = (source: string) => marked.parseInline(source, { async: false });
