import { CornerSecret } from '../dog/CornerSecret';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { api } from '../api';
import { useSession } from '../auth/useSession';
import { useBoardSocket } from './useBoardSocket';
import { Column } from './Column';
import { CardOverlay } from './Card';
import { resolveMove } from './dnd';
import { ShareButton } from './ShareButton';
import { SortToggle, useSortByVotes, sortedOrder } from './SortToggle';
import { MaxVotesSetting } from './MaxVotesSetting';
import { Glyph } from '../ui/Glyph';
import { Icon } from '../ui/icons';
import { VotesLeft } from './VotesLeft';
import { remainingVotes } from './reducer';
import { TAKEAWAYS_COLUMN_ID, type ColumnDef } from '../../shared/protocol';

const TAKEAWAYS: ColumnDef = {
  id: TAKEAWAYS_COLUMN_ID,
  title: 'Takeaways',
  subtitle: 'What we will do differently next time',
  tone: 'green',
  icon: 'flag',
};

// Keep the optional artwork off the board's initial load path.
const DogReward = lazy(() => import('../dog/DogReward')
  .then(({ DogReward }) => ({ default: DogReward }))
  .catch(() => ({ default: () => <></> })));

export function BoardView() {
  const { id } = useParams<{ id: string }>();
  const { user, loading } = useSession();
  const [sortOn, toggleSort] = useSortByVotes(id ?? '');
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (id) api.joinBoard(id).catch(() => {});
  }, [id]);

  const { state, actions } = useBoardSocket(id ?? '');

  // Mouse: require a small movement before a drag starts, so clicking the vote
  // +/− and delete buttons isn't swallowed by the drag listeners.
  // Touch: require a short press-and-hold, so swiping still scrolls the page and
  // the columns instead of grabbing whichever card the finger landed on.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 8 } }),
  );

  if (loading)
    return (
      <div className="app-state">
        <span className="dotting">Loading</span>
      </div>
    );
  if (!user) return <div className="app-state">Not signed in.</div>;
  if (!state.ready)
    return (
      <div className="app-state">
        <span className="dotting">Connecting</span>
      </div>
    );

  const myUserId = user.id;
  const isOwner = state.ownerId === myUserId;
  const view = sortedOrder(state.order, state.cards, sortOn);

  const activeCard = activeId ? state.cards[activeId] : null;

  const onDragStart = (e: DragStartEvent) => setActiveId(String(e.active.id));
  const onDragCancel = () => setActiveId(null);

  const onDragEnd = (e: DragEndEvent) => {
    setActiveId(null);
    if (!e.over) return;
    const cardId = String(e.active.id);
    const over = e.over.data.current as { columnId?: string; index?: number } | undefined;
    // `over` is a card slot → { columnId, index }; or a column droppable → { columnId } only.
    // Fall back to the over node's id when no data is attached (defensive).
    const toColumnId = over?.columnId ?? String(e.over.id);
    // No index ⇒ dropped on the column droppable (empty col / below last card) ⇒ tail (null).
    const overIndex = typeof over?.index === 'number' ? over.index : null;
    const { beforeId, afterId } = resolveMove(state.order, cardId, toColumnId, overIndex);
    actions.moveCard(cardId, toColumnId, beforeId, afterId);
  };

  const columns = (
    <>
      <div className="columns">
        {state.columns.map((col) => (
          <Column
            key={col.id}
            col={col}
            state={state}
            myUserId={myUserId}
            actions={actions}
            ids={view[col.id]}
          />
        ))}
      </div>
      <div className="takeaways">
        <Column
          col={TAKEAWAYS}
          state={state}
          myUserId={myUserId}
          actions={actions}
          ids={view[TAKEAWAYS_COLUMN_ID]}
          wide
        />
      </div>
    </>
  );

  return (
    <>
      <CornerSecret key={id}>
        <Suspense fallback={null}>
          <DogReward upvote={state.lastUpvote} />
        </Suspense>
      </CornerSecret>
      <header className="board-bar">
        <Link to="/" className="icon-btn" aria-label="Back to boards">
          <Icon name="back" size={18} />
        </Link>
        <div className="title">
          <Glyph tone={state.glyph.tone} icon={state.glyph.icon} size={30} />
          <div>
            <div className="kicker">Retro board</div>
            <h1>{state.templateName}</h1>
          </div>
        </div>
        <div className="spacer" />
        <div className="board-actions">
          <VotesLeft remaining={remainingVotes(state)} max={state.maxVotes} />
          <SortToggle on={sortOn} toggle={toggleSort} />
          <ShareButton boardId={id ?? ''} />
          {isOwner && <MaxVotesSetting value={state.maxVotes} onChange={actions.setMaxVotes} />}
        </div>
      </header>
      {/* Drag is disabled while sorted by votes: neighbor ids from vote-order
          would corrupt stored positions. */}
      {sortOn ? (
        columns
      ) : (
        <DndContext
          sensors={sensors}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          onDragCancel={onDragCancel}
        >
          {columns}
          <DragOverlay dropAnimation={null}>
            {activeCard ? <CardOverlay card={activeCard} /> : null}
          </DragOverlay>
        </DndContext>
      )}
    </>
  );
}
