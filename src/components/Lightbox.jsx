import { useEffect } from 'react';

export function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || 'Photograph preview'}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close photograph preview"
        >
          Close ✕
        </button>
        <img src={item.src} alt={item.alt} className="lightbox-img" />
        {item.caption && <p className="lightbox-caption">{item.caption}</p>}
      </div>
    </div>
  );
}
