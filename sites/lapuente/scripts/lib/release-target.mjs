// Which Vercel project a release may go to (scripts/release-target.json).
// Kept apart from release.mjs so check-guards.mjs can test it without deploying.
import fs from 'node:fs';
import path from 'node:path';
export const target = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '../release-target.json'), 'utf8'));
/** What is wrong with a linked project's IDs, or null when it is the right one. */
export function wrongTarget({ projectId, orgId } = {}) {
  if (orgId !== target.orgId) return `the team is ${orgId || 'not set'}, not ${target.orgId}`;
  if (projectId !== target.projectId) return `the project is ${projectId || 'not set'}, not ${target.projectId} (${target.projectName})`;
  return null;
}
