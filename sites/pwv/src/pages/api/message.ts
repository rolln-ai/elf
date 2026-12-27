// The message form. It sends one email to PWV and stores nothing.
// Inert until FORMS_TO, FORMS_FROM, and one provider key are set, and inert everywhere but SITE_URL's own https origin.
import type { APIRoute } from 'astro';
import site from '../../content/site.json';

export const prerender = false;

const env = (k: string) => (process.env[k] || '').trim();
// Header safety: collapse control characters so nothing typed into a field can add lines to a subject.
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').trim();
// One plain address: no spaces, commas, angle brackets, quotes, or a second @.
const EMAIL = /^[^\s@,;:<>()\[\]"\\]{1,64}@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

function isPreviewHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return h === 'elf.rolln.ai' || h.endsWith('.elf.rolln.ai') || h.endsWith('.vercel.app');
}

// Send only from PWV's own address: SITE_URL must be a public https origin and match the page that posted.
function isOwnSite(reqUrl: URL): boolean {
  try {
    const own = new URL(env('SITE_URL'));
    return own.protocol === 'https:' && !isPreviewHost(own.hostname) && own.origin === reqUrl.origin && !isPreviewHost(reqUrl.hostname);
  } catch {
    return false;
  }
}

const back = (page: 'message-sent' | 'message-not-sent') =>
  new Response(null, { status: 303, headers: { Location: `/${page}/`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });

async function send(msg: { to: string; from: string; replyTo?: string; subject: string; text: string }): Promise<boolean> {
  const sendgrid = env('SENDGRID_API_KEY');
  const resend = env('RESEND_API_KEY');
  try {
    const res = sendgrid
      ? await fetch('https://api.sendgrid.com/v3/mail/send', {
          method: 'POST',
          signal: AbortSignal.timeout(10_000),
          headers: { Authorization: `Bearer ${sendgrid}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            personalizations: [{ to: [{ email: msg.to }] }],
            from: { email: msg.from },
            ...(msg.replyTo ? { reply_to: { email: msg.replyTo } } : {}),
            subject: msg.subject,
            content: [{ type: 'text/plain', value: msg.text }],
          }),
        })
      : await fetch('https://api.resend.com/emails', {
          method: 'POST',
          signal: AbortSignal.timeout(10_000),
          headers: { Authorization: `Bearer ${resend}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ from: msg.from, to: [msg.to], ...(msg.replyTo ? { reply_to: msg.replyTo } : {}), subject: msg.subject, text: msg.text }),
        });
    if (!res.ok) console.error('message: provider answered', res.status);
    return res.ok;
  } catch (e) {
    console.error('message: provider request failed', e instanceof Error ? e.name : 'error');
    return false;
  }
}

export const POST: APIRoute = async ({ request, url }) => {
  const origin = request.headers.get('origin');
  // Browsers always send Origin with a form post. Without one, show the "not sent" page instead of an error.
  if (!origin) return back('message-not-sent');
  if (origin !== url.origin) return new Response('Forbidden', { status: 403 });
  const size = Number(request.headers.get('content-length'));
  if (!Number.isFinite(size) || size <= 0 || size > 32_000) return back('message-not-sent');

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return back('message-not-sent');
  }
  const field = (name: string, max: number) => {
    const v = data.get(name);
    return typeof v === 'string' ? v.trim().slice(0, max) : '';
  };
  // People never see this field. If a browser filled it anyway, never tell them the message was sent.
  if (field('trap_empty', 200)) return back('message-not-sent');

  const wanted = field('topic', 80);
  const newsletter = wanted === 'friends-of-pwv';
  const topic = newsletter ? { id: wanted, label: 'Friends of PWV newsletter sign-up' } : site.topics.find((t) => t.id === wanted);
  const name = oneLine(field('name', 120));
  const reach = oneLine(field('reach', 160));
  const note = field('note', 4000);
  if (!topic || !name || !EMAIL.test(reach) || (!note && !newsletter)) return back('message-not-sent');

  const to = env('FORMS_TO');
  const from = env('FORMS_FROM');
  const ready = EMAIL.test(to) && EMAIL.test(from) && (env('SENDGRID_API_KEY') || env('RESEND_API_KEY'));
  if (!ready || !isOwnSite(url)) return back('message-not-sent');

  const ok = await send({
    to,
    from,
    // Reply-To only: the visitor's address is never a recipient.
    replyTo: reach,
    subject: oneLine(`Website message: ${topic.label} (${name})`),
    text: `From the website\n\nAbout: ${topic.label}\nName: ${name}\nEmail: ${reach}\n\n${note}\n`,
  });
  return back(ok ? 'message-sent' : 'message-not-sent');
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
