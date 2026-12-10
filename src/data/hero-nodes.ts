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
 *
 * The nodes slowly dim and brighten, and the offices light up one at a time,
 * each on a node in the cluster nearest its place on a world map: the
 * Americas on the left, Europe above the headline, Asia on the right.
 */
export interface HeroCluster {
  pieces: NodePiece[];
  /** An office that lights up on one of the pieces: its code, and the piece's index. */
  office?: { code: HeroOffice; piece: number };
  mobile?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
  /** On small screens, where most clusters are hidden, this cluster's office
      node stays lit and every office's code takes its turn beside it. */
  showsAllOfficesOnMobile?: boolean;
}

/** The offices that light up, in turn, in this order. */
export const heroOffices = ['MIA', 'NYC', 'LDN', 'HK', 'SGP'] as const;
export type HeroOffice = (typeof heroOffices)[number];

const square = (x: number, y: number): NodePiece => ({ shape: 'square', x, y });
const pair = (x: number, y: number): NodePiece => ({ shape: 'pair', x, y });

export const heroClusters: HeroCluster[] = [
  // Above the headline, centre: London
  {
    pieces: [square(748, 86), pair(749, 107), square(671, 126), pair(671, 147), square(708, 147), square(771, 165)],
    office: { code: 'LDN', piece: 1 },
  },
  // Upper left: New York
  { pieces: [pair(145, 154), pair(205, 209), square(164, 227), pair(186, 228)], office: { code: 'NYC', piece: 1 } },
  // Upper right: Hong Kong
  { pieces: [pair(1054, 159), square(1092, 159)], office: { code: 'HK', piece: 0 }, mobile: 'top-end' },
  // Miami, the office lit in the mockup
  {
    pieces: [pair(152, 404)],
    office: { code: 'MIA', piece: 0 },
    mobile: 'bottom-end',
    showsAllOfficesOnMobile: true,
  },
  // Far left
  { pieces: [pair(62, 422), square(99, 423), pair(80, 463)] },
  // Far right
  {
    pieces: [pair(1244, 369), square(1281, 369), square(1263, 410), pair(1285, 410), pair(1324, 428)],
  },
  // Lower left
  { pieces: [pair(221, 566), square(259, 566), square(322, 584), pair(300, 607), square(222, 626)] },
  // Lower right: Singapore
  {
    pieces: [pair(1127, 637), pair(1164, 637), pair(1108, 656), square(1222, 674)],
    office: { code: 'SGP', piece: 2 },
  },
  // Below the buttons, centre
  { pieces: [pair(790, 741), square(827, 741)], mobile: 'bottom-start' },
];
