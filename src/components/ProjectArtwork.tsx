import type { ArtworkKey } from '../data/portfolio';

const projectImages: Record<ArtworkKey, string> = {
  residential: '/projects/residential.jpg',
  takeoff: '/projects/takeoff.jpg',
  earthwork: '/projects/earthwork.jpg',
  grading: '/projects/grading.jpg',
  drainage: '/projects/drainage.jpg',
  hydraulic: '/projects/hydraulic.jpg',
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
