import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShieldCheck,
  House,
  Headphones
} from "lucide-react";

import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties.json";

function Home() {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("Buy");

  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();

    const params = new URLSearchParams({
      location,
      type,
      status
    });

    navigate(`/properties?${params.toString()}`);
  }

  return (
    <main>

      {/* Hero Section */}

      <section className="hero">

        <div className="hero-content">

          <p className="eyebrow">
            FIND YOUR PERFECT HOME
          </p>

          <h1>
            Discover a Place
            <br />
            You Can Call Home.
          </h1>

          <p>
            Explore beautiful homes, luxury villas and modern
            apartments that match your lifestyle.
          </p>

          <Link to="/properties" className="primary-btn">
            Discover Properties
          </Link>

        </div>

      </section>

      {/* Search Section */}

      <section className="search-section">

        <form className="search-box" onSubmit={handleSearch}>

          <div className="form-group">
            <label htmlFor="status">Looking For</label>

            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>

            <input
              id="location"
              type="text"
              placeholder="Enter city"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Property Type</label>

            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">All Properties</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
            </select>
          </div>

          <button className="primary-btn" type="submit">
            <Search size={18} />
            Search
          </button>

        </form>

      </section>

      {/* Featured Properties */}

      <section className="section container">

        <div className="section-heading">
          <p className="eyebrow">EXCLUSIVE COLLECTION</p>
          <h2>Featured Properties</h2>
          <p>Discover our carefully selected sample properties.</p>
        </div>

        <div className="property-grid">

          {properties.slice(0, 3).map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}

        </div>

        <div className="center">
          <Link to="/properties" className="primary-btn">
            View All Properties
          </Link>
        </div>

      </section>

      {/* Why Choose Us */}

      <section className="section light-section">

        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">THE DREAMHOMES EXPERIENCE</p>
            <h2>Why Choose Us?</h2>
          </div>

          <div className="benefit-grid">

            <div className="benefit-card">
              <ShieldCheck size={42} />
              <h3>Property Information</h3>
              <p>Explore detailed and organised property information.</p>
            </div>

            <div className="benefit-card">
              <House size={42} />
              <h3>Quality Homes</h3>
              <p>Discover homes that match different lifestyles.</p>
            </div>

            <div className="benefit-card">
              <Headphones size={42} />
              <h3>Easy Enquiries</h3>
              <p>A simple and user-friendly property enquiry interface.</p>
            </div>

          </div>

        </div>

      </section>

      {/* Call To Action */}

      <section className="cta">

        <h2>Ready to Find Your Dream Home?</h2>

        <p>Start exploring our property collection today.</p>

        <Link to="/contact" className="primary-btn">
          Contact Us
        </Link>

      </section>

    </main>
  );
}

export default Home;