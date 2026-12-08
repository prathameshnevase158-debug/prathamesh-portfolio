
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Globe,
  Database,
  Server,
  Monitor,
  CheckCircle2,
  Mail,
  Phone,
  Hotel,
  LayoutDashboard,
  ShieldCheck,
  Smartphone,
  Layers,
} from "lucide-react";

import "../App.css";

const services = [
  {
    title: "Website Development",
    description:
      "Professional, responsive and modern websites for businesses and startups.",
    icon: Monitor,
  },
  {
    title: "Custom Web Applications",
    description:
      "Full-stack web applications built around your business requirements.",
    icon: Code2,
  },
  {
    title: "Hotel & Restaurant Management",
    description:
      "Management software for orders, billing, inventory and sales reports.",
    icon: Hotel,
  },
  {
    title: "Admin Dashboard Development",
    description:
      "Smart dashboards to manage business data, users and daily operations.",
    icon: LayoutDashboard,
  },
  {
    title: "Backend API Development",
    description:
      "REST APIs, authentication, database integration and backend solutions.",
    icon: Server,
  },
];

const technologies = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "REST APIs",
  "JWT Authentication",
  "Git & GitHub",
];

const projects = [
  {
    title: "Morya Hotel Management App",
    category: "Hotel Management Software",
    description:
      "A hotel management application designed to manage orders, billing, menu, staff, purchases, inventory and sales reports.",
    image: "/images/01-dashboard.jpg",
    icon: Hotel,
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    slug: "morya-hotel",
  },
  {
    title: "ATS Dashboard",
    category: "Recruitment Management",
    description:
      "A recruitment dashboard interface with job management, candidate management and dashboard features.",
    image: "/images/ats-dashboard.jpg",
    icon: LayoutDashboard,
    technologies: ["React", "JavaScript", "CSS"],
    slug: "ats-dashboard",
  },
  {
    title: "Insurance Management Platform",
    category: "Business Web Application",
    description:
      "A web application project using database integration and backend technologies for insurance management.",
    image: null,
    icon: ShieldCheck,
    technologies: ["React", "Node.js", "Prisma", "PostgreSQL"],
    slug: "insurance-platform",
  },
];

export default function Company() {
  return (
    <div className="portfolio">
      <main>
        {/* HERO SECTION */}
        <section className="hero section">
          <div className="hero-content">
            <div className="availability">
              <span className="pulse"></span>
              WELCOME TO PN SOFTWARE SOLUTIONS
            </div>

            <p className="eyebrow">
              YOUR DIGITAL DEVELOPMENT PARTNER
            </p>

            <h1>
              Building Digital
              <br />
              <span>Solutions for Business.</span>
            </h1>

            <p className="hero-description">
              PN Software Solutions focuses on building modern websites,
              web applications and business software to help businesses
              improve their digital presence and operations.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="btn-primary">
                Explore Services <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="btn-secondary">
                Start a Project
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="hero-code">
              <div className="code-top">
                <div className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span>pn-software.js</span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-purple">const</span> company = {"{"}
                </p>
                <p className="indent">
                  <span className="code-blue">name</span>:{" "}
                  <span className="code-green">
                    "PN Software Solutions"
                  </span>,
                </p>
                <p className="indent">
                  <span className="code-blue">services</span>: [
                </p>
                <p className="indent2">
                  <span className="code-green">"Web Development"</span>,
                </p>
                <p className="indent2">
                  <span className="code-green">"Web Applications"</span>,
                </p>
                <p className="indent2">
                  <span className="code-green">"Business Software"</span>
                </p>
                <p className="indent">],</p>
                <p className="indent">
                  <span className="code-blue">focus</span>:{" "}
                  <span className="code-green">"Digital Solutions"</span>
                </p>
                <p>{"};"}</p>
                <p className="code-cursor">_</p>
              </div>
            </div>

            <div className="floating-tag tag-one">
              <Globe size={17} /> Web Solutions
            </div>

            <div className="floating-tag tag-two">
              <Database size={17} /> Technology
            </div>
          </div>
        </section>

        {/* COMPANY HIGHLIGHTS */}
        <section className="stats-strip">
          <div>
            <strong>Web</strong>
            <span>Development</span>
          </div>
          <div>
            <strong>Custom</strong>
            <span>Applications</span>
          </div>
          <div>
            <strong>Business</strong>
            <span>Solutions</span>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section skills-section" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHAT WE DO</p>
              <h2>
                Our <span>Services.</span>
              </h2>
              <p className="section-description">
                Practical software development services for businesses,
                startups and organizations.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div className="skill-card" key={service.title}>
                  <Icon size={25} />
                  <div>
                    <strong>{service.title}</strong>
                    <span>{service.description}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ABOUT COMPANY */}
        <section className="about-section" id="about-company">
          <div className="section about-grid">
            <div>
              <p className="eyebrow">ABOUT OUR COMPANY</p>
              <h2>
                Technology with <span>purpose.</span>
              </h2>
            </div>

            <div className="about-copy">
              <p>
                PN Software Solutions is a growing software services
                brand founded by Prathamesh Nevase.
              </p>

              <p>
                We aim to create practical, user-friendly digital
                solutions that help businesses manage their work
                more efficiently.
              </p>

              <p>
                Our focus includes website development, custom
                web applications, business management software
                and backend development.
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
                  <span>Direct project communication</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section className="section skills-section" id="technology">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR TECHNOLOGY</p>
              <h2>
                Built with <span>Modern Tools.</span>
              </h2>
              <p className="section-description">
                Technologies used in our development projects.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {technologies.map((item) => (
              <div className="skill-card" key={item}>
                <Code2 size={23} />
                <div>
                  <strong>{item}</strong>
                  <span>Development Technology</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="section skills-section" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR DEVELOPMENT WORK</p>
              <h2>
                Featured <span>Projects.</span>
              </h2>
              <p className="section-description">
                Explore selected projects and application development work.
              </p>
            </div>
          </div>

          <div className="project-grid">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <article className="project-card" key={project.slug}>
                  <div className="project-art">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="company-project-image"
                      />
                    ) : (
                      <div className="art-icon">
                        <Icon size={55} />
                      </div>
                    )}

                    <span className="art-label">
                      {project.category}
                    </span>
                  </div>

                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="tech-list">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <Link
                      to={`/projects/${project.slug}`}
                      className="project-link"
                    >
                      View Project <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "35px" }}>
            <Link to="/projects" className="btn-secondary">
              View All Projects <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

        {/* WHY WORK WITH US */}
        <section className="about-section">
          <div className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">WHY CHOOSE US</p>
                <h2>
                  Focused on <span>Your Requirements.</span>
                </h2>
              </div>
            </div>

            <div className="skills-grid">
              <div className="skill-card">
                <Layers size={25} />
                <div>
                  <strong>Custom Solutions</strong>
                  <span>Solutions planned around your project needs.</span>
                </div>
              </div>

              <div className="skill-card">
                <Smartphone size={25} />
                <div>
                  <strong>Responsive Design</strong>
                  <span>Interfaces designed for mobile and desktop.</span>
                </div>
              </div>

              <div className="skill-card">
                <Code2 size={25} />
                <div>
                  <strong>Modern Development</strong>
                  <span>Development using modern web technologies.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section contact-inner">
            <p className="eyebrow">START A PROJECT</p>

            <h2>
              Have a project in <span>mind?</span>
            </h2>

            <p>
              Tell us about your requirements. Let's discuss
              how we can build a useful digital solution for
              your business.
            </p>

            <div
              className="hero-buttons"
              style={{ justifyContent: "center" }}
            >
              <a
                href="mailto:pnsoftwaresolutions@gmail.com?subject=Business%20Enquiry"
                className="btn-primary"
              >
                <Mail size={17} /> Email Us
              </a>

              <a
                href="https://wa.me/917058523155"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Phone size={17} /> WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* BACK TO HOME */}
        <section className="section" style={{ paddingBottom: "50px" }}>
          <Link to="/" className="back-link">
            ← Back to Main Website
          </Link>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <Link to="/" className="brand">
          PN<span>.</span>
          <small>SOFTWARE SOLUTIONS</small>
        </Link>

        <p>PN Software Solutions</p>

        <span>
          © {new Date().getFullYear()} All rights reserved.
        </span>
      </footer>
    </div>
  );
}
