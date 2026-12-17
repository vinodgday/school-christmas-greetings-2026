import { heroContent } from '../data/siteContent';
import { PhotoSlot } from './PhotoSlot';

function StarDecor({ className, size = 28 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2L14.4 9.2L22 12L14.4 14.8L12 22L9.6 14.8L2 12L9.6 9.2L12 2Z" />
    </svg>
  );
}

export function HeroSection({ onOpenLightbox }) {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-decor-layer" aria-hidden="true">
        <StarDecor className="hero-star hero-star--1" size={32} />
        <StarDecor className="hero-star hero-star--2" size={24} />
        <StarDecor className="hero-star hero-star--3" size={20} />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow">{heroContent.eyebrow}</span>
          <h1 id="hero-heading" className="hero-heading">
            {heroContent.heading}
          </h1>
          <p className="hero-message">{heroContent.message}</p>
          <a href={heroContent.ctaHref} className="hero-cta">
            <span>{heroContent.ctaLabel}</span>
            <span className="hero-cta-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>

        <div className="hero-media-frame">
          <PhotoSlot
            src={heroContent.image.src}
            alt={heroContent.image.alt}
            label={heroContent.image.label}
            expectedPath={heroContent.image.expectedPath}
            aspectRatio={heroContent.image.aspectRatio}
            caption={heroContent.heading}
            priority
            variant="dark"
            onOpen={onOpenLightbox}
          />
        </div>
      </div>
    </section>
  );
}
