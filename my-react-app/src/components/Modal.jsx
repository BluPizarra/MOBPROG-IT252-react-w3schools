import { useEffect } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ isOpen, onClose, project, projectTitle }) => {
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
  const resolvedTitle = project?.title || projectTitle || 'Project Details';

  const backdropStyle = {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(9, 19, 34, 0.72)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '1rem',
    zIndex: 1000,
  };

  const dialogStyle = {
    backgroundColor: 'var(--surface, #ffffff)',
    color: 'var(--text, #16243b)',
    width: '100%',
    maxWidth: '500px',
    borderRadius: '12px',
    borderTop: '4px solid #d49a2a',
    border: '1px solid var(--border, #d9e2ef)',
    boxShadow: '0 20px 45px rgba(9, 19, 34, 0.35)',
    overflow: 'hidden',
  };

  const headerStyle = {
    backgroundColor: '#102a4c',
    color: '#ffffff',
    padding: '1rem 1.35rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    borderBottom: '2px solid #d49a2a',
  };

  const closeButtonStyle = {
    backgroundColor: '#eab64d',
    color: '#0b1e38',
    border: 'none',
    borderRadius: '7px',
    padding: '0.4rem 0.85rem',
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
          <h2 style={{ margin: 0, fontSize: '1.12rem', color: '#f2c977' }}>
            {resolvedTitle}
          </h2>
          <button type="button" style={closeButtonStyle} onClick={onClose}>
            Close
          </button>
        </div>

        <div style={{ padding: '1.35rem', lineHeight: 1.6 }}>
          {project ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    padding: '0.2rem 0.65rem',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    backgroundColor: 'var(--surface-alt, #edf2f8)',
                    color: 'var(--apc-blue, #102a4c)',
                  }}
                >
                  {project.course}
                </span>
                <span
                  style={{
                    padding: '0.2rem 0.65rem',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    backgroundColor: project.isCompleted ? '#1b4375' : '#eab64d',
                    color: project.isCompleted ? '#f5f7fb' : '#0b1e38',
                  }}
                >
                  {project.isCompleted ? 'Completed' : 'Active Lab'}
                </span>
              </div>

              <p style={{ margin: 0 }}>{project.summary}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {project.techStack?.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      padding: '0.22rem 0.6rem',
                      borderRadius: '999px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      backgroundColor: 'var(--surface-alt, #edf2f8)',
                      color: 'var(--apc-blue, #102a4c)',
                      border: '1px solid var(--border, #d9e2ef)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '0.35rem' }}>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      backgroundColor: '#102a4c',
                      color: '#f2c977',
                      padding: '0.55rem 1rem',
                      borderRadius: '8px',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                    }}
                  >
                    View GitHub Repo
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      backgroundColor: '#eab64d',
                      color: '#0b1e38',
                      padding: '0.55rem 1rem',
                      borderRadius: '8px',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                    }}
                  >
                    Open Live Demo
                  </a>
                )}
              </div>
            </div>
          ) : (
            <p style={{ margin: 0 }}>
              Built at Asia Pacific College. Ready for live demonstration and
              code review.
            </p>
          )}
        </div>
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;
