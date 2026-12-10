import { Link } from "react-router-dom";

function About() {
  return (
    <main>

      <section className="about-banner">
        <div className="about-banner-copy">
          <p className="about-banner-eyebrow">ABOUT DREAMHOMES</p>
          <h1>Homes Begin With Trust.</h1>
          <p>Helping people discover spaces that feel just right.</p>
        </div>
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