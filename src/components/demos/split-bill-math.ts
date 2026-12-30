export type Dish = { name: string; cents: number };

/** The example bill from the app's own previews. */
export const dishes: readonly Dish[] = [
  { name: 'Margherita', cents: 1600 },
  { name: 'Pasta', cents: 1800 },
  { name: 'Caesar salad', cents: 1200 },
  { name: 'Grape juice', cents: 3600 },
];
export const taxCents = 656;
export const totalCents =
  dishes.reduce((sum, dish) => sum + dish.cents, 0) + taxCents;

/**
 * Splits the whole bill, tax included, by what each person picked. The last
 * number is what nobody has claimed yet. All of them always add up to the
 * total: leftover cents go to the largest remainders.
 */
export function splitBill(picks: readonly boolean[][], people: number) {
  // In sixtieths of a cent, so that sharing between 1 to 5 people is exact.
  const weights = new Array<number>(people + 1).fill(0);
  dishes.forEach((dish, row) => {
    const eaters = picks[row]!.flatMap((on, person) => (on ? [person] : []));
    if (eaters.length === 0) weights[people]! += dish.cents * 60;
    for (const person of eaters) {
      weights[person]! += (dish.cents * 60) / eaters.length;
    }
  });
  const sum = weights.reduce((a, b) => a + b, 0);
  const shares = weights.map((weight) =>
    Math.floor((totalCents * weight) / sum)
  );
  const left = totalCents - shares.reduce((a, b) => a + b, 0);
  weights
    .map((weight, index) => ({ index, rest: (totalCents * weight) % sum }))
    .sort((a, b) => b.rest - a.rest || a.index - b.index)
    .slice(0, left)
    .forEach(({ index }) => (shares[index]! += 1));
  return shares;
}

export const dollars = (cents: number) =>
  `$${Math.floor(cents / 100).toLocaleString('en-US')}.${String(cents % 100).padStart(2, '0')}`;
