/**
 * Counts a figure up from zero as it's revealed (see reveal.ts). Mark the
 * element that holds the figure `data-count-up`: it must hold only text, digits
 * with anything around them ("90+"), and sit in an element marked
 * `data-reveal` (or be one).
 *
 * The text itself never changes. The counting digits are drawn over it, each
 * in the place of a digit of the final figure, so:
 * - nothing shifts while they change, though this font's digits differ in width;
 * - the last frame matches the text exactly;
 * - screen readers only ever read the real figure.
 */
import type { RevealDetail } from './reveal';

const DURATION_MS = 1800;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

async function countUp(figure: HTMLElement, delay: number) {
  const revealedAt = performance.now();
  const text = figure.textContent ?? '';
  const match = /^(\D*)(\d+)\D*$/.exec(text);
  const textNode = figure.firstChild;
  if (figure.hasAttribute('data-counted') || !match || !(textNode instanceof Text) || figure.childNodes.length !== 1) {
    return;
  }
  figure.setAttribute('data-counted', '');

  const { color } = getComputedStyle(figure);
  figure.style.color = 'transparent';
  figure.style.position = 'relative';

  // Measure the web font, not a fallback still on screen.
  await document.fonts.ready;

  // One slot per character, over the character it stands for.
  const box = figure.getBoundingClientRect();
  const range = document.createRange();
  const slots = Array.from(text, (char, index) => {
    range.setStart(textNode, index);
    range.setEnd(textNode, index + 1);
    const rect = range.getBoundingClientRect();
    const slot = document.createElement('span');
    slot.textContent = char;
    Object.assign(slot.style, {
      position: 'absolute',
      top: `${rect.top - box.top}px`,
      left: `${rect.left - box.left}px`,
      width: `${rect.width}px`,
      // The character's own box is its full height, so its baseline lines up.
      lineHeight: `${rect.height}px`,
      textAlign: 'center',
    });
    return slot;
  });

  const overlay = document.createElement('span');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.color = color;
  overlay.append(...slots);

  const [, before, digits] = match;
  const digitSlots = slots.slice(before.length, before.length + digits.length);
  const target = Number(digits);
  // Right-aligned, like a counter: the ones stay in the ones place.
  const show = (value: number) => {
    const shown = String(value);
    const offset = digitSlots.length - shown.length;
    digitSlots.forEach((slot, index) => {
      slot.textContent = shown[index - offset] ?? '';
    });
  };

  show(0);
  figure.append(overlay);

  let stopped = false;
  const finish = () => {
    stopped = true;
    overlay.remove();
    figure.style.removeProperty('color');
    figure.style.removeProperty('position');
    if (!figure.style.length) figure.removeAttribute('style');
    removeEventListener('resize', onResize);
  };
  // The slots were placed for this layout: if the width changes, just show the figure.
  const width = innerWidth;
  const onResize = () => {
    if (innerWidth !== width) finish();
  };
  addEventListener('resize', onResize);

  const start = revealedAt + delay;
  const frame = (now: number) => {
    if (stopped) return;
    const t = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
    show(Math.round(target * easeOutCubic(t)));
    if (t < 1) requestAnimationFrame(frame);
    else finish();
  };
  requestAnimationFrame(frame);
}

document.addEventListener('reveal', (event) => {
  if (reducedMotion.matches) return;
  const { delay } = (event as CustomEvent<RevealDetail>).detail;
  const target = event.target as HTMLElement;
  const figures = target.matches('[data-count-up]')
    ? [target]
    : target.querySelectorAll<HTMLElement>('[data-count-up]');
  figures.forEach((figure) => void countUp(figure, delay));
});
