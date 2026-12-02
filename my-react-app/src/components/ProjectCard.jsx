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
    border: '1px solid var(--border, #cfd9ee)',
    borderTop: isCompleted ? '4px solid #344cb7' : '4px solid #ffeb00',
    borderRadius: '10px',
    padding: '1.35rem',
    backgroundColor: isCompleted
      ? 'var(--surface, #ffffff)'
      : 'var(--apc-gold-tint, #fffde8)',
    color: 'var(--text, #000957)',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '0.9rem',
  };

  const titleStyle = {
    margin: 0,
    fontSize: '1.14rem',
    color: 'var(--apc-blue, #344cb7)',
  };

  const courseStyle = {
    fontSize: '0.78rem',
    fontWeight: 700,
    color: 'var(--text-muted, #4a5b87)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  };

  const summaryStyle = {
    margin: '0.45rem 0 0',
    fontSize: '0.92rem',
    color: 'var(--text, #000957)',
    lineHeight: 1.55,
  };

  const techTagStyle = {
    display: 'inline-block',
    padding: '0.24rem 0.65rem',
    borderRadius: '999px',
    fontSize: '0.77rem',
    fontWeight: 600,
    backgroundColor: 'var(--surface-alt, #e8eef9)',
    color: 'var(--text, #000957)',
    border: '1px solid var(--border, #cfd9ee)',
  };

  const buttonStyle = {
    alignSelf: 'flex-start',
    padding: '0.52rem 1rem',
    borderRadius: '7px',
    border: '1px solid #344cb7',
    backgroundColor: '#344cb7',
    color: '#ffffff',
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
          backgroundColor: '#577bc1',
          color: '#ffffff',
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
          backgroundColor: '#ffeb00',
          color: '#000957',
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
