export const ENTRANCE = 16;
export const entranceSeconds = 4;

type Landing = { x: number; y: number; room: number };
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);

// Sweep each visible row in the opposite direction. Ignore card overlays,
// offscreen columns, and cards with no space for Ella above them.
export function cardRoute(board: Element, width: number, floor: number, size: number) {
  const read = (selector: string, minTop = size * 0.88) =>
    Array.from(board.querySelectorAll(selector))
      .flatMap((node) => {
        const rect = node.getBoundingClientRect();
        const left = Math.max(0, rect.left),
          right = Math.min(width, rect.right);
        if (rect.top < minTop || rect.top > floor - size * 0.55 || right - left < size * 0.7) return [];
        return [{ x: (left + right) / 2, y: rect.top, room: Math.max(0, (right - left - size * 0.76) / 2) }];
      })
      .sort((a, b) => a.y - b.y);
  const cards = read('.col-cards .card:not(.dragging)');
  const targets = cards.length ? cards : read('.col-head', size * 0.63);
  const route: Landing[] = [];
  let forward = true;
  while (targets.length && route.length < 5) {
    const top = targets[0].y;
    const row = targets.splice(0, targets.filter((p) => p.y < top + 40).length).sort((a, b) => a.x - b.x);
    if (!forward) row.reverse();
    for (const p of row) {
      if (route.length === 5) break;
      const last = route.at(-1);
      if (last && Math.abs(last.x - p.x) < size * 0.65 && row.length > 1) continue;
      if (row.length === 1) p.x += (forward ? -1 : 1) * p.room * 0.65;
      route.push(p);
    }
    forward = !forward;
  }
  return route;
}

export function parkour(button: HTMLElement, count: number) {
  const svg = button.querySelector('svg')!;
  const rect = svg.getBoundingClientRect();
  const size = button.offsetWidth,
    width = document.documentElement.clientWidth;
  const home = rect.left + rect.width / 2,
    floor = rect.top + (rect.height * 410) / 460;
  const route = cardRoute(button.parentElement!, width, floor, size);
  const start = { x: -size * 0.76, y: Math.min(size * 1.08, floor * 0.4), room: size * 1.7 };
  const ground = {
    x: Math.min(home, Math.max(size * 0.7, width * (route.length < 3 ? 0.32 : 0.65))),
    y: floor,
    room: 0,
  };
  const points = [start, ...route, ground];
  const interval = Math.min(0.85, 3.05 / (points.length - 1));
  const landing = interval * (points.length - 1);
  const contact = Math.min(0.28, interval * 0.3);
  const positions: Keyframe[] = [];
  const poses = [];
  let facing = -1;
  for (let i = 0; i <= count; i++) {
    const t = (i / count) * entranceSeconds;
    const index = Math.min(route.length, Math.floor(t / interval));
    const from = points[index],
      to = points[index + 1];
    const direction = to.x >= from.x ? -1 : 1;
    const step = t - index * interval;
    const u = clamp((step - contact) / (interval - contact));
    const lift = 4 * u * (1 - u);
    const clearance = Math.min(from.y, to.y) - size * 0.79;
    const height = Math.min(size * 0.62, Math.max(0, clearance));
    const run = index === 0 ? size * 0.95 : Math.min(from.room * 0.55, size * 0.45);
    const approach = clamp(step / contact);
    let x = from.x - direction * run * ease(approach);
    x += (to.x - x) * (0.72 * u + 0.28 * ease(u));
    // Accelerate into the drop instead of sliding down a straight line.
    let y = from.y + (to.y - from.y) * (to.y > from.y ? u * u : u) - height * lift;
    let next = index === 0 || approach > 0.48 ? direction : facing;
    let crouch = index === 0 ? 0 : Math.sin(approach * Math.PI);
    let stride = index === 0 ? 1 - clamp((step - contact) / 0.16) : 0;
    if (t >= landing) {
      const runHome = clamp((t - landing) / (3.65 - landing));
      x = ground.x + (home - ground.x) * ease(runHome);
      y = floor;
      next = t < 3.67 ? -1 : 1;
      stride = Math.min(1, Math.sin(Math.PI * runHome) * 1.6);
      crouch = Math.sin(Math.PI * clamp((t - landing) / 0.19));
    }
    const key = (side: number) => ({
      offset: i / count,
      transform: `translate(${x - home + (side === -1 ? 2 * (home - button.offsetLeft - size / 2) : 0)}px,${y - floor}px) scaleX(${side})`,
    });
    if (facing !== next) positions.push(key(facing));
    facing = next;
    positions.push(key(facing));
    poses.push({ lift, crouch, stride, pitch: Math.sin(u * Math.PI * 2) * 10 });
  }
  button.animate(positions, { duration: entranceSeconds * 1000, id: 'ella-run' });
  return poses;
}
