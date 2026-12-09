/**
 * Homepage content. Headings and paragraphs live in the section components;
 * the repeated items (stats, images, cards, offices) live here.
 */
import type { ImageMetadata } from 'astro';
import connecticut from '../assets/photos/offices/CT.png';
import hongKong from '../assets/photos/offices/HK.png';
import london from '../assets/photos/offices/LDN.png';
import miami from '../assets/photos/offices/MIA.png';
import newJersey from '../assets/photos/offices/NJ.png';
import newYork from '../assets/photos/offices/NYC.png';
import storyPhoto1 from '../assets/photos/story/quantbot-01.jpg';
import storyPhoto2 from '../assets/photos/story/quantbot-02.jpg';
import storyPhoto3 from '../assets/photos/story/quantbot-03.jpg';
import { routes } from './site';

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: '2009', label: 'Founded' },
  { value: '90+', label: 'Team Members' },
  { value: '5', label: 'Global Offices' },
  { value: '25+', label: 'Global Exchanges' },
];

/** A photo with its description. Photos are imported from src/assets/photos, as supplied. */
export interface Media {
  image: ImageMetadata;
  /** What the photo shows, for people who can't see it. */
  alt: string;
}

export const storyImages: Media[] = [
  { image: storyPhoto1, alt: 'Two colleagues chatting across their desks in a bright office, one of them smiling' },
  {
    image: storyPhoto2,
    alt: 'Two colleagues at a glass wall covered in handwritten notes, one drawing a diagram while the other watches',
  },
  { image: storyPhoto3, alt: 'A colleague writing on the glass wall, with another watching from behind' },
];

export interface PlatformCard {
  title: string;
  body: string;
  link: { label: string; href: string };
}

export const platformCards: PlatformCard[] = [
  {
    title: 'QMM',
    body: 'A collaborative platform for experienced managers to run strategies and build alphas.',
    link: { label: 'QMM Setup', href: routes.qmmSetup },
  },
  {
    title: 'Research & Trading',
    body: 'Fully automated strategies built on statistical modeling, machine learning and our proprietary technology platform.',
    link: { label: 'Research Process', href: routes.researchProcess },
  },
];

export interface Office {
  /** Short code shown on the tile. */
  code: string;
  /** Full name, read out by screen readers in place of the code. */
  name: string;
  /** A skyline photo. It's decorative: the name says where the office is. */
  image: ImageMetadata;
}

export const offices: Office[] = [
  { code: 'NYC', name: 'New York', image: newYork },
  { code: 'LDN', name: 'London', image: london },
  { code: 'HK', name: 'Hong Kong', image: hongKong },
  { code: 'MIA', name: 'Miami', image: miami },
  { code: 'NJ', name: 'New Jersey', image: newJersey },
  { code: 'CT', name: 'Connecticut', image: connecticut },
];
