// Small inked details are drawn at lake scale, like the ticking on Ella's coat.
export function Pines() {
  return (
    <g>
      {Array.from({ length: 38 }, (_, i) => {
        const x = i * 14.8,
          height = 23 + ((i * 47) % 36) + (i < 7 ? 72 - i * 7 : 0);
        return (
          <g
            key={i}
            transform={`translate(${x} ${135 + Math.max(0, x - 278) * 0.17 + 5 * Math.cos(i)}) scale(${height / 100})`}
          >
            <path fill="#634938" d="M-3 -38H4L6 4H-5Z" />
            <path
              stroke="#203736"
              strokeWidth="2.3"
              fill={i % 3 ? '#31594c' : '#476a54'}
              d="M0 -104L-8 -81L-5 -82L-15 -64L-8 -67L-20 -46L-12 -49L-24 -29L-18 -31L-34 -9L-22 -13L-26 -7L-7 -12L-11 -6L6 -11L21 -6L18 -13L32 -10L18 -29L24 -26L13 -48L18 -45L8 -66L14 -63L4 -83L7 -80Z"
            />
            <path
              fill="#162e2e"
              opacity=".72"
              d="M0 -90L2 -61L-5 -53L2 -55L-8 -31L1 -38L-7 -15L12 -23L7 -17L25 -12L13 -33L18 -31L7 -54L11 -52Z"
            />
            <path
              fill="#a0a869"
              d="M-4 -79L-12 -65L-3 -72ZM-8 -58L-17 -47L-4 -54L-10 -52ZM-8 -46L-20 -30L-9 -37L-14 -30L-3 -41ZM-15 -26L-30 -11L-14 -19Z"
            />
          </g>
        );
      })}
    </g>
  );
}

export function Stones({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="1" rx="60" ry="7" fill="#503c30" opacity=".28" />
      {[
        [0, 0, 1],
        [-36, 3, 0.6],
        [38, 4, 0.42],
        [24, 8, 0.25],
        [-54, 9, 0.2],
      ].map(([dx, dy, k], i) => (
        <g key={i} transform={`translate(${dx} ${dy}) scale(${k})`}>
          <path
            fill="#94877a"
            stroke="#382e2d"
            strokeWidth="2.8"
            d="M-31 -4Q-36 -11 -20 -23L-1 -30L16 -26L32 -10L29 -2Q8 5 -31 -4Z"
          />
          <path fill="#d4c2a5" d="M-31 -9L-20 -21L0 -28L13 -24L1 -21L-7 -12L-14 -15Z" />
          <path fill="#615855" d="M16 -23L30 -10L28 -3L-17 -2L1 -6L10 -19L9 -9Z" />
          <path stroke="#554644" fill="none" strokeWidth="1.4" d="M-12 -4L-9 -10L-12 -16M5 -23L3 -18" />
        </g>
      ))}
    </g>
  );
}
