import '../assets/css/About.css';

const aboutCopy = 'I build clean, responsive interfaces and care about the small details. I learn quickly, work well in a team, and ship pages people can actually use.';

function About() {
  return (
    <section id="about" className="wrap about-section">
      <p className="fill">{aboutCopy.split(/\s+/).map((word, index) => <span key={`${word}-${index}`}>{word} </span>)}</p>
      <div className="about">
        <div className="about-visual" data-reveal="left">
          <div className="about-photo-placeholder" aria-hidden="true" />
          <div className="badge"><div><b>7</b>months of<br />professional work</div></div>
        </div>
        <div data-reveal="right">
          <p>I'm a B.Tech graduate in Computer Science and Engineering. At VConnecTech Systems I built production websites with React. I build by prompting AI tools like Claude, ChatGPT, Gemini and Codex, then reviewing and testing what they produce.</p>
          <p>I'm looking for an AI-driven full stack developer role where I can keep growing and contribute to products with real users.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
