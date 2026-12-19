import { useEffect, useRef, useState } from 'react';
import { Dog, tricks, milestones, level } from './Dog';
import { Icon } from '../ui/icons';
import './play.css';

function Park() {
  return (
    <svg aria-hidden="true" className="park" viewBox="0 0 640 540" preserveAspectRatio="xMidYMax slice">
      <path
        fill="#f9f8ed"
        d="M-20 159Q2 134 32 142C45 92 109 97 116 143Q139 136 157 159ZM453 208Q467 189 488 194C495 157 547 155 558 186Q595 172 614 208Z"
      />
      <path fill="#bfceb5" d="M0 334Q108 286 289 386Q477 278 640 323V540H0Z" />
      <path fill="#cfd8b7" d="M0 366Q148 314 397 391Q545 348 640 358V540H0Z" />
      <path fill="#a5b99a" d="M0 423Q280 353 640 439V540H0Z" />
      {[
        [110, 382],
        [496, 438],
        [534, 368],
        [75, 451],
        [167, 412],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} transform={`rotate(${a})`} cy="-6" rx="4" ry="6" fill="ivory" />
          ))}
          <circle r="4" fill="#ea8932" />
        </g>
      ))}
      {[
        [153, 212],
        [462, 129],
        [490, 272],
        [185, 108],
        [123, 290],
      ].map(([x, y], i) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${i % 2 ? 1 : 0.65})`}
          fill="#fffdf0"
          d="M0-19Q2-2 14 0Q2 2 0 19Q-2 2-14 0Q-2-2 0-19"
        />
      ))}
    </svg>
  );
}

export function Playground() {
  const [votes, vote] = useState(2);
  const [event, play] = useState({ trick: 0, id: 0 });
  const taps = useRef<number[]>([]);
  const unlocked = level(votes);
  const trigger = (trick: number) => play((e) => ({ trick, id: e.id + 1 }));
  useEffect(() => {
    if (event.trick === 6) return;
    const timer = setTimeout(() => trigger(event.trick ? 0 : 6), event.trick ? 2650 : 20000);
    return () => clearTimeout(timer);
  }, [event]);
  function pet() {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 1100), now];
    trigger(taps.current.length >= 3 ? 5 : 4);
  }
  function change(next: number) {
    vote(next);
    if (level(next) > unlocked) trigger(level(next));
    else if (event.trick === 6 || !event.trick) trigger(0);
  }
  return (
    <main className="kennel">
      <header>
        <b>
          <Icon name="layers" size={21} />
          Open Retro
        </b>
        <span>/</span>Playground
        <button
          onClick={() => {
            vote(2);
            trigger(0);
            taps.current = [];
          }}
        >
          ↺ &nbsp; Reset
        </button>
      </header>
      <h1>Dog mode</h1>
      <p>Upvote the card to unlock a trick. Each milestone gives the whole board a show.</p>
      <section>
        <div className={event.trick === 3 ? 'field crowned' : 'field'}>
          <Park />
          <strong role="status">
            {event.trick
              ? tricks[event.trick] + '!'
              : unlocked === 3
                ? 'All tricks unlocked!'
                : 'Ready to play?'}
          </strong>
          <button className="pet" aria-label="Pet the dog" onClick={pet}>
            <Dog trick={event.trick} replay={event.id} />
          </button>
          <div className="play-actions" role="group" aria-label="Play with her">
            {['High five', 'Play bow', 'Jump', 'Catch'].map((label, i) => {
              const move = [1, 7, 8, 9][i];
              return (
                <button key={label} aria-pressed={event.trick === move} onClick={() => trigger(move)}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        <aside>
          <article>
            <label>Sample card</label>
            <h2>More office dogs, please.</h2>
            <div className="byline">
              <b>H</b> Hassen
              <button aria-label="Remove vote" disabled={!votes} onClick={() => change(votes - 1)}>
                −
              </button>
              <strong>{votes}</strong>
              <button aria-label="Upvote" onClick={() => change(votes + 1)}>
                +
              </button>
            </div>
          </article>
          <div className="levels">
            <label>
              Power-ups <span>{unlocked} / 3</span>
            </label>
            {milestones.map((n, i) => (
              <button key={n} disabled={votes < n} onClick={() => trigger(i + 1)}>
                <i>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    {i === 0 ? (
                      <g fill="currentColor" stroke="none">
                        <ellipse cx="5" cy="10" rx="2" ry="3" />
                        <ellipse cx="10" cy="6" rx="2" ry="3" />
                        <ellipse cx="15" cy="6" rx="2" ry="3" />
                        <ellipse cx="20" cy="10" rx="2" ry="3" />
                        <path d="M6 17Q12 5 19 17Q21 23 13 20Q4 23 6 17" />
                      </g>
                    ) : (
                      <path
                        d={
                          i === 1
                            ? 'M14 2L4 14H11L10 22L20 10H13Z'
                            : 'M2 6L7 11L12 4L17 11L22 6L19 17H5ZM6 21H18'
                        }
                      />
                    )}
                  </svg>
                </i>
                <b>{tricks[i + 1]}</b>
                <span>{votes >= n ? '▶  Replay' : n + ' votes'}</span>
              </button>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
