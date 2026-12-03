// Markdown for CMS text fields. Raw HTML in the text is shown as text, never
// rendered, so an edit can't add scripts or embeds. Links leaving the site get
// rel="noopener noreferrer" so the next site isn't told which page sent the
// visitor (a survivor's visit should leave as little trail as possible).
import { Marked } from 'marked';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SAFE = /^(https:\/\/|http:\/\/|\/(?!\/)|#|tel:|mailto:|\.\.?\/)/i;

const marked = new Marked({
  gfm: true,
  breaks: false,
  renderer: {
    html({ text }) {
      return escape(text);
    },
    link({ href, tokens }) {
      const text = this.parser.parseInline(tokens);
      if (!SAFE.test(href)) return text;
      const external = /^https?:\/\//i.test(href);
      const file = /\.(pdf|docx?)(?:$|[?#])/i.test(href);
      const kind = /\.pdf/i.test(href) ? 'PDF' : 'Word document';
      return `<a href="${escape(href)}"${external ? ' rel="noopener noreferrer"' : ''}>${text}${file ? `<span class="sr-only"> (${kind})</span>` : ''}</a>`;
    },
  },
});

export const md = (s: string) => (s ? (marked.parse(s, { async: false }) as string) : '');
export const mdInline = (s: string) => (s ? (marked.parseInline(s, { async: false }) as string) : '');
