import { useCallback, useEffect, useRef, useState } from 'react';
import { navigation, profile } from '../data/portfolio';
import { prefersReducedMotion, setScrollLocked } from '../lib/scroll';
import { ArrowUpRight, Asterisk } from './Icons';

interface HeaderProps {
  onNavigate: (hash: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const progressRef = useRef<HTMLSpanElement>(null);
  const lastY = useRef(0);

  useEffect(() => {
    let raf = 0;
    let pending = false;
    const update = () => {
      pending = false;
      const y = window.scrollY;
      setScrolled(y > 24);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 200);
        lastY.current = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const onScroll = () => {
      if (pending) return;
      pending = true;
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const observed = navigation.map((item) => item.href);
    const navIds = new Set(navigation.map((item) => item.href.slice(1)));
    const sections = observed
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          setActive(navIds.has(id) ? id : '');
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setScrollLocked('menu', open);
    document.body.classList.toggle('menu-open', open);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  useEffect(
    () => () => {
      setScrollLocked('menu', false);
      document.body.classList.remove('menu-open');
    },
    [],
  );

  const go = useCallback(
    (hash: string) => {
      if (open) {
        setOpen(false);
        window.setTimeout(() => onNavigate(hash), prefersReducedMotion() ? 0 : 440);
        return;
      }
      onNavigate(hash);
    },
    [onNavigate, open],
  );

  const handleAnchor = (event: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault();
    go(hash);
  };

  return (
    <>
      <span ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <header
        className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${
          open ? 'is-menu-open' : ''
        }`}
      >
        <div className="header__inner">
          <a
            href="#top"
            className="brand brand--monogram"
            aria-label={`${profile.name} — back to top`}
            onClick={(event) => handleAnchor(event, '#top')}
          >
            <span className="brand__mark brand__mark--text" aria-hidden="true">
              <span className="brand__word">
                <span className="brand__letter">A</span>
                <span className="brand__extra">
                  <span>NURAG&nbsp;</span>
                </span>
              </span>
              <span className="brand__word">
                <span className="brand__letter">M</span>
                <span className="brand__extra">
                  <span>AGAR</span>
                </span>
              </span>
            </span>
            <span className="brand__mark brand__mark--logo" aria-hidden="true">
              <img
                src="/logo.png"
                alt=""
                width="1024"
                height="1024"
                draggable={false}
                decoding="async"
              />
            </span>
          </a>

          <nav className="header__nav" aria-label="Primary">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`header__link ${active === item.href.slice(1) ? 'is-active' : ''}`}
                onClick={(event) => handleAnchor(event, item.href)}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a
              href="#work"
              className="btn btn--red header__cta"
              data-cursor="View work"
              onClick={(event) => handleAnchor(event, '#work')}
            >
              <span>View Portfolio</span>
              <ArrowUpRight />
            </a>
            <button
              type="button"
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <div className="mobile-menu__glow" aria-hidden="true" />
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-menu__link"
              style={{ transitionDelay: open ? `${0.16 + index * 0.055}s` : '0s' }}
              tabIndex={open ? 0 : -1}
              onClick={(event) => handleAnchor(event, item.href)}
            >
              <span className="mobile-menu__index">{item.index}</span>
              <span className="mobile-menu__label">{item.label}</span>
              <Asterisk className="mobile-menu__star" />
            </a>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <div>
            <span className="eyebrow">New project</span>
            <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
              {profile.email}
            </a>
          </div>
          <div className="mobile-menu__socials">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                tabIndex={open ? 0 : -1}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
