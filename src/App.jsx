import './App.css'
import { useEffect , useState} from 'react' 
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Skill from './sections/Skills.jsx'
import About from './sections/Abouts.jsx'
import Education from './sections/Education.jsx'
import Contact from './sections/Contact.jsx'

function App() {
  const [theme , setTheme] = useState(() =>{
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
     return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="header">
        <nav className="nav">
       <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          onClick={() =>
            setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')
          }
        >
          {theme === 'light' ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          )}
        </button>
          <a className="logo" href="#home">Portfolio</a>
          <div className="nav-links">
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#education">Education</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>
      <main id="main-content">
        <section className="hero" id="home">
          <p className="eyebrow">Available for opportunities</p>
          <h1>Hi, I'm <span>Darade Pranjali</span></h1>
          <h2>Full-Stack Developer</h2>
          <p className="hero-description">
            I build fast, accessible and professional web applications
            using modern technologies.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              View My Work
            </a>
            <a className="button secondary" href="/resume.pdf" download>
              Download Resume
            </a>
            <a className="button secondary" href="#contact">
              Contact Me
            </a>
          </div>
        </section>
        <About />
        <Experience />
        <Skill />
        <Education />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
      <p>© {new Date().getFullYear()} Pranjali Darade. Built with React.</p>
      <a href="#home">Back to top</a>
    </footer>
    </div>
  )
}
export default App