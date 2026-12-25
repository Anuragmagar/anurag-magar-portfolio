import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Preloader } from './components/Preloader';
import { ProjectModal } from './components/ProjectModal';
import { Services } from './components/Services';
import { Work } from './components/Work';
import { marqueeItems, type Project } from './data/portfolio';
import {
  gsap,
  initScroll,
  prefersReducedMotion,
  refreshScroll,
  scrollToHash,
  setScrollLocked,
  ScrollTrigger,
} from './lib/scroll';

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return true;
  if (prefersReducedMotion()) return true;
  if (window.location.hash) return true;
  return false;
}

export default function App() {
  const [introDone, setIntroDone] = useState(shouldSkipIntro);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const cleanup = initScroll();
    return cleanup;
  }, []);

  useEffect(() => {
    if (!introDone) {
      setScrollLocked('intro', true);
      return;
    }

    setScrollLocked('intro', false);
    const timer = window.setTimeout(() => {
      refreshScroll();
      if (window.location.hash) {
        scrollToHash(window.location.hash, true);
      }
    }, 160);

    return () => window.clearTimeout(timer);
  }, [introDone]);

  useEffect(() => {
    setScrollLocked('modal', Boolean(selectedProject));
    return () => setScrollLocked('modal', false);
  }, [selectedProject]);

  const contactTimerRef = useRef<number | null>(null);
  const handleIntroDone = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleNavigate = useCallback((hash: string) => {
    scrollToHash(hash);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleContactFromModal = useCallback(() => {
    setSelectedProject(null);
    if (contactTimerRef.current !== null) {
      window.clearTimeout(contactTimerRef.current);
    }
    contactTimerRef.current = window.setTimeout(() => {
      scrollToHash('#contact');
      contactTimerRef.current = null;
    }, prefersReducedMotion() ? 0 : 200);
  }, []);

  useEffect(() => {
    return () => {
      if (contactTimerRef.current !== null) {
        window.clearTimeout(contactTimerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!introDone || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const delay = Number(el.dataset.revealDelay ?? 0);
        gsap.fromTo(
          el,
          { y: 44, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        const words = el.querySelectorAll<HTMLElement>('.kw__in');
        if (!words.length) return;
        gsap.fromTo(
          words,
          { yPercent: 116, rotate: 5, autoAlpha: 0 },
          {
            yPercent: 0,
            rotate: 0,
            autoAlpha: 1,
            duration: 1.15,
            stagger: 0.045,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) refresh();
        })
        .catch(() => undefined);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [introDone]);

  return (
    <>
      {!introDone && <Preloader onDone={handleIntroDone} />}

      <div className="site" inert={selectedProject ? true : undefined}>
        <Cursor />
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header onNavigate={handleNavigate} />

        <main id="main">
          <Hero ready={introDone} onNavigate={handleNavigate} />
          <Work onOpenProject={setSelectedProject} onNavigate={handleNavigate} />
          <About onNavigate={handleNavigate} />
          <Marquee items={marqueeItems} />
          <Services />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
          onContact={handleContactFromModal}
        />
      )}

      <div className="noise" aria-hidden="true" />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
