import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/scroll';

export function Cursor() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setEnabled(true);
    }
  }, []);

  useLayoutEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const badge = badgeRef.current;
    if (!enabled || !dot || !ring || !badge) return;

    document.documentElement.classList.add('has-custom-cursor');

    const instant = prefersReducedMotion();
    const xTo = gsap.quickTo(dot, 'x', { duration: instant ? 0 : 0.18, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: instant ? 0 : 0.18, ease: 'power3.out' });
    const rxTo = gsap.quickTo(ring, 'x', { duration: instant ? 0 : 0.55, ease: 'power3.out' });
    const ryTo = gsap.quickTo(ring, 'y', { duration: instant ? 0 : 0.55, ease: 'power3.out' });
    const bxTo = gsap.quickTo(badge, 'x', { duration: instant ? 0 : 0.55, ease: 'power3.out' });
    const byTo = gsap.quickTo(badge, 'y', { duration: instant ? 0 : 0.55, ease: 'power3.out' });

    // Keep the element centres aligned with the animated x/y values.
    gsap.set([dot, ring, badge], { xPercent: -50, yPercent: -50 });

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      rxTo(event.clientX);
      ryTo(event.clientY);
      bxTo(event.clientX);
      byTo(event.clientY);
      setVisible(true);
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
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerenter', onEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerenter', onEnter);
      gsap.killTweensOf([dot, ring, badge]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`cursor ${visible ? 'is-visible' : ''} ${hovering ? 'is-hovering' : ''} ${
        label ? 'has-label' : ''
      }`}
      aria-hidden="true"
    >
      <span ref={dotRef} className="cursor__dot" />
      <div ref={ringRef} className="cursor__ring" />
      <div ref={badgeRef} className="cursor__badge">
        <span className="cursor__label">{label}</span>
      </div>
    </div>
  );
}
