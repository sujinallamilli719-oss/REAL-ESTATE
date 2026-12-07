import { Link } from "react-router-dom";

function About() {
  return (
    <main>

      <section className="page-banner">
        <h1>About DreamHomes</h1>
        <p>Helping you discover your perfect home.</p>
      </section>

      <section className="container section about-layout">

        <img
          src="/images/villa.jpeg"
          alt="Modern luxury home"
        />

        <div>

          <p className="eyebrow">OUR STORY</p>

          <h2>More Than Just Properties</h2>

          <p>
            DreamHomes is a demonstration real estate platform
            designed to make property discovery simple and
            convenient.
          </p>

          <p>
            Our website brings together apartments, villas and
            independent houses in a clean and user-friendly
            interface.
          </p>

          <h3>Our Mission</h3>

          <p>
            To simplify property discovery through modern
            technology and an excellent user experience.
          </p>

          <h3>Our Vision</h3>

          <p>
            To create an accessible digital platform for
            exploring residential properties.
          </p>

          <Link to="/properties" className="primary-btn">
            Explore Properties
          </Link>

        </div>

      </section>

    </main>
  );
}

export default About;