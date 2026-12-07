/**
 * Reveal on scroll. Elements marked `data-reveal` start hidden (see
 * global.css) and are marked `data-revealed` the first time they come into
 * view, which fades them in. Elements that come into view together follow one
 * another, a beat apart.
 *
 * Each revealed element also fires a `reveal` event that bubbles, with the
 * wait before its fade in `detail.delay`, so other effects can start in step
 * (count-up.ts does).
 */

export interface RevealDetail {
  /** Milliseconds before the element starts to fade in. */
  delay: number;
}

const STAGGER_MS = 90;
/** The most elements that wait their turn; any more start with the last. */
const MAX_STEPS = 6;

function reveal(element: HTMLElement, delay: number) {
  if (delay > 0) element.style.setProperty('--reveal-delay', `${delay}ms`);
  element.setAttribute('data-revealed', '');
  element.dispatchEvent(new CustomEvent<RevealDetail>('reveal', { bubbles: true, detail: { delay } }));
}

const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      let step = 0;
      // Entries come in document order, so the stagger runs down the page.
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        // Already above the screen (after a jump down the page): no need to wait.
        const onScreen = entry.boundingClientRect.bottom > 0;
        reveal(entry.target as HTMLElement, onScreen ? Math.min(step++, MAX_STEPS) * STAGGER_MS : 0);
      }
    },
    // An element is revealed once its top is a tenth of the way up the screen,
    // or straight away if it's anywhere above it.
    { rootMargin: '9999px 0px -10% 0px' },
  );
  targets.forEach((target) => observer.observe(target));
} else {
  targets.forEach((target) => reveal(target, 0));
}

// Turns off the CSS failsafe that shows everything if this script never runs.
document.documentElement.setAttribute('data-reveal-ready', '');
