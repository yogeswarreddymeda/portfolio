import '../assets/css/Works.css';

const projects = [
  {
    title: 'ZMD website', name: 'ZMD', tone: 't1',
    description: 'Site for a maker of cameras, compact edge systems, AI servers and custom IoT hardware for OEMs.',
    tags: ['Frontend', 'Live site'], href: 'https://zmd.tech/',
  },
  {
    title: 'VConnecTech Systems website', name: 'VCTS', tone: 't2',
    description: 'Company website for VConnecTech Systems, built during my internship.',
    tags: ['Frontend', 'Live site'], href: 'https://www.vconnectechsystems.com/',
  },
  {
    title: 'Virtual Personal Assistant, 2023', name: 'Virtual Assistant', tone: 't3',
    description: 'Assistant controlled by voice, text and hand gestures, with task scheduling and charts of predictions.',
    tags: ['Python', 'NLP', 'Deep learning', 'JavaScript'],
  },
  {
    title: 'Railway Fire Extinguisher Service, 2024', name: 'Railway Fire Safety', tone: 't4',
    description: 'Front end for a monitoring system with login, dashboard, services and reports, plus real-time alerts.',
    tags: ['HTML', 'CSS'],
  },
];

function Works() {
  return (
    <section id="works" className="works-section">
      <div className="works-pin">
        <div className="works-stage">
          <h2 className="display works-title" aria-label="Works">Works</h2>
          {projects.map((project, index) => {
            const cardClass = `card project-card project-card-${index + 1}`;
            const content = <>
              <div className="card-head">
                <h3>{project.title}</h3>
                <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className={`thumb ${project.tone}`} role="img" aria-label={project.name}>{project.name}</div>
              <div className="card-body">
                <p>{project.description}</p>
                {project.href && <p className="go">Visit {project.title === 'ZMD website' ? 'zmd.tech' : 'vconnectechsystems.com'}</p>}
              </div>
            </>;

            return project.href
              ? <a className={cardClass} href={project.href} target="_blank" rel="noreferrer" key={project.title}>{content}</a>
              : <article className={cardClass} key={project.title}>{content}</article>;
          })}
        </div>
      </div>
    </section>
  );
}

export default Works;
