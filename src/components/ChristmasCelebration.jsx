import { celebrationContent } from '../data/siteContent';
import { useReveal } from '../hooks/useReveal';

const ORNAMENTS = [
  { id: 1, stringHeight: 68, fill: '#B81D24', stroke: '#FFFFFF' },
  { id: 2, stringHeight: 96, fill: '#14532D', stroke: '#FFFFFF' },
  { id: 3, stringHeight: 54, fill: '#FFFFFF', stroke: '#B81D24' },
  { id: 4, stringHeight: 84, fill: '#B81D24', stroke: '#FFFFFF' },
];

const STARS = [
  { top: '16%', left: '8%', delay: '0s' },
  { top: '24%', left: '88%', delay: '0.9s' },
  { top: '65%', left: '6%', delay: '1.6s' },
  { top: '72%', left: '92%', delay: '2.2s' },
  { top: '42%', left: '50%', delay: '1.2s' },
];

export function ChristmasCelebration() {
  const [headerRef, headerVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  return (
    <section
      id="christmas-celebration"
      className="celebration-section"
      aria-labelledby="celebration-heading"
    >
      <div className="celebration-ornaments" aria-hidden="true">
        {ORNAMENTS.map((ornament) => (
          <div
            key={ornament.id}
            className={`ornament-hanger ornament-hanger--${ornament.id}`}
          >
            <svg
              width="44"
              height={ornament.stringHeight + 44}
              viewBox={`0 0 44 ${ornament.stringHeight + 44}`}
              fill="none"
            >
              <line
                x1="22"
                y1="0"
                x2="22"
                y2={ornament.stringHeight}
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <rect
                x="17"
                y={ornament.stringHeight - 2}
                width="10"
                height="6"
                rx="1.5"
                fill="#FFFFFF"
              />
              <circle
                cx="22"
                cy={ornament.stringHeight + 22}
                r="18"
                fill={ornament.fill}
                stroke={ornament.stroke}
                strokeWidth="2"
              />
              <path
                d={`M12 ${ornament.stringHeight + 22} Q22 ${
                  ornament.stringHeight + 13
                } 32 ${ornament.stringHeight + 22}`}
                stroke={ornament.stroke}
                strokeWidth="1.5"
                strokeOpacity="0.7"
                fill="none"
              />
            </svg>
          </div>
        ))}
      </div>

      <div className="celebration-stars" aria-hidden="true">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className="twinkle-star"
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
          />
        ))}
      </div>

      <div className="container celebration-inner">
        <header
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-eyebrow">{celebrationContent.eyebrow}</span>
          <h2 id="celebration-heading" className="section-title">
            {celebrationContent.heading}
          </h2>
          <p className="section-subtitle">{celebrationContent.intro}</p>
        </header>

        <div
          ref={gridRef}
          className={`blessings-grid reveal ${gridVisible ? 'is-visible' : ''}`}
        >
          {celebrationContent.blessings.map((item) => (
            <article
              key={item.id}
              className={`blessing-card blessing-card--${item.accent}`}
            >
              <span className="blessing-num">{item.number}</span>
              <h3 className="blessing-title">{item.title}</h3>
              <p className="blessing-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
