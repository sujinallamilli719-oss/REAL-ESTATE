import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MapPin, Clock, Phone } from "lucide-react";

function Contact() {
  const [params] = useSearchParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: params.get("property")
      ? `I am interested in ${params.get("property")}.`
      : ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setSubmitted(false);

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>

      <section className="contact-banner">
        <div className="contact-banner-content">
          <p className="contact-banner-eyebrow">LET'S TALK ABOUT YOUR NEXT HOME</p>
          <h1>Contact Us</h1>
        </div>
        <span className="contact-banner-mark" aria-hidden="true">DH</span>
      </section>

      <section className="container section contact-layout">

        <div className="contact-info">

          <p className="eyebrow">GET IN TOUCH</p>

          <h2>Let's Find Your Dream Home</h2>

          <div className="contact-item">
            <MapPin />
            <div>
              <h3>Office Location</h3>
              <p>Rajahmundry, Andhra Pradesh, India</p>
            </div>
          </div>

          <div className="contact-item">
            <Mail />
            <div>
              <h3>Email</h3>
              <p>sujinallamilli719@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <Phone />
            <div>
              <h3>Phone Number</h3>
              <p>
                <a href="tel:+918019522122">8019522122</a>
              </p>
            </div>
          </div>

          <div className="contact-item">
            <Clock />
            <div>
              <h3>Business Hours</h3>
              <p>Monday - Saturday, 9 AM - 6 PM</p>
            </div>
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <h2>Property Enquiry</h2>

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Enter your message"
              required
            />
          </div>

          <button className="primary-btn" type="submit">
            Submit Demo Enquiry
          </button>

          {submitted && (
            <p className="success-message" role="status">
              Form validated successfully.
              This is a demo website, so no message was sent.
            </p>
          )}

        </form>

      </section>

    </main>
  );
}

export default Contact;