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
        try {
          sessionStorage.setItem('am-intro-seen', '1');
        } catch {
          /* storage can be unavailable in private mode */
        }
        onDone();
      },
    });

    tl.fromTo(
      '.preloader__logo-line',
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut', stagger: 0.14 },
      0,
    )
      .from(
        '.preloader__logo-dot',
        { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)' },
        0.9,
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
            <path
              className="preloader__logo-line"
              d="M10 108 62 12h18l52 96M30 76h84"
              pathLength={1}
            />
            <path
              className="preloader__logo-line"
              d="M136 108V12h14l22 62 22-62h14v96"
              pathLength={1}
            />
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
