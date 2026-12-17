import { useState } from 'react';

export function PhotoSlot({
  src,
  alt,
  label,
  expectedPath,
  aspectRatio = '4 / 3',
  caption,
  priority = false,
  variant = 'light',
  onOpen,
}) {
  const [status, setStatus] = useState('loading');

  const isLoaded = status === 'loaded';
  const showPlaceholder = status !== 'loaded';

  const handleOpen = () => {
    if (isLoaded && onOpen) {
      onOpen({ src, alt, caption: caption || label });
    }
  };

  const handleKeyDown = (event) => {
    if (isLoaded && onOpen && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      className={`photo-slot ${isLoaded ? 'photo-slot--loaded' : ''}`}
      onClick={isLoaded ? handleOpen : undefined}
      onKeyDown={isLoaded ? handleKeyDown : undefined}
      role={isLoaded && onOpen ? 'button' : undefined}
      tabIndex={isLoaded && onOpen ? 0 : undefined}
      aria-label={isLoaded && onOpen ? `View ${label} larger` : undefined}
    >
      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className="photo-slot-img"
          style={showPlaceholder ? { position: 'absolute', inset: 0, pointerEvents: 'none' } : undefined}
        />
      )}

      {showPlaceholder && (
        <div
          className={`photo-slot-placeholder ${
            variant === 'dark' ? 'photo-slot-placeholder--dark' : ''
          }`}
          style={{ aspectRatio }}
        >
          <svg
            className="photo-slot-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="8.5" cy="9.5" r="1.5" />
            <path d="M21 16l-5-4.5-4.5 4-3-2.5L3 17.5" />
          </svg>
          <span className="photo-slot-label">{label}</span>
          <span className="photo-slot-path">{expectedPath}</span>
        </div>
      )}
    </div>
  );
}
