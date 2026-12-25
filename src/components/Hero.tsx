import { useLayoutEffect, useRef } from 'react';
import { profile } from '../data/portfolio';

interface HeroProps {
  ready: boolean;
  onNavigate: (hash: string) => void;
}

export function Hero({ ready }: HeroProps) {
  const nameRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = nameRef.current;
    if (!el) return;

    const fit = () => {
      const parent = el.parentElement;
      if (!parent) return;
      const available = parent.clientWidth;
      if (available === 0) return;
      const base = 100;
      const prevDisplay = el.style.display;
      el.style.display = 'inline-block';
      el.style.fontSize = `${base}px`;
      const intrinsic = el.scrollWidth;
      el.style.display = prevDisplay || '';
      if (intrinsic === 0) return;
      el.style.fontSize = `${(available / intrinsic) * base}px`;
    };

    fit();
    window.addEventListener('resize', fit);
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) fit();
        })
        .catch(() => undefined);
    }
    return () => {
      cancelled = true;
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <section id="top" className={`hero ${ready ? 'is-ready' : ''}`} aria-labelledby="hero-title" data-cursor-theme="dark">
      <div className="hero__lines" aria-hidden="true">
        <span className="hero__line">
          <i />
        </span>
        <span className="hero__line">
          <i />
        </span>
        <span className="hero__line">
          <i />
        </span>
        <span className="hero__line">
          <i />
        </span>
      </div>
      <div className="hero__glow" aria-hidden="true">
        <span className="hero__glow-a" />
        <span className="hero__glow-b" />
        <span className="hero__glow-c" />
        <span className="hero__glow-wave" />
      </div>

      <div className="hero__inner">
        <div className="hero__name-wrap">
          <h1 ref={nameRef} className="hero__name">
            {profile.name}
          </h1>
        </div>

        <div className="hero__content">
          <p id="hero-title" className="hero__headline">
            Civil <em>drawings</em>, quantity takeoffs and drainage design you can check.
          </p>
          <p className="hero__intro">{profile.heroIntro}</p>
          <div className="hero__meta">
            <span>©2026</span>
            <a href={`mailto:${profile.email}`}>Based in {profile.location}</a>
            <span>Freelance designer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
