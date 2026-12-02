import { useEffect } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ isOpen, onClose, projectTitle, children }) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalRoot = document.getElementById('modal-root') || document.body;

  const backdropStyle = {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 20, 46, 0.75)',
    backdropFilter: 'blur(3px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '1rem',
    zIndex: 1000,
  };

  const dialogStyle = {
    backgroundColor: '#ffffff',
    color: '#142238',
    width: '100%',
    maxWidth: '460px',
    borderRadius: '12px',
    borderTop: '5px solid #f2a900',
    boxShadow: '0 20px 45px rgba(0, 20, 46, 0.35)',
    overflow: 'hidden',
  };

  const headerStyle = {
    backgroundColor: '#003366',
    color: '#ffffff',
    padding: '1rem 1.35rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
  };

  const closeButtonStyle = {
    backgroundColor: '#f2a900',
    color: '#002244',
    border: 'none',
    borderRadius: '6px',
    padding: '0.45rem 0.9rem',
    fontWeight: 700,
    cursor: 'pointer',
  };

  return createPortal(
    <div
      style={backdropStyle}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div style={dialogStyle} role="dialog" aria-modal="true">
        <div style={headerStyle}>
          <h2 style={{ margin: 0, fontSize: '1.15rem', color: '#f2a900' }}>
            {projectTitle}
          </h2>
          <button type="button" style={closeButtonStyle} onClick={onClose}>
            Close
          </button>
        </div>

        <div style={{ padding: '1.35rem', lineHeight: 1.6 }}>
          {children || (
            <p style={{ margin: 0 }}>
              Built during my 2nd Year at Asia Pacific College. Ready for live
              demonstration and code review.
            </p>
          )}
        </div>
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;
