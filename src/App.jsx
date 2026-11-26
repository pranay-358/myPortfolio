import { useState } from 'react'
import profileImage from './my photo/me.jpeg'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  const skills = [
    { title: 'Languages', items: ['Java', 'Python (Basic)', 'SQL', 'JavaScript'] },
    { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
    { title: 'Backend', items: ['Node.js', 'Express.js', 'Flask'] },
    { title: 'Databases', items: ['MongoDB (Basic)', 'MySQL'] },
    { title: 'Generative AI', items: ['LangChain', 'LLMs', 'RAG', 'Groq API', 'LLM Integration'] },
    { title: 'Tools', items: ['VS Code', 'Cursor AI', 'Postman', 'MongoDB Compass', 'Git', 'GitHub'] },
  ]

  const projects = [
    {
      number: '01',
      title: 'AI-Powered Resume Screener',
      duration: 'June 2025 – July 2025',
      description: 'An AI-assisted application that evaluates resumes against job descriptions and turns mismatches into clear, actionable improvements.',
      stack: ['React.js', 'Flask', 'LangChain', 'LLM', 'Groq API'],
      features: ['ATS compatibility score', 'Resume–JD matching', 'Keyword analysis', 'Personalized suggestions'],
    },
    {
      number: '02',
      title: 'Imagify',
      duration: 'April 2025 – May 2025',
      description: 'A full-stack text-to-image platform with secure authentication, credit-based usage and a responsive MERN interface.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      features: ['Text-to-image generation', 'Clipdrop AI API', 'JWT authentication', 'Five free credits'],
    },
    {
      number: '03',
      title: 'Personal Portfolio',
      duration: 'May 2025',
      description: 'A responsive developer portfolio focused on polished motion, fast navigation and accessible content presentation.',
      stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'EmailJS'],
      features: ['Responsive layout', 'Smooth navigation', 'EmailJS contact form', 'Modern interactions'],
    },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Pranay Temburne home">
          <span>PT</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Available for opportunities</p>
              <h1>Pranay<br /><em>Temburne</em></h1>
              <p className="role">Computer Science Engineer <span>|</span> Software Developer</p>
              <p className="hero-intro">
                Building practical full-stack applications with React.js and Generative AI,
                backed by professional corporate training at Cognizant.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={() => setFormStatus('Resume PDF is not available yet. Add it to public/resume.pdf to enable the download.')}
                >
                  Download resume
                </button>
              </div>
              {formStatus && <p className="status-message" role="status">{formStatus}</p>}
            </div>
            <div className="portrait-wrap">
              <div className="portrait-ring">
                <img src={profileImage} alt="Pranay Temburne" />
              </div>
              <div className="floating-note note-one">
                <strong>React.js</strong>
                <span>Frontend</span>
              </div>
              <div className="floating-note note-two">
                <strong>Gen AI</strong>
                <span>LLM projects</span>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll</span><i>↓</i></a>
        </section>

        <section className="section about" id="about">
          <div className="section-heading">
            <p>01 / Profile</p>
            <h2>About me</h2>
          </div>
          <div className="about-grid">
            <div className="about-lead">
              <p>I’m a Computer Science Engineering graduate from Nagpur, focused on creating modern, reliable and useful digital products.</p>
            </div>
            <div className="about-copy">
              <p>I have practical exposure to React.js, full-stack development and Generative AI. My experience includes structured software development training in Cognizant’s multinational corporate environment, along with building projects using MERN, Flask and LLM technologies.</p>
              <p>I enjoy turning complex requirements into clean interfaces and maintainable solutions.</p>
              <div className="location"><span>⌖</span> Nagpur, Maharashtra, India</div>
            </div>
            <div className="education">
              <p className="mini-title">Education</p>
              <article>
                <span>2022 — 2026</span>
                <h3>B.Tech, Computer Science & Engineering</h3>
                <p>Priyadarshini College of Engineering · CGPA 7.95</p>
              </article>
              <article>
                <span>2021 — 2022</span>
                <h3>Higher Secondary Certificate</h3>
                <p>Saraswati Junior College · 84.67%</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-heading">
            <p>02 / Journey</p>
            <h2>Experience</h2>
          </div>
          <article className="experience-card primary-experience">
            <div className="company-mark" aria-label="Cognizant">c<span>:</span></div>
            <div className="experience-main">
              <div className="experience-top">
                <div>
                  <p className="role-label">Internship / Technical Training</p>
                  <h3>Cognizant</h3>
                </div>
                <span className="tech-pill">React.js</span>
              </div>
              <p className="experience-meta">Chennai, India · February 2026 – May 2026</p>
              <p>Joined through campus recruitment and participated in a structured software development internship and technical training program.</p>
              <ul className="milestone-list">
                <li>Cleared recruitment and selection stages</li>
                <li>Worked with React.js during training</li>
                <li>Cleared internship assessments and interviews</li>
                <li>Cleared subsequent FTE evaluation stages</li>
              </ul>
              <p className="notice">Internship/training experience; full-time onboarding remained pending.</p>
            </div>
          </article>

          <article className="experience-card secondary-experience">
            <div className="android-mark">A</div>
            <div className="experience-main">
              <div className="experience-top">
                <div>
                  <p className="role-label">Virtual Internship</p>
                  <h3>Android Developer</h3>
                </div>
                <span className="date-pill">Jan – Mar 2024</span>
              </div>
              <p>AICTE · EduSkills · Google for Developers</p>
              <p>Completed a 10-week virtual internship focused on Android application development fundamentals.</p>
            </div>
          </article>
        </section>

        <section className="section skills" id="skills">
          <div className="section-heading">
            <p>03 / Toolkit</p>
            <h2>Skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.title}>
                <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{skill.title}</h3>
                <div className="tag-list">
                  {skill.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-heading heading-row">
            <div>
              <p>04 / Selected work</p>
              <h2>Projects</h2>
            </div>
            <span className="project-count">3 projects</span>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-art">
                  <span>{project.number}</span>
                  <div className="project-window">
                    <div className="window-bar"><i /><i /><i /></div>
                    <div className="window-content">
                      <b>{project.title}</b>
                      <div className="window-lines"><span /><span /><span /></div>
                    </div>
                  </div>
                </div>
                <div className="project-body">
                  <p className="project-duration">{project.duration}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul>
                    {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <div className="tech-list">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-links">
                      <span className="unavailable-link">GitHub link not provided</span>
                      <span className="unavailable-link">Live demo not provided</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section recognition" id="achievements">
          <div className="section-heading">
            <p>05 / Recognition</p>
            <h2>Achievements</h2>
          </div>
          <div className="achievement-grid">
            <article className="achievement-card featured-achievement">
              <span className="achievement-icon">2</span>
              <p>College Hackathon</p>
              <h3>Secured 2nd Rank</h3>
            </article>
            <article className="achievement-card">
              <span className="achievement-icon">7+</span>
              <p>Hackathon Experience</p>
              <h3>Participations</h3>
            </article>
            <article className="achievement-card">
              <span className="achievement-icon">160+</span>
              <p>LeetCode</p>
              <h3>Problems Solved</h3>
            </article>
            <article className="achievement-card">
              <span className="achievement-icon">50+</span>
              <p>GeeksforGeeks</p>
              <h3>Problems Solved</h3>
            </article>
          </div>
        </section>

        <section className="section certifications" id="certifications">
          <div className="section-heading">
            <p>06 / Credentials</p>
            <h2>Certifications</h2>
          </div>
          <div className="cert-grid">
            {[
              ['Java', 'Scaler Academy'],
              ['Java', 'HackerRank'],
              ['Python', 'Great Learning'],
              ['160 Challenge', 'GeeksforGeeks'],
            ].map(([title, issuer]) => (
              <article className="cert-card" key={`${title}-${issuer}`}>
                <span className="cert-mark">◆</span>
                <div>
                  <h3>{title}</h3>
                  <p>{issuer}</p>
                </div>
                <span className="cert-link" aria-label="Certificate link unavailable">—</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-grid">
            <div>
              <p className="eyebrow"><span /> Let’s build something</p>
              <h2>Start a<br /><em>conversation.</em></h2>
              <div className="contact-details">
                <a href="mailto:pranaytemburne73@gmail.com">
                  <span>Email</span>
                  <strong>pranaytemburne73@gmail.com</strong>
                </a>
                <a href="tel:+918308925374">
                  <span>Phone</span>
                  <strong>+91 83089 25374</strong>
                </a>
              </div>
              <div className="social-links">
                <span className="unavailable-social">LinkedIn profile not provided</span>
                <span className="unavailable-social">GitHub profile not provided</span>
              </div>
            </div>
            <form
              className="contact-form"
              onSubmit={(event) => {
                event.preventDefault()
                const data = new FormData(event.currentTarget)
                const name = data.get('name')
                const email = data.get('email')
                const message = data.get('message')
                const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
                window.location.href = `mailto:pranaytemburne73@gmail.com?subject=${subject}&body=${body}`
                setFormStatus('Your email app will open with the prepared message.')
              }}
            >
              <label>
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" placeholder="you@example.com" required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" placeholder="Tell me about your project..." required />
              </label>
              <button className="button button-primary" type="submit">Send message <span>↗</span></button>
              {formStatus && <p className="status-message" role="status">{formStatus}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home"><span>PT</span></a>
        <p>© 2026 Pranay Temburne</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
