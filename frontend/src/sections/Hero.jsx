import '../assets/css/Hero.css';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-wrap">
        <div className="hero-info-card" data-reveal="left">
          <p className="hi">Hello! I'm Yogeswar Reddy Meda, an AI-driven full stack developer from Hyderabad who builds fast, responsive websites with React and AI tools.</p>
        </div>

        <h1 className="display hero-title" id="hero-title"><span>Developer</span></h1>

        <div className="portrait" role="img" aria-label="Portrait placeholder">
          <span>YR</span>
        </div>

        <div className="hero-stats-card" data-reveal="right">
          <div className="stat">
            <b data-count="2">2</b>
            <small>Live websites shipped</small>
          </div>
          <div className="stat">
            <b data-count="7">7</b>
            <small>Months as a software intern</small>
          </div>
          <div className="stat">
            <b data-count="4+">4+</b>
            <small>AI tools used daily</small>
          </div>
          <div className="stat">
            <b data-count="2024">2024</b>
            <small>B.Tech in CSE, Parul University</small>
          </div>
        </div>

        <div className="hero-cta" data-reveal="up">
          <a className="btn" href="#works">View projects</a>
          <a className="btn btn-alt" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
