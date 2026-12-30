'use client';

import { type PointerEvent, useRef, useState } from 'react';

import {
  addTurn,
  applyTurn,
  type Cubie,
  isInTurn,
  isSolved,
  opposite,
  quarterOf,
  type Side,
  solvedCube,
  type Turn,
  turns,
  type Vector,
} from './cube-turns';

const sides: { side: Side; label: string }[] = [
  { side: 'top', label: 'Top' },
  { side: 'right', label: 'Right' },
  { side: 'front', label: 'Front' },
];
const mix: Turn[] = [
  { side: 'right', back: false },
  { side: 'top', back: false },
];
const mixed = mix.reduce(applyTurn, solvedCube());

/** Points a face outward. Written out, so server and browser agree. */
const facing: Record<string, string> = {
  '0,-1,0': 'rotateX(90deg)',
  '0,1,0': 'rotateX(-90deg)',
  '0,0,1': '',
  '0,0,-1': 'rotateY(180deg)',
  '1,0,0': 'rotateY(90deg)',
  '-1,0,0': 'rotateY(-90deg)',
};
const normals = Object.keys(facing);
const direction = (back: boolean) => (back ? 'counterclockwise' : 'clockwise');
const place = ([x, y, z]: Vector) =>
  `translate3d(calc(var(--c) * ${x}), calc(var(--c) * ${y}), calc(var(--c) * ${z}))`;

function randomMix() {
  const list: Turn[] = [];
  while (list.length < 3) {
    const side = sides[Math.floor(Math.random() * 3)]!.side;
    if (list.at(-1)?.side === side) continue;
    list.push({ side, back: Math.random() < 0.5 });
  }
  return list;
}

function TurnButtons({
  busy,
  next,
  onTurn,
}: {
  busy: boolean;
  next: Turn | null;
  onTurn: (turn: Turn) => void;
}) {
  return (
    <div className="cube-turns" role="group" aria-label="Turn a side">
      {sides.map(({ side, label }) =>
        [true, false].map((back) => (
          <button
            key={`${side}${back}`}
            type="button"
            className="cube-turn"
            aria-label={`Turn the ${side} side ${direction(back)}`}
            aria-disabled={busy}
            data-next={
              (!busy && next?.side === side && next.back === back) || undefined
            }
            onClick={() => onTurn({ side, back })}
          >
            <span aria-hidden="true">{back ? '↺' : '↻'}</span>
            {label}
          </button>
        ))
      )}
    </div>
  );
}

/** A 3×3 cube that needs two turns, and tells you which. */
export default function Cube() {
  const [cube, setCube] = useState<Cubie[]>(mixed);
  const [history, setHistory] = useState<Turn[]>(mix);
  const [busy, setBusy] = useState(false);
  const nodes = useRef(new Map<number, HTMLDivElement>());
  const view = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const angle = useRef({ x: -26, y: -34 });

  const solved = isSolved(cube);
  const next = history.length > 0 ? opposite(history.at(-1)!) : null;

  async function play(list: readonly Turn[]) {
    if (busy) return;
    setBusy(true);
    let now = cube;
    let past = history;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const turn of list) {
      if (!still) await animate(now, turn);
      now = applyTurn(now, turn);
      past = isSolved(now) ? [] : addTurn(past, turn);
      setCube(now);
      setHistory(past);
    }
    setBusy(false);
  }

  function animate(now: readonly Cubie[], turn: Turn) {
    const axis = 'XYZ'[turns[turn.side].axis]!;
    const running = now
      .filter((cubie) => isInTurn(cubie, turn))
      .map((cubie) => {
        const rest = place(cubie.at);
        return nodes.current
          .get(cubie.id)
          ?.animate(
            [
              { transform: `rotate${axis}(0deg) ${rest}` },
              {
                transform: `rotate${axis}(${quarterOf(turn) * 90}deg) ${rest}`,
              },
            ],
            { duration: 340, easing: 'cubic-bezier(0.3, 0.1, 0.2, 1)' }
          )
          .finished.catch(() => undefined);
      });
    return Promise.all(running);
  }

  function look(x: number, y: number) {
    angle.current = { x: Math.max(-60, Math.min(60, x)), y };
    if (view.current)
      view.current.style.transform = `rotateX(${angle.current.x}deg) rotateY(${angle.current.y}deg)`;
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const { x, y } = drag.current;
    drag.current = { x: event.clientX, y: event.clientY };
    look(
      angle.current.x - (event.clientY - y) * 0.5,
      angle.current.y + (event.clientX - x) * 0.5
    );
  }

  const nextLabel = next && `Next: ${next.side} side, ${direction(next.back)}`;

  return (
    <div className="cube">
      <div
        role="img"
        aria-label={solved ? 'A solved 3×3 cube' : 'A mixed-up 3×3 cube'}
        className="cube-scene"
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={onPointerMove}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <div
          ref={view}
          className="cube-view"
          style={{ transform: 'rotateX(-26deg) rotateY(-34deg)' }}
        >
          {cube.map((cubie) => (
            <div
              key={cubie.id}
              ref={(node) => {
                if (node) nodes.current.set(cubie.id, node);
                else nodes.current.delete(cubie.id);
              }}
              className="cubie"
              style={{ transform: place(cubie.at) }}
            >
              {normals.map((normal) => (
                <span
                  key={normal}
                  className="cube-face"
                  data-color={
                    cubie.stickers.find((s) => s.normal.join() === normal)
                      ?.color
                  }
                  style={{
                    transform: `${facing[normal]} translateZ(calc(var(--c) / 2))`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <TurnButtons
        busy={busy}
        next={next}
        onTurn={(turn) => void play([turn])}
      />
      <div className="demo-bar cube-bar">
        <p role="status" className="demo-status">
          {solved
            ? 'Solved. That’s the feeling.'
            : `${nextLabel}. ${history.length} ${history.length === 1 ? 'turn' : 'turns'} to go.`}
        </p>
        <button
          type="button"
          className="button button-quiet"
          onClick={() => look(-angle.current.x, angle.current.y + 180)}
        >
          See the other side
        </button>
        <button
          type="button"
          className="button button-quiet"
          aria-disabled={busy}
          onClick={() => void play(randomMix())}
        >
          Mix it up
        </button>
      </div>
    </div>
  );
}
