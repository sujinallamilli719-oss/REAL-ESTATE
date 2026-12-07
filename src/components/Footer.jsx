import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        <div>
          <Link to="/" className="logo">
            <img
              src="/dream-homes-logo.png"
              alt="Dream Homes Real Estate"
              className="brand-logo footer-logo"
            />
          </Link>

          <p>
            Discover beautiful properties and find a place
            you can call home.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div>
          <h3>Property Types</h3>

          <Link to="/properties?type=Villa">
            Luxury Villas
          </Link>

          <Link to="/properties?type=Apartment">
            Apartments
          </Link>

          <Link to="/properties?type=House">
            Independent Houses
          </Link>
        </div>

        <div>
          <h3>Contact</h3>
          <p>Rajahmundry, Andhra Pradesh, India</p>
          <p>sujinallamilli719@gmail.com</p>
          <p>
            <a href="tel:+918019522122">8019522122</a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} DreamHomes.
        Educational demonstration project.
      </div>

    </footer>
  );
}

export default Footer;