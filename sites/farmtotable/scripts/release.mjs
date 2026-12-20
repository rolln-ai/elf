// Deploys the site to production, and only from a clean, committed, pushed
// tree, so the deployment record names the exact source it was built from.
//   node scripts/release.mjs            check, build, deploy, and verify
//   node scripts/release.mjs --check    the checks only (nothing is built or deployed)
// Run from sites/farmtotable/. It stops before building if:
//   1. any file in the repository is changed or untracked (git status),
//   2. the commit is not on the remote branch (nobody else could rebuild it),
//   3. the folder is linked to another Vercel project or team than the one in
//      scripts/release-target.json, or
//   4. the Node version in package.json "engines", the one running now, and
//      the Vercel project setting disagree.
// Then it runs the deploy steps in docs/build-task.md, checks that the
// function was built for the same Node version, deploys, and reads the
// deployment record back: it must name this project and this commit, and must not be
// marked dirty.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { target, wrongTarget } from './lib/release-target.mjs';
const SCOPE = 'rolln';
// With stdio: 'inherit' the command's output goes straight to the terminal and nothing comes back.
const run = (cmd, args, opts = {}) => (execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], ...opts }) ?? '').trim();
const stop = (m) => { console.error('release: ' + m); process.exit(1); };
if (!fs.existsSync('astro.config.mjs') || !fs.existsSync('.vercel/project.json')) stop('run this from sites/farmtotable/, with .vercel/project.json in place (README.md, "Deploy").');

// The right project, before anything is pulled, built, or sent: a folder linked
// to another project would put this site over that one.
const linked = () => wrongTarget(JSON.parse(fs.readFileSync('.vercel/project.json', 'utf8')));
const link = `Link this folder again: vercel link --yes --project ${target.projectName} --scope ${SCOPE}`;
if (linked()) stop(`this folder is linked to the wrong place: ${linked()}. ${link}`);

// 1. a clean tree, in the whole repository: Vercel marks the record dirty otherwise
const dirty = run('git', ['status', '--porcelain']);
if (dirty) stop(`the tree is not clean. Commit or remove these first:\n${dirty}`);
// 2. the commit is pushed
const head = run('git', ['rev-parse', 'HEAD']);
const branch = run('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
run('git', ['fetch', '--quiet', 'origin', branch]);
if (run('git', ['rev-parse', `origin/${branch}`]) !== head) stop(`commit ${head.slice(0, 7)} is not the tip of origin/${branch}. Push first.`);
// 3. one Node version everywhere
const major = (v) => String(v).match(/\d+/)?.[0];
const engines = major(JSON.parse(fs.readFileSync('package.json', 'utf8')).engines.node);
const local = major(process.versions.node);
const project = () => major(JSON.parse(fs.readFileSync('.vercel/project.json', 'utf8')).settings?.nodeVersion);
if (local !== engines) stop(`this is Node ${local}, and package.json asks for ${engines}. Run "fnm use".`);
console.log(`release: clean tree at ${head.slice(0, 7)} on ${branch}, pushed. Node ${local}.`);
if (process.argv.includes('--check')) process.exit(0);

// "vercel pull" writes the project's settings and its environment values. The
// values are not needed here (the build reads them on Vercel), so the .env
// files it creates are removed at once. Only the files it created: an .env
// file that was already here is someone's, and is left exactly as it was.
const envFiles = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.startsWith('.env')).map((f) => `${dir}/${f}`) : []);
const before = new Map([...envFiles('.vercel'), ...envFiles('.')].map((f) => [f, fs.statSync(f).mtimeMs]));
run('vercel', ['pull', '--yes', '--environment', 'production', '--scope', SCOPE], { stdio: 'inherit' });
for (const f of [...envFiles('.vercel'), ...envFiles('.')]) {
  if (!before.has(f)) fs.rmSync(f);
  else if (fs.statSync(f).mtimeMs !== before.get(f)) console.log(`release: vercel pull rewrote ${f}, which was already here. Check it; it may now hold the project's values.`);
}
if (linked()) stop(`after the pull this folder is linked to the wrong place: ${linked()}. ${link}`);
if (project() !== engines) stop(`the Vercel project builds with Node ${project()}, and package.json asks for ${engines}. Set the project's Node.js version to ${engines}.x.`);
run('vercel', ['build', '--prod', '--scope', SCOPE], { stdio: 'inherit' });
// pnpm build finished the output (scripts/finalize-output.mjs). Prove that what Vercel added after it left the order alone.
run('node', ['scripts/finalize-output.mjs', '--check'], { stdio: 'inherit' });
const runtime = major(JSON.parse(fs.readFileSync('.vercel/output/functions/_render.func/.vc-config.json', 'utf8')).runtime);
if (runtime !== engines) stop(`the sign-in function was built for Node ${runtime}, not ${engines}.`);
if (run('git', ['status', '--porcelain'])) stop('the build changed tracked files. Commit them and run again.');

if (linked()) stop(`this folder is linked to the wrong place: ${linked()}. ${link}`);
const out = run('vercel', ['deploy', '--prebuilt', '--prod', '--scope', SCOPE]);
// The CLI prints the address alone, or inside a JSON report when an agent runs it.
const url = out.match(/https:\/\/[a-z0-9-]+\.vercel\.app/g)?.pop();
if (!url) stop(`could not read the deployment address from:\n${out}`);
// read the record back
const rec = JSON.parse(run('vercel', ['api', `/v13/deployments/${new URL(url).hostname}`, '--scope', SCOPE]));
const sha = rec.meta?.githubCommitSha || rec.meta?.gitCommitSha || rec.gitSource?.sha || '';
const marked = rec.meta?.gitDirty;
console.log(`release: ${url}\nrelease: deployment ${rec.id}, state ${rec.readyState}, commit ${sha || '(none recorded)'}, gitDirty ${marked ?? '(not set)'}, function runtime nodejs${runtime}.x, project Node ${project()}.x`);
const landed = wrongTarget({ projectId: rec.projectId, orgId: rec.ownerId ?? rec.team?.id });
if (landed) stop(`the deployment went to the wrong place: ${landed}. Roll that project back in Vercel now.`);
if (sha !== head) stop(`the deployment record names ${sha || 'no commit'}, not ${head}.`);
if (String(marked) === '1') stop('the deployment record is marked dirty.');
console.log(`release: the record is in ${target.projectName}, matches the pushed commit, and is clean.`);
