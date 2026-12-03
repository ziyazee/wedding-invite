/* Swan Lace — scalloped oval/circle path: n outward-bulging arcs between points on an ellipse.
   This is the lace edge of the countdown cameos and the celebration date plaques. */

export function lacePath(cx: number, cy: number, rx: number, ry: number, n: number): string {
  const pt = (i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as const
  }
  const [x0, y0] = pt(0)
  let d = `M${x0.toFixed(1)} ${y0.toFixed(1)}`
  for (let i = 1; i <= n; i++) {
    const [x, y] = pt(i % n)
    const [px, py] = pt(i - 1)
    const chord = Math.hypot(x - px, y - py)
    d += ` A${(chord * 0.62).toFixed(1)} ${(chord * 0.62).toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d}Z`
}
