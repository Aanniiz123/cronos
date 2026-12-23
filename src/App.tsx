import type { FormEvent } from 'react'
import './App.css'

const contactEmail = 'anishpudasaini25@gmail.com'

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function TrafficIllustration() {
  return (
    <div className="traffic-visual">
      <div className="visual-topline">
        <span className="live-indicator" />
        <span>MODEL VIEW / 01</span>
        <span className="visual-coordinate">27°42&apos;N 85°19&apos;E</span>
      </div>
      <svg
        aria-labelledby="traffic-illustration-title"
        className="intersection"
        role="img"
        viewBox="0 0 480 340"
      >
        <title id="traffic-illustration-title">
          Concept illustration of a modeled city intersection
        </title>
        <defs>
          <pattern
            height="28"
            id="map-grid"
            patternUnits="userSpaceOnUse"
            width="28"
          >
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#415A77" strokeOpacity=".45" strokeWidth="1" />
          </pattern>
        </defs>
        <rect fill="url(#map-grid)" height="340" width="480" />
        <path
          d="M0 117h480M0 223h480M185 0v340M295 0v340"
          fill="none"
          stroke="#1B263B"
          strokeWidth="108"
        />
        <path
          d="M0 117h480M0 223h480M185 0v340M295 0v340"
          fill="none"
          stroke="#415A77"
          strokeWidth="2"
        />
        <path
          d="M0 170h480M240 0v340"
          fill="none"
          stroke="#FFFFFF"
          strokeDasharray="8 10"
          strokeOpacity=".45"
          strokeWidth="2"
        />
        <path
          d="M164 126h-12m0 0 7-7m-7 7 7 7m164 88h12m0 0-7-7m7 7-7 7m-139-43v-12m0 0-7 7m7-7 7 7m86 98v12m0 0-7-7m7 7 7-7"
          fill="none"
          stroke="#415A77"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <g fill="#415A77">
          <rect height="4" rx="2" width="28" x="147" y="101" />
          <rect height="4" rx="2" width="28" x="305" y="101" />
          <rect height="4" rx="2" width="28" x="147" y="235" />
          <rect height="4" rx="2" width="28" x="305" y="235" />
          <rect height="28" rx="2" width="4" x="164" y="70" />
          <rect height="28" rx="2" width="4" x="312" y="70" />
          <rect height="28" rx="2" width="4" x="164" y="242" />
          <rect height="28" rx="2" width="4" x="312" y="242" />
        </g>
        <g>
          <rect fill="#415A77" height="18" rx="5" width="30" x="84" y="129" />
          <rect fill="#FFFFFF" height="18" rx="5" width="30" x="333" y="194" />
          <rect fill="#415A77" height="30" rx="5" width="18" x="272" y="53" />
          <rect fill="#FFFFFF" height="30" rx="5" width="18" x="189" y="260" />
        </g>
        <circle cx="240" cy="170" fill="#415A77" fillOpacity=".22" r="43" />
        <circle
          cx="240"
          cy="170"
          fill="none"
          r="43"
          stroke="#FFFFFF"
          strokeDasharray="3 6"
          strokeWidth="1.5"
        />
        <circle cx="240" cy="170" fill="#FFFFFF" r="4" />
      </svg>
      <div className="visual-caption">
        <span>TRAFFIC SYSTEMS / NEPAL</span>
        <span>CONCEPT MODEL</span>
      </div>
    </div>
  )
}

function App() {
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const subject = `Website enquiry from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const query = new URLSearchParams({ subject, body })

    window.location.href = `mailto:${contactEmail}?${query.toString()}`
  }

  return (
    <>
      <header className="site-header">
        <a aria-label="Cronos home" className="wordmark" href="#home">
          <span aria-hidden="true" className="wordmark-mark">
            C
          </span>
          <span>cronos</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#about">About</a>
          <a href="#project">Our focus</a>
          <a href="#approach">Approach</a>
        </nav>
        <a className="header-contact" href="#contact">
          Get in touch <ArrowIcon />
        </a>
      </header>

      <main id="home">
        <section aria-labelledby="hero-title" className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Technology for real-world challenges
            </p>
            <h1 id="hero-title">
              Better ideas
              <br />
              start with
              <br />
              <span>a better model.</span>
            </h1>
            <p className="hero-description">
              Cronos is an IT company exploring practical solutions to real
              problems. Right now, we&apos;re focused on traffic management in
              Nepal through simulation and modeling.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#project">
                Explore our focus <ArrowIcon />
              </a>
              <a className="text-link" href="#about">
                Get to know Cronos
              </a>
            </div>
            <div className="hero-note">
              <span className="note-marker" />
              <span>Small team. Real problems. Thoughtful technology.</span>
            </div>
          </div>
          <div className="hero-art">
            <TrafficIllustration />
            <div className="art-index" aria-hidden="true">
              <span>01</span>
              <span className="art-index-rule" />
              <span>03</span>
            </div>
          </div>
        </section>

        <section aria-label="Company focus" className="focus-strip">
          <div className="focus-strip-inner">
            <span className="focus-label">CURRENT FOCUS</span>
            <span className="focus-name">Traffic management in Nepal</span>
            <span className="focus-description">
              Exploring complex systems with simulation and models.
            </span>
            <a aria-label="Learn about our traffic management project" href="#project">
              <ArrowIcon />
            </a>
          </div>
        </section>

        <section aria-labelledby="about-title" className="about-section section-shell" id="about">
          <div className="section-heading">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              A little about us
            </p>
            <h2 id="about-title">
              Technology should
              <br />
              <span>make a difference.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              We believe good technology starts by understanding the problem.
              Cronos is building toward a future where careful engineering can
              help people make better decisions about the challenges around
              them.
            </p>
            <a className="text-link" href="#contact">
              Start a conversation <ArrowIcon />
            </a>
          </div>
        </section>

        <section aria-labelledby="project-title" className="project-section" id="project">
          <div className="project-inner section-shell">
            <div className="project-intro">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                Where we&apos;re starting
              </p>
              <h2 id="project-title">
                Untangling
                <br />
                <span>the flow of a city.</span>
              </h2>
              <p className="project-description">
                Traffic affects everyday life. We&apos;re looking at how
                simulation and modeling can help us understand traffic
                management challenges in Nepal and explore possible approaches.
              </p>
              <span className="project-location">
                <span aria-hidden="true" className="location-dot" />
                NEPAL / TRAFFIC MANAGEMENT
              </span>
            </div>

            <div className="project-details">
              <p className="project-detail-label">THE IDEA</p>
              <h3>See the system before changing it.</h3>
              <p>
                A simulation can represent how parts of a traffic system
                interact. Models give us a way to examine scenarios, ask
                better questions, and learn before real-world changes are made.
              </p>
              <div aria-hidden="true" className="project-detail-rule" />
              <p className="project-detail-footnote">
                An early exploration, built around a real-world challenge.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="approach-title" className="approach-section section-shell" id="approach">
          <div className="approach-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" />
                A practical starting point
              </p>
              <h2 id="approach-title">
                Understand first.
                <br />
                <span>Model with care.</span>
              </h2>
            </div>
            <p className="approach-intro">
              Every problem is different. We take a considered, step-by-step
              approach to exploring the ones we choose to work on.
            </p>
          </div>
          <div className="approach-steps">
            <article className="approach-card">
              <span className="step-number">01</span>
              <h3>Understand the context</h3>
              <p>Start with the people, conditions, and details behind the problem.</p>
            </article>
            <article className="approach-card">
              <span className="step-number">02</span>
              <h3>Build a useful model</h3>
              <p>Represent the system clearly enough to explore how it behaves.</p>
            </article>
            <article className="approach-card">
              <span className="step-number">03</span>
              <h3>Explore possibilities</h3>
              <p>Use simulation to compare scenarios and inform better questions.</p>
            </article>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contact">
          <div className="contact-inner section-shell">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                Let&apos;s talk
              </p>
              <h2 id="contact-title">
                Have a problem
                <br />
                worth solving?
              </h2>
              <p>
                We&apos;re at the beginning of our journey. If you&apos;d like to
                connect, share an idea, or learn more, we&apos;d be glad to hear
                from you.
              </p>
              <a className="contact-email" href={`mailto:${contactEmail}`}>
                {contactEmail} <ArrowIcon />
              </a>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-heading">
                <h3>Send us a note</h3>
                <p>Your email app will open with a draft for you to send.</p>
              </div>
              <label>
                Your name
                <input autoComplete="name" name="name" required />
              </label>
              <label>
                Email address
                <input
                  autoComplete="email"
                  name="email"
                  required
                  type="email"
                />
              </label>
              <label>
                What&apos;s on your mind?
                <textarea minLength={10} name="message" required rows={3} />
              </label>
              <button className="button button-light" type="submit">
                Prepare email <ArrowIcon />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a aria-label="Cronos home" className="wordmark" href="#home">
          <span aria-hidden="true" className="wordmark-mark">
            C
          </span>
          <span>cronos</span>
        </a>
        <p>Thoughtful technology for real-world challenges.</p>
        <span className="footer-copyright">© {new Date().getFullYear()} Cronos</span>
      </footer>
    </>
  )
}

export default App
