import { schoolMemories } from '../data/siteContent';
import { useReveal } from '../hooks/useReveal';
import { PhotoSlot } from './PhotoSlot';

function MemoryCard({ photo, index, onOpenLightbox }) {
  const [ref, isVisible] = useReveal();
  const delayClass = `reveal-delay-${(index % 4) + 1}`;

  return (
    <figure
      ref={ref}
      className={`memory-card reveal ${delayClass} ${isVisible ? 'is-visible' : ''}`}
    >
      <PhotoSlot
        src={photo.src}
        alt={photo.alt}
        label={photo.label}
        expectedPath={photo.expectedPath}
        aspectRatio={photo.aspectRatio}
        caption={`${photo.title} — ${photo.caption}`}
        variant="dark"
        onOpen={onOpenLightbox}
      />
      <figcaption className="memory-meta">
        <div className="memory-meta-head">
          <span className="memory-index">{photo.index}</span>
          <h3 className="memory-title">{photo.title}</h3>
        </div>
        <p className="memory-caption">{photo.caption}</p>
      </figcaption>
    </figure>
  );
}

export function SchoolMemories({ onOpenLightbox }) {
  const [headerRef, headerVisible] = useReveal();

  return (
    <section
      id="school-memories"
      className="memories-section"
      aria-labelledby="memories-heading"
    >
      <div className="container">
        <header
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-eyebrow">{schoolMemories.eyebrow}</span>
          <h2 id="memories-heading" className="section-title">
            {schoolMemories.heading}
          </h2>
          <p className="section-subtitle">{schoolMemories.subtitle}</p>
        </header>

        <div className="memories-collage">
          {schoolMemories.photos.map((photo, index) => (
            <MemoryCard
              key={photo.id}
              photo={photo}
              index={index}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
