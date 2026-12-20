// Each lap pulls water off the shore just after the tongue dips. Both the
// lake and Ella use this clock, including the pause to listen.
export function swallowed(t: number) {
  const cycles = Math.min(5, Math.max(0, (t - 2.8) / 0.4)) + Math.min(8, Math.max(0, (t - 6.4) / 0.4));
  return (cycles - (0.78 * Math.sin(2 * Math.PI * cycles)) / (2 * Math.PI)) / 13;
}

// Sample the drawn shoreline once. Both sides recede toward the tongue,
// while smaller travelling waves move independently along the contour.
export function animateShore(edge: SVGPathElement) {
  const length = edge.getTotalLength();
  const points = Array.from({ length: 112 }, (_, i) => edge.getPointAtLength((i * length) / 112));
  const frames = Array.from({ length: 193 }, (_, i) => {
    const t = i / 20,
      left = 1 - swallowed(t);
    const path = points
      .map(({ x, y }, j) => {
        const u = 1 - Math.pow(left, 1.22);
        const phase = x * 0.037 + y * 0.075;
        const swell = Math.sin(phase + t * 3.8) + 0.55 * Math.sin(phase * 2 - t * 5);
        const px = x + (752 - x) * u + left * 4 * swell;
        const py =
          y + (246 - y) * (1 - left ** 0.86) + left * (3.2 * swell + 6 * Math.sin(t * 4 + x * 0.017));
        return (j ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
      })
      .join('');
    return { d: 'path("' + path + 'Z")' };
  });
  return edge.animate(frames, { duration: 9600, fill: 'forwards' });
}
