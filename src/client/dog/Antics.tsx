import { ENTRANCE, entranceSeconds } from './parkour';
import './antics.css';
import { ARCADE, arcadeSeconds } from './Arcade';

export const FLIP = 10,
  HOCKEY = 11,
  WATER = 12,
  DASH = 13,
  BOUNDS = 14;

export function seconds(trick: number) {
  if (trick === ENTRANCE) return entranceSeconds;
  if (trick === ARCADE) return arcadeSeconds;
  if (trick === WATER) return 12;
  if (trick === DASH || trick === BOUNDS) return 4;
  if (trick === HOCKEY) return 3.2;
  return 2.6;
}

export function TennisBall() {
  return (
    <g className="tennis-ball" stroke="#48511c" strokeWidth="4">
      <circle r="34" fill="#ddf445" />
      <path fill="#9ec229" stroke="none" d="M-31 9Q4 31 29-12Q30 21 10 29Q-20 38-31 9" />
      <path fill="none" stroke="#fffdec" strokeWidth="5" d="M-32 -7Q-12 -6 -7 -30M7 32Q9 4 33 6" />
    </g>
  );
}

export function Hockey() {
  return (
    <g className="hockey" stroke="#28232d" strokeWidth="6">
      <g className="hockey-launch">
        <g className="stick">
          <path
            d="M-1140 59L-1108 52L-1006 327Q-1002 340-984 338L-894 321Q-874 320-874 351L-877 379Q-880 390-901 390L-1017 385Q-1041 383-1048 359Z"
            fill="#294454"
          />
          <path d="M-1125 66L-1027 326" stroke="#83bbbe" strokeWidth="9" />
          <path d="M-1110 139L-1077 134L-1056 185L-1093 190Z" fill="#fa6535" />
          <path d="M-991 340L-904 324L-903 389L-989 386Z" fill="#fff4d9" strokeWidth="3" />
          <path d="M-973 338L-966 385M-951 334L-945 387M-930 330L-925 387" stroke="#c5ab96" strokeWidth="4" />
        </g>
        <path
          className="impact"
          fill="#ffb83b"
          strokeWidth="4"
          d="M-900 337l-57-58 68 21 20-83 25 74 72-34-46 75 36 46-83-20-52 32Z"
        />
      </g>
      <g className="shot">
        <TennisBall />
      </g>
    </g>
  );
}

export function WaterBreak() {
  return (
    <div className="water-scene" aria-hidden="true">
      <div className="calls">
        {['deedooz!', 'deedooz!!', 'DEEDOOZ!!!', 'DEEDOOZ!!!!'].map((word, i) => (
          <strong
            key={word}
            className="call-ella"
            style={{
              animationDelay: [2.95, 4.15, 6.55, 8.05][i] + 's',
              bottom: `calc(clamp(135px, 20vh, 178px) + ${[3.64, 2.8, 1.8, 0][i]} * clamp(42px, min(10vh, 13vw), 86px))`,
              right: ['6vw', 'min(25vw,240px)', '3vw', 'min(5vw,80px)'][i],
              rotate: ['-10deg', '6deg', '-4deg', '7deg'][i],
              fontSize:
                i === 3 ? 'clamp(22px, 7.6vw, 48px)' : `clamp(15px,${4 + i * 0.94}vw,${19 + i * 6}px)`,
            }}
          >
            {word}
          </strong>
        ))}
      </div>
    </div>
  );
}
