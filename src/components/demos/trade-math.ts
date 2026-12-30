/** Two years of made-up weekly prices, in dollars. */
export const prices: readonly number[] = [
  100, 103, 101, 106, 110, 108, 113, 119, 116, 122, 127, 124, 118, 121, 115,
  109, 112, 104, 97, 101, 94, 88, 91, 85, 79, 83, 80, 86, 92, 89, 95, 101, 98,
  105, 111, 108, 114, 121, 126, 123, 130, 127, 134, 141, 137, 144, 150, 146,
  139, 143, 135, 128, 132, 125, 129, 137, 142, 138, 145, 152, 149, 156, 162,
  158, 165, 160, 152, 156, 149, 154,
];
export const cash = 5000;

export function trade(buy: number, sell: number) {
  const result = Math.round((cash * prices[sell]!) / prices[buy]!);
  const percent = ((prices[sell]! - prices[buy]!) / prices[buy]!) * 100;
  return { result, percent };
}

export function bestTrade() {
  let low = 0;
  let best = { buy: 0, sell: 1, percent: -Infinity };
  prices.forEach((price, week) => {
    if (week > 0) {
      const { percent } = trade(low, week);
      if (percent > best.percent) best = { buy: low, sell: week, percent };
    }
    if (price < prices[low]!) low = week;
  });
  return best;
}
