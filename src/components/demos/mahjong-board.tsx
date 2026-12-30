'use client';

import { type CSSProperties, useRef, useState } from 'react';

import { board, type Face, faces, isFree } from './mahjong-rules';

const dots: Partial<Record<Face, [number, number][]>> = {
  dot1: [[50, 65]],
  dot3: [
    [28, 32],
    [50, 65],
    [72, 98],
  ],
  dot5: [
    [28, 32],
    [72, 32],
    [50, 65],
    [28, 98],
    [72, 98],
  ],
};

function FaceArt({ face }: { face: Face }) {
  return (
    <svg viewBox="0 0 100 130" aria-hidden="true">
      {face === 'red' && (
        <path
          d="M24 40H76V78H24ZM50 18V114"
          fill="none"
          stroke="#b3261e"
          strokeWidth="10"
        />
      )}
      {face === 'white' && (
        <path
          d="M22 24H78V106H22ZM34 38H66V92H34Z"
          fill="none"
          stroke="#2457a6"
          strokeWidth="6"
        />
      )}
      {face === 'bamboo2' &&
        [18, 70].map((y) => (
          <g key={y} fill="#1d7a46">
            <rect x="42" y={y} width="16" height="42" rx="6" />
            <rect x="37" y={y + 17} width="26" height="7" rx="3.5" />
          </g>
        ))}
      {dots[face]?.map(([x, y], index) => (
        <g key={`${x}-${y}`} fill="none">
          <circle
            cx={x}
            cy={y}
            r={face === 'dot1' ? 28 : 14}
            stroke={index % 2 ? '#b3261e' : '#1d5f8a'}
            strokeWidth={face === 'dot1' ? 10 : 7}
          />
          <circle
            cx={x}
            cy={y}
            r={face === 'dot1' ? 10 : 4}
            fill={index % 2 ? '#b3261e' : '#1d5f8a'}
          />
        </g>
      ))}
    </svg>
  );
}

/** Six pairs with the real rules. Any order of matches clears the board. */
export default function MahjongBoard() {
  const [gone, setGone] = useState<readonly number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const left = new Set(
    board.map((_, index) => index).filter((index) => !gone.includes(index))
  );

  function pick(index: number) {
    const face = board[index]!.face;
    if (!isFree(index, left)) {
      setMessage(`${faces[face]} is blocked. Free its left or right side.`);
      return;
    }
    if (picked === null || picked === index) {
      setPicked(picked === index ? null : index);
      setMessage('');
      return;
    }
    if (board[picked]!.face !== face) {
      setPicked(index);
      setMessage('Those two don’t match.');
      return;
    }
    const next = [...gone, picked, index];
    setGone(next);
    setPicked(null);
    const pairs = (board.length - next.length) / 2;
    setMessage(
      pairs === 0 ? 'Board cleared. Nicely done.' : `A pair. ${pairs} to go.`
    );
    // The tile that had the focus is gone, so keep the keyboard on the board.
    root.current?.focus({ preventScroll: true });
  }

  return (
    <div className="mahjong">
      <div
        ref={root}
        role="group"
        aria-label="Mahjong board"
        tabIndex={-1}
        className="mahjong-board"
      >
        {board.map((tile, index) => {
          const isGone = !left.has(index);
          const free = !isGone && isFree(index, left);
          return (
            <button
              key={index}
              type="button"
              aria-label={`${faces[tile.face]}${free ? '' : ', blocked'}`}
              aria-pressed={picked === index}
              aria-hidden={isGone || undefined}
              disabled={isGone}
              className="mahjong-tile"
              data-free={free || undefined}
              data-gone={isGone || undefined}
              style={
                {
                  '--x': tile.x,
                  '--y': tile.y,
                  '--z': tile.z,
                } as CSSProperties
              }
              onClick={() => pick(index)}
            >
              <FaceArt face={tile.face} />
            </button>
          );
        })}
      </div>
      <div className="demo-bar">
        <p role="status" className="demo-status">
          {message || 'Pick two of a kind. Bright tiles are free.'}
        </p>
        <button
          type="button"
          className="button button-quiet"
          disabled={gone.length === 0}
          onClick={() => {
            setGone([]);
            setPicked(null);
            setMessage('A new board. Pick two of a kind.');
            // This button is about to be disabled, so go back to the board.
            root.current?.focus({ preventScroll: true });
          }}
        >
          Deal again
        </button>
      </div>
    </div>
  );
}
