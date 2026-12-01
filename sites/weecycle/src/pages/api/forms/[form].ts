// Receives WeeCycle's rebuilt forms (contact, gear donation receipt, car seat,
// EZ tax credit, newsletter) and emails them. See docs/forms-inventory.md and
// docs/cutover-runbook.md ("Form email").
//
// Environment:
//   SENDGRID_API_KEY  WeeCycle already sends through SendGrid (their SPF
//                     record includes sendgrid.net). Preferred if set.
//   RESEND_API_KEY    Alternative provider, used if SendGrid isn't set.
//   FORMS_FROM        Verified sender, e.g. "WeeCycle website <forms@weecycle.org>".
//   FORMS_TO          Where submissions go. Default info@weecycle.org.
// Without a provider key and FORMS_FROM, nothing is sent and the visitor is
// sent to a page that gives WeeCycle's email and phone instead.
//
// Abuse limits (docs/security-review.md, "Forms"): the copy sent back to the
// submitter is skipped if any answer holds a link, and free text is cut short
// in it, so the copy can't carry spam to an address someone typed in. Add the
// Vercel Firewall rate limit in docs/cutover-runbook.md before going live.
import type { APIRoute } from 'astro';
import { FORMS, allFields } from '../../../lib/forms';

export const prerender = false;

const env = (k: string) => (process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k] ?? '').trim();
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Anything that looks like a link or a bare domain.
const LINKY = /(https?:|www\.|\b[a-z0-9-]+\.(?:com|net|org|io|co|ru|cn|xyz|info|biz|top|link|click|site|online|shop|app|me|ly|gl)\b)/i;
const COPY_MAX = 120;

function back(form: string, status: 'sent' | 'unavailable' | 'invalid') {
  return new Response(null, { status: 303, headers: { Location: `/forms/${form}/${status}/`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}

async function send(msg: { to: string; from: string; replyTo?: string; subject: string; text: string }) {
  try {
    return await sendOnce(msg);
  } catch (e) {
    console.error('forms: provider request failed', e instanceof Error ? e.name : 'error');
    return false;
  }
}

async function sendOnce(msg: { to: string; from: string; replyTo?: string; subject: string; text: string }) {
  const sg = env('SENDGRID_API_KEY');
  const rs = env('RESEND_API_KEY');
  const fromMatch = msg.from.match(/^(.*)<(.+)>$/);
  const fromEmail = fromMatch ? fromMatch[2].trim() : msg.from;
  const fromName = fromMatch ? fromMatch[1].trim() : undefined;
  if (sg) {
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${sg}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: msg.to }] }],
        from: { email: fromEmail, name: fromName },
        ...(msg.replyTo ? { reply_to: { email: msg.replyTo } } : {}),
        subject: msg.subject,
        content: [{ type: 'text/plain', value: msg.text }],
      }),
    });
    if (!res.ok) console.error('forms: SendGrid answered', res.status);
    return res.ok;
  }
  if (rs) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${rs}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: msg.from, to: [msg.to], ...(msg.replyTo ? { reply_to: msg.replyTo } : {}), subject: msg.subject, text: msg.text }),
    });
    if (!res.ok) console.error('forms: Resend answered', res.status);
    return res.ok;
  }
  return false;
}

export const POST: APIRoute = async ({ params, request }) => {
  const id = params.form ?? '';
  if (!Object.hasOwn(FORMS, id)) return new Response('Not found', { status: 404 });
  const def = FORMS[id];
  // Same-origin posts only.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return new Response('Forbidden', { status: 403 });
  // Browsers always send Content-Length on form posts; refuse anything else.
  const size = Number(request.headers.get('content-length'));
  if (!Number.isFinite(size) || size <= 0 || size > 32_000) return back(def.id, 'invalid');

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return back(def.id, 'invalid');
  }
  // Honeypot: real people never see or fill this field.
  if (String(data.get('website') ?? '').trim()) return back(def.id, 'sent');

  const lines: string[] = [];
  const copyLines: string[] = [];
  let linky = false;
  const clip = (v: string) => (v.length > COPY_MAX ? v.slice(0, COPY_MAX) + '…' : v);
  for (const f of allFields(def)) {
    if (f.repeat) continue;
    const raw = f.type === 'checkbox' ? (data.get(f.name) ? 'Yes' : '') : String(data.get(f.name) ?? '').trim();
    const v = raw.slice(0, f.maxLength ?? 4000);
    if (f.required && !v) return back(def.id, 'invalid');
    if (f.type === 'email' && v && !EMAIL.test(v)) return back(def.id, 'invalid');
    if (f.options && v && !f.options.includes(v)) return back(def.id, 'invalid');
    if (f.name === 'ssn_last4' && v && !/^\d{4}$/.test(v)) return back(def.id, 'invalid');
    if (!v) continue;
    lines.push(`${f.label}: ${v}`);
    if (f.type !== 'email' && LINKY.test(v)) linky = true;
    if (!def.sensitive?.includes(f.name)) copyLines.push(`${f.label}: ${clip(oneLine(v))}`);
  }
  // Repeated rows (the receipt's "Donated Items" list).
  const repeatGroup = def.groups.find((g) => g.repeat);
  if (repeatGroup) {
    const cols = repeatGroup.fields.map((f) => data.getAll(f.name).map((x) => String(x).trim().slice(0, 300)));
    const rows = cols[0].map((_, i) => cols.map((c) => c[i] ?? '')).filter((r) => r.some(Boolean)).slice(0, repeatGroup.repeat!.max);
    if (rows.length) {
      lines.push(`${repeatGroup.legend}:`, ...rows.map((r) => '  - ' + r.join(' | ')));
      copyLines.push(`${repeatGroup.legend}:`, ...rows.map((r) => '  - ' + clip(oneLine(r.join(' | ')))));
      if (rows.some((r) => r.some((c) => LINKY.test(c)))) linky = true;
    }
  }

  const from = env('FORMS_FROM');
  const to = env('FORMS_TO') || 'info@weecycle.org';
  if (!from || !(env('SENDGRID_API_KEY') || env('RESEND_API_KEY'))) return back(def.id, 'unavailable');

  const who = oneLine(`${data.get('first_name') ?? ''} ${data.get('last_name') ?? ''}`).slice(0, 120);
  const submitter = oneLine(String(data.get('email') ?? ''));
  const replyTo = EMAIL.test(submitter) ? submitter : undefined;
  const ok = await send({ to, from, replyTo, subject: oneLine(`${def.title}: ${who || 'website form'}`), text: `${def.title}\n\n${lines.join('\n')}\n` });
  if (!ok) return back(def.id, 'unavailable');
  // The submitter's copy: never when an answer holds a link (WeeCycle still
  // gets the full submission above), and never with sensitive fields.
  if (def.copyToSubmitter && replyTo && !linky) {
    await send({ to: replyTo, from, replyTo: to, subject: def.title, text: `${def.title}\n\nThe details you entered on WeeCycle's website:\n\n${copyLines.join('\n')}\n` });
  }
  return back(def.id, 'sent');
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
