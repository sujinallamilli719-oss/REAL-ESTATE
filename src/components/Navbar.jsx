import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link
          to="/"
          className="logo"
          onClick={() => setOpen(false)}
        >
          <img
            src="/dream-homes-logo.png"
            alt="Dream Homes Real Estate"
            className="brand-logo"
          />
        </Link>

        <button
          className="menu-btn"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>

          <NavLink to="/" end onClick={() => setOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/properties" onClick={() => setOpen(false)}>
            Properties
          </NavLink>

          <NavLink to="/about" onClick={() => setOpen(false)}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={() => setOpen(false)}>
            Contact
          </NavLink>

          <Link
            to="/properties"
            className="primary-btn"
            onClick={() => setOpen(false)}
          >
            Explore Properties
          </Link>

        </nav>
      </div>
    </header>
  );
}

export default Navbar;