
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  UserRound,
  Building2,
  Code2,
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";

import "../App.css";

export default function Landing() {
  return (
    <div className="portfolio">
      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="pulse"></span>
              WELCOME TO PN SOFTWARE SOLUTIONS
            </div>

            <p className="eyebrow">
              PERSONAL PORTFOLIO & SOFTWARE SERVICES
            </p>

            <h1>
              Ideas Into
              <br />
              <span>Digital Solutions.</span>
            </h1>

            <p className="hero-description">
              Welcome! I'm Prathamesh Nevase, a Full Stack Developer.
              Explore my personal developer portfolio or discover
              software solutions offered by PN Software Solutions.
            </p>

            <div className="hero-buttons">
              <Link to="/personal" className="btn-primary">
                Personal Portfolio <ArrowUpRight size={18} />
              </Link>

              <Link to="/company" className="btn-secondary">
                Company Website <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="hero-code">
              <div className="code-top">
                <div className="window-dots">
                  <i></i><i></i><i></i>
                </div>
                <span>pn-solutions.js</span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-purple">const</span> company = {"{"}
                </p>
                <p className="indent">
                  <span className="code-blue">name</span>:{" "}
                  <span className="code-green">"PN Software Solutions"</span>,
                </p>
                <p className="indent">
                  <span className="code-blue">developer</span>:{" "}
                  <span className="code-green">"Prathamesh Nevase"</span>,
                </p>
                <p className="indent">
                  <span className="code-blue">focus</span>: [
                </p>
                <p className="indent2">
                  <span className="code-green">"Web Development"</span>,
                </p>
                <p className="indent2">
                  <span className="code-green">"Web Applications"</span>
                </p>
                <p className="indent">],</p>
                <p className="indent">
                  <span className="code-blue">goal</span>:{" "}
                  <span className="code-green">"Building Solutions"</span>
                </p>
                <p>{"};"}</p>
                <p className="code-cursor">_</p>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-strip">
          <div>
            <strong>Personal</strong>
            <span>Developer Portfolio</span>
          </div>
          <div>
            <strong>PN</strong>
            <span>Software Solutions</span>
          </div>
          <div>
            <strong>MERN</strong>
            <span>Core Technology</span>
          </div>
        </section>

        <section className="section projects-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE OUR WEBSITE</p>
              <h2>
                Choose Your <span>Destination.</span>
              </h2>
              <p className="section-description">
                Whether you are a recruiter or a business owner,
                find the information you need.
              </p>
            </div>
          </div>

          <div className="project-grid">
            <article className="project-card">
              <div className="project-art blue">
                <div className="art-icon">
                  <UserRound size={55} />
                </div>
                <span className="art-label">PERSONAL PROFILE</span>
              </div>

              <div className="project-info">
                <h3>Personal Portfolio</h3>
                <p>
                  Explore my skills, education, internship experience,
                  resume and development projects.
                </p>

                <div className="tech-list">
                  <span>Resume</span>
                  <span>Skills</span>
                  <span>Experience</span>
                </div>

                <Link to="/personal" className="project-link">
                  Explore Personal Profile <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art purple">
                <div className="art-icon">
                  <Building2 size={55} />
                </div>
                <span className="art-label">COMPANY PROFILE</span>
              </div>

              <div className="project-info">
                <h3>PN Software Solutions</h3>
                <p>
                  Discover our software development services,
                  business solutions and project capabilities.
                </p>

                <div className="tech-list">
                  <span>Websites</span>
                  <span>Applications</span>
                  <span>Business Software</span>
                </div>

                <Link to="/company" className="project-link">
                  Explore Company <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="about-section">
          <div className="section about-grid">
            <div>
              <p className="eyebrow">OUR APPROACH</p>
              <h2>
                Technology with <span>purpose.</span>
              </h2>
            </div>

            <div className="about-copy">
              <p>
                We aim to build useful, reliable and user-friendly
                digital solutions that help businesses improve
                their everyday operations.
              </p>

              <div className="about-facts">
                <div>
                  <CheckCircle2 />
                  <span>Modern web technologies</span>
                </div>
                <div>
                  <CheckCircle2 />
                  <span>Business-focused development</span>
                </div>
                <div>
                  <CheckCircle2 />
                  <span>Clear communication and collaboration</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div className="section contact-inner">
            <p className="eyebrow">GET STARTED</p>
            <h2>
              Let's build something <span>great.</span>
            </h2>
            <p>
              Explore my professional profile or connect with
              PN Software Solutions for business enquiries.
            </p>

            <div className="hero-buttons" style={{ justifyContent: "center" }}>
              <Link to="/personal" className="btn-primary">
                View Portfolio <ArrowUpRight size={18} />
              </Link>

              <Link to="/company" className="btn-secondary">
                Visit Company <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          PN<span>.</span>
          <small>SOFTWARE SOLUTIONS</small>
        </Link>

        <p>Prathamesh Nevase | PN Software Solutions</p>

        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </div>
  );
}
