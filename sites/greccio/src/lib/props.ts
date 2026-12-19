// The property directory, in Greccio's order, by group.
import { getCollection, type CollectionEntry } from 'astro:content';
export type Property = CollectionEntry<'properties'>['data'] & { id: string; body?: string };
export const GROUPS = [
  { id: 'springs', label: 'Colorado Springs' },
  { id: 'teller', label: 'Teller County' },
  { id: 'seniors', label: 'Seniors 62+' },
] as const;
export const groupLabel = (g: string) => GROUPS.find((x) => x.id === g)?.label ?? g;
export async function properties(): Promise<Property[]> {
  return (await getCollection('properties')).map((p) => ({ ...p.data, id: p.id, body: p.body })).sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}
export const listed = async () => (await properties()).filter((p) => p.directory);
