import './arcade.css';

export const ARCADE = 15;
export const arcadeSeconds = 7;
export const fire = 2.3;

// Side-view interpretation of the Rift phaser on Ella's harness.
export function Rift() {
  return (
    <g transform="translate(198 257)">
      <g className="rift" stroke="#121427" strokeWidth="6">
        <path d="M-57 -22L40 -53L88 -36L83 3L38 23L-53 14Z" fill="#32394d" />
        <path d="M-247 -17H-150L-121 -36H-24L11 -21V15L-40 38H-123L-153 17H-247Z" fill="#485876" />
        <path fill="#c6d4ec" d="M-235 -23H-160L-131 -45H-30L-9 -28H-111L-147 -8H-235Z" />
        <path fill="#19182d" d="M-248 -23H-220V24H-248ZM-184 -22H-166V22H-184ZM-121 25L-93 27L-71 64H-100Z" />
        <path stroke="#a16bff" strokeWidth="11" d="M-247 0H-67" />
        <path stroke="white" strokeWidth="3" d="M-247 0H-67" />
        <circle cx="-60" r="30" fill="#151129" />
        <circle cx="-60" r="20" fill="#ab73ff" stroke="#dfccff" />
        <path fill="white" stroke="none" d="M-60 -18L-53 -3L-60 17L-67 0Z" />
        <path stroke="#b788ff" d="M-17 -9L-8 7M0 -10L9 6M17 -12L26 4" />
      </g>
    </g>
  );
}

function Sentinel() {
  return (
    <svg
      className="sentinel"
      viewBox="-110 -88 220 176"
      stroke="#171526"
      strokeWidth="4"
      strokeLinejoin="round"
    >
      <g className="hull">
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path fill="#343548" d="M33 -20L80 -80L72 -29L102 -36L75 1L55 9L79 49L30 26Z" />
            <path fill="#abb2c5" d="M32 -26L62 -46L102 -36L66 -31L39 -12ZM40 8L68 36L40 23Z" />
            <path
              fill="#ff2547"
              stroke="none"
              d="M36 -9L78 -30L62 -14ZM53 -46L76 -73L68 -50ZM42 14L65 35L42 26Z"
            />
          </g>
        ))}
        <path fill="#51576b" d="M-44 -26L-17 -46H20L44 -24L39 23L17 43H-18L-39 23Z" />
        <path fill="#c7d5e6" d="M-42 -23L-16 -45H20L42 -23L15 -32H-14Z" />
        <circle r="34" fill="#101423" />
        <circle r="25" stroke="#ff284b" fill="#570b30" />
        <circle r="16" fill="#ff2045" stroke="none" />
        <circle r="9" fill="#fff6de" stroke="none" />
        <path stroke="#ff4054" d="M-50 0H-30M30 0H50" />
      </g>
      <g className="burst">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 30})`}
            fill={i % 2 ? '#ff395a' : '#ffd367'}
            d={i % 2 ? 'M-4 36L6 25L0 92Z' : 'M-7 47L9 53L2 71Z'}
          />
        ))}
        <circle r="32" fill="#fff" stroke="#b789ff" strokeWidth="8" />
      </g>
    </svg>
  );
}

export function Arcade() {
  return (
    <div className="arcade" aria-hidden="true">
      {[1, 2].map((i) => (
        <svg key={i} className="ledge" viewBox="0 0 200 30">
          <path fill="#20202f" stroke="#101021" strokeWidth="3" d="M2 2H198V13L182 27H18L2 13Z" />
          <path fill="#6e7594" d="M5 5H195L188 11H12Z" />
          <path stroke="#a67aff" strokeWidth="5" d="M15 5H185M23 19H44M156 19H177" />
          <path stroke="#faf5ff" strokeWidth="2" d="M15 4H185" />
        </svg>
      ))}
      <div className="beam" />
      <Sentinel />
      <div className="shock">
        <div />
      </div>
      <Chair />
    </div>
  );
}

// The near bolster covers the paws as the seat takes Ella's weight.
export function Chair({ front = false }: { front?: boolean }) {
  return (
    <svg className={front ? 'beanbag near-seat' : 'beanbag'} viewBox="0 0 260 170" strokeLinejoin="round">
      {front ? (
        <>
          <path
            fill="#151519"
            stroke="#09090c"
            strokeWidth="3"
            d="M7 133Q7 116 30 115C66 118 99 146 149 123C177 111 188 67 219 68Q256 68 253 117Q255 157 217 160Q156 170 46 159Q8 157 7 133Z"
          />
          <path
            fill="#303036"
            d="M10 131Q16 111 46 122C137 158 152 133 192 87Q213 61 239 79Q206 73 193 105C163 163 107 149 52 133Q24 123 10 131"
          />
          <path
            fill="#09090c"
            d="M31 152Q126 161 157 140L143 154Q177 146 193 112L181 149L215 152Q153 170 31 152"
          />
          <path
            d="M14 136C51 108 115 190 187 110Q222 63 245 92"
            stroke="#71717b"
            strokeDasharray="2 3"
            fill="none"
          />
          <path
            fill="#24242b"
            stroke="#07070c"
            strokeWidth="3"
            d="M193 114Q217 118 245 103L240 143Q218 155 196 149Z"
          />
          <path d="M197 119Q219 123 243 109" stroke="#63636e" strokeDasharray="3 2" fill="none" />
          <g transform="translate(202 128) rotate(-9)">
            <rect width="33" height="14" rx="2" fill="#ecece7" />
            <text x="16" y="10" fill="#17171a" textAnchor="middle" fontSize="8" fontWeight="900">
              BIG JOE
            </text>
          </g>
        </>
      ) : (
        <>
          <ellipse cx="126" cy="159" rx="126" ry="10" opacity=".18" />
          <path d="M184 19Q187 -4 212 9L220 26" fill="none" stroke="#202026" strokeWidth="8" />
          <path
            fill="#17171b"
            stroke="#07070a"
            strokeWidth="4"
            d="M9 136Q1 110 13 94Q3 62 39 60L78 62C95 63 105 10 169 10Q239 3 246 65L248 117L219 149L38 151Z"
          />
          <path
            fill="#38383e"
            d="M72 91Q94 64 119 40Q156 8 213 21C191 6 130 7 105 44Q79 74 72 91M12 88Q11 59 48 64L76 69L63 82Q32 66 12 88"
          />
          <path fill="#08080a" d="M17 107Q47 79 93 79L158 51L127 86L194 74L156 113L32 139Z" />
          <path fill="#26262c" d="M10 124C27 84 97 105 142 89Q225 64 228 118L189 147L19 141Z" />
          <path
            stroke="#64646e"
            strokeDasharray="3 3"
            fill="none"
            d="M74 84Q151 -12 219 31Q236 38 239 69M17 95Q21 69 63 78"
          />
        </>
      )}
    </svg>
  );
}
