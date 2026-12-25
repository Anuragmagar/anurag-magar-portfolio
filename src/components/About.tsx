import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { profile } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/scroll';
import { ArrowUpRight, Asterisk } from './Icons';
import { ToolGroups } from './ToolTiles';

interface AboutProps {
  onNavigate: (hash: string) => void;
}

const STATEMENT =
  'I turn ideas into drawings that can be built, models that can be measured and quantities that can be checked.';
const ACCENT_WORDS = new Set(['drawings', 'models', 'quantities', 'built,', 'measured', 'checked.']);
const upwork = profile.socials.find((social) => social.label === 'Upwork');
const linkedin = profile.socials.find((social) => social.label === 'LinkedIn');

export function About({ onNavigate }: AboutProps) {
  const rootRef = useRef<HTMLElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const frontFlipRef = useRef<HTMLButtonElement>(null);
  const backEmailRef = useRef<HTMLAnchorElement>(null);
  const suppressClickRef = useRef(false);
  const hasMountedRef = useRef(false);
  const [flipped, setFlipped] = useState(false);

  // Scroll-linked statement, badge entrance and stat counters.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.statement__word',
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '.about__statement',
            start: 'top 82%',
            end: 'bottom 56%',
            scrub: 0.5,
          },
        },
      );

      gsap.fromTo(
        '.badge',
        { y: 70, rotate: 2.5 },
        {
          y: 0,
          rotate: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.badge', start: 'top 88%', once: true },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // Hanging idle sway plus pointer drag-to-swing with a spring back.
  useLayoutEffect(() => {
    const swayEl = swingRef.current;
    const dragEl = dragRef.current;
    const cardEl = cardRef.current;
    if (!swayEl || !dragEl || !cardEl || prefersReducedMotion()) return;

    const sway = gsap.fromTo(
      swayEl,
      { rotation: -1.05 },
      {
        rotation: 1.05,
        duration: 3.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: '50% 0%',
      },
    );

    let active = false;
    let moved = false;
    let pointerId = -1;
    let startX = 0;
    let baseAngle = 0;
    let suppressTimer = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (active) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      active = true;
      moved = false;
      pointerId = event.pointerId;
      startX = event.clientX;
      baseAngle = Number(gsap.getProperty(dragEl, 'rotation')) || 0;
      gsap.killTweensOf(dragEl);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!active || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      if (!moved) {
        if (Math.abs(dx) < 6) return;
        moved = true;
        cardEl.classList.add('is-dragging');
        try {
          cardEl.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is optional; window listeners still track the drag.
        }
      }
      const angle = Math.max(-15, Math.min(15, baseAngle + dx * 0.085));
      gsap.to(dragEl, { rotation: angle, duration: 0.18, ease: 'power2.out', overwrite: true });
    };

    const endDrag = (event: PointerEvent, allowClick: boolean) => {
      if (!active || event.pointerId !== pointerId) return;
      active = false;
      cardEl.classList.remove('is-dragging');
      if (cardEl.hasPointerCapture(event.pointerId)) {
        cardEl.releasePointerCapture(event.pointerId);
      }

      if (moved) {
        if (allowClick) {
          suppressClickRef.current = true;
          window.clearTimeout(suppressTimer);
          suppressTimer = window.setTimeout(() => {
            suppressClickRef.current = false;
          }, 80);
        }
        gsap.to(dragEl, {
          rotation: 0,
          duration: 1.15,
          ease: 'elastic.out(1, 0.32)',
          overwrite: true,
        });
      } else {
        gsap.to(dragEl, { rotation: 0, duration: 0.45, ease: 'power2.out', overwrite: true });
      }

      moved = false;
      pointerId = -1;
    };

    const onPointerUp = (event: PointerEvent) => endDrag(event, true);
    const onPointerCancel = (event: PointerEvent) => endDrag(event, false);
    // A lost capture means the pointer ended outside the window: cancel without a click.
    const onLostCapture = (event: PointerEvent) => endDrag(event, false);

    cardEl.addEventListener('pointerdown', onPointerDown);
    cardEl.addEventListener('lostpointercapture', onLostCapture);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);

    // Pause the idle sway when the badge is off-screen to save work.
    let swayObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      swayObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) sway.play();
            else sway.pause();
          });
        },
        { threshold: 0.1 },
      );
      swayObserver.observe(cardEl);
    }

    return () => {
      cardEl.removeEventListener('pointerdown', onPointerDown);
      cardEl.removeEventListener('lostpointercapture', onLostCapture);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      window.clearTimeout(suppressTimer);
      suppressClickRef.current = false;
      swayObserver?.disconnect();
      sway.kill();
      gsap.killTweensOf(dragEl);
      cardEl.classList.remove('is-dragging');
    };
  }, []);

  // Move focus to the visible side after a flip, but not on first render.
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (flipped) {
      backEmailRef.current?.focus({ preventScroll: true });
    } else {
      frontFlipRef.current?.focus({ preventScroll: true });
    }
  }, [flipped]);

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleStartProject = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate('#contact');
  };

  return (
    <section id="about" ref={rootRef} className="about section section--paper" aria-labelledby="about-title">
      <div className="about__glow" aria-hidden="true" />
      <div className="container about__inner">
        <div className="section-label" data-reveal>
          <span className="section-label__index">02</span>
          <span>About</span>
          <span className="section-label__line" aria-hidden="true" />
          <span className="section-label__meta">The engineer behind the drawings</span>
        </div>

        <h2 id="about-title" className="sr-only">
          About Anurag Magar
        </h2>

        <p className="about__statement">
          {STATEMENT.split(' ').map((word, index) => (
            <span
              key={`${word}-${index}`}
              className={`statement__word ${ACCENT_WORDS.has(word) ? 'statement__word--accent' : ''}`}
            >
              {word}
            </span>
          ))}
        </p>

        <div className="about__grid">
          <div className="badge" data-cursor="Flip">
            <div className="badge__swing" ref={swingRef}>
              <div className="badge__drag" ref={dragRef}>
                <div className="badge__lanyard" aria-hidden="true">
                  <svg viewBox="0 0 240 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="badgeStrapL" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#5c0e13" />
                        <stop offset=".5" stopColor="#9b1b1f" />
                        <stop offset="1" stopColor="#7a1418" />
                      </linearGradient>
                      <linearGradient id="badgeStrapR" x1="1" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#5c0e13" />
                        <stop offset=".5" stopColor="#9b1b1f" />
                        <stop offset="1" stopColor="#7a1418" />
                      </linearGradient>
                    </defs>
                    <path d="M38 0h34l42 182-18 7Z" fill="url(#badgeStrapL)" />
                    <path d="M202 0h-34l-42 182 18 7Z" fill="url(#badgeStrapR)" />
                    <path
                      d="M45 0 112 180M195 0 128 180"
                      fill="none"
                      stroke="rgba(247,243,236,.28)"
                      strokeWidth="1.3"
                      strokeDasharray="5 5"
                    />
                    <path
                      d="M64 0 116 172M176 0 124 172"
                      fill="none"
                      stroke="rgba(20,17,15,.25)"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                <span className="badge__clip" aria-hidden="true" />

                <div
                  ref={cardRef}
                  className={`badge__card ${flipped ? 'is-flipped' : ''}`}
                  onClickCapture={handleClickCapture}
                >
                  <div className="badge__flipper">
                    <div
                      className="badge__face badge__face--front"
                      aria-hidden={flipped || undefined}
                      inert={flipped || undefined}
                    >
                      <span className="badge__slot" aria-hidden="true" />
                      <div className="badge__top">
                        <span className="badge__mark" aria-hidden="true">
                          <img
                            src="/logo.png"
                            alt=""
                            width="128"
                            height="128"
                            draggable={false}
                            decoding="async"
                          />
                        </span>
                        <span className="badge__handle">@anuragmagar</span>
                      </div>

                      <div className="badge__photo">
                        <img
                          src="/profile.png"
                          alt="Portrait of Anurag Magar"
                          width="1254"
                          height="1254"
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                        />
                      </div>

                      <div className="badge__identity">
                        <h3 className="badge__name">{profile.name}</h3>
                        <p className="badge__role">
                          Civil engineering student
                          <br />
                          Freelance designer
                        </p>
                      </div>

                      <dl className="badge__meta">
                        <div>
                          <dt>based in</dt>
                          <dd>Nepal · NP</dd>
                        </div>
                        <div>
                          <dt>open to</dt>
                          <dd>Drafting · BIM · takeoff</dd>
                        </div>
                      </dl>

                      <div className="badge__foot">
                        <span className="badge__barcode" aria-hidden="true" />
                        <span className="badge__foot-id">ID · 2026</span>
                        <span className="badge__foot-note">
                          tap to flip <span aria-hidden="true">↻</span>
                        </span>
                      </div>

                      <button
                        ref={frontFlipRef}
                        type="button"
                        className="badge__flip-hit"
                        aria-label={`${profile.name} ID badge. Flip to show contact details.`}
                        onClick={() => setFlipped(true)}
                      />
                    </div>

                    <div
                      className="badge__face badge__face--back"
                      aria-hidden={!flipped || undefined}
                      inert={!flipped || undefined}
                    >
                      <div className="badge__back-top">
                        <span>say hello</span>
                      </div>

                      <div className="badge__back-body">
                        <dl className="badge__back-list">
                          <div>
                            <dt>email</dt>
                            <dd>
                              <a ref={backEmailRef} href={`mailto:${profile.email}`} draggable={false}>
                                {profile.email}
                              </a>
                            </dd>
                          </div>
                          {upwork && (
                            <div>
                              <dt>upwork</dt>
                              <dd>
                                <a href={upwork.url} target="_blank" rel="noreferrer" draggable={false}>
                                  {upwork.handle}
                                </a>
                              </dd>
                            </div>
                          )}
                          {linkedin && (
                            <div>
                              <dt>linkedin</dt>
                              <dd>
                                <a href={linkedin.url} target="_blank" rel="noreferrer" draggable={false}>
                                  {linkedin.handle}
                                </a>
                              </dd>
                            </div>
                          )}
                          <div>
                            <dt>location</dt>
                            <dd>
                              {profile.location} · {profile.timezoneLabel}
                            </dd>
                          </div>
                        </dl>

                        <a href="#contact" className="badge__back-cta" onClick={handleStartProject} draggable={false}>
                          Start a project <ArrowUpRight />
                        </a>
                      </div>

                      <div className="badge__back-foot">
                        <span className="badge__barcode" aria-hidden="true" />
                        <span className="badge__back-talk">let&apos;s talk</span>
                        <button type="button" className="badge__back-flip" onClick={() => setFlipped(false)}>
                          flip back <span aria-hidden="true">↺</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="badge__hint" aria-hidden="true">
              <span className="badge__hint-drag">drag to swing</span>
              <span className="badge__hint-sep"> · </span>
              <span>{flipped ? 'flip back ↺' : 'tap to flip'}</span>
            </p>
          </div>

          <div className="about__copy">
            <p className="about__eyebrow" data-reveal>
              <span className="about__eyebrow-line" aria-hidden="true" />
              From first sketch to final sheet.
            </p>
            {profile.aboutBio.map((paragraph, index) => (
              <p key={paragraph.slice(0, 24)} className="about__paragraph" data-reveal data-reveal-delay={index * 0.06}>
                {paragraph}
              </p>
            ))}
            <dl className="about__facts" data-reveal data-reveal-delay="0.12">
              {profile.aboutFacts.map((fact) => (
                <div className="about__fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="about__tools" data-reveal data-reveal-delay="0.08" aria-label="Daily toolkit">
            <div className="about__tools-head">
              <span className="eyebrow">Daily toolkit</span>
              <p>Software I use for design, analysis, documents and web apps.</p>
            </div>
            <ToolGroups />
          </aside>
        </div>

        <article className="lab toolkit-card toolkit-card--edu about__edu" data-reveal>
          <div className="lab__head">
            <div>
              <span className="lab__tag">Profile-02 / Education &amp; platform</span>
              <h3>
                Studying. <em>Building.</em>
              </h3>
            </div>
            <span className="lab__status">
              <i aria-hidden="true" /> Nepal · Remote
            </span>
          </div>

          <div className="toolkit-facts">
            <div>
              <span className="eyebrow">Degree</span>
              <strong>BE Civil Engineering</strong>
              <small>Tribhuvan University, Thapathali Campus</small>
            </div>
            <div>
              <span className="eyebrow">Platform</span>
              <strong>Upwork freelancer</strong>
              <small>Freelance design, drafting and engineering support</small>
            </div>
            <div>
              <span className="eyebrow">Based in</span>
              <strong>Nepal</strong>
              <small>Working remotely with clients worldwide</small>
            </div>
          </div>

          <p className="toolkit-note">
            <Asterisk /> Clear inputs in, checkable deliverables out.
          </p>
        </article>
      </div>
    </section>
  );
}
