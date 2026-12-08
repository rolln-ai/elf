// Receives the two forms that Squarespace used to handle (newsletter sign-up
// and General Interest) and emails them to Full Circle. The Salesforce forms
// never come here: they post straight to Salesforce. See HANDOFF.md, "Forms and embeds".
//
// Environment (set in the Vercel project, never in the repo):
//   RESEND_API_KEY    or SENDGRID_API_KEY: the email provider key.
//   FORMS_FROM        A verified sender, e.g. "Full Circle website <forms@fullcircleleadville.org>".
//   FORMS_TO          Where entries go. Default frc@fullcircleleadville.org.
// Without a provider key and FORMS_FROM, nothing is sent and the visitor is
// shown Full Circle's phone and email instead (/forms/<id>/unavailable).
import type { APIRoute } from 'astro';
import { FORMS, allFields } from '../../../lib/forms';

export const prerender = false;

const env = (k: string) => (process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k] ?? '').trim();
// One line of plain text: control characters (C0, DEL, C1) and Unicode line
// and paragraph separators become spaces.
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').trim();
// A single plain address (no lists, display names, or brackets), at most 254 characters.
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const isEmail = (s: string) => s.length <= 254 && EMAIL.test(s);

function back(form: string, status: 'sent' | 'unavailable' | 'invalid') {
  return new Response(null, { status: 303, headers: { Location: `/forms/${form}/${status}`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}

async function send(msg: { to: string; from: string; replyTo?: string; subject: string; text: string }) {
  const sg = env('SENDGRID_API_KEY');
  const rs = env('RESEND_API_KEY');
  const m = msg.from.match(/^(.*)<(.+)>$/);
  try {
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
    if (sg) {
      const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        signal: AbortSignal.timeout(10_000),
        headers: { Authorization: `Bearer ${sg}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: msg.to }] }],
          from: { email: m ? m[2].trim() : msg.from, name: m ? m[1].trim() : undefined },
          ...(msg.replyTo ? { reply_to: { email: msg.replyTo } } : {}),
          subject: msg.subject,
          content: [{ type: 'text/plain', value: msg.text }],
        }),
      });
      if (!res.ok) console.error('forms: SendGrid answered', res.status);
      return res.ok;
    }
  } catch (e) {
    console.error('forms: provider request failed', e instanceof Error ? e.name : 'error');
  }
  return false;
}

export const POST: APIRoute = async ({ params, request }) => {
  const id = params.form ?? '';
  if (!Object.hasOwn(FORMS, id) || FORMS[id].kind !== 'email') return new Response('Not found', { status: 404 });
  const def = FORMS[id];
  // Same-origin posts only.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return new Response('Forbidden', { status: 403 });
  const size = Number(request.headers.get('content-length'));
  if (!Number.isFinite(size) || size <= 0 || size > 8_000) return back(def.id, 'invalid');

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return back(def.id, 'invalid');
  }
  // Honeypot: people never see or fill this field.
  if (String(data.get('website') ?? '').trim()) return back(def.id, 'sent');

  const lines: string[] = [];
  let replyTo: string | undefined;
  for (const f of allFields(def)) {
    const raw = oneLine(String(data.get(f.name) ?? ''));
    if (f.type === 'email' && raw && !isEmail(raw)) return back(def.id, 'invalid');
    const v = raw.slice(0, f.maxLength ?? 500);
    if (f.required && !v) return back(def.id, 'invalid');
    if (f.type === 'email' && v && !replyTo) replyTo = v;
    if (v) lines.push(`${f.label}: ${v}`);
  }

  const from = env('FORMS_FROM');
  const to = env('FORMS_TO') || 'frc@fullcircleleadville.org';
  if (!from || !(env('RESEND_API_KEY') || env('SENDGRID_API_KEY'))) return back(def.id, 'unavailable');

  const ok = await send({ to, from, replyTo, subject: `Website: ${def.title}`, text: `${def.title}\n\n${lines.join('\n')}\n` });
  return back(def.id, ok ? 'sent' : 'unavailable');
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
