
import React, { useState } from "react";

const services = [
  {
    number: "01",
    title: "Roadside Emergency Response",
    description:
      "Emergency assistance for motorists experiencing unexpected breakdowns or difficulties on the road.",
    icon: "🚨",
  },
  {
    number: "02",
    title: "Accident Rescue Coordination",
    description:
      "We help coordinate emergency response and connect people in distress with the appropriate assistance.",
    icon: "🚑",
  },
  {
    number: "03",
    title: "Vehicle Recovery Assistance",
    description:
      "Support in coordinating vehicle recovery services when vehicles become stranded or immobilised.",
    icon: "🚗",
  },
  {
    number: "04",
    title: "Emergency Information",
    description:
      "Providing useful emergency information and helping road users identify appropriate response channels.",
    icon: "📞",
  },
];

const benefits = [
  "Emergency information and response coordination",
  "Support for stranded motorists",
  "Road safety awareness",
  "Coordination with relevant rescue services",
];

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    message: "",
  });

  const [menuOpen, setMenuOpen] = useState(false);

  const phoneNumber = "+234";
  const email = "roadrescue2009@yahoo.com";

  const whatsappMessage = encodeURIComponent(
    "Hello ERICC, I need emergency road rescue assistance."
  );

  const whatsappLink = `https://wa.me/${phoneNumber.replace(
    /\D/g,
    ""
  )}?text=${whatsappMessage}`;

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent("Emergency Assistance Request");
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nLocation: ${form.location}\nMessage: ${form.message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="site-wrapper">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Emergency Rescue Information Control Centre</span>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>

      <header className="header">
        <div className="container nav-container">
          <a href="#home" className="logo">
            <span className="logo-mark">E</span>
            <span className="logo-text">
              ERICC
              <small>Emergency Rescue Information</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#safety" onClick={() => setMenuOpen(false)}>Road Safety</a>
            <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
              Contact Us
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="container hero-content">
            <div className="hero-copy">
              <span className="eyebrow">
                EMERGENCY RESCUE & INFORMATION
              </span>

              <h1>
                When Every <span>Second</span> Matters.
              </h1>

              <p>
                Connecting road users to emergency information, rescue
                coordination and roadside assistance when they need it most.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-red">
                  Request Assistance
                </a>
                <a href="#about" className="btn btn-outline">
                  Discover ERICC
                </a>
              </div>
            </div>

            <div className="hero-call-card">
              <div className="call-icon">☎</div>
              <span>NEED EMERGENCY ASSISTANCE?</span>
              <h3>We're Here to Help</h3>
              <p>
                Reach out to our team for emergency information and
                assistance coordination.
              </p>
              <a href="#contact" className="btn btn-red">
                Contact ERICC
              </a>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            <div>
              <strong>Emergency</strong>
              <span>Information</span>
            </div>
            <div>
              <strong>Rescue</strong>
              <span>Coordination</span>
            </div>
            <div>
              <strong>Road</strong>
              <span>Safety Support</span>
            </div>
            <div>
              <strong>Motorist</strong>
              <span>Assistance</span>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85"
                alt="Emergency response vehicle on the road"
              />
              <div className="image-badge">
                <strong>ERICC</strong>
                <span>Emergency Information & Coordination</span>
              </div>
            </div>

            <div className="about-content">
              <span className="eyebrow">WHO WE ARE</span>
              <h2>
                Making Roads <span>Safer</span>, One Response at a Time.
              </h2>
              <p>
                The Emergency Rescue Information Control Centre (ERICC)
                focuses on connecting road users with useful emergency
                information and coordinating assistance during roadside
                emergencies.
              </p>
              <p>
                Our goal is to make it easier for people facing road-related
                difficulties to access information and identify the right
                channels for assistance.
              </p>

              <ul className="check-list">
                {benefits.map((benefit, index) => (
                  <li key={index}>
                    <span>✓</span> {benefit}
                  </li>
                ))}
              </ul>

              <a href="#services" className="btn btn-dark">
                Explore Our Services
              </a>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">WHAT WE DO</span>
              <h2>Our Emergency Support Services</h2>
              <p>
                Information and coordination support designed to help road
                users navigate unexpected situations.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-top">
                    <span className="service-icon">{service.icon}</span>
                    <span className="service-number">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact">
                    Learn More <span>→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section coordination-section">
          <div className="container coordination-grid">
            <div className="coordination-content">
              <span className="eyebrow">WORKING TOGETHER</span>
              <h2>
                Better Coordination. <span>Better Outcomes.</span>
              </h2>
              <p>
                Effective emergency response requires communication and
                cooperation. ERICC aims to support coordination between road
                users and relevant emergency assistance providers.
              </p>
              <a href="#contact" className="btn btn-red">
                Get in Touch
              </a>
            </div>

            <div className="coordination-image">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
                alt="Emergency assistance professionals"
              />
            </div>
          </div>
        </section>

        <section className="safety-banner" id="safety">
          <div className="container safety-content">
            <span className="eyebrow">YOUR SAFETY MATTERS</span>
            <h2>Stay Alert. Stay Safe. Get Help When Needed.</h2>
            <p>
              Road safety begins with awareness. Stay prepared, follow road
              safety guidelines and seek appropriate assistance during
              emergencies.
            </p>
            <a href="#contact" className="btn btn-white">
              Contact Our Team
            </a>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-content">
              <span className="eyebrow">CONTACT ERICC</span>
              <h2>We're Ready to Hear From You.</h2>
              <p>
                Need information or want to reach our team? Send us a message
                using the form or contact us through email.
              </p>

              <div className="contact-detail">
                <span>✉</span>
                <div>
                  <small>Email Address</small>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>

              <div className="contact-detail">
                <span>◉</span>
                <div>
                  <small>WhatsApp</small>
                  <a href={whatsappLink} target="_blank" rel="noreferrer">
                    Message ERICC
                  </a>
                </div>
              </div>

              <div className="social-links">
                <a href={whatsappLink} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send Us a Message</h3>

              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <label htmlFor="location">Your Location</label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="Where are you located?"
                value={form.location}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">How Can We Help?</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Describe your request..."
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="btn btn-red form-submit">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-mark">E</span>
              <span className="logo-text">
                ERICC
                <small>Emergency Rescue Information</small>
              </span>
            </a>
            <p>
              Connecting road users with emergency information and
              assistance coordination.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#safety">Road Safety</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h4>Contact</h4>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p>
              © {new Date().getFullYear()} Emergency Rescue Information
              Control Centre. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <a href="#contact" className="floating-call" aria-label="Contact ERICC">
        ☎
      </a>
    </div>
  );
}

export default App;

