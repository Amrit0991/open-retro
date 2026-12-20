import { ENTRANCE, entranceSeconds } from './parkour';
import { WaterSurface } from './Lake';
import { Arcade, ARCADE, Chair, arcadeSeconds } from './Arcade';
import { WATER, FLIP, HOCKEY, DASH, BOUNDS, seconds, WaterBreak } from './Antics';
import { useEffect, useRef, useState } from 'react';
import type { BoardState } from '../board/reducer';
import { Dog } from './Dog';

type Upvote = NonNullable<BoardState['lastUpvote']>;

// Use the same room size on both sides of a crossing. Joining or leaving
// alone can't earn a trick. In small rooms, the highest crossed tier wins.
export function voteTrick({ before, total, participants }: Upvote) {
  if (participants < 1 || total <= before) return 0;
  const tier = Math.floor((4 * total) / participants);
  const prior = Math.floor((4 * before) / participants);
  if (tier <= prior) return 0;
  if (tier <= 4) return [0, 1, 8, 2, 3][tier];
  const extra = Math.floor((tier - 4) / 2);
  if (extra > 0 && extra > Math.floor((prior - 4) / 2)) return [9, 7, DASH, BOUNDS][(extra - 1) % 4];
  return prior < 4 ? 3 : 0;
}

const petTricks = [1, 4, 5, 7, 8];

export function DogReward({ upvote }: { upvote?: Upvote }) {
  const [asleep, setAsleep] = useState(false);
  const pets = useRef(0);
  const clicks = useRef(0);
  const queued = useRef(0);
  const entering = useRef(true);
  const performing = useRef(false);
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(pending.current), []);
  const [reward, show] = useState({ trick: ENTRANCE, sequence: 0 });
  useEffect(() => {
    if (!upvote || entering.current) return;
    const trick = voteTrick(upvote);
    if (performing.current && trick) queued.current = trick;
    else if (trick) show((prev) => ({ trick, sequence: prev.sequence + 1 }));
  }, [upvote]);
  useEffect(() => {
    if (!reward.trick) return;
    if (reward.trick === ENTRANCE) {
      const finish = () => {
        entering.current = false;
        show({ trick: 0, sequence: 1 });
      };
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        finish();
        return;
      }
      const timer = setTimeout(finish, entranceSeconds * 1000);
      return () => clearTimeout(timer);
    }
    if (reward.trick === ARCADE) {
      const sleep = setTimeout(() => setAsleep(true), arcadeSeconds * 1000);
      return () => clearTimeout(sleep);
    }
    const timeout = setTimeout(
      () => {
        performing.current = false;
        const trick = queued.current;
        queued.current = 0;
        show({ trick, sequence: reward.sequence + 1 });
      },
      seconds(reward.trick) * 1000 + 400,
    );
    return () => clearTimeout(timeout);
  }, [reward]);
  return (
    <>
      {reward.trick === WATER && <WaterSurface key={'surface-' + reward.sequence} />}
      {reward.trick === ARCADE && <Arcade key={reward.sequence} />}
      <button
        type="button"
        className="board-pup"
        aria-label={asleep ? 'Wake Ella' : 'Pet Ella'}
        data-asleep={asleep}
        data-entering={reward.trick === ENTRANCE}
        aria-description={
          asleep
            ? 'Click to wake Ella.'
            : 'Click for a quick trick, double-click for hockey, triple-click for a water break, four clicks for a backflip, or five for a laser trick shot.'
        }
        onClick={() => {
          if (entering.current) return;
          clearTimeout(pending.current);
          if (reward.trick === ARCADE) {
            if (asleep) {
              performing.current = false;
              queued.current = 0;
              setAsleep(false);
              show({ trick: 0, sequence: reward.sequence + 1 });
            }
            return;
          }
          const perform = () => {
            const trick =
              [0, 0, HOCKEY, WATER, FLIP, ARCADE][clicks.current] ||
              petTricks[pets.current++ % petTricks.length];
            clicks.current = 0;
            performing.current = trick >= FLIP;
            show((prev) => ({ trick, sequence: prev.sequence + 1 }));
          };
          if (++clicks.current === 5) perform();
          else pending.current = setTimeout(perform, 320);
        }}
      >
        <Dog trick={reward.trick} replay={reward.sequence} />
      </button>
      {reward.trick === ARCADE && <Chair front />}
      {reward.trick === WATER && <WaterBreak key={reward.sequence} />}
    </>
  );
}
