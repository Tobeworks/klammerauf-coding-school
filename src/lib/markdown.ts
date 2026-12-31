import { Marked } from 'marked';

// The text only comes from our own files in exercises/ and snacks/, so it may go on the page as HTML
const marked = new Marked({
  renderer: {
    link({ href, tokens }) {
      return `<a href="${href}" target="_blank" rel="noreferrer">${this.parser.parseInline(tokens)}</a>`;
    },
  },
});

export const markdown = (source: string) => marked.parse(source, { async: false });
export const inline = (source: string) => marked.parseInline(source, { async: false });
