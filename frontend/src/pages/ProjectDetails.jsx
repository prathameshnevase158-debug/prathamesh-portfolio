
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

import { projects } from "./Projects";
import "../App.css";

const hotelGallery = [
  ["01-dashboard.jpg", "Dashboard"],
  ["02-staff-management.jpg", "Staff Management"],
  ["03-orders-and-printer.jpg", "Orders & Printer"],
  ["04-new-order.jpg", "New Order"],
  ["05-expense-management.jpg", "Expense Management"],
  ["06-menu-management.jpg", "Menu Management"],
  ["07-bulk-menu-import.jpg", "Bulk Menu Import"],
  ["08-purchase-entry.jpg", "Purchase Entry"],
  ["09-purchase-history.jpg", "Purchase History"],
  ["10-waiter-payments.jpg", "Waiter Payments"],
  ["11-payment-history.jpg", "Payment History"],
  ["12-sales-reports.jpg", "Sales Reports"],
];

const atsGallery = [
  ["ats-dashboard.jpg", "ATS Dashboard"],
  ["ats-jobs.jpg", "Job Listings"],
  ["ats-candidates.jpg", "Candidate Listing"],
];

const contributions = [
  "Designed and developed the React frontend",
  "Built REST APIs using Node.js and Express.js",
  "Integrated MongoDB database",
  "Implemented JWT authentication",
  "Developed menu and order management",
  "Implemented billing and sales reports",
  "Developed inventory and purchase management",
  "Added Marathi language support",
];

const challenges = [
  {
    title: "Order Management",
    problem:
      "Managing table-wise orders and keeping order information organized.",
    solution:
      "Developed order management functionality with React and backend APIs.",
  },
  {
    title: "Inventory Management",
    problem: "Maintaining stock information and tracking purchases.",
    solution:
      "Integrated stock and purchase management with MongoDB.",
  },
  {
    title: "Authentication",
    problem:
      "Providing secure access for hotel owners and waiters.",
    solution: "Implemented JWT-based authentication.",
  },
];

export default function ProjectDetails() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  const isHotel = project?.slug === "morya-hotel";
  const isATS = project?.slug === "ats-dashboard";

  if (!project) {
    return (
      <div className="portfolio">
        <main className="section projects-section">
          <h2>Project not found.</h2>
          <Link to="/projects" className="btn-primary">
            Back to Projects
          </Link>
        </main>
      </div>
    );
  }

  const Icon = project.icon;

  const gallery = isHotel
    ? hotelGallery
    : isATS
      ? atsGallery
      : [];

  return (
    <div className="portfolio">
      <main className="section details-page">

        <Link to="/projects" className="back-link">
          <ArrowLeft size={17} />
          Back to Projects
        </Link>

        {/* PROJECT BANNER */}
        <div className={`details-banner ${project.color}`}>
          <span>PROJECT CASE STUDY</span>
          <Icon size={75} />
          <h1>{project.title}</h1>
          <p>{project.category}</p>
        </div>

        <div className="details-meta">
          <span
            className={`status ${
              project.status === "Completed" ? "done" : "progress"
            }`}
          >
            {project.status}
          </span>

          <span>Full Stack / Software Development Portfolio</span>
        </div>

        {/* PROJECT PREVIEW */}
        {isATS && (
          <section className="details-section">
            <p className="eyebrow">PROJECT PREVIEW</p>
            <h2>ATS Dashboard <span>Interface.</span></h2>

            <img
              src="/images/ats-dashboard.jpg"
              alt="ATS Dashboard main interface"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.12)",
                marginTop: "24px",
              }}
            />
          </section>
        )}

        {/* 01 OVERVIEW */}
        <section className="details-section">
          <p className="eyebrow">01 / OVERVIEW</p>
          <h2>
            About This <span>Project.</span>
          </h2>

          <p>{project.overview}</p>
          <p>{project.description}</p>
        </section>

        {/* SCREENSHOT GALLERY */}
        {gallery.length > 0 && (
          <section className="details-section">
            <p className="eyebrow">
              {isHotel ? "02" : "02"} / SCREENSHOTS
            </p>

            <h2>
              Application <span>Gallery.</span>
            </h2>

            <p>
              {isHotel
                ? "Explore the Morya Hotel Management App interface and its main features."
                : "Explore the ATS Dashboard, Job Listings and Candidate Management screens."}
            </p>

            <div className="gallery-grid">
              {gallery.map(([image, label]) => (
                <div className="gallery-item" key={image}>
                  <img
                    src={`/images/${image}`}
                    alt={label}
                    loading="lazy"
                  />
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FEATURES */}
        <section className="details-section">
          <p className="eyebrow">
            {isHotel || isATS ? "03" : "02"} / FUNCTIONALITY
          </p>

          <h2>
            Key <span>Features.</span>
          </h2>

          <div className="features-grid">
            {project.features.map((feature) => (
              <div className="feature-item" key={feature}>
                <CheckCircle2 size={19} />
                {feature}
              </div>
            ))}
          </div>
        </section>

        {/* MY CONTRIBUTION */}
        {isHotel && (
          <section className="details-section">
            <p className="eyebrow">04 / MY CONTRIBUTION</p>

            <h2>
              What I <span>Developed.</span>
            </h2>

            <div className="features-grid">
              {contributions.map((item) => (
                <div className="feature-item" key={item}>
                  <CheckCircle2 size={19} />
                  {item}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CHALLENGES AND SOLUTIONS */}
        {isHotel && (
          <section className="details-section">
            <p className="eyebrow">05 / DEVELOPMENT JOURNEY</p>

            <h2>
              Challenges & <span>Solutions.</span>
            </h2>

            {challenges.map((item, index) => (
              <div className="challenge-card" key={item.title}>
                <h3>
                  <Lightbulb size={18} />
                  0{index + 1}. {item.title}
                </h3>

                <p>
                  <strong>Challenge:</strong> {item.problem}
                </p>

                <p>
                  <strong>Solution:</strong> {item.solution}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* TECHNOLOGY STACK */}
        <section className="details-section">
          <p className="eyebrow">
            {isHotel ? "06" : isATS ? "04" : "03"} / TECHNOLOGY
          </p>

          <h2>
            Technology <span>Stack.</span>
          </h2>

          <div className="tech-list details-tech">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        {/* PROJECT LINKS */}
        <section className="details-section">
          <p className="eyebrow">
            {isHotel ? "07" : isATS ? "05" : "04"} / PROJECT LINKS
          </p>

          <h2>
            Explore The <span>Project.</span>
          </h2>

          <div className="details-buttons">
            {project.github ? (
              <a
                className="btn-primary"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={18} />
                GitHub Repository
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="btn-secondary">
                <Code2 size={18} />
                GitHub link to be added
              </span>
            )}

            {project.demo ? (
              <a
                className="btn-secondary"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={18} />
                Live Demo
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="btn-secondary">
                <ExternalLink size={18} />
                Demo link to be added
              </span>
            )}
          </div>
        </section>

        <Link to="/projects" className="back-link bottom-back">
          <ArrowLeft size={17} />
          Explore More Projects
        </Link>

      </main>
    </div>
  );
}
