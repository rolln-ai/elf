// Receives the rebuilt Volunteer Inquiry form and emails it to Westside CARES.
// See docs/inventory.md ("Forms") and HANDOFF.md ("Form email").
//
// Environment:
//   SENDGRID_API_KEY  or  RESEND_API_KEY   an email provider key (Mail Send only)
//   FORMS_FROM        a verified sender, e.g. "Westside CARES website <forms@westsidecares.org>"
//   FORMS_TO          where submissions go (default info@westsidecares.org)
// Without a provider key and FORMS_FROM nothing is sent, and the visitor is
// sent to a page that gives the office phone and email instead.
//
// Spam: a honeypot field, the old form's "which state" question, same-origin
// posts only, and a size limit. Nothing is ever sent back to the address the
// visitor typed, so the form can't be used to mail strangers.
import type { APIRoute } from 'astro';
import { FORMS } from '../../../lib/forms';

export const prerender = false;

const env = (k: string) => (process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k] ?? '').trim();
// Line breaks (including Unicode ones) and other control characters become a
// space, so a typed value can't add lines to a subject or a one-line answer.
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').trim();
// One plain address: no spaces, commas, angle brackets, quotes or a second @.
const EMAIL = /^[^\s@,;:<>()\[\]"\\]{1,64}@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

function back(form: string, status: 'sent' | 'unavailable' | 'invalid' | 'check') {
  return new Response(null, { status: 303, headers: { Location: `/forms/${form}/${status}/`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}

async function send(msg: { to: string; from: string; replyTo?: string; subject: string; text: string }) {
  const sg = env('SENDGRID_API_KEY');
  const rs = env('RESEND_API_KEY');
  const m = msg.from.match(/^(.*)<(.+)>$/);
  const fromEmail = m ? m[2].trim() : msg.from;
  const fromName = m ? m[1].trim() : undefined;
  try {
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
  } catch (e) {
    console.error('forms: provider request failed', e instanceof Error ? e.name : 'error');
  }
  return false;
}

export const POST: APIRoute = async ({ params, request }) => {
  const id = params.form ?? '';
  if (!Object.hasOwn(FORMS, id)) return new Response('Not found', { status: 404 });
  const def = FORMS[id];
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return new Response('Forbidden', { status: 403 });
  const size = Number(request.headers.get('content-length'));
  if (!Number.isFinite(size) || size <= 0 || size > 32_000) return back(def.id, 'invalid');

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return back(def.id, 'invalid');
  }
  // Honeypot: people never see or fill this field. Pretend it worked.
  if (String(data.get('website') ?? '').trim()) return back(def.id, 'sent');
  if (def.check && !def.check.accept.test(String(data.get(def.check.name) ?? ''))) return back(def.id, 'check');

  const lines: string[] = [];
  const values: Record<string, string> = {};
  for (const f of def.fields) {
    if (f.type === 'checkboxes') {
      const picked = data.getAll(f.name).map((v) => String(v));
      if (picked.some((v) => !f.options!.includes(v))) return back(def.id, 'invalid');
      if (f.required && !picked.length) return back(def.id, 'invalid');
      if (picked.length) lines.push(`${f.label}\n${picked.map((p) => '  - ' + p).join('\n')}`);
      continue;
    }
    const v = String(data.get(f.name) ?? '').trim().slice(0, f.maxLength ?? 4000);
    if (f.required && !v) return back(def.id, 'invalid');
    if (f.type === 'email' && v && (v.length > 254 || !EMAIL.test(v))) return back(def.id, 'invalid');
    values[f.name] = v;
    if (v) lines.push(`${f.label}: ${f.type === 'textarea' ? '\n' + v : oneLine(v)}`);
  }

  const from = env('FORMS_FROM');
  const to = env('FORMS_TO') || 'info@westsidecares.org';
  if (!from || !(env('SENDGRID_API_KEY') || env('RESEND_API_KEY'))) return back(def.id, 'unavailable');

  const who = oneLine(`${values.first_name ?? ''} ${values.last_name ?? ''}`).slice(0, 120);
  // Reply-To only: the visitor's address is never a recipient.
  const submitter = values.email ?? '';
  const ok = await send({
    to,
    from,
    replyTo: EMAIL.test(submitter) ? submitter : undefined,
    subject: oneLine(`${def.title}: ${who || 'website form'}`),
    text: `${def.title} (from the website)\n\n${lines.join('\n\n')}\n`,
  });
  return back(def.id, ok ? 'sent' : 'unavailable');
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
