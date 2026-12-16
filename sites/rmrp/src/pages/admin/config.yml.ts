import type { APIRoute } from 'astro';
export const GET: APIRoute = () => new Response('backend: { name: github, repo: CMS_REPO_NOT_SET/rmrp-site }\ncollections: []\n', { headers: { 'Content-Type': 'text/yaml; charset=utf-8' } });
