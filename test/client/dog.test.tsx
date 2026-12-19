import { CornerSecret } from '../../src/client/dog/CornerSecret';
import { swallowed } from '../../src/client/dog/drinking';
import { Dog, tricks } from '../../src/client/dog/Dog';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { act } from 'react';
import { DogReward, voteTrick } from '../../src/client/dog/DogReward';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function cornerClick() {
  fireEvent.click(document, { clientX: window.innerWidth - 12, clientY: window.innerHeight - 12 });
}

function revealElla() {
  act(() => {
    vi.advanceTimersByTime(4000);
  });
}

it('stays hidden through votes and two corner taps, then runs in and sits', () => {
  vi.useFakeTimers();
  const { container, rerender } = render(
    <CornerSecret>
      <DogReward />
    </CornerSecret>,
  );
  rerender(
    <CornerSecret>
      <DogReward upvote={{ before: 0, total: 1, participants: 1 }} />
    </CornerSecret>,
  );
  cornerClick();
  fireEvent.click(document, { clientX: 60, clientY: 80 });
  cornerClick();
  cornerClick();
  expect(container.querySelector('.pup')).toBeNull();
  cornerClick();
  expect(container.querySelector('.trick-16')).toBeTruthy();
  act(() => {
    vi.advanceTimersByTime(4000);
  });
  expect(container.querySelector('.trick-0')).toBeTruthy();
});

it('leaves corner controls usable without activating the secret', () => {
  const click = vi.fn();
  render(
    <>
      <button onClick={click}>Vote</button>
      <CornerSecret>Revealed</CornerSecret>
    </>,
  );
  for (let i = 0; i < 3; i++)
    fireEvent.click(screen.getByText('Vote'), {
      clientX: window.innerWidth - 10,
      clientY: window.innerHeight - 10,
    });
  expect(click).toHaveBeenCalledTimes(3);
  expect(screen.queryByText('Revealed')).toBeNull();
});

it('scales reactions by the connected room size', () => {
  const series = (participants: number) =>
    Array.from({ length: participants }, (_, before) =>
      voteTrick({ before, total: before + 1, participants }),
    );
  expect(series(1)).toEqual([3]);
  expect(series(2)).toEqual([8, 3]);
  expect(series(4)).toEqual([1, 8, 2, 3]);
  expect(series(8)).toEqual([0, 1, 0, 8, 0, 2, 0, 3]);
  expect(voteTrick({ before: 5, total: 6, participants: 4 })).toBe(9);
  expect(voteTrick({ before: 3, total: 2, participants: 4 })).toBe(0);
});

it('celebrates without a bubble and returns the same dog to idle', () => {
  vi.useFakeTimers();
  const { container, rerender } = render(<DogReward />);
  revealElla();
  const dog = container.querySelector('.pup');
  expect(dog?.classList.contains('trick-0')).toBe(true);
  rerender(<DogReward upvote={{ before: 2, total: 3, participants: 4 }} />);
  expect(dog?.classList.contains('trick-2')).toBe(true);
  expect(screen.queryByRole('status')).toBeNull();
  expect(container.textContent).toBe('');
  act(() => {
    vi.advanceTimersByTime(3200);
  });
  expect(container.querySelector('.pup')).toBe(dog);
  expect(dog?.classList.contains('trick-0')).toBe(true);
});

it('keeps one detailed body mounted through every trick', () => {
  const { container, rerender } = render(<Dog trick={0} />);
  const parts = ['spine', 'neck', 'profile', 'ear', 'plume', 'hip', 'thigh', 'shoulder', 'elbow', 'wrist'];
  const originals = parts.map((name) => container.querySelector('.' + name));
  for (const trick of tricks.keys()) {
    rerender(<Dog trick={trick} replay={trick} />);
    expect(container.querySelector('.catch-teeth') !== null).toBe(trick === 9);
    parts.forEach((name, index) => {
      const matches = container.querySelectorAll('.' + name);
      expect(matches.length).toBe(1);
      expect(matches[0]).toBe(originals[index]);
    });
  }
});

it('cycles Ella through local tricks on click and still celebrates votes', () => {
  vi.useFakeTimers();
  const { rerender } = render(<DogReward />);
  revealElla();
  const button = screen.getByRole('button', { name: 'Pet Ella' });
  const dog = button.querySelector('svg');
  for (const move of [1, 4, 5, 7, 8, 1]) {
    fireEvent.click(button);
    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(dog?.classList.contains('trick-' + move)).toBe(true);
  }
  for (let click = 0; click < 3; click++) fireEvent.click(button);
  act(() => {
    vi.advanceTimersByTime(350);
  });
  rerender(<DogReward upvote={{ before: 3, total: 4, participants: 4 }} />);
  expect(dog?.classList.contains('trick-12')).toBe(true);
  expect(screen.getAllByText(/^deedooz!+$/i)).toHaveLength(4);
  expect(document.querySelector('.lake .lake-fill')).toBeTruthy();
  expect(document.querySelector('.lake .duck')).toBeTruthy();
  act(() => {
    vi.advanceTimersByTime(12400);
  });
  expect(screen.queryByText('deedooz!')).toBeNull();
  expect(document.querySelector('.lake')).toBeNull();
  expect(dog?.classList.contains('trick-3')).toBe(true);
  act(() => {
    vi.advanceTimersByTime(3200);
  });
  expect(dog?.classList.contains('trick-0')).toBe(true);
});

it('distinguishes a double click from four clicks without starting the water break', () => {
  vi.useFakeTimers();
  render(<DogReward />);
  revealElla();
  const button = screen.getByRole('button', { name: 'Pet Ella' });
  expect(button.querySelector('.toy .tennis-ball')).toBeNull();
  for (const count of [2, 4]) {
    for (let i = 0; i < count; i++) {
      fireEvent.click(button);
      act(() => {
        vi.advanceTimersByTime(90);
      });
    }
    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(button.querySelector(count === 2 ? '.hockey' : '.trick-10')).toBeTruthy();
    expect(screen.queryByText('deedooz!')).toBeNull();
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(button.querySelector('.trick-0')).toBeTruthy();
    expect(button.querySelector('.toy .tennis-ball')).toBeTruthy();
  }
});

it('keeps Ella asleep after the fifth-click course until she is clicked, even when votes arrive', () => {
  vi.useFakeTimers();
  const { container, rerender } = render(<DogReward />);
  revealElla();
  const button = screen.getByRole('button', { name: 'Pet Ella' });
  for (let i = 0; i < 5; i++) {
    expect(container.querySelector('.arcade')).toBeNull();
    fireEvent.click(button);
    act(() => {
      vi.advanceTimersByTime(95);
    });
  }
  expect(button.querySelector('.trick-15 .rift')).toBeTruthy();
  expect(container.querySelectorAll('.ledge')).toHaveLength(2);
  expect(container.querySelector('.sentinel')).toBeTruthy();
  expect(container.querySelector('.beanbag')).toBeTruthy();
  act(() => {
    vi.advanceTimersByTime(10400);
  });
  rerender(<DogReward upvote={{ before: 1, total: 2, participants: 4 }} />);
  act(() => {
    vi.advanceTimersByTime(60000);
  });
  expect(screen.getByRole('button', { name: 'Wake Ella' })).toBe(button);
  expect(container.querySelector('.near-seat')).toBeTruthy();
  fireEvent.click(button);
  expect(container.querySelector('.arcade')).toBeNull();
  expect(button.querySelector('.trick-0')).toBeTruthy();
});

it('drains the lake only in the two drinking stretches', () => {
  expect(swallowed(2.7)).toBe(0);
  expect(swallowed(4.9)).toBeGreaterThan(0);
  expect(swallowed(6.3)).toBe(swallowed(4.9));
  expect(swallowed(8)).toBeGreaterThan(swallowed(6.3));
  expect(swallowed(9.61)).toBeCloseTo(1);
});
