import { getCollection } from 'astro:content';

export async function getWork() {
  return (await getCollection('work')).sort(
    (a, b) => a.data.order - b.data.order
  );
}
