import { useState } from 'react';
import { finalGreetingContent, schoolInfo } from '../data/siteContent';
import { useReveal } from '../hooks/useReveal';
import { SchoolLogo } from './SchoolLogo';

export function FinalGreeting() {
  const [ref, isVisible] = useReveal();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${schoolInfo.name}, ${schoolInfo.subtitle} — ${schoolInfo.tagline}`,
      text: finalGreetingContent.wishHeading,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share unsupported; fall back to clipboard
      }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      } catch {
        // Clipboard unavailable
      }
    }
  };

  return (
    <footer
      id="final-greeting"
      className="final-section"
      aria-labelledby="final-heading"
    >
      <div className="container">
        <div
          ref={ref}
          className={`final-keepsake reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <span className="final-eyebrow">{finalGreetingContent.eyebrow}</span>
          <p className="final-thankyou">{finalGreetingContent.thankYou}</p>

          <h2 id="final-heading" className="final-wish-heading">
            {finalGreetingContent.wishHeading}
          </h2>

          <div className="final-school-lockup">
            <SchoolLogo size="large" />
            <p className="final-school-name">{schoolInfo.name}</p>
            <span className="final-school-tag">{schoolInfo.location}</span>
          </div>

          <div className="final-actions">
            <button type="button" className="btn-white" onClick={handleShare}>
              <span>
                {copied
                  ? finalGreetingContent.copiedLabel
                  : finalGreetingContent.shareButtonLabel}
              </span>
            </button>
            <a
              href={schoolInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white"
            >
              <span>{finalGreetingContent.visitWebsiteLabel}</span>
            </a>
            <a href="#top" className="btn-outline-white">
              <span>{finalGreetingContent.backToTopLabel}</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>

          <p className="final-note">{finalGreetingContent.closingNote}</p>
        </div>
      </div>
    </footer>
  );
}
