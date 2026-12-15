// Turns one line of La Puente's words into safe HTML. Everything is escaped
// first. Then [words](address) becomes a link if the address passes the page
// rule in links.ts (anything else stops the build; a name like form:volunteer
// becomes its one listed address), **words** become bold, and
// a bare phone number or lapuente.net address becomes a tel: or mailto: link.
import { rules, say, resolve } from './links.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tel = (n: string) => `tel:+1${n.replace(/\D/g, '').slice(0, 10)}`;

export function inline(text: string, where = 'content'): string {
  const held: string[] = [];
  const hold = (html: string) => `\u0000${held.push(html) - 1}\u0000`;
  let out = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, href: string) => {
    if (!rules.page(href)) throw new Error(`${where}: the link "${label}" ${say('page')}. It is ${JSON.stringify(href)}.`);
    return hold(`<a href="${esc(resolve(href))}">${esc(label)}</a>`);
  });
  out = esc(out);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // 719-589-5909, with an optional extension left as text after the link.
  out = out.replace(/(?<![\d-])(\(?\d{3}\)?[-. ]\d{3}[-.]\d{4})(?![\d-])/g, (m) => hold(`<a href="${tel(m)}">${m}</a>`));
  out = out.replace(/[A-Za-z0-9._%+-]+@lapuente\.net/g, (m) => hold(`<a href="mailto:${m.replace(/\.$/, '')}">${m.replace(/\.$/, '')}</a>${m.endsWith('.') ? '.' : ''}`));
  const html = out.replace(/\u0000(\d+)\u0000/g, (_, i) => held[Number(i)]);
  // A line that is nothing but one link (an email address or a phone number on
  // its own) gets a full-height tap target; a link inside a sentence does not.
  return /^<a [^>]*>[^<]*<\/a>$/.test(html) ? html.replace('<a ', '<a class="solo" ') : html;
}

/** "12pm", "5:30pm", the way La Puente writes times. */
export function clock(stamp: string): string {
  const [h, m] = stamp.split('T')[1].split(':').map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}${m ? `:${String(m).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`;
}
