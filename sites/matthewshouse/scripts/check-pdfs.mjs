// The PDF gate (security review S1 to S3). Every PDF under public/ must:
//   - have its SHA-256 in scripts/pdf-approved.json, with who read its pages
//     and what they found, at the same path; and
//   - carry no Form 990, Schedule B, or Form 8879-EO text, approved or not.
// The text is read two ways: the PDF's own bytes with every Flate stream
// inflated (page text in simple fonts, metadata, XMP, and form fields), and
// `pdftotext` when it is installed (text in any font). A filing that slips
// past both is still stopped by the hash list, since only a reviewed file is
// on it. The self-test below proves both refusals on made-up files first.
//   node scripts/check-pdfs.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import os from 'node:os';

const BANNED = [[/Form\s*990\b/i, 'Form 990'], [/Schedule\s*B\b/i, 'Schedule B'], [/8879\s*-?\s*EO/i, 'Form 8879-EO']];
const approvedFile = 'scripts/pdf-approved.json';

/** Every string a PDF holds that a reader could see: raw bytes, inflated streams, and literal strings in both. */
export function texts(buf) {
  const out = [buf.toString('latin1')];
  const raw = out[0];
  for (const m of raw.matchAll(/stream\r?\n/g)) {
    const start = m.index + m[0].length;
    const end = raw.indexOf('endstream', start);
    if (end < 0) continue;
    try { out.push(zlib.inflateSync(buf.subarray(start, end)).toString('latin1')); } catch { /* not Flate, or damaged: the raw bytes are already in */ }
  }
  // Literal strings shown as text, joined, so "(Form) Tj (990) Tj" still reads as one line; hex and UTF-16 strings decoded.
  const shown = out.flatMap((t) => [...t.matchAll(/\(((?:\\.|[^\\)])*)\)/g)].map((x) => x[1].replace(/\\(.)/g, '$1'))).join(' ');
  const hex = out.flatMap((t) => [...t.matchAll(/<([0-9A-Fa-f\s]{4,})>/g)].map((x) => {
    const b = Buffer.from(x[1].replace(/\s/g, ''), 'hex');
    return b[0] === 0xfe && b[1] === 0xff ? b.subarray(2).swap16().toString('utf16le') : b.toString('latin1');
  })).join(' ');
  return [...out, shown, hex].map((t) => t.replace(/\u0000/g, ''));
}
let hasPdftotext = true;
function extracted(file) {
  if (!hasPdftotext) return '';
  try { return execFileSync('pdftotext', ['-q', file, '-'], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }).toString('utf8'); }
  catch (e) { if (e.code === 'ENOENT') hasPdftotext = false; return ''; }
}
export function findings(file, rel, approved) {
  const buf = fs.readFileSync(file);
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  const bad = [];
  const row = approved.find((a) => a.sha256 === sha);
  if (!row) bad.push(`${rel}: SHA-256 ${sha} is not in ${approvedFile}. Read every page first, then add it with who reviewed it and what they found`);
  else {
    if (row.path !== rel) bad.push(`${rel}: approved as ${row.path}, not at this path`);
    for (const k of ['title', 'reviewed', 'reviewer', 'found']) if (!String(row[k] ?? '').trim()) bad.push(`${rel}: its approval has no "${k}"`);
  }
  const all = [...texts(buf), extracted(file)].join('\n');
  for (const [re, name] of BANNED) if (re.test(all)) bad.push(`${rel}: carries ${name} text. Filings with e-file authorization or contributor details never go on this site; The Matthews House supplies public-inspection copies on request`);
  return bad;
}

// Self-test on made-up files, so the gate is known to bite before it is trusted.
{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pdf-gate-'));
  const pdf = (body, deflate) => {
    const content = deflate ? zlib.deflateSync(Buffer.from(body, 'latin1')) : Buffer.from(body, 'latin1');
    return Buffer.concat([Buffer.from(`%PDF-1.4\n1 0 obj\n<< /Length ${content.length}${deflate ? ' /Filter /FlateDecode' : ''} >>\nstream\n`, 'latin1'), content, Buffer.from('\nendstream\nendobj\n%%EOF\n', 'latin1')]);
  };
  const cases = [
    ['BT /F1 12 Tf (Return of Organization Exempt From Income Tax) Tj (Form) Tj ( 990) Tj ET', true, 'Form 990'],
    ['BT (Schedule B \\(Form 990\\)) Tj ET', false, 'Schedule B'],
    ['BT <FEFF0046006F0072006D002000380038003700390020002D0045004F> Tj ET', true, 'Form 8879-EO'],
    ['BT (IRS e-file Signature Authorization Form 8879-EO) Tj ET', true, 'Form 8879-EO'],
  ];
  for (const [body, deflate, want] of cases) {
    const f = path.join(tmp, 'x.pdf');
    fs.writeFileSync(f, pdf(body, deflate));
    const sha = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
    const got = findings(f, '/x.pdf', [{ path: '/x.pdf', sha256: sha, title: 't', reviewed: 'd', reviewer: 'r', found: 'f' }]);
    if (want) assert.ok(got.some((g) => g.includes(want)), `the gate must refuse a PDF with ${want} text, even when approved`);
  }
  const clean = path.join(tmp, 'clean.pdf');
  fs.writeFileSync(clean, pdf('BT (Annual Report) Tj ET', true));
  assert.ok(findings(clean, '/clean.pdf', []).some((g) => /is not in/.test(g)), 'the gate must refuse a PDF that is not on the approved list');
  const sha = crypto.createHash('sha256').update(fs.readFileSync(clean)).digest('hex');
  assert.deepEqual(findings(clean, '/clean.pdf', [{ path: '/clean.pdf', sha256: sha, title: 't', reviewed: 'd', reviewer: 'r', found: 'f' }]), [], 'an approved, clean PDF passes');
  assert.ok(findings(clean, '/moved.pdf', [{ path: '/clean.pdf', sha256: sha, title: 't', reviewed: 'd', reviewer: 'r', found: 'f' }]).length, 'an approval holds at its own path only');
  assert.ok(findings(clean, '/clean.pdf', [{ path: '/clean.pdf', sha256: sha, title: 't', reviewed: 'd', reviewer: '', found: 'f' }]).length, 'an approval names its reviewer');
  fs.rmSync(tmp, { recursive: true, force: true });
}

const { approved } = JSON.parse(fs.readFileSync(approvedFile, 'utf8'));
const files = fs.readdirSync('public', { recursive: true }).filter((f) => /\.pdf$/i.test(f)).map((f) => ['public/' + f, '/' + f.split(path.sep).join('/')]);
const bad = files.flatMap(([f, rel]) => findings(f, rel, approved));
for (const a of approved) if (!files.some(([, rel]) => rel === a.path)) bad.push(`${approvedFile}: ${a.path} is approved but not in public/; take its row out`);
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-pdfs: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-pdfs: ${files.length} PDFs, each on the reviewed list by SHA-256 at its own path, none with Form 990, Schedule B, or Form 8879-EO text (${hasPdftotext ? 'bytes, inflated streams, and pdftotext' : 'bytes and inflated streams; pdftotext not installed'}); self-test refused 4 filings, an unlisted file, a moved file, and an unsigned approval`);
