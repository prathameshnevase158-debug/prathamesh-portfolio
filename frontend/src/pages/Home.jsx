
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  Code2,
  Database,
  Globe,
  Layers,
  BriefcaseBusiness,
  GraduationCap,
  CheckCircle2,
  Server,
  Monitor,
  Laptop,
} from "lucide-react";

import "../App.css";

const projects = [
  {
    title: "Morya Hotel App",
    category: "Full Stack Development",
    description:
      "A hotel management application with menu management, orders, billing, inventory and authentication.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    status: "In Progress",
    icon: "hotel",
    color: "purple",
    slug: "morya-hotel",
  },
  {
    title: "ATS Dashboard",
    category: "Frontend Development",
    description:
      "A recruitment dashboard featuring job management, candidate tracking and an interactive dashboard.",
    tech: ["React", "JavaScript", "CSS"],
    status: "Completed",
    icon: "dashboard",
    color: "blue",
    slug: "ats-dashboard",
  },
  {
    title: "Insurance Management Platform",
    category: "Full Stack Development",
    description:
      "An insurance management platform built with a structured backend and relational database.",
    tech: ["Prisma", "PostgreSQL", "Node.js"],
    status: "In Progress",
    icon: "insurance",
    color: "green",
    slug: "insurance-platform",
  },
  {
    title: "CloudVault",
    category: "Backend Development",
    description:
      "A cloud storage backend project developed using Java and Spring Boot.",
    tech: ["Java", "Spring Boot"],
    status: "Completed",
    icon: "cloud",
    color: "orange",
    slug: "cloudvault",
  },
  {
    title: "MERN Authentication App",
    category: "Full Stack Development",
    description:
      "An authentication application demonstrating secure user login and registration workflows.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    status: "Completed",
    icon: "auth",
    color: "pink",
    slug: "mern-auth",
  },
  {
    title: "OM SAI CETERS",
    category: "Web Development",
    description:
      "A catering billing web application designed to simplify billing and business operations.",
    tech: ["React", "JavaScript", "CSS"],
    status: "Completed",
    icon: "business",
    color: "cyan",
    slug: "om-sai-ceters",
  },
];

const skills = [
  { name: "React.js", type: "Frontend", icon: Code2 },
  { name: "JavaScript", type: "Programming", icon: Code2 },
  { name: "Node.js", type: "Backend", icon: Server },
  { name: "Express.js", type: "Backend", icon: Layers },
  { name: "MongoDB", type: "Database", icon: Database },
  { name: "PostgreSQL", type: "Database", icon: Database },
  { name: "Tailwind CSS", type: "Styling", icon: Globe },
  { name: "Git & GitHub", type: "Tools", icon: Code2 },
];

const services = [
  {
    title: "Website Development",
    description:
      "Modern, responsive and professional websites for businesses.",
    icon: Monitor,
  },
  {
    title: "MERN Stack Applications",
    description:
      "Full stack web applications with frontend, backend and database.",
    icon: Code2,
  },
  {
    title: "Admin Dashboards",
    description:
      "Business dashboards, management panels and data interfaces.",
    icon: Laptop,
  },
  {
    title: "Backend & API Development",
    description:
      "REST APIs, authentication, database integration and backend systems.",
    icon: Server,
  },
];

function Home() {
  return (
    <div className="portfolio">
      <main>
        {/* HERO SECTION */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="pulse"></span>
              OPEN TO JOBS & FREELANCE PROJECTS
            </div>

            <p className="eyebrow">
              PRATHAMESH NEVASE | SOFTWARE SOLUTIONS
            </p>

            <h1>
              Full Stack Developer
              <br />
              <span>Building Digital Solutions.</span>
            </h1>

            <p className="hero-description">
              I'm Prathamesh Nevase, a Full Stack Developer specializing
              in React.js, Node.js, Express.js and MongoDB. I build
              modern web applications for businesses and help teams
              turn ideas into reliable digital products.
            </p>

            <div className="opportunity-tags">
              <span>Job Opportunities</span>
              <span>Freelance Projects</span>
              <span>Business Solutions</span>
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="btn-secondary">
                Work With Me
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={19} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <BriefcaseBusiness size={19} />
              </a>

              <a
                href="mailto:your-email@example.com"
                aria-label="Email"
              >
                <Mail size={19} />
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
                <span>developer.js</span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-purple">const</span> developer = {"{"}
                </p>
                <p className="indent">
                  <span className="code-blue">name</span>:{" "}
                  <span className="code-green">"Prathamesh"</span>,
                </p>
                <p className="indent">
                  <span className="code-blue">role</span>:{" "}
                  <span className="code-green">"Full Stack Developer"</span>,
                </p>
                <p className="indent">
                  <span className="code-blue">skills</span>: [
                </p>
                <p className="indent2">
                  <span className="code-green">"React"</span>,{" "}
                  <span className="code-green">"Node.js"</span>,
                </p>
                <p className="indent2">
                  <span className="code-green">"MongoDB"</span>,{" "}
                  <span className="code-green">"Express"</span>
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
              <Code2 size={17} /> React.js
            </div>

            <div className="floating-tag tag-two">
              <Database size={17} /> MongoDB
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats-strip">
          <div>
            <strong>6+</strong>
            <span>Projects & Experiments</span>
          </div>
          <div>
            <strong>MERN</strong>
            <span>Core Technology</span>
          </div>
          <div>
            <strong>Full Stack</strong>
            <span>Development Focus</span>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section skills-section" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHAT I OFFER</p>
              <h2>
                Software <span>Services.</span>
              </h2>
              <p className="section-description">
                Development services for businesses, startups and growing teams.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div className="skill-card" key={service.title}>
                  <Icon size={23} />
                  <div>
                    <strong>{service.title}</strong>
                    <span>{service.description}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MY WORK</p>
              <h2>
                Featured <span>Projects.</span>
              </h2>
              <p className="section-description">
                A selection of applications and solutions I've worked on.
              </p>
            </div>

            <span className="project-count">01 — 06</span>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className={`project-art ${project.color}`}>
                  <div className="art-number">0{index + 1}</div>

                  <div className="art-icon">
                    {project.icon === "hotel" && (
                      <BriefcaseBusiness size={48} />
                    )}
                    {project.icon === "dashboard" && (
                      <Layers size={48} />
                    )}
                    {project.icon === "insurance" && (
                      <Database size={48} />
                    )}
                    {project.icon === "cloud" && (
                      <Globe size={48} />
                    )}
                    {project.icon === "auth" && (
                      <Code2 size={48} />
                    )}
                    {project.icon === "business" && (
                      <BriefcaseBusiness size={48} />
                    )}
                  </div>

                  <span className="art-label">
                    PROJECT / {index + 1}
                  </span>
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.category}</span>

                    <span
                      className={`status ${
                        project.status === "Completed" ? "done" : "progress"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="tech-list">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <Link
                    className="project-link"
                    to={`/projects/${project.slug}`}
                  >
                    Project Details <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="future-note">
            <Layers size={17} />
            More projects will be added here as I continue building.
          </p>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="section about-grid">
            <div>
              <p className="eyebrow">ABOUT ME</p>
              <h2>
                Turning ideas into <span>reality.</span>
              </h2>
            </div>

            <div className="about-copy">
              <p>
                I'm Prathamesh Nevase, a Computer Science graduate and
                Full Stack Developer focused on building useful and
                user-friendly web applications.
              </p>

              <p>
                I have completed a six-month Web Developer internship
                at LabMentix. I enjoy working across frontend and backend
                technologies, solving practical problems and continuously
                improving my development skills.
              </p>

              <div className="about-facts">
                <div>
                  <GraduationCap />
                  <span>B.Sc. Computer Science</span>
                </div>

                <div>
                  <BriefcaseBusiness />
                  <span>6-Month Web Developer Internship</span>
                </div>
              </div>

              <div className="hero-buttons">
                <a
                  href="/resume.pdf"
                  className="btn-secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Resume <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MY TOOLKIT</p>
              <h2>
                Technologies I <span>Work With.</span>
              </h2>
              <p className="section-description">
                Tools and technologies I use to bring ideas to life.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div className="skill-card" key={skill.name}>
                  <Icon size={23} />
                  <div>
                    <strong>{skill.name}</strong>
                    <span>{skill.type}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* WHY WORK WITH ME */}
        <section className="about-section">
          <div className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">WHY WORK WITH ME</p>
                <h2>
                  Focused on <span>quality.</span>
                </h2>
              </div>
            </div>

            <div className="skills-grid">
              {[
                "Responsive and user-friendly design",
                "Frontend and backend development",
                "Practical business-focused solutions",
                "Clear communication and project updates",
              ].map((item) => (
                <div className="skill-card" key={item}>
                  <CheckCircle2 size={23} />
                  <div>
                    <strong>{item}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section contact-inner">
            <p className="eyebrow">LET'S CONNECT</p>

            <h2>
              Have an opportunity or a project in <span>mind?</span>
            </h2>

            <p>
              I'm open to full-time job opportunities, freelance projects
              and collaborations. Let's discuss how we can work together.
            </p>

            <div className="hero-buttons" style={{ justifyContent: "center" }}>
              <a
                href="mailto:your-email@example.com?subject=Job%20Opportunity"
                className="btn-primary"
              >
                Job Enquiry <ArrowUpRight size={18} />
              </a>

              <a
                href="mailto:your-email@example.com?subject=Project%20Enquiry"
                className="btn-secondary"
              >
                Business Enquiry <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          PN<span>.</span>
          <small>SOFTWARE SOLUTIONS</small>
        </a>

        <p>Designed & Built by Prathamesh Nevase</p>

        <span>
          © {new Date().getFullYear()} All rights reserved.
        </span>
      </footer>
    </div>
  );
}

export default Home;
