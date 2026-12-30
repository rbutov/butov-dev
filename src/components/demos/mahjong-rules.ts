export const faces = {
  red: 'Red dragon',
  white: 'White dragon',
  dot1: 'One dot',
  dot3: 'Three dots',
  dot5: 'Five dots',
  bamboo2: 'Two bamboo',
} as const;
export type Face = keyof typeof faces;

/** Positions are in half tiles, so a tile is 2 wide and 2 high. */
export type Tile = { x: number; y: number; z: number; face: Face };

/** Ten tiles on the table and two on top. Any order of matches clears it. */
export const board: readonly Tile[] = [
  { x: 0, y: 0, z: 0, face: 'dot3' },
  { x: 2, y: 0, z: 0, face: 'white' },
  { x: 4, y: 0, z: 0, face: 'bamboo2' },
  { x: 6, y: 0, z: 0, face: 'dot1' },
  { x: 8, y: 0, z: 0, face: 'dot5' },
  { x: 0, y: 2, z: 0, face: 'dot5' },
  { x: 2, y: 2, z: 0, face: 'dot1' },
  { x: 4, y: 2, z: 0, face: 'bamboo2' },
  { x: 6, y: 2, z: 0, face: 'white' },
  { x: 8, y: 2, z: 0, face: 'dot3' },
  { x: 3, y: 1, z: 1, face: 'red' },
  { x: 5, y: 1, z: 1, face: 'red' },
];

/** Free: nothing lies on it, and its left or right side is open. */
export function isFree(index: number, left: ReadonlySet<number>) {
  const tile = board[index]!;
  const others = [...left].filter((i) => i !== index).map((i) => board[i]!);
  const covered = others.some(
    (o) =>
      o.z > tile.z && Math.abs(o.x - tile.x) < 2 && Math.abs(o.y - tile.y) < 2
  );
  const neighbor = (dx: number) =>
    others.some(
      (o) => o.z === tile.z && o.x === tile.x + dx && Math.abs(o.y - tile.y) < 2
    );
  return !covered && !(neighbor(-2) && neighbor(2));
}
