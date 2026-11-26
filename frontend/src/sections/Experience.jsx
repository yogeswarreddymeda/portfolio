import '../assets/css/Experience.css';

const experiences = [
  ['2026', 'VConnecTech Systems, Hyderabad', 'Software Intern, 6 March to 30 September 2026'],
  ['2024', 'Parul University, Vadodara', 'B.Tech in Computer Science and Engineering, 2020 to 2024'],
  ['Cert.', 'Front-End Web Development', 'HTML and CSS'],
  ['Cert.', 'Artificial Intelligence and Machine Learning', 'NLP, deep learning and ML'],
];

const techStack = ['HTML', 'CSS', 'React', 'Python', 'SQL', 'Git', 'VS Code'];

function Experience() {
  return (
    <section id="experience" className="dark"><div className="wrap">
      <h2 className="display" data-reveal="up">Experience</h2>
      <div className="tbl">
        {experiences.map(([date, place, detail], index) => (
          <div className="tr" data-award-row key={`${date}-${place}`}>
          <span className="tr-year">{date}</span>
            <span className="tr-name">{place}</span>
            <span className="tr-category">{detail}</span>
          </div>
        ))}
      </div>
      <div className="chips" aria-label="Tech stack">
        {techStack.map((tech) => <span data-reveal="up" key={tech}>{tech}</span>)}
      </div>
    </div></section>
  );
}

export default Experience;
