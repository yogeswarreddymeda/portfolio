import { useState } from 'react';
import '../assets/css/Skills.css';

const services = [
  { title: 'Frontend development', description: 'Responsive pages and component-based UIs with HTML, CSS and React.' },
  { title: 'AI-assisted development', description: 'Pages and interfaces built by prompting AI tools like Claude, ChatGPT, Gemini and Codex, then refined and tested by me.' },
  { title: 'Python & AI/ML', description: 'Python for backend logic, NLP and deep learning, used in a voice and gesture assistant.' },
  { title: 'Tools & workflow', description: 'VS Code, Git, GitHub and GitLab, and debugging in the browser.' },
];

function Skills() {
  const [openService, setOpenService] = useState(null);

  return (
    <div className="dark skills-section">
      <div className="services-marquee" aria-hidden="true">
        <div className="services-track">
          <span className="services-outline">Skills</span><i>—</i><span>Skills</span><i>—</i>
          <span className="services-outline">Skills</span><i>—</i><span>Skills</span><i>—</i>
          <span className="services-outline">Skills</span><i>—</i><span>Skills</span><i>—</i>
          <span className="services-outline">Skills</span><i>—</i><span>Skills</span><i>—</i>
        </div>
      </div>
      <section id="skills" aria-label="Skills"><div className="wrap">
        <div className="rows">
          {services.map(({ title, description }, index) => (
            <button
              className={`row service-row${openService === index ? ' open' : ''}`}
              key={title}
              type="button"
              aria-expanded={openService === index}
              onClick={() => setOpenService(openService === index ? null : index)}
            >
              <span className="service-row-heading">
                <span className="service-number" />
                <span className="row-title">{title}</span>
                <span className="service-plus" aria-hidden="true" />
              </span>
              <span className="row-description">{description}</span>
            </button>
          ))}
        </div>
      </div></section>
    </div>
  );
}

export default Skills;
