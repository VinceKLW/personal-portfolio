const projects = [
  {
    name: 'CutOS',
    description: 'cursor for video editing',
    url: 'https://github.com/shamsharoon/CutOS',
    hover: 'ai-powered video editing made simple',
    logo: '/cutos_icon.svg'
  },
  {
    name: 'suture',
    description: 'crash-proof incident cleanup agent',
    url: 'https://github.com/VinceKLW/suture',
    hover: 'rotates leaked secrets and finishes the job even after crashes',
    logo: '/suture_logo.svg'
  },
]

function Projects() {
  const logoStyle = {
    width: '16px',
    height: '16px',
    borderRadius: '3px',
    marginRight: '6px',
    verticalAlign: 'middle',
    flexShrink: 0,
  }

  return (
    <section style={{ marginBottom: '0.5rem' }}>
      <h3>projects:</h3>
      <ul>
        {projects.map((project, index) => (
          <li key={index} onClick={project.url ? () => window.open(project.url, '_blank') : undefined} style={!project.url ? { cursor: 'default' } : undefined}>
            <div className="title" style={{ fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-start', flexWrap: 'wrap' }}>
              {project.logo && <img src={project.logo} alt={project.name} style={logoStyle} />}
              <span className="main">
                <span style={{ fontWeight: 400, color: '#fafafa' }}>{project.name}</span>
                <span style={{ color: '#71717a' }}> — {project.description}</span>
              </span>
              <span className="desc">{project.hover}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects
