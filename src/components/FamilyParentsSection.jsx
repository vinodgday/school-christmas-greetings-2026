import { parentGallery } from '../data/siteContent';
import { useReveal } from '../hooks/useReveal';
import { PhotoSlot } from './PhotoSlot';

function ParentCard({ photo, index, onOpenLightbox }) {
  const [ref, isVisible] = useReveal();
  const delayClass = `reveal-delay-${(index % 4) + 1}`;

  return (
    <figure
      ref={ref}
      className={`parent-frame reveal ${delayClass} ${isVisible ? 'is-visible' : ''}`}
    >
      <PhotoSlot
        src={photo.src}
        alt={photo.alt}
        label={photo.label}
        expectedPath={photo.expectedPath}
        aspectRatio={photo.aspectRatio}
        caption={photo.caption}
        variant="dark"
        onOpen={onOpenLightbox}
      />
      <figcaption className="parent-frame-caption">
        <span className="parent-frame-index">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="parent-frame-text">{photo.caption}</span>
      </figcaption>
    </figure>
  );
}

export function FamilyParentsSection({ onOpenLightbox }) {
  const [headerRef, headerVisible] = useReveal();
  const [quoteRef, quoteVisible] = useReveal();

  return (
    <section
      id="parents-family"
      className="parents-section"
      aria-labelledby="parents-heading"
    >
      <div className="container">
        <header
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-eyebrow">{parentGallery.eyebrow}</span>
          <h2 id="parents-heading" className="section-title">
            {parentGallery.heading}
          </h2>
          <p className="section-subtitle">{parentGallery.subtitle}</p>
        </header>

        <blockquote
          ref={quoteRef}
          className={`parents-quote reveal ${quoteVisible ? 'is-visible' : ''}`}
        >
          <p className="parents-quote-text">{parentGallery.tributeQuote}</p>
          <footer className="parents-quote-author">{parentGallery.tributeAuthor}</footer>
        </blockquote>

        <div className="parents-gallery">
          {parentGallery.photos.map((photo, index) => (
            <ParentCard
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
