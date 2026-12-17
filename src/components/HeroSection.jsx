import { heroContent } from '../data/siteContent';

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
  const handleInspectCampus = () => {
    if (onOpenLightbox) {
      onOpenLightbox({
        src: heroContent.image.src,
        alt: heroContent.image.alt,
        caption: heroContent.image.label,
      });
    }
  };

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-backdrop" aria-hidden="true">
        <img
          src={heroContent.image.src}
          alt=""
          className="hero-backdrop-img"
          loading="eager"
          decoding="async"
        />
        <div className="hero-scrim" />
      </div>

      <div className="hero-decor-layer" aria-hidden="true">
        <StarDecor className="hero-star hero-star--1" size={28} />
        <StarDecor className="hero-star hero-star--2" size={22} />
        <StarDecor className="hero-star hero-star--3" size={18} />
      </div>

      <div className="container hero-stage">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            {heroContent.eyebrow}
          </span>

          <h1 id="hero-heading" className="hero-heading">
            {heroContent.headingPrefix}{' '}
            <em className="hero-heading-italic">{heroContent.headingAccent}</em>
          </h1>

          <p className="hero-message">{heroContent.message}</p>

          <div className="hero-actions">
            <a href={heroContent.ctaHref} className="hero-cta">
              <span>{heroContent.ctaLabel}</span>
              <span className="hero-cta-arrow" aria-hidden="true">
                ↓
              </span>
            </a>

            <button
              type="button"
              className="hero-photo-btn"
              onClick={handleInspectCampus}
            >
              <span>View Campus Photo</span>
            </button>
          </div>
        </div>
      </div>

      <a href="#christmas-message" className="hero-scroll-cue" aria-label={heroContent.scrollCueLabel}>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
