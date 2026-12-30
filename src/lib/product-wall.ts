/**
 * How many tiles at the start of the product wall are large (two in a row)
 * so that the rest, three in a row, leave no gap: 5 is 2 + 3, 7 is 4 + 3.
 */
export function leadTiles(count: number) {
  if (count === 1) return 1;
  return { 0: 0, 1: 4, 2: 2 }[count % 3]!;
}

/** The start of a long list and how many entries are left out. */
export function shorten<T>(items: readonly T[], limit: number) {
  // Hiding a single entry behind "1 more" saves nothing.
  if (items.length <= limit + 1) return { shown: items, more: 0 };
  return { shown: items.slice(0, limit), more: items.length - limit };
}

/** "A, B and C", or "A, B, C and more" for a long list. */
export function listNames(names: readonly string[], limit = 5) {
  if (names.length > limit) {
    return `${names.slice(0, limit).join(', ')} and more`;
  }
  if (names.length < 2) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}
