import { useEffect, useRef, type MouseEvent } from 'react';
import type { Project } from '../data/portfolio';
import { ArrowUpRight, Close } from './Icons';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onContact: () => void;
}

export function ProjectModal({ project, onClose, onContact }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const raf = requestAnimationFrame(() => panelRef.current?.scrollTo({ top: 0 }));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKeyDown);
      previousFocus.current?.focus?.();
    };
  }, [onClose]);

  const handleBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      data-cursor-theme="dark"
      onMouseDown={handleBackdrop}
    >
      <div className="modal__panel" ref={panelRef} data-lenis-prevent data-cursor-theme="light">
        <div className="modal__bar">
          <span className="modal__bar-label">
            Project sheet <b>{project.number}</b> / 06
          </span>
          <button
            ref={closeRef}
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close project sheet"
            data-cursor="Close"
          >
            <span>Close</span>
            <Close />
          </button>
        </div>

        <div className="modal__art">
          <ProjectArtwork artwork={project.artwork} />
        </div>

        <div className="modal__content">
          <div className="modal__title-row">
            <div>
              <span className="modal__category">
                {project.category} · {project.year}
              </span>
              <h2 id="case-study-title" className="modal__title">
                {project.title}
              </h2>
              <p className="modal__subtitle">{project.subtitle}</p>
            </div>
            <span className="modal__big-num" aria-hidden="true">
              {project.number}
            </span>
          </div>

          <p className="modal__summary">{project.summary}</p>

          <div className="modal__story">
            <div>
              <span className="eyebrow">01 — Scope</span>
              <p>{project.scope}</p>
            </div>
            <div>
              <span className="eyebrow">02 — Deliverables</span>
              <ul className="modal__deliverables">
                {project.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">03 — Tools</span>
              <ul className="modal__tags">
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="modal__meta">
            <div>
              <dt className="eyebrow">Project type</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt className="eyebrow">Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="eyebrow">Disciplines</dt>
              <dd>
                <ul className="modal__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Status</dt>
              <dd>Portfolio project sheet</dd>
            </div>
          </dl>

          <p className="modal__note">
            Final drawings, model files and result figures can be added as each project is completed.
          </p>

          <div className="modal__footer">
            <p>
              Need something similar? <em>Tell me what you need.</em>
            </p>
            <button
              type="button"
              className="btn btn--red btn--lg"
              data-cursor="Say hi"
              onClick={onContact}
            >
              <span>Start a project</span>
              <ArrowUpRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
