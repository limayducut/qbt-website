/**
 * Geometry for Quantbot's "node" motif: rounded squares on a pixel grid.
 * Two squares that touch corner to corner fuse through a short neck. That
 * pair is the ▚ glyph beside every section heading and on the office tiles,
 * and the hero background is scattered with pairs and single squares.
 *
 * Units are CSS px at the 1440px design width, measured from the mockup:
 * a square is 19px with 5px corners, a pair steps 18px on both axes (its
 * corners overlap by 1px) and its neck is about 6.4px across.
 */

export const NODE_SIZE = 19;
const RADIUS = 5;
const STEP = 18;
/** How far along each edge the neck starts, measured from the inner corner. */
const NECK_REACH = 5;
/** Length of the neck's Bézier handles; longer handles pinch the neck. */
const NECK_HANDLE = 2;

/** Width and height of a pair: two squares stepped one cell down and right. */
export const PAIR_SIZE = STEP + NODE_SIZE;

export type NodeShape = 'square' | 'pair';
export interface NodePiece {
  shape: NodeShape;
  x: number;
  y: number;
}

const round = (v: number) => Math.round(v * 100) / 100;
const arcTo = (x: number, y: number) => `A${RADIUS} ${RADIUS} 0 0 1 ${round(x)} ${round(y)}`;

/** Outline of one rounded square with its top-left corner at (x, y). */
export function squarePath(x: number, y: number): string {
  const s = NODE_SIZE;
  const r = RADIUS;
  return [
    `M${round(x)} ${round(y + r)}`,
    arcTo(x + r, y),
    `H${round(x + s - r)}`,
    arcTo(x + s, y + r),
    `V${round(y + s - r)}`,
    arcTo(x + s - r, y + s),
    `H${round(x + r)}`,
    arcTo(x, y + s - r),
    'Z',
  ].join('');
}

/**
 * Outline of a pair: square A at (x, y) fused to square B one step down and
 * right. Traced clockwise from A's top-left corner. Each side of the neck is a
 * cubic curve leaving one square's edge and landing on the other's, tangent
 * to both, so the join reads as one soft shape rather than two boxes.
 */
export function pairPath(x: number, y: number): string {
  const s = NODE_SIZE;
  const r = RADIUS;
  const a = NECK_REACH;
  const c = NECK_HANDLE;
  const bx = x + STEP; // B's top-left corner
  const by = y + STEP;
  return [
    `M${round(x)} ${round(y + r)}`,
    arcTo(x + r, y),
    `H${round(x + s - r)}`,
    arcTo(x + s, y + r),
    `V${round(by - a)}`,
    `C${round(x + s)} ${round(by - a + c)} ${round(x + s + a - c)} ${round(by)} ${round(x + s + a)} ${round(by)}`,
    `H${round(bx + s - r)}`,
    arcTo(bx + s, by + r),
    `V${round(by + s - r)}`,
    arcTo(bx + s - r, by + s),
    `H${round(bx + r)}`,
    arcTo(bx, by + s - r),
    `V${round(y + s + a)}`,
    `C${round(bx)} ${round(y + s + a - c)} ${round(bx - a + c)} ${round(y + s)} ${round(bx - a)} ${round(y + s)}`,
    `H${round(x + r)}`,
    arcTo(x, y + s - r),
    'Z',
  ].join('');
}

const extent = (shape: NodeShape) => (shape === 'pair' ? PAIR_SIZE : NODE_SIZE);

/** Smallest box around a group of pieces, in the pieces' own coordinates. */
export function piecesBounds(pieces: readonly NodePiece[]) {
  const x = Math.min(...pieces.map((p) => p.x));
  const y = Math.min(...pieces.map((p) => p.y));
  const right = Math.max(...pieces.map((p) => p.x + extent(p.shape)));
  const bottom = Math.max(...pieces.map((p) => p.y + extent(p.shape)));
  return { x, y, width: right - x, height: bottom - y };
}

/** A single path for a group of pieces, shifted so (originX, originY) becomes 0,0. */
export function piecesPath(pieces: readonly NodePiece[], originX = 0, originY = 0): string {
  return pieces
    .map((p) => (p.shape === 'pair' ? pairPath : squarePath)(p.x - originX, p.y - originY))
    .join('');
}
