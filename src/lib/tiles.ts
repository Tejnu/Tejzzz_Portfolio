/**
 * Splits n tiles into rows of two and three, never leaving one tile alone at the end.
 * Returns each tile's width in twelfths; every row adds up to 12, so there are no holes.
 */
export function tileSpans(n: number): number[] {
  if (n === 1) return [12];
  const spans: number[] = [];
  let left = n;
  let pairs = 0;
  for (let row = 0; left > 0; row++) {
    let take = Math.min(row % 2 ? 3 : 2, left);
    if (left - take === 1) take = take === 3 ? 2 : 3;
    if (take === 3) spans.push(4, 4, 4);
    else spans.push(...(pairs++ % 2 ? [5, 7] : [7, 5]));
    left -= take;
  }
  return spans;
}
