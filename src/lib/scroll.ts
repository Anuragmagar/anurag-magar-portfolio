import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
const locks = new Set<string>();

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function syncLocks(): void {
  const locked = locks.size > 0;
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.classList.toggle('scroll-locked', locked && !lenis);
}

export function setScrollLocked(id: string, locked: boolean): void {
  if (locked) locks.add(id);
  else locks.delete(id);
  syncLocks();
}

export function initScroll(): () => void {
  if (lenis || prefersReducedMotion()) {
    syncLocks();
    return () => undefined;
  }

  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  });

  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  tickerCallback = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  syncLocks();

  return () => {
    lenis?.off('scroll', onScroll);
    if (tickerCallback) gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
    lenis?.destroy();
    lenis = null;
    locks.clear();
    document.documentElement.classList.remove('scroll-locked');
  };
}

export function scrollToHash(hash: string, immediate = false): void {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, {
      duration: immediate ? 0 : 1.35,
      immediate,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  target.scrollIntoView({
    behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function scrollToTop(immediate = false): void {
  if (lenis) {
    lenis.scrollTo(0, {
      duration: immediate ? 0 : 1.4,
      immediate,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' });
}

export function refreshScroll(): void {
  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger };
