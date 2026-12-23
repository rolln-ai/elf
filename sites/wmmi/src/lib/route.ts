// A page's public address, the way WMMI's old site wrote it: folders end in a
// slash (/plan-your-visit/), every other page ends in .html. Astro hands pages
// their folder-style path; this turns it into the public one.
import routes from './folders.json' with { type: 'json' };
const folders = new Set(routes.folders);
export function address(pathname: string): string {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/^\/|\/$/g, '');
  return folders.has(path) ? (path ? `/${path}/` : '/') : `/${path}.html`;
}
