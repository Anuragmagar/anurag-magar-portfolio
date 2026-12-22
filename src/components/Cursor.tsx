import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/scroll';

export function Cursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const darkRef = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setEnabled(true);
    }
  }, []);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!enabled || !wrap || !dot || !ring) return;

    document.documentElement.classList.add('has-custom-cursor');

    const instant = prefersReducedMotion();
    const xTo = gsap.quickTo(dot, 'x', { duration: instant ? 0 : 0.18, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: instant ? 0 : 0.18, ease: 'power3.out' });
    const rxTo = gsap.quickTo(ring, 'x', { duration: instant ? 0 : 0.55, ease: 'power3.out' });
    const ryTo = gsap.quickTo(ring, 'y', { duration: instant ? 0 : 0.55, ease: 'power3.out' });

    // Keep the element centres aligned with the animated x/y values.
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const pointer = { x: -1, y: -1, seen: false };

    // Pick the cursor color from the section under the pointer.
    const updateTheme = (x: number, y: number) => {
      const target = document.elementFromPoint(x, y);

      const holder = target?.closest<HTMLElement>('[data-cursor-theme]');
      const nextDark = holder?.dataset.cursorTheme === 'dark';
      if (nextDark === darkRef.current) return;
      darkRef.current = nextDark;
      setOnDark(nextDark);
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.seen = true;
      xTo(event.clientX);
      yTo(event.clientY);
      rxTo(event.clientX);
      ryTo(event.clientY);
      updateTheme(event.clientX, event.clientY);
      setVisible(true);
    };

    const onScroll = () => {
      if (pointer.seen) updateTheme(pointer.x, pointer.y);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const el = target?.closest<HTMLElement>('a, button, [data-cursor]');
      if (!el || (el as HTMLButtonElement).disabled) {
        setHovering(false);
        setLabel('');
        return;
      }
      const raw = el.dataset.cursor;
      setHovering(true);
      setLabel(raw && raw !== 'true' ? raw : '');
    };

    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerenter', onEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerenter', onEnter);
      gsap.killTweensOf([dot, ring]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapRef}
      className={`cursor ${visible ? 'is-visible' : ''} ${hovering ? 'is-hovering' : ''} ${
        label ? 'has-label' : ''
      } ${onDark ? 'is-on-dark' : ''}`}
      aria-hidden="true"
    >
      <span ref={dotRef} className="cursor__dot" />
      <div ref={ringRef} className="cursor__ring">
        <span className="cursor__label">{label}</span>
      </div>
    </div>
  );
}
