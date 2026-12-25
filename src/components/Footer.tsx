import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { navigation, profile } from '../data/portfolio';
import { gsap, prefersReducedMotion, scrollToTop } from '../lib/scroll';
import { ArrowUp, ArrowUpRight } from './Icons';

interface FooterProps {
  onNavigate: (hash: string) => void;
}

function formatTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: profile.timezone,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function Footer({ onNavigate }: FooterProps) {
  const [time, setTime] = useState(formatTime);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.footer__top > *', {
        y: 36,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.footer__top', start: 'top 93%', once: true },
      });
      gsap.from('.footer__letter', {
        y: 64,
        autoAlpha: 0,
        rotate: 6,
        duration: 0.95,
        stagger: 0.035,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.footer__wordmark', start: 'top 94%', once: true },
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  const links = [...navigation];
  const solidLetters = [...'Anurag'];
  const outlineLetters = [...'Magar'];

  return (
    <footer ref={footerRef} className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              href="#top"
              className="brand brand--footer"
              aria-label={`${profile.name} — back to top`}
              onClick={(event) => {
                event.preventDefault();
                scrollToTop();
              }}
            >
              <span className="brand__mark" aria-hidden="true">
                <img src="/logo.png" alt="" width="256" height="256" draggable={false} />
              </span>
              <span className="brand__text">
                <strong>{profile.name}</strong>
                <small>Civil engineering &amp; design</small>
              </span>
            </a>
            <p>
              Drawings you can build.
              <br />
              Models you can <em>measure.</em>
            </p>
            <span className="footer__stamp">
              <i aria-hidden="true" /> {profile.location} · {time} {profile.timezoneLabel}
            </span>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <span className="eyebrow">Sitemap</span>
              <ul>
                {links.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(item.href);
                      }}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <span className="eyebrow">Elsewhere</span>
              <ul>
                {profile.socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.url} target="_blank" rel="noreferrer">
                      <span>{social.label}</span>
                      <ArrowUpRight />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col footer__col--contact">
              <span className="eyebrow">Say hello</span>
              <a className="footer__email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <p>
                Available for freelance projects through <strong>Upwork</strong>. Working remotely
                from Nepal, open to clear briefs and practical timelines.
              </p>
            </div>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          <span>
            {solidLetters.map((letter, index) => (
              <span
                className="footer__letter"
                key={`${letter}-${index}`}
                style={{ '--i': index } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </span>
          <span className="footer__wordmark-outline">
            {outlineLetters.map((letter, index) => (
              <span
                className="footer__letter"
                key={`${letter}-${index}`}
                style={{ '--i': index + solidLetters.length } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </span>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {profile.name}. All rights reserved.</span>
          <button type="button" className="footer__top-btn" onClick={() => scrollToTop()}>
            Back to top <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
