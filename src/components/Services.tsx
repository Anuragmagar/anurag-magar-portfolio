import {
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { processSteps, services } from '../data/portfolio';
import { prefersReducedMotion } from '../lib/scroll';
import { ArrowUpRight, Asterisk } from './Icons';
import { SplitHeading } from './SplitHeading';

export function Services() {
  const [active, setActive] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewRectRef = useRef<DOMRect | null>(null);
  const current = services[active] ?? services[0];

  const cachePreviewRect = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const el = previewRef.current;
    if (el) previewRectRef.current = el.getBoundingClientRect();
  };

  const movePreview = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const el = previewRef.current;
    if (!el) return;
    if (!previewRectRef.current) previewRectRef.current = el.getBoundingClientRect();
    const rect = previewRectRef.current;
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) - 0.5;
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)) - 0.5;
    el.style.setProperty('--pr-x', `${(-py * 9).toFixed(2)}deg`);
    el.style.setProperty('--pr-y', `${(px * 12).toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const leavePreview = () => {
    const el = previewRef.current;
    if (!el) return;
    previewRectRef.current = null;
    el.style.setProperty('--pr-x', '0deg');
    el.style.setProperty('--pr-y', '0deg');
    el.style.setProperty('--glare-x', '50%');
    el.style.setProperty('--glare-y', '50%');
  };

  return (
    <section id="services" className="services section section--paper" aria-labelledby="services-title">
      <div className="container">
        <div className="section-label" data-reveal>
          <span className="section-label__index">03</span>
          <span>Capabilities</span>
          <span className="section-label__line" aria-hidden="true" />
          <span className="section-label__meta">From first drawing to final report</span>
        </div>

        <div className="services__heading">
          <h2 id="services-title" className="display" data-split>
            <SplitHeading parts={[{ text: 'What I can' }, { text: 'deliver.', accent: true }]} />
          </h2>
          <p data-reveal>
            From 2D drawings to 3D models, BIM, quantity takeoff, site grading, stormwater drainage
            and hydraulic analysis — here is what I can take on.
          </p>
        </div>

        <div className="services__layout">
          <ul className="services__list">
            {services.map((service, index) => {
              const isActive = active === index;
              return (
                <li
                  key={service.number}
                  className={`service ${isActive ? 'is-active' : ''}`}
                  style={{ '--service-accent': service.accent } as CSSProperties}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setActive(index);
                  }}
                >
                  <button
                    type="button"
                    className="service__row"
                    aria-expanded={isActive}
                    aria-controls={`service-body-${index}`}
                    onClick={() => setActive(index)}
                  >
                    <span className="service__num">{service.number}</span>
                    <span className="service__main">
                      <span className="service__title">{service.title}</span>
                      <span className="service__short">{service.short}</span>
                    </span>
                    <span className="service__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </button>
                  <div id={`service-body-${index}`} className="service__body">
                    <div className="service__body-inner">
                      <p>{service.description}</p>
                      <ul className="service__deliverables">
                        {service.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <span className="service__tools">{service.tools}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="services__preview-wrap" aria-hidden="true" data-cursor-theme="dark">
            <div
              ref={previewRef}
              className="service-preview"
              style={{ '--accent': current.accent } as CSSProperties}
              onPointerEnter={cachePreviewRect}
              onPointerMove={movePreview}
              onPointerLeave={leavePreview}
            >
              <div className="service-preview__bg">
                <span className="sp-orb" />
                <span className="sp-lines" />
                <span className="sp-noise" />
              </div>
              <div className="service-preview__inner" key={current.number}>
                <div className="sp-top">
                  <span>
                    {current.number} / {String(services.length).padStart(2, '0')}
                  </span>
                  <span>Capability</span>
                </div>
                <div className="sp-center">
                  <span className="sp-big">{current.number}</span>
                  <h3>{current.title}</h3>
                  <p>{current.short}</p>
                </div>
                <div className="sp-foot">
                  <span>{current.tools}</span>
                  <span className="sp-arrow">
                    <ArrowUpRight />
                  </span>
                </div>
              </div>
              <span className="service-preview__corner">AM© / Services</span>
            </div>
          </aside>
        </div>

        <div className="process">
          <div className="process__head" data-reveal>
            <span className="eyebrow">
              <Asterisk /> How I work
            </span>
            <span className="process__head-note">Clear stages, checkable results.</span>
          </div>
          <ol className="process__grid">
            {processSteps.map((step, index) => (
              <li
                key={step.number}
                className="process__step"
                data-reveal
                data-reveal-delay={String(index * 0.07)}
              >
                <span className="process__num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
