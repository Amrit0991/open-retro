import { ENTRANCE, parkour } from './parkour';
import { swallowed } from './drinking';
import { ARCADE, arcadeSeconds, fire } from './Arcade';
import { FLIP, WATER, HOCKEY, DASH, BOUNDS, seconds } from './Antics';
// Each pose drives the same SVG joints. Coordinates are in the 600 x 460 viewBox.
const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
function windowed(t: number, a: number, b: number, c: number, d: number) {
  return smooth((t - a) / (b - a)) * (1 - smooth((t - c) / (d - c)));
}
const transform = (x = 0, y = 0, angle = 0, sx = 1, sy = sx) =>
  `translate(${x}px,${y}px) rotate(${angle}deg) scale(${sx},${sy})`;

function pose(trick: number, t: number, entry?: ReturnType<typeof parkour>[number]) {
  const wave = (a: number, b: number, c: number, d: number) => windowed(t, a, b, c, d);
  const arcade = trick === ARCADE;
  const leap = entry
    ? entry.lift
    : arcade
      ? jumps.reduce((sum, [a, b]) => sum + arc(progress(t, a, b)), 0)
      : 0;
  const flip = trick === FLIP,
    water = trick === WATER,
    shot = trick === HOCKEY;
  const longRun = trick === DASH || trick === BOUNDS;
  const end = seconds(trick);
  // A guilty pause after the second call, then straight back to the lake.
  const glance = water ? wave(4.46, 4.89, 5.51, 6.15) : 0;
  const drink = water ? wave(1.94, 2.66, 9.53, 10.06) * (1 - glance) : 0;
  const lap = (drink * (1 - Math.cos(((t - 2.6) * Math.PI * 2) / 0.4))) / 2;
  const waddle = water ? wave(10.15, 10.42, 11.42, 11.86) : 0;
  const satisfied = water ? wave(9.55, 9.98, 10.19, 10.56) : 0;
  const gulp = water ? drink * (swallowed(t) - swallowed(t - 0.18)) * 13 : 0;
  const spring = shot ? t - 0.52 : t;
  const high = trick === 1,
    run = trick === 2 || water || longRun,
    sleep = trick === 6,
    bow = trick === 7,
    jump = trick === 8 || flip || shot;
  const standing = entry
    ? 1 - smooth((t - 3.55) / 0.45)
    : arcade
      ? wave(0, 0.24, 6.08, 6.59)
      : run || bow || jump
        ? wave(0, 0.45, end - 0.57, end - 0.01)
        : 0;
  const rest = arcade ? smooth((t - 6.12) / 0.66) : sleep ? smooth(t / 1.18) : 0;
  const stretch = bow ? wave(0.34, 0.9, 1.54, 2.1) * (1 - 0.14 * wave(0.94, 1.18, 1.2, 1.47)) : 0;
  // Offset each pair of paws. The forelegs gather on recovery, then reach
  // forward while the hind feet push off behind the hips.
  const gallop = entry
    ? entry.stride
    : arcade
      ? wave(4.05, 4.26, 5.12, 5.36)
      : water
        ? wave(0.2, 0.46, 1.74, 2.09) + 0.48 * waddle
        : run
          ? wave(0.22, 0.46, end - 0.56, end - 0.24)
          : 0;
  const phase = waddle
    ? (t - 10) * Math.PI * 4
    : ((t - 0.27) * 2 * Math.PI) / (water || trick === DASH ? 0.34 : 0.46);
  const stride = Math.cos(phase) * gallop;
  const trailing = Math.cos(phase - (waddle ? Math.PI : 0.93)) * gallop;
  const gather = Math.max(0, -Math.sin(phase)) ** 2 * gallop;
  const push = Math.cos(phase + 0.42) * gallop;
  const bound = Math.cos(phase * 2) * gallop;
  const crouch = entry
    ? entry.crouch * 0.78
    : arcade
      ? jumps.reduce(
          (v, [a, b]) =>
            v +
            0.55 * wave(a - 0.1, a - 0.04, a, a + 0.07) +
            0.55 * wave(b - 0.04, b + 0.03, b + 0.04, b + 0.11),
          0,
        )
      : jump
        ? windowed(spring, 0.32, 0.6, 0.61, 0.82) + 0.8 * windowed(spring, 1.5, 1.64, 1.65, 1.98)
        : 0;
  const flight = jump ? Math.max(0, 1 - ((spring - 1.16) / 0.38) ** 2) : 0;
  const tuck = arcade ? wave(1.3, 1.65, 1.88, 2.22) : flip ? wave(0.79, 1.06, 1.26, 1.55) : 0;
  const turn = arcade ? smooth((t - 1.27) / 0.99) : flip ? smooth((t - 0.76) / 0.8) : 0;
  const hops = trick === BOUNDS ? Math.max(0, Math.sin(((t - 0.42) * Math.PI) / 0.51)) * gallop : 0;
  const lift = high ? wave(0.09, 0.79, 1.31, 2.06) : 0;
  const tap = high ? wave(0.83, 1.04, 1.05, 1.31) : 0;
  const reach = high ? wave(0.21, 0.83, 1.29, 1.99) : 0;
  const paw = high ? wave(0.27, 0.85, 1.38, 2.06) : 0;
  const angle =
    3.6 * waddle * Math.sin(phase) +
    -13 * drink -
    29 * standing -
    21 * stretch -
    32 * rest -
    5 * Math.sin(phase) * gallop +
    flight * 4;
  const x = standing * 24 + stretch * 22 + rest * 36 + stride * 3 - flight * 17;
  const y =
    drink * 52 + stretch * 80 + rest * 105 + crouch * 33 - (flip ? 0 : 86) * flight - gallop * 9 - 20 * bound;
  const size = 1 - (flip ? 0 : 0.13) * flight - 0.018 * gallop;
  const hip = -angle;
  const pitch = entry
    ? entry.pitch
    : arcade
      ? jumps.reduce((r, [a, b]) => {
          const u = progress(t, a, b);
          return r + Math.sin(2 * Math.PI * u) * (a === jumps[2][0] ? 0 : 11);
        }, 0)
      : 0;
  const recoil = arcade ? wave(2.29, 2.36, 2.37, 2.55) : 0;
  const front =
    24 * leap + drink * -5 + tuck * 21 + stretch * 56 + rest * 64 + stride * 40 + gather * 21 + flight * 32;
  const hock = 34 * leap + tuck * 50 - 78 * standing - push * 13 + flight * 28;
  const headTilt =
    14 * satisfied -
    8 * waddle +
    3 * gulp +
    glance * 18 -
    drink * 43 +
    -lap * 2 +
    (shot ? wave(0.56, 1.13, 1.69, 2.26) * 28 : 0) -
    tuck * 28 +
    lift * 12 -
    tap * 3 +
    stretch * 11 -
    rest * 16 +
    flight * 8 +
    stride * 3;
  return {
    aerial: transform(
      recoil * 32 - (shot ? 130 : 0) * flight,
      -(flip ? 372 : shot ? 192 : 0) * flight - 145 * hops,
      360 * turn + pitch + recoil * 4,
      1 - 0.045 * tuck,
    ),
    spine: transform(x, y, angle, size, size * (1 - rest * 0.22)),
    neck: transform(
      rest * 20 + drink * 8 - lap * 4,
      -drink * 19 + lap * 5 + rest * 80 + stretch * 24 - lift * 6,
      -angle + headTilt,
      1,
      1 + rest * 0.22,
    ),
    ...(water
      ? { tongue: transform(0, 0, drink * (13 + 15 * lap), 1, 1 + drink * (-0.39 + 1.28 * lap)) }
      : {}),
    shoulder: transform(
      -lift * 5,
      -lift * 11 + tap * 6,
      -angle + lift * 38 - tap * 6 + front,
      1,
      1 - 0.16 * crouch - 0.29 * drink - 0.2 * tuck,
    ),
    elbow: transform(0, 0, -leap * 36 + reach * 51 - tap * 5 + flight * 12 - tuck * 74 - gather * 62),
    wrist: transform(0, 0, -paw * 50 - tap * 8 - front * 0.84 + gather * 26, -0.13 * paw + 1, 1 - 0.2 * paw),
    farLeg: transform(
      0,
      standing * 10 - drink * 23 - stretch * 20 - gallop * 7,
      -angle + front - stride * 40 - gather * 21 + trailing * 38 + flight * 14,
      1,
      1 - 0.16 * crouch - 0.31 * drink - 0.2 * tuck,
    ),
    hip: transform(0, 0, hip - push * 34 - flight * 24 + 36 * tuck - 20 * leap),
    thigh: transform(0, 0, 0, 1 - 0.17 * standing, 1 - 0.14 * standing),
    backLeg: transform(0, 0, hip - trailing * 30 - flight * 6 + 32 * tuck - 14 * leap),
    hock: transform(0, standing * 18 - crouch * 26 - gather * 18, hock, 1 + 0.26 * standing, 1),
    backPaw: transform(0, 0, -hock * 0.91),
    tailBase: transform(
      0,
      -standing * 26,
      hip - 14 * standing + trailing * 8 + 38 * tuck - 1.2 * pitch,
      1 - 0.12 * standing,
    ),
    ground: transform(0, 0, 0, 1 - 0.39 * flight - 0.08 * gallop - bound * 0.07, 1 - 0.4 * flight),
  };
}

const tracks = new Map<number, ReturnType<typeof pose>[]>();

// Only the corner companion travels. The playground has a fixed stage.
function travel(button: HTMLElement, trick: number) {
  const duration = seconds(trick) * 1000;
  const running = [ARCADE, 2, WATER, DASH, BOUNDS].includes(trick);
  const previous = button.getAnimations().find((a) => a.id === 'ella-run');
  if (!running && !previous) return;
  const start = getComputedStyle(button).transform;
  // Preserve the current horizontal position when another trick interrupts the run.
  const resume = start === 'none' ? start : transform(new DOMMatrix(start).m41, new DOMMatrix(start).m42);
  previous?.cancel();
  if (trick === ARCADE) return arcadeTravel(button, resume);
  if (!running) {
    button.animate([{ transform: resume }, { transform: 'none' }], {
      id: 'ella-run',
      duration: 260,
      easing: 'ease-out',
    });
    return;
  }
  const width = document.documentElement.clientWidth;
  const limit = width - button.offsetWidth - 36;
  // The tongue sits just inside the right bank, at 94% of the lake width.
  const shore = button.previousElementSibling?.querySelector<HTMLElement>('.lake')?.offsetWidth ?? 0;
  const distance =
    trick === WATER
      ? width - shore * 0.94 - 1.026 * button.offsetWidth - 10
      : trick === DASH
        ? limit
        : Math.min(button.offsetWidth * (trick === BOUNDS ? 4 : 3), limit);
  const at = (offset: number, x: number, facing: number, y = 0) => ({
    offset,
    transform: transform(-distance * x, y, 0, facing, 1),
    easing: 'ease-in-out',
  });
  const turn = (t: number, x: number, facing: number, y = -7) => [at(t, x, facing, y), at(t, x, -facing, y)];
  const startFrame = { offset: 0, transform: resume };
  if (trick === WATER) {
    button.animate(
      [
        startFrame,
        at(0.02, 0, 1),
        at(0.17, 1, 1),
        at(0.842, 1, 1),
        ...turn(0.855, 1, 1),
        at(0.866, 0.99, -1),
        at(0.966, 0.01, -1),
        ...turn(0.975, 0, -1),
        at(1, 0, 1),
      ],
      { duration, id: 'ella-run' },
    );
    return;
  }
  if (trick === DASH) {
    button.animate(
      [
        startFrame,
        at(0.06, 0, 1),
        ...turn(0.33, 1, 1),
        ...turn(0.52, 0.47, -1),
        ...turn(0.66, 0.84, 1),
        ...turn(0.94, 0, -1),
        at(1, 0, 1),
      ],
      { duration, id: 'ella-run' },
    );
    return;
  }
  button.animate(
    [
      { offset: 0, transform: resume },
      at(0.09, 0, 1),
      at(0.46, 0.99, 1),
      // Turn at the top of each hop without interpolating through zero width.
      at(0.5, 1, 1, -9),
      at(0.5, 1, -1, -9),
      at(0.54, 0.99, -1),
      at(0.88, 0.01, -1),
      at(0.92, 0, -1, -5),
      at(0.92, 0, 1, -5),
      at(0.96, 0, 1),
      at(1, 0, 1),
    ],
    { duration, id: 'ella-run' },
  );
}

// Keep interpolation off React's render path. When interrupted, blend from
// the currently displayed joint matrices into the next performance.
export function move(root: SVGSVGElement, trick: number) {
  if (!root.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const duration = 1000 * seconds(trick);
  const count = Math.round(duration / 25);
  const button = root.closest<HTMLElement>('.board-pup');
  const entry = button && trick === ENTRANCE ? parkour(button, count) : null;
  if (button && !entry) travel(button, trick);
  if (trick === 9) {
    for (const a of root.getAnimations({ subtree: true })) {
      if (a instanceof CSSAnimation && ['toss', 'followBall', 'catchTeeth'].includes(a.animationName))
        a.currentTime = 0;
    }
  }
  if (trick === HOCKEY) {
    launchBall(root);
    for (const animation of root.getAnimations({ subtree: true })) {
      if (
        animation instanceof CSSAnimation &&
        ['grip', 'releaseJaw', 'smack', 'whack'].includes(animation.animationName)
      )
        animation.currentTime = 0;
    }
  }
  const previous = root.getAnimations({ subtree: true }).filter((a) => a.id === 'dog-joint');
  if (
    !entry &&
    !previous.length &&
    ![1, 2, 6, 7, 8, FLIP, WATER, HOCKEY, DASH, BOUNDS, ARCADE].includes(trick)
  )
    return;
  if (!entry && !tracks.has(trick))
    tracks.set(
      trick,
      Array.from({ length: count + 1 }, (_, i) => pose(trick, (i * duration) / count / 1000)),
    );
  const frames = entry
    ? entry.map((frame, i) => pose(trick, (i * duration) / count / 1000, frame))
    : tracks.get(trick)!;
  const parts = (Object.keys(frames[0]) as (keyof ReturnType<typeof pose>)[]).flatMap((name) =>
    Array.from(root.querySelectorAll<SVGElement>('.' + name), (element) => ({
      element,
      name,
      start: getComputedStyle(element).transform,
    })),
  );
  previous.forEach((a) => a.cancel());
  for (const { element, name, start } of parts) {
    const keys = frames.map((p, i) => ({ offset: i / count, transform: p[name] }));
    if (previous.length) {
      keys.splice(0, 10, { offset: 0, transform: start });
    }
    element.animate(keys, {
      id: 'dog-joint',
      duration,
      fill: trick === 6 || trick === ARCADE ? 'forwards' : 'none',
    });
  }
}

// The ball leaves the blade at 0.736 s and meets Ella at the apex of her leap.
function launchBall(root: SVGSVGElement) {
  const ball = root.querySelector<SVGElement>('.shot');
  if (!ball) return;
  // Map the left edge into the same SVG coordinates as the blade and muzzle.
  const screen = root.getScreenCTM();
  if (!screen) return;
  // A run interrupted by a double-click is still returning to the corner.
  const button = root.closest<HTMLElement>('.board-pup');
  const travelX = button ? button.getBoundingClientRect().left - button.offsetLeft : 0;
  const left = (travelX - screen.e) / screen.a;
  const shift = left + 1310;
  const rise = Math.min((screen.f / screen.d - 180) * 0.65, Math.max(260, (839 - shift) * 0.32));
  root.querySelector('.hockey-launch')?.setAttribute('transform', 'translate(' + shift + ' 0)');
  const frames = Array.from({ length: 161 }, (_, i) => {
    const u = Math.max(0, Math.min(1, (i * 0.02 - 0.736) / 0.944));
    const x = (-842 + shift) * (1 - u) - 3 * u;
    const y = 350 * (1 - u) - 134 * u - 4 * rise * u * (1 - u);
    return { transform: transform(x, y, u * 720), visibility: i < 84 ? 'visible' : 'hidden' };
  });
  ball.getAnimations().forEach((a) => a.cancel());
  ball.animate(frames, { duration: 3200, fill: 'both' });
}

// Times are shared by the paw poses and the path through the platforms.
const jumps = [
  [0.26, 0.68],
  [0.76, 1.16],
  [1.28, 2.85],
  [3.13, 3.95],
  [5.28, 6.08],
];
const progress = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const arc = (u: number) => 4 * u * (1 - u);

function arcadeTravel(button: HTMLElement, resume: string) {
  const scene = button.previousElementSibling;
  if (!scene?.classList.contains('arcade')) return;
  const w = scene.clientWidth,
    h = scene.clientHeight;
  const size = button.offsetWidth;
  const unit = (size * 1.38) / 600;
  const home = button.offsetLeft + size * 0.85 - 210 * unit;
  const floor = button.offsetTop + button.offsetHeight * 0.9 - 4 * unit;
  const step = Math.min(112, h * 0.132);
  const air = Math.min(148, h * 0.18);
  const first = home * 0.79,
    second = home * 0.55;
  const bot = Math.max(42, w * 0.105);
  const chair = size * 1.46;
  const targetY = floor - 2 * step - air - 153 * unit;
  const muzzle = second - 349 * unit;
  function place(selector: string, x: number, y: number, width: number) {
    const el = scene?.querySelector<HTMLElement>(selector);
    if (el) Object.assign(el.style, { left: x + 'px', top: y + 'px', width: width + 'px' });
  }
  const platform = Math.min(w * 0.225, size * 1.04);
  place('.ledge:first-child', first - platform / 2, floor - step, platform);
  place('.ledge:nth-child(2)', second - platform / 2, floor - 2 * step, platform);
  const width = Math.min(126, w * 0.21, (muzzle - bot) * 1.35);
  place('.sentinel', bot - width / 2, targetY - width * 0.4, width);
  place('.beam', bot, targetY - 3, Math.max(0, muzzle - bot + 4));
  const shock = scene.querySelector<HTMLElement>('.shock')!;
  shock.style.setProperty('--x', bot + 'px');
  shock.style.setProperty('--y', targetY + 'px');
  shock.style.setProperty('--hit', bot + 'px ' + targetY + 'px');
  const perch = chair * 0.29;
  const left = Math.max(size * 0.74, w * 0.14);
  const route = [
    [home, 0],
    [first, step],
    [second, 2 * step],
    [second, 2 * step],
    [left, 0],
    [home, perch],
  ];
  const frames: Keyframe[] = [{ offset: 0, transform: resume }];
  for (let i = 1; i <= arcadeSeconds * 100; i++) {
    const t = i / 100;
    let x = home,
      y = 0;
    for (const [j, [a, b]] of jumps.entries()) {
      if (t < a) break;
      const u = progress(t, a, b);
      const [sx, sy] = route[j],
        [ex, ey] = route[j + 1];
      x = sx + (ex - sx) * (j < 2 ? 0.8 * u + 0.2 * smooth(u) : smooth(u));
      // Hang at the apex just long enough to line the barrel up with the eye.
      const height =
        j === 2
          ? air * (1 - (1 - progress(t, a, fire - 0.12)) ** 2 - progress(t, fire + 0.12, b) ** 2)
          : arc(u) * step * (j < 2 ? 0.48 : 0.8);
      y = sy + (ey - sy) * u + height;
    }
    if (t >= 4.1 && t <= 6.08) {
      const start = home - Math.min(w * 0.29, size * 1.9);
      x =
        t < 5.28
          ? left + (start - left) * smooth(progress(t, 4.1, 5.28))
          : start + (home - start) * smooth(progress(t, 5.28, 6.08));
    }
    if (t >= 6.08)
      y = perch - chair * (0.18 * smooth((t - 6.08) / 0.62) + 0.11 * windowed(t, 6.08, 6.2, 6.21, 6.42));
    const facing = t >= 4.1 && t < 5.97 ? -1 : 1;
    const dx =
      x -
      home -
      chair * 0.055 * smooth((t - 5.8) / 0.55) +
      (facing === -1 ? 2 * (home - button.offsetLeft - size / 2) : 0);
    const key = (side: number) => ({ offset: t / arcadeSeconds, transform: transform(dx, -y, 0, side, 1) });
    if (t === 4.1 || t === 5.97) frames.push(key(-facing));
    frames.push(key(facing));
  }
  button.animate(frames, { duration: arcadeSeconds * 1000, id: 'ella-run', fill: 'forwards' });
}
