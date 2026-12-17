import { messageContent } from '../data/siteContent';
import { useReveal } from '../hooks/useReveal';

export function ChristmasMessage() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="christmas-message"
      className="message-section"
      aria-labelledby="message-heading"
    >
      <div className="container">
        <article
          ref={ref}
          className={`message-card reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <header className="section-header" style={{ marginBottom: '1.5rem' }}>
            <span className="section-eyebrow">{messageContent.eyebrow}</span>
            <h2 id="message-heading" className="section-title">
              {messageContent.heading}
            </h2>
          </header>

          <div className="message-divider" aria-hidden="true">
            <span className="message-divider-line" />
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 17C12 12 6 12 5 17C9 18 12 20 16 17Z"
                fill="#14532D"
              />
              <path
                d="M16 17C20 12 26 12 27 17C23 18 20 20 16 17Z"
                fill="#14532D"
              />
              <circle cx="16" cy="18" r="2.6" fill="#B81D24" />
              <circle cx="13.5" cy="20.5" r="2.1" fill="#B81D24" />
              <circle cx="18.5" cy="20.5" r="2.1" fill="#B81D24" />
            </svg>
            <span className="message-divider-line" />
          </div>

          <p className="message-salutation">{messageContent.salutation}</p>

          <div className="message-body">
            {messageContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <footer className="message-signoff">
            <span className="message-signoff-note">{messageContent.signOff}</span>
            <span className="message-signature">{messageContent.signature}</span>
          </footer>
        </article>
      </div>
    </section>
  );
}
