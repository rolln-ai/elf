// The release's "vercel pull", kept apart so check-guards.mjs can run it with a
// stand-in for the CLI (security review S7).
//
// The pull writes two things: the project's settings (.vercel/project.json,
// which `vercel build` needs) and its environment values (.env files, which it
// does not: Vercel's own build reads those). So the pull runs in a throwaway
// folder holding only a copy of .vercel/project.json. Only the settings file
// comes back, and the folder is deleted whatever happens, a failed pull
// included. Production values never land in the site folder.
//
// Before anything runs, an .env file already in the site folder or in .vercel/
// (other than .env.example) stops the release: it is someone's, and a pull or a
// build beside it could mix their values with the project's.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const envFiles = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.startsWith('.env') && f !== '.env.example').map((f) => path.join(dir, f)) : []);

/** The .env files that would stop a release, in the site folder and its .vercel/. */
export const strayEnv = (site) => [...envFiles(site), ...envFiles(path.join(site, '.vercel'))];

/**
 * Runs pull(dir) in a throwaway folder that holds only .vercel/project.json,
 * then copies the pulled project.json back into site/.vercel/. Throws, after
 * cleaning up, if the pull fails or leaves no settings.
 */
export function pullSettings(site, pull) {
  const stray = strayEnv(site);
  if (stray.length) throw new Error(`these .env files are in the way; move them out of the site folder first: ${stray.join(', ')}`);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bikestogether-pull-'));
  try {
    fs.mkdirSync(path.join(dir, '.vercel'));
    fs.copyFileSync(path.join(site, '.vercel/project.json'), path.join(dir, '.vercel/project.json'));
    pull(dir);
    const got = path.join(dir, '.vercel/project.json');
    if (!fs.existsSync(got)) throw new Error('the pull left no .vercel/project.json');
    JSON.parse(fs.readFileSync(got, 'utf8'));
    fs.copyFileSync(got, path.join(site, '.vercel/project.json'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  const after = strayEnv(site);
  if (after.length) throw new Error(`an .env file appeared in the site folder during the pull: ${after.join(', ')}`);
}
