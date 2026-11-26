import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './assets/css/App.css';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Experience from './sections/Experience.jsx';
import Hero from './sections/Hero.jsx';
import Skills from './sections/Skills.jsx';
import Works from './sections/Works.jsx';

function App() {
  useEffect(() => {
    const counters = document.querySelectorAll('[data-count]');
    const typingWords = document.querySelectorAll('[data-typing]');
    const restoreFallbacks = () => {
      counters.forEach((element) => { element.textContent = element.dataset.count; });
      typingWords.forEach((element) => { element.textContent = element.dataset.typing; });
      document.body.classList.remove('opening-active');
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    document.body.classList.add('opening-active');
    let ctx;
    let refreshTimer;

    try {
      ctx = gsap.context(() => {
        gsap.fromTo('.hero', { clipPath: 'ellipse(0% 0% at 50% 100%)' }, {
          clipPath: 'ellipse(160% 160% at 50% 100%)',
          duration: 0.75,
          ease: 'power3.inOut',
          onComplete: () => {
            document.body.classList.remove('opening-active');
            gsap.set('.hero', { clearProps: 'clipPath' });
          },
        });

        gsap.fromTo('.site-header', { opacity: 0 }, {
          opacity: 1,
          duration: 0.3,
          delay: 0.45,
          ease: 'power1.out',
        });

        gsap.fromTo('.hero-title span', { yPercent: 110 }, {
          yPercent: 0,
          duration: 1.1,
          ease: 'power4.out',
        });

        const heroScroll = gsap.timeline({
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
        heroScroll
          .to('.hero-title', { yPercent: -110, scale: 1.08, transformOrigin: 'center center', ease: 'none' }, 0)
          .to('.hero-info-card', { x: -70, opacity: 0.25, ease: 'none' }, 0)
          .to('.hero .portrait', { yPercent: -22, scale: 1.04, ease: 'none' }, 0)
          .to('.hero-stats-card', { y: -45, ease: 'none' }, 0);

        const fill = document.querySelector('.fill');
        if (fill) {
          gsap.fromTo(fill.querySelectorAll('span'), { color: '#b8b8b8' }, {
            color: '#000000',
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: { trigger: fill, start: 'top 85%', end: 'bottom 55%', scrub: true },
          });
        }

        const serviceRows = gsap.utils.toArray('.service-row');
        const activateService = (row) => {
          serviceRows.forEach((service) => service.classList.toggle('scroll-active', service === row));
        };
        serviceRows.forEach((row) => {
          ScrollTrigger.create({
            trigger: row,
            start: 'top 62%',
            end: 'bottom 38%',
            onEnter: () => activateService(row),
            onEnterBack: () => activateService(row),
            onLeave: () => row.classList.remove('scroll-active'),
            onLeaveBack: () => row.classList.remove('scroll-active'),
          });
        });

        const projectCards = gsap.utils.toArray('.project-card');
        const worksTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.works-section',
            start: 'top top',
            end: () => `+=${window.innerHeight * (window.innerWidth < 760 ? 3 : 4)}`,
            pin: '.works-pin',
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        worksTimeline.fromTo('.works-title', { x: () => window.innerWidth * 0.25 }, {
          x: () => window.innerWidth * -0.25,
          duration: 4,
          ease: 'none',
        }, 0);

        projectCards.forEach((card, index) => {
          const start = index * 0.9;
          worksTimeline.fromTo(card, {
            y: () => window.innerHeight * 0.75,
          }, {
            y: 0,
            duration: 0.72,
            ease: 'none',
          }, start);

          worksTimeline.to(card, {
            y: () => -window.innerHeight * 1.1,
            duration: 0.72,
            ease: 'none',
          }, start + 0.72);
        });

        gsap.utils.toArray('[data-award-row]').forEach((row, index) => {
          gsap.fromTo(row, { x: index % 2 === 0 ? -48 : 48, y: 34, opacity: 0 }, {
            x: 0,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 90%', end: 'center 60%', scrub: true, refreshPriority: -index },
          });
        });

        gsap.utils.toArray('[data-reveal="up"]').forEach((element) => {
          gsap.fromTo(element, { y: 90, opacity: 0.2 }, {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top 95%', end: 'center 60%', scrub: true },
          });
        });

        gsap.utils.toArray('[data-reveal="left"]').forEach((element) => {
          gsap.fromTo(element, { x: -100, opacity: 0.2 }, {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top 95%', end: 'center 60%', scrub: true },
          });
        });

        gsap.utils.toArray('[data-reveal="right"]').forEach((element) => {
          gsap.fromTo(element, { x: 100, opacity: 0.2 }, {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top 95%', end: 'center 60%', scrub: true },
          });
        });

        gsap.fromTo('.badge', { y: 90, rotate: -9 }, {
          y: -70,
          rotate: 8,
          ease: 'none',
          scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true },
        });

        typingWords.forEach((element) => {
          const word = element.dataset.typing;
          const progress = { chars: 0 };
          gsap.fromTo(progress, { chars: 0 }, {
            chars: word.length,
            ease: 'none',
            onUpdate: () => { element.textContent = word.slice(0, Math.round(progress.chars)); },
            scrollTrigger: { trigger: '.contact-section', start: 'top 82%', end: 'top 42%', scrub: true },
          });
        });

        gsap.fromTo('.foot-name', { yPercent: 45 }, {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true },
        });

        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
      });
    } catch (error) {
      ctx?.revert();
      restoreFallbacks();
      console.error('Portfolio motion setup failed; showing the static page.', error);
      return undefined;
    }

    return () => {
      ctx.revert();
      window.clearTimeout(refreshTimer);
      document.body.classList.remove('opening-active');
      counters.forEach((element) => { element.textContent = element.dataset.count; });
      typingWords.forEach((element) => { element.textContent = element.dataset.typing; });
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="logo" href="#top">YRM</a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#works">Works</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn header-btn" href="mailto:yogeswarreddymeda1808@gmail.com?subject=Resume%20request">Download CV</a>
      </header>

      <main id="top">
        <Hero />
        <About />
        <Skills />
        <Works />
        <Experience />
        <Contact />
      </main>

      <footer className="dark">
        <div className="wrap links">
          <nav aria-label="Quick links">
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#works">Works</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <span>© 2026 Yogeswar Reddy Meda</span>
        </div>
        <p className="foot-name" aria-hidden="true">Yogeswar Reddy</p>
      </footer>
    </>
  );
}

export default App;
