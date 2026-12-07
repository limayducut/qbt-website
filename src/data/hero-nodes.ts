import type { NodePiece } from '../lib/nodes';

/**
 * Node clusters scattered behind the hero, transcribed from the 1440px mockup.
 *
 * On wide screens the clusters sit on a 1440px artboard centred on the page:
 * `x` is from the artboard's left edge and `y` from the top of the hero.
 * Narrower desktops crop the artboard's sides, so the clusters keep their
 * size and their place relative to the headline.
 *
 * Small screens keep only the clusters with `mobile` set, pinned to a corner
 * of the hero.
 */
export interface HeroCluster {
  pieces: NodePiece[];
  /** Short text beside the cluster, as on the highlighted "MIA" node. */
  label?: string;
  tone?: 'muted' | 'accent';
  mobile?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
}

const square = (x: number, y: number): NodePiece => ({ shape: 'square', x, y });
const pair = (x: number, y: number): NodePiece => ({ shape: 'pair', x, y });

export const heroClusters: HeroCluster[] = [
  // Above the headline, centre
  {
    pieces: [square(748, 86), pair(749, 107), square(671, 126), pair(671, 147), square(708, 147), square(771, 165)],
  },
  // Upper left
  { pieces: [pair(145, 154), pair(205, 209), square(164, 227), pair(186, 228)] },
  // Upper right
  { pieces: [pair(1054, 159), square(1092, 159)], mobile: 'top-end' },
  // Highlighted office marker
  { pieces: [pair(152, 404)], label: 'MIA', tone: 'accent', mobile: 'bottom-end' },
  // Far left
  { pieces: [pair(62, 422), square(99, 423), pair(80, 463)] },
  // Far right
  {
    pieces: [pair(1244, 369), square(1281, 369), square(1263, 410), pair(1285, 410), pair(1324, 428)],
  },
  // Lower left
  { pieces: [pair(221, 566), square(259, 566), square(322, 584), pair(300, 607), square(222, 626)] },
  // Lower right
  { pieces: [pair(1127, 637), pair(1164, 637), pair(1108, 656), square(1222, 674)] },
  // Below the buttons, centre
  { pieces: [pair(790, 741), square(827, 741)], mobile: 'bottom-start' },
];
