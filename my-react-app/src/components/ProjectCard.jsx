const ProjectCard = ({
  title,
  course,
  techStack = [],
  isCompleted,
  onSelect,
}) => {
  const cardStyle = {
    border: isCompleted ? '1px solid #cdd9ea' : '1px solid #f2a900',
    borderTop: isCompleted ? '4px solid #003366' : '4px solid #f2a900',
    borderRadius: '10px',
    padding: '1.35rem',
    backgroundColor: isCompleted ? 'var(--surface, #ffffff)' : '#fffaf0',
    color: isCompleted ? 'var(--text, #142238)' : '#142238',
    boxShadow: '0 6px 18px rgba(0, 34, 68, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '0.85rem',
  };

  const titleStyle = {
    margin: 0,
    fontSize: '1.15rem',
    color: isCompleted ? 'var(--apc-blue, #003366)' : '#002244',
  };

  const courseStyle = {
    fontSize: '0.82rem',
    fontWeight: 600,
    color: '#4b5d78',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  };

  const techTagStyle = {
    display: 'inline-block',
    padding: '0.22rem 0.6rem',
    borderRadius: '999px',
    fontSize: '0.78rem',
    fontWeight: 600,
    backgroundColor: '#eaf0f8',
    color: '#003366',
    border: '1px solid #cdd9ea',
  };

  const buttonStyle = {
    alignSelf: 'flex-start',
    padding: '0.55rem 1rem',
    borderRadius: '6px',
    border: '1px solid #003366',
    backgroundColor: '#003366',
    color: '#f2a900',
    fontWeight: 700,
    fontSize: '0.88rem',
    cursor: 'pointer',
  };

  let statusBadge;
  if (isCompleted) {
    statusBadge = (
      <span
        style={{
          display: 'inline-block',
          padding: '0.25rem 0.65rem',
          borderRadius: '999px',
          fontSize: '0.78rem',
          fontWeight: 700,
          backgroundColor: '#003366',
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
          padding: '0.25rem 0.65rem',
          borderRadius: '999px',
          fontSize: '0.78rem',
          fontWeight: 700,
          backgroundColor: '#f2a900',
          color: '#002244',
        }}
      >
        Ongoing APC Project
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
            marginBottom: '0.6rem',
            flexWrap: 'wrap',
          }}
        >
          <span style={courseStyle}>{course}</span>
          {statusBadge}
        </div>

        <h3 style={titleStyle}>{title}</h3>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {techStack.map((tech) => (
          <span key={tech} style={techTagStyle}>
            {tech}
          </span>
        ))}
      </div>

      <button type="button" style={buttonStyle} onClick={() => onSelect(title)}>
        View Details
      </button>
    </article>
  );
};

export default ProjectCard;
