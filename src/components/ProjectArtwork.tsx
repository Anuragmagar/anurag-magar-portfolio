import type { ArtworkKey } from '../data/portfolio';

const projectImages: Record<ArtworkKey, string> = {
  residential: '/projects/residential.webp',
  takeoff: '/projects/takeoff.webp',
  earthwork: '/projects/earthwork.webp',
  grading: '/projects/grading.webp',
  drainage: '/projects/drainage.webp',
  hydraulic: '/projects/hydraulic.webp',
};

export function ProjectArtwork({ artwork }: { artwork: ArtworkKey }) {
  return (
    <div className={`project-art project-art--${artwork} project-art--photo`} aria-hidden="true">
      <img
        className="project-art__img"
        src={projectImages[artwork]}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </div>
  );
}
