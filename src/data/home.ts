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
// A stand-in until the client sends a fourth photo.
import storyPhoto4 from '../assets/photos/story/our-story-3.jpg';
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

/** An Our Story photo, with the milestone shown over it on hover. */
export interface StoryItem extends Media {
  year: string;
  /** One short line, about as long as "Registered with the SEC." */
  milestone: string;
}

/* Only 2011 comes from the client (the mockup's card). The other milestones
   are stand-ins drawn from their site, to be confirmed: 2009 from the About
   Us page, 2021 and 2024 from its news (Risk.net, July 2021; Carnegie Mellon,
   June 2024). */
export const storyItems: StoryItem[] = [
  {
    image: storyPhoto1,
    alt: 'Two colleagues chatting across their desks in a bright office, one of them smiling',
    year: '2009',
    milestone: 'Founded by quant veterans.',
  },
  {
    image: storyPhoto2,
    alt: 'Two colleagues at a glass wall covered in handwritten notes, one drawing a diagram while the other watches',
    year: '2011',
    milestone: 'Registered with the SEC.',
  },
  {
    image: storyPhoto3,
    alt: 'A colleague writing on the glass wall, with another watching from behind',
    year: '2021',
    milestone: 'Cut compute costs by 90%.',
  },
  {
    image: storyPhoto4,
    alt: "Colleagues with laptops around a meeting-room table, one standing to look at another's screen",
    year: '2024',
    milestone: 'Named a classroom at CMU.',
  },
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
