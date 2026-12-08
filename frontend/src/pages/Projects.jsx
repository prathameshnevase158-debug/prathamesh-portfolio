
import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Layers, Database, Globe, Code2 } from "lucide-react";
import Navbar from "../components/Navbar";
import "../App.css";

export const projects = [
  {
    slug: "morya-hotel",
    title: "Morya Hotel App",
    category: "Full Stack Development",
    description: "A hotel management application with menu management, orders, billing, inventory and authentication.",
    overview: "A digital hotel management solution designed to simplify restaurant operations and improve daily business management.",
    features: [
      "Owner and waiter authentication",
      "Menu management",
      "Table-wise order management",
      "Billing and sales tracking",
      "Stock and purchase management",
      "Expense management",
      "Marathi language support"
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    status: "In Progress",
    color: "purple",
    icon: BriefcaseBusiness,
    github: "",
    demo: ""
  },
  {
    slug: "ats-dashboard",
    title: "ATS Dashboard",
    category: "Frontend Development",
    description: "A recruitment dashboard featuring job management, candidate tracking and an interactive dashboard.",
    overview: "A recruitment management interface to organize job openings and candidate information.",
    features: [
      "Dashboard overview",
      "Job management",
      "Candidate management",
      "Responsive interface",
      "Dark mode"
    ],
    tech: ["React", "JavaScript", "CSS"],
    status: "Completed",
    color: "blue",
    icon: Layers,
    github: "",
    demo: ""
  },
  {
    slug: "insurance-platform",
    title: "Insurance Management Platform",
    category: "Full Stack Development",
    description: "An insurance management platform built with a structured backend and relational database.",
    overview: "An application focused on organizing insurance-related data and backend operations.",
    features: ["Backend API", "Database management", "Structured data models"],
    tech: ["Prisma", "PostgreSQL", "Node.js"],
    status: "In Progress",
    color: "green",
    icon: Database,
    github: "",
    demo: ""
  },
  {
    slug: "cloudvault",
    title: "CloudVault",
    category: "Backend Development",
    description: "A cloud storage backend project developed using Java and Spring Boot.",
    overview: "A backend project focused on cloud storage application functionality.",
    features: ["Spring Boot backend", "API development", "Backend architecture"],
    tech: ["Java", "Spring Boot"],
    status: "Completed",
    color: "orange",
    icon: Globe,
    github: "",
    demo: ""
  },
  {
    slug: "mern-auth",
    title: "MERN Authentication App",
    category: "Full Stack Development",
    description: "An authentication application demonstrating user login and registration workflows.",
    overview: "A MERN stack application demonstrating user authentication functionality.",
    features: ["User registration", "Login functionality", "Authentication APIs"],
    tech: ["MongoDB", "Express", "React", "Node.js"],
    status: "Completed",
    color: "pink",
    icon: Code2,
    github: "",
    demo: ""
  },
  {
    slug: "om-sai-ceters",
    title: "OM SAI CETERS",
    category: "Web Development",
    description: "A catering billing web application designed to simplify billing and business operations.",
    overview: "A web application designed for catering business billing operations.",
    features: ["Billing interface", "Business management", "Responsive UI"],
    tech: ["React", "JavaScript", "CSS"],
    status: "Completed",
    color: "cyan",
    icon: BriefcaseBusiness,
    github: "",
    demo: ""
  }
];

export default function Projects() {
  return (
    <div className="portfolio">
      <Navbar />

      <main className="section projects-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PORTFOLIO / MY WORK</p>
            <h2>All <span>Projects.</span></h2>
            <p className="section-description">
              Explore my development projects, technologies and solutions.
            </p>
          </div>
          <span className="project-count">01 — 06</span>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.slug}>
                <div className={`project-art ${project.color}`}>
                  <span className="art-number">0{index + 1}</span>
                  <Icon className="art-icon" size={48} />
                  <span className="art-label">PROJECT / {index + 1}</span>
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span className={`status ${project.status === "Completed" ? "done" : "progress"}`}>
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="tech-list">
                    {project.tech.map(tech => <span key={tech}>{tech}</span>)}
                  </div>

                  <Link className="project-link" to={`/projects/${project.slug}`}>
                    View Project Details <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">PN<span>.</span></Link>
        <p>Designed & Built by Prathamesh Nevase</p>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </div>
  );
}
