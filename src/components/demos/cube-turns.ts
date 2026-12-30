/** x to the right, y down, z toward the viewer: the axes CSS uses. */
export type Vector = readonly [number, number, number];
export type Sticker = { normal: Vector; color: string };
export type Cubie = { id: number; at: Vector; stickers: Sticker[] };

export const turns = {
  top: { axis: 1, layer: -1, quarter: -1 },
  right: { axis: 0, layer: 1, quarter: 1 },
  front: { axis: 2, layer: 1, quarter: 1 },
} as const;
export type Side = keyof typeof turns;
/** `back` turns the side counterclockwise. */
export type Turn = { side: Side; back: boolean };

const colors: [Vector, string][] = [
  [[0, -1, 0], 'white'],
  [[0, 1, 0], 'yellow'],
  [[0, 0, 1], 'green'],
  [[0, 0, -1], 'blue'],
  [[1, 0, 0], 'red'],
  [[-1, 0, 0], 'orange'],
];

export function solvedCube(): Cubie[] {
  const cube: Cubie[] = [];
  for (const x of [-1, 0, 1]) {
    for (const y of [-1, 0, 1]) {
      for (const z of [-1, 0, 1]) {
        if (!x && !y && !z) continue;
        const at: Vector = [x, y, z];
        cube.push({
          id: cube.length,
          at,
          stickers: colors
            .filter(([normal]) => normal.some((n, i) => n !== 0 && n === at[i]))
            .map(([normal, color]) => ({ normal, color })),
        });
      }
    }
  }
  return cube;
}

export const quarterOf = ({ side, back }: Turn) =>
  turns[side].quarter * (back ? -1 : 1);

export const isInTurn = (cubie: Cubie, { side }: Turn) =>
  cubie.at[turns[side].axis] === turns[side].layer;

function rotate(vector: Vector, axis: number, quarter: number): Vector {
  // The two axes that change, in the order a positive CSS rotation runs.
  const a = (axis + 1) % 3;
  const b = (axis + 2) % 3;
  const next: [number, number, number] = [...vector];
  next[a] = -quarter * vector[b]! + 0;
  next[b] = quarter * vector[a]! + 0;
  return next;
}

export function applyTurn(cube: readonly Cubie[], turn: Turn): Cubie[] {
  const { axis } = turns[turn.side];
  const quarter = quarterOf(turn);
  return cube.map((cubie) =>
    isInTurn(cubie, turn)
      ? {
          ...cubie,
          at: rotate(cubie.at, axis, quarter),
          stickers: cubie.stickers.map((sticker) => ({
            ...sticker,
            normal: rotate(sticker.normal, axis, quarter),
          })),
        }
      : cubie
  );
}

export function isSolved(cube: readonly Cubie[]) {
  const byFace = new Map<string, string>();
  return cube.every((cubie) =>
    cubie.stickers.every(({ normal, color }) => {
      const face = normal.join();
      const seen = byFace.get(face) ?? color;
      byFace.set(face, seen);
      return seen === color;
    })
  );
}

export const opposite = (turn: Turn): Turn => ({ ...turn, back: !turn.back });

/** The turns still to undo, after adding one more. */
export function addTurn(history: readonly Turn[], turn: Turn): Turn[] {
  const last = history.at(-1);
  if (last?.side === turn.side && last.back !== turn.back) {
    return history.slice(0, -1);
  }
  // Three quarter turns one way are one the other way.
  const before = history.at(-2);
  if (last?.side === turn.side && before?.side === turn.side) {
    return [...history.slice(0, -2), opposite(turn)];
  }
  return [...history, turn];
}
