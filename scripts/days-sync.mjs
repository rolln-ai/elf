#!/usr/bin/env node
// Copies token totals from each build's usage.json into its day file.
//
//   pnpm days:sync            # every day that has a usageSource
//   pnpm days:sync weecycle   # one day
//
// usageSource can be a repo-relative path (sites/weecycle/usage.json) or an
// https URL (for example a raw.githubusercontent.com link to another repo).
// The hub build never reads usage.json directly; it reads the committed copy
// this script writes, so deploys stay reproducible.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { isAbsolute, join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DAYS = join(ROOT, 'src/content/days');
const only = process.argv[2];

const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

const REMOTE_PREFIX = 'https://raw.githubusercontent.com/rolln-ai/';
const MAX_BYTES = 1_000_000;

/** True when `path` is inside `root` (not a sibling that merely shares a prefix). */
export function inside(root, path) {
  const rel = relative(root, path);
  return rel !== '' && !rel.startsWith('..') && !isAbsolute(rel);
}

async function loadUsage(source) {
  if (/^https:\/\//.test(source)) {
    if (!source.startsWith(REMOTE_PREFIX)) throw new Error(`${source}: remote usage.json must live under ${REMOTE_PREFIX}`);
    const res = await fetch(source, { headers: { Accept: 'application/json' }, redirect: 'error', signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`${source}: HTTP ${res.status}`);
    const text = await res.text();
    if (text.length > MAX_BYTES) throw new Error(`${source}: larger than ${MAX_BYTES} bytes`);
    return JSON.parse(text);
  }
  if (/^[a-z]+:/i.test(source)) throw new Error(`${source}: only https URLs or repo paths are allowed`);
  const path = resolve(ROOT, source);
  if (!inside(ROOT, path)) throw new Error(`${source}: path escapes the repo`);
  if (!existsSync(path)) return undefined;
  return JSON.parse(await readFile(path, 'utf8'));
}

/** Display text for the day file: anything with < or > (e.g. a "<synthetic>" id) or nothing at all becomes "unknown". */
export function plainText(v) {
  const s = String(v ?? '').trim();
  return s && !/[<>]/.test(s) ? s : 'unknown';
}

/** Accepts both elf-usage.py output (snake_case) and the camelCase shape in token-tracking.md. */
export function summarize(u) {
  let input = 0, output = 0, cacheRead = 0, cacheWrite = 0;
  const models = [];
  for (const [model, t] of Object.entries(u.tokens ?? {})) {
    models.push(model);
    for (const [k, v] of Object.entries(t ?? {})) {
      const key = k.toLowerCase().replace(/_/g, '');
      if (key === 'input') input += num(v);
      else if (key === 'output') output += num(v);
      else if (key === 'cacheread') cacheRead += num(v);
      else if (key.startsWith('cachewrite')) cacheWrite += num(v);
    }
  }
  const threads = u.threadIds?.length ?? (u.threadId ? 1 : 0);
  const ledger = (u.ledger ?? []).map((r) => ({
    role: String(r.role ?? 'unassigned'),
    roleLabel: plainText(r.roleLabel ?? r.role),
    model: plainText(r.model),
    modelName: plainText(r.modelName ?? r.model),
    harness: plainText(r.harness),
    input: num(r.input),
    output: num(r.output),
    cacheRead: num(r.cacheRead),
    cacheWrite: num(r.cacheWrite),
    usdEquivalent: Math.round(num(r.usdEquivalent) * 100) / 100,
    priced: r.priced !== false,
  }));
  return {
    totalTokens: input + output + cacheRead + cacheWrite,
    input,
    output,
    cacheRead,
    cacheWrite,
    usdEquivalent: Math.round(num(u.usdEquivalent) * 100) / 100,
    models,
    ledger,
    threadCount: threads,
    sessionCount: u.sessionIds?.length ?? 0,
    pricingAsOf: u.pricing?.asOf,
    pricingSources: [u.pricing?.source ?? []].flat().filter((s) => /^https:\/\//.test(s)),
    generatedAt: u.generatedAt,
  };
}

const files = (await readdir(DAYS)).filter((f) => f.endsWith('.json')).sort();
let changed = 0;
for (const f of files) {
  const path = join(DAYS, f);
  const day = JSON.parse(await readFile(path, 'utf8'));
  if (only && day.slug !== only) continue;
  if (!day.usageSource) continue;
  const usage = await loadUsage(day.usageSource);
  if (!usage) {
    console.log(`· ${day.slug}: ${day.usageSource} not found yet, skipped`);
    continue;
  }
  if (usage.unknownModels?.length) {
    console.warn(`! ${day.slug}: usage.json lists unpriced models: ${usage.unknownModels.join(', ')}`);
  }
  day.usage = summarize(usage);
  await writeFile(path, JSON.stringify(day, null, 2) + '\n');
  changed++;
  console.log(`✓ ${day.slug}: ${day.usage.totalTokens.toLocaleString('en-US')} tokens, $${day.usage.usdEquivalent.toFixed(2)}`);
}
if (!changed) console.log('No usage changes.');
