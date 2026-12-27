import { digits } from './digits';

const HEIGHT = 730;
const GAP = 62;
/** More dots than this only make the page heavier. Then each dot stands for 2, 5, 10 and so on. */
const MOST = 2400;

export type DotNumber = { width: number; height: number; spacing: number; perDot: number; dots: [x: number, y: number][] };

/** How far the point is from the outline. Negative outside the shape. */
function depth(outlines: number[][], px: number, py: number) {
  let inside = false;
  let nearest = Infinity;
  for (const o of outlines) {
    for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) {
      const [ax, ay, bx, by] = [o[j]!, o[j + 1]!, o[i]!, o[i + 1]!];
      if (ay > py !== by > py && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) inside = !inside;
      const [dx, dy] = [bx - ax, by - ay];
      const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
      nearest = Math.min(nearest, Math.hypot(px - ax - t * dx, py - ay - t * dy));
    }
  }
  return inside ? nearest : -nearest;
}

/** Writes the number with exactly as many dots as it counts. */
export function dotNumber(value: number): DotNumber {
  const steps = [1, 2, 5].flatMap((n) => Array.from({ length: 8 }, (_, i) => n * 10 ** i)).sort((a, b) => a - b);
  const perDot = steps.find((n) => value / n <= MOST) ?? steps.at(-1)!;
  const wanted = Math.max(1, Math.round(value / perDot));

  let left = 0;
  const glyphs = [...value.toLocaleString('en-US')].map((char) => {
    const { width, outlines } = digits[char]!;
    const glyph = { left, width, outlines, height: char === ',' ? HEIGHT + 160 : HEIGHT };
    left += width + GAP;
    return glyph;
  });
  const width = left - GAP;

  /** Every spot of the grid, best first. Each digit has its own grid, centred, so that it stays symmetrical. */
  const spots = (spacing: number) =>
    glyphs
      .flatMap((g) => {
        const found: { x: number; y: number; d: number }[] = [];
        const columns = Math.floor(g.width / spacing);
        const rows = Math.floor(g.height / spacing);
        for (let c = 0; c <= columns; c++)
          for (let r = 0; r <= rows; r++) {
            const x = (g.width - columns * spacing) / 2 + c * spacing;
            const y = (HEIGHT - Math.floor(HEIGHT / spacing) * spacing) / 2 + r * spacing;
            const d = depth(g.outlines, x, y);
            if (d > -spacing * 0.2) found.push({ x: g.left + x, y, d: d / spacing });
          }
        return found;
      })
      .sort((a, b) => b.d - a.d);

  // The widest grid that still has enough spots. The few left over are the ones furthest from the shape.
  let low = 4;
  let high = 200;
  while (high - low > 0.05) {
    const middle = (low + high) / 2;
    if (spots(middle).length >= wanted) low = middle;
    else high = middle;
  }
  const dots = spots(low)
    .slice(0, wanted)
    .sort((a, b) => a.x - b.x || a.y - b.y)
    .map(({ x, y }): [number, number] => [Math.round(x), Math.round(y)]);
  return { width, height: value > 999 ? HEIGHT + 160 : HEIGHT, spacing: low, perDot, dots };
}
