const experiences = [
  {
    role: 'Software Engineer',
    company: 'Wealthsimple',
    date: 'W27',
    logo: '/wealthsimple.jpg',
    description: 'banking',
    url: 'https://www.wealthsimple.com/'
  },
  {
    role: 'Software Engineer',
    company: 'Shopify',
    date: 'S26 · F26',
    logo: '/shopify.png',
    description: 'pricing & agentic payments',
    url: 'https://www.shopify.com/'
  },
  {
    role: 'IT Architect',
    company: 'Fidelity Investments',
    date: 'S25',
    logo: '/fidelity.webp',
    description: 'design blueprints & developer portal',
    url: 'https://www.fidelity.ca/en/'
  },
  {
    role: 'Data Engineer',
    company: 'Fidelity Investments',
    date: 'W25',
    logo: '/fidelity.webp',
    description: 'developed data pipelines & python scripts',
    url: 'https://www.fidelity.ca/en/'
  },
]

function Experience() {
  const logoStyle = {
    width: '16px',
    height: '16px',
    borderRadius: '3px',
    marginRight: '6px',
    verticalAlign: 'middle',
    flexShrink: 0,
  }

  return (
    <section>
      <h3>work:</h3>
      <ul>
        {experiences.map((exp, index) => (
          <li key={index} onClick={() => exp.url && window.open(exp.url, '_blank')}>
            <div className="title" style={{ fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-start', flexWrap: 'wrap' }}>
              <img src={exp.logo} alt={exp.company} style={logoStyle} />
              <span className="main">
                {exp.role} <span style={{ color: '#71717a' }}>@</span>{' '}
                <span style={{ fontWeight: 400 }}>{exp.company}</span>
                <span style={{ color: '#71717a' }}> ({exp.date})</span>
              </span>
              <span className="desc">{exp.description}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Experience
