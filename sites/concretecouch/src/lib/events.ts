// Upcoming events, soonest first. An event stays until its day is over in Colorado.
import { getCollection } from 'astro:content';
import { today } from './dates';
export async function upcoming(program?: string) {
  const now = today();
  return (await getCollection('events'))
    .filter((e) => (e.data.end ?? e.data.start).slice(0, 10) >= now)
    .filter((e) => !program || e.data.program === program)
    .sort((a, b) => a.data.start.localeCompare(b.data.start) || a.data.title.localeCompare(b.data.title));
}
