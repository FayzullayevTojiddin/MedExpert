import { useEffect } from 'react';

export default function Modal({ active, onClose, children, className = '' }) {
  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  return (
    <div className={`med-modal-overlay ${active ? 'active' : ''} ${className}`} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="med-modal" style={{ position: 'relative' }}>
        <button className="med-modal-close" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}
