
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setOpen(false);

  const isPersonal = location.pathname === "/personal";
  const isCompany = location.pathname === "/company";

  return (
    <nav className="navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        PN<span>.</span>
        <small>SOFTWARE SOLUTIONS</small>
      </Link>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>

        <NavLink to="/personal" onClick={closeMenu}>
          Personal
        </NavLink>

        <NavLink to="/company" onClick={closeMenu}>
          Company
        </NavLink>

        <NavLink to="/projects" onClick={closeMenu}>
          Projects
        </NavLink>

        {isPersonal && (
          <>
            <Link to="/personal#about" onClick={closeMenu}>About</Link>
            <Link to="/personal#skills" onClick={closeMenu}>Skills</Link>
          </>
        )}

        {isCompany && (
          <Link to="/company#services" onClick={closeMenu}>
            Services
          </Link>
        )}

        <Link
          to={isCompany ? "/company#contact" : "/personal#contact"}
          className="nav-contact"
          onClick={closeMenu}
        >
          Let's Talk <ArrowUpRight size={16} />
        </Link>
      </div>
    </nav>
  );
}
