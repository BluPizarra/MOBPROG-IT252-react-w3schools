const ProjectCard = ({
  id,
  title,
  course,
  summary,
  techStack = [],
  isCompleted,
  repoUrl,
  liveUrl,
  onSelect,
}) => {
  const cardStyle = {
    border: '1px solid var(--border, #d9e2ef)',
    borderTop: isCompleted
      ? '4px solid var(--apc-blue-mid, #1b4375)'
      : '4px solid var(--apc-gold, #d49a2a)',
    borderRadius: '12px',
    padding: '1.35rem',
    backgroundColor: isCompleted
      ? 'var(--surface, #ffffff)'
      : 'var(--apc-gold-tint, #fdf6e7)',
    color: 'var(--text, #16243b)',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '0.9rem',
  };

  const titleStyle = {
    margin: 0,
    fontSize: '1.14rem',
    color: 'var(--apc-blue, #102a4c)',
  };

  const courseStyle = {
    fontSize: '0.78rem',
    fontWeight: 700,
    color: 'var(--text-muted, #526580)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  };

  const summaryStyle = {
    margin: '0.45rem 0 0',
    fontSize: '0.92rem',
    color: 'var(--text, #16243b)',
    lineHeight: 1.55,
  };

  const techTagStyle = {
    display: 'inline-block',
    padding: '0.24rem 0.65rem',
    borderRadius: '999px',
    fontSize: '0.77rem',
    fontWeight: 600,
    backgroundColor: 'var(--surface-alt, #edf2f8)',
    color: 'var(--apc-blue, #102a4c)',
    border: '1px solid var(--border, #d9e2ef)',
  };

  const buttonStyle = {
    alignSelf: 'flex-start',
    padding: '0.52rem 1rem',
    borderRadius: '8px',
    border: '1px solid #1b4375',
    backgroundColor: '#102a4c',
    color: '#f2c977',
    fontWeight: 700,
    fontSize: '0.86rem',
    cursor: 'pointer',
  };

  let statusBadge;
  if (isCompleted) {
    statusBadge = (
      <span
        style={{
          display: 'inline-block',
          padding: '0.22rem 0.65rem',
          borderRadius: '999px',
          fontSize: '0.76rem',
          fontWeight: 700,
          backgroundColor: '#1b4375',
          color: '#f5f7fb',
        }}
      >
        Completed
      </span>
    );
  } else {
    statusBadge = (
      <span
        style={{
          display: 'inline-block',
          padding: '0.22rem 0.65rem',
          borderRadius: '999px',
          fontSize: '0.76rem',
          fontWeight: 700,
          backgroundColor: '#eab64d',
          color: '#0b1e38',
        }}
      >
        Active Lab
      </span>
    );
  }

  return (
    <article style={cardStyle}>
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.55rem',
            flexWrap: 'wrap',
          }}
        >
          <span style={courseStyle}>{course}</span>
          {statusBadge}
        </div>

        <h3 style={titleStyle}>{title}</h3>
        {summary && <p style={summaryStyle}>{summary}</p>}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {techStack.map((tech) => (
          <span key={tech} style={techTagStyle}>
            {tech}
          </span>
        ))}
      </div>

      <button
        type="button"
        style={buttonStyle}
        onClick={() =>
          onSelect({
            id,
            title,
            course,
            summary,
            techStack,
            isCompleted,
            repoUrl,
            liveUrl,
          })
        }
      >
        View Details
      </button>
    </article>
  );
};

export default ProjectCard;
