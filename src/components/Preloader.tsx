import { useLayoutEffect, useRef } from 'react';
import { profile } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/scroll';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLDivElement>(null);
  const redRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (prefersReducedMotion()) {
      onDone();
      return;
    }

    const counter = { value: 0 };
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => {
        onDone();
      },
    });

    // Slow the whole preloader sequence down to about 1.5x its base length.
    tl.timeScale(0.68);

    tl.fromTo(
      '.preloader__logo-mark',
      { scale: 0.86, transformOrigin: '50% 50%' },
      { scale: 1, duration: 1.15, ease: 'expo.out' },
      0,
    )
      .fromTo(
        '.preloader__logo-line--a',
        { y: 120, rotate: -10, autoAlpha: 0, transformOrigin: '50% 100%' },
        { y: 0, rotate: 0, autoAlpha: 1, duration: 0.95, ease: 'expo.out' },
        0.02,
      )
      .fromTo(
        '.preloader__logo-line--m',
        { y: 120, rotate: 10, autoAlpha: 0, transformOrigin: '50% 100%' },
        { y: 0, rotate: 0, autoAlpha: 1, duration: 0.95, ease: 'expo.out' },
        0.14,
      )
      .fromTo(
        '.preloader__logo-sweep-rect',
        { attr: { x: -90 } },
        { attr: { x: 230 }, duration: 0.8, ease: 'power2.inOut' },
        0.62,
      )
      .fromTo(
        '.preloader__logo-sweep-group',
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: 0.28, ease: 'power1.out' },
        1.32,
      )
      .fromTo(
        '.preloader__logo-dot',
        { scale: 0, x: 16, y: -34, rotate: -120, transformOrigin: '50% 50%' },
        { scale: 1, x: 0, y: 0, rotate: 0, duration: 0.7, ease: 'back.out(1.8)' },
        1.0,
      )
      .fromTo(
        '.preloader__logo-burst',
        { scale: 0, autoAlpha: 1, transformOrigin: '50% 50%' },
        { scale: 3.1, autoAlpha: 0, duration: 0.65, ease: 'power2.out' },
        1.18,
      )
      .to(
        counter,
        {
          value: 100,
          duration: 1.5,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0');
            }
          },
        },
        0,
      )
      .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
      .to('.preloader__tag', { y: -12, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 1.55)
      .to(
        '.preloader__bottom',
        { y: -12, autoAlpha: 0, duration: 0.35, ease: 'power2.in', stagger: 0.04 },
        1.55,
      )
      .to(inkRef.current, { yPercent: -100, duration: 0.95, ease: 'expo.inOut' }, 1.85)
      .to(redRef.current, { yPercent: -100, duration: 0.95, ease: 'expo.inOut' }, 1.97)
      .set(root, { autoAlpha: 0 });

    return () => {
      tl.kill();
    };
  }, [onDone]);

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div ref={redRef} className="preloader__layer preloader__layer--red" />
      <div ref={inkRef} className="preloader__layer preloader__layer--ink">
        <div className="preloader__top">
          <span className="preloader__mark">AM©</span>
          <span className="preloader__tag">
            Portfolio — 2026 <br /> {profile.location}
          </span>
        </div>

        <div className="preloader__center" aria-hidden="true">
          <svg viewBox="0 0 220 120" className="preloader__svg">
            <defs>
              <clipPath id="preloader-sweep">
                <rect className="preloader__logo-sweep-rect" x="-90" y="0" width="90" height="120" />
              </clipPath>
            </defs>
            <g className="preloader__logo-mark">
              <path
                className="preloader__logo-line preloader__logo-line--a"
                d="M10 108 62 12h18l52 96M30 76h84"
              />
              <path
                className="preloader__logo-line preloader__logo-line--m"
                d="M136 108V12h14l22 62 22-62h14v96"
              />
              <g className="preloader__logo-sweep-group" clipPath="url(#preloader-sweep)">
                <path className="preloader__logo-sweep" d="M10 108 62 12h18l52 96M30 76h84" />
                <path className="preloader__logo-sweep" d="M136 108V12h14l22 62 22-62h14v96" />
              </g>
            </g>
            <circle className="preloader__logo-burst" cx="207" cy="10" r="7" />
            <circle className="preloader__logo-dot" cx="207" cy="10" r="7" />
          </svg>
        </div>

        <div className="preloader__bottom">
          <span className="preloader__label">
            Loading
            <br />
            good stuff
          </span>
          <span ref={counterRef} className="preloader__counter">
            000
          </span>
        </div>
        <span ref={barRef} className="preloader__bar" />
      </div>
    </div>
  );
}
