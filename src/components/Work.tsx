import { useLayoutEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { projects, type Project } from '../data/portfolio';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/scroll';
import { ArrowUpRight } from './Icons';
import { ProjectArtwork } from './ProjectArtwork';
import { SplitHeading } from './SplitHeading';

interface WorkProps {
  onOpenProject: (project: Project) => void;
  onNavigate: (hash: string) => void;
}

export function Work({ onOpenProject, onNavigate }: WorkProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const tiltRects = useRef(new WeakMap<HTMLElement, DOMRect>());

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const wrap = scrollRef.current;
      if (!wrap) return;
      gsap.from('.work-card', {
        y: 64,
        autoAlpha: 0,
        duration: 0.95,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: wrap, start: 'top 72%', once: true },
      });
    }, scrollRef);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const wrap = scrollRef.current;
      const track = trackRef.current;
      if (!wrap || !track) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const setHeight = () => {
        wrap.style.height = `${window.innerHeight + distance()}px`;
      };

      setHeight();

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
            }
          },
          onRefresh: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
            }
          },
        },
      });

      let resizeRaf = 0;
      const onResize = () => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          wrap.style.height = `${window.innerHeight + Math.max(0, track.scrollWidth - window.innerWidth)}px`;
          ScrollTrigger.refresh();
        });
      };

      const observer = new ResizeObserver(onResize);
      observer.observe(track);

      return () => {
        cancelAnimationFrame(resizeRaf);
        observer.disconnect();
        tween.scrollTrigger?.kill();
        tween.kill();
        wrap.style.height = '';
        gsap.set(track, { clearProps: 'transform' });
        if (progressRef.current) progressRef.current.style.transform = 'scaleX(0.04)';
      };
    });

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const cacheTiltRect = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    tiltRects.current.set(event.currentTarget, event.currentTarget.getBoundingClientRect());
  };

  const handleTilt = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const el = event.currentTarget;
    let rect = tiltRects.current.get(el);
    if (!rect) {
      rect = el.getBoundingClientRect();
      tiltRects.current.set(el, rect);
    }
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) - 0.5;
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)) - 0.5;
    el.style.setProperty('--tilt-x', `${(-py * 7).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(px * 9).toFixed(2)}deg`);
    el.style.setProperty('--art-x', `${(-px * 18).toFixed(2)}px`);
    el.style.setProperty('--art-y', `${(-py * 14).toFixed(2)}px`);
    el.style.setProperty('--spot-x', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const resetTilt = (event: ReactPointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    tiltRects.current.delete(el);
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--art-x', '0px');
    el.style.setProperty('--art-y', '0px');
    el.style.setProperty('--spot-x', '50%');
    el.style.setProperty('--spot-y', '50%');
  };

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div ref={scrollRef} className="work-scroll">
        <div className="work-sticky">
          <div className="work__head container">
            <div className="section-label" data-reveal>
              <span className="section-label__index">01</span>
              <span>Selected work</span>
              <span className="section-label__line" aria-hidden="true" />
              <span className="section-label__meta">Portfolio · 2026</span>
            </div>

            <div className="work__heading-row">
              <h2 id="work-title" className="display work__title" data-split>
                <SplitHeading parts={[{ text: 'Selected' }, { text: 'projects.', accent: true }]} />
              </h2>
              <div className="work__aside" data-reveal data-reveal-delay="0.08">
                <p>
                  Six project types — from first drawings to models, quantities and analysis.
                  <span className="work__aside-more"> Open any card to see the scope.</span>
                </p>
                <span className="work__hint">
                  <i aria-hidden="true" />
                  Scroll to move sideways
                </span>
              </div>
            </div>
          </div>

          <div ref={trackRef} className="work-track" role="list">
            {projects.map((project) => (
              <article
                key={project.id}
                className="work-card"
                data-accent={project.accent}
                role="listitem"
                aria-labelledby={`work-${project.id}-title`}
                onPointerEnter={cacheTiltRect}
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
              >
                <button
                  type="button"
                  className="work-card__hit"
                  data-cursor="View"
                  aria-label={`Open ${project.title} project sheet — ${project.subtitle}`}
                  onClick={() => onOpenProject(project)}
                />
                <div className="work-card__art">
                  <ProjectArtwork artwork={project.artwork} />
                  <span className="work-card__flag">
                    <i aria-hidden="true" />
                    Project sheet
                  </span>
                </div>
                <div className="work-card__info">
                  <div className="work-card__title-row">
                    <span className="work-card__num">({project.number})</span>
                    <h3 id={`work-${project.id}-title`} className="work-card__title">
                      {project.title}
                    </h3>
                    <span className="work-card__year">{project.year}</span>
                    <span className="work-card__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="work-card__meta">
                    <p>{project.subtitle}</p>
                    <ul className="work-card__tags" aria-label="Disciplines">
                      {project.tags.slice(0, 3).map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}

            <div className="work-ending">
              <span className="work-ending__small">That&apos;s the project index.</span>
              <span className="work-ending__big">
                Your project <em>next?</em>
              </span>
              <a
                href="#contact"
                className="btn btn--red work-ending__cta"
                data-cursor="Say hi"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('#contact');
                }}
              >
                <span>Say Hi!</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="work__foot container" aria-hidden="true">
            <span className="work__count">
              <b>06</b> Projects / 2026
            </span>
            <span className="work__progress">
              <span ref={progressRef} className="work__progress-bar" />
            </span>
            <span className="work__foot-note">Keep scrolling</span>
          </div>
        </div>
      </div>
    </section>
  );
}
