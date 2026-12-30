
import React, { useState } from "react";

const email = "roadrescue2009@yahoo.com";
const phones = ["0703 464 0202", "0812 574 0204"];

const services = [
  {
    no: "01",
    icon: "☎",
    title: "Emergency Call Reception",
    text: "Receiving distress calls and emergency reports from road users, gathering essential incident information and identifying the assistance required.",
  },
  {
    no: "02",
    icon: "⌁",
    title: "Rescue Information Dispatch",
    text: "Relaying relevant incident information to appropriate response agencies to support timely emergency intervention.",
  },
  {
    no: "03",
    icon: "🚑",
    title: "FRSC Coordination",
    text: "Supporting communication and coordination with the Federal Road Safety Corps in road traffic emergencies.",
  },
  {
    no: "04",
    icon: "♨",
    title: "Fire Service Coordination",
    text: "Helping connect fire-related emergencies with the appropriate fire and rescue response services.",
  },
  {
    no: "05",
    icon: "✚",
    title: "Hospital Coordination",
    text: "Supporting communication with healthcare facilities when injured persons require medical attention.",
  },
  {
    no: "06",
    icon: "⬡",
    title: "Police Coordination",
    text: "Facilitating communication with relevant police authorities where an incident requires security or law-enforcement support.",
  },
  {
    no: "07",
    icon: "◎",
    title: "NEMA Coordination",
    text: "Supporting the exchange of emergency information and coordination with the National Emergency Management Agency where appropriate.",
  },
  {
    no: "08",
    icon: "◈",
    title: "Road Safety Awareness",
    text: "Promoting safer road behaviour through public education, awareness campaigns and emergency preparedness information.",
  },
  {
    no: "09",
    icon: "✦",
    title: "Rescue Marshal Participation",
    text: "Encouraging responsible volunteers to participate in rescue awareness, community support and emergency preparedness initiatives.",
  },
];

const gallery = [
  {
    image:
      "https://www.icrc.org/sites/default/files/styles/desktop_image/public/document/image_list/10-nigeria-v-p-ng-e-00564.jpg.webp?itok=0rs48J1f",
    title: "Emergency medical assistance",
    category: "Medical response",
  },
  {
    image: "https://pbs.twimg.com/media/DTwTAgGX4AAcv2K.jpg",
    title: "Emergency rescue operations",
    category: "Rescue operations",
  },
  {
    image:
      "https://static.africa-press.net/nigeria/sites/3/2025/11/sm_1762972575.755381.jpg",
    title: "Fire and rescue response",
    category: "Fire response",
  },
  {
    image: "https://pbs.twimg.com/media/G84MZYhXwAA9NU3.jpg",
    title: "Emergency agency coordination",
    category: "Field operations",
  },
];

const faqs = [
  {
    q: "What is ERICC?",
    a: "The Emergency Rescue Information Control Centre is an emergency information and rescue coordination organisation focused on helping road users access relevant emergency assistance.",
  },
  {
    q: "How can I contact ERICC?",
    a: "You can reach ERICC using the telephone numbers, email address and contact form provided on this website.",
  },
  {
    q: "Can I become a Rescue Marshal?",
    a: "You can submit an expression of interest through the Rescue Marshal registration section. The team can then provide information about participation and any applicable requirements.",
  },
  {
    q: "Does ERICC replace emergency agencies?",
    a: "No. ERICC's information and coordination role does not replace the statutory responsibilities of FRSC, Police, Fire Service, hospitals, NEMA or other emergency agencies.",
  },
];

function App() {
  const [menu, setMenu] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeImage, setActiveImage] = useState(null);

  const [contact, setContact] = useState({
    name: "",
    phone: "",
    subject: "General enquiry",
    message: "",
  });

  const [marshal, setMarshal] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    reason: "",
  });

  const wa = (message) =>
    `https://wa.me/2347034640202?text=${encodeURIComponent(message)}`;

  function submitContact(e) {
    e.preventDefault();
    const body = `Name: ${contact.name}\nPhone: ${contact.phone}\nSubject: ${contact.subject}\n\n${contact.message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      contact.subject
    )}&body=${encodeURIComponent(body)}`;
  }

  function submitMarshal(e) {
    e.preventDefault();
    const body = `RESCUE MARSHAL EXPRESSION OF INTEREST\n\nName: ${marshal.name}\nPhone: ${marshal.phone}\nEmail: ${marshal.email}\nLocation: ${marshal.location}\nReason for joining: ${marshal.reason}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      "Rescue Marshal Registration"
    )}&body=${encodeURIComponent(body)}`;
  }

  const closeMenu = () => setMenu(false);

  return (
    <div className="ericc">
      <div className="topline">
        <div className="container top-inner">
          <span>EMERGENCY RESCUE INFORMATION CONTROL CENTRE</span>
          <div>
            <a href={`mailto:${email}`}>{email}</a>
            <span className="top-divider">|</span>
            <span>Agodi, Ibadan, Nigeria</span>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container nav">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-symbol">
              <span> E </span>
              <i></i>
            </span>
            <span className="brand-name">
              ERICC
              <small>EMERGENCY RESCUE INFORMATION</small>
            </span>
          </a>

          <button
            className="menu-button"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
          >
            {menu ? "✕" : "☰"}
          </button>

          <nav className={menu ? "navigation show" : "navigation"}>
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Services", "#services"],
              ["Gallery", "#gallery"],
              ["Rescue Marshal", "#marshal"],
              ["Contact", "#contact"],
            ].map(([name, link]) => (
              <a key={name} href={link} onClick={closeMenu}>
                {name}
              </a>
            ))}
            <a className="nav-emergency" href="tel:07034640202">
              <span>☎</span> Call ERICC
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shade"></div>
          <div className="container hero-layout">
            <div className="hero-text">
              <div className="hero-label">
                <span></span> EMERGENCY INFORMATION & RESCUE COORDINATION
              </div>
              <h1>
                Every Second
                <br />
                Matters.
                <br />
                <span>Every Life Counts.</span>
              </h1>
              <p>
                Connecting people to emergency information and supporting
                coordinated rescue efforts when every moment matters.
              </p>
              <div className="hero-buttons">
                <a href="#contact" className="button red-button">
                  Contact Our Team <span>↗</span>
                </a>
                <a href="#services" className="button outline-button">
                  Explore Our Services
                </a>
              </div>
              <div className="hero-note">
                <span className="pulse-dot"></span>
                INFORMATION. COORDINATION. HUMANITARIAN SUPPORT.
              </div>
            </div>

            <div className="hero-side">
              <div className="hero-side-top">
                <span>NEED TO REACH US?</span>
                <div className="hero-phone-icon">☎</div>
              </div>
              <h3>Emergency contact information</h3>
              <p>Reach the ERICC team through our published contact lines.</p>
              {phones.map((phone) => (
                <a
                  className="phone-line"
                  href={`tel:${phone.replaceAll(" ", "")}`}
                  key={phone}
                >
                  <span>☎</span> {phone} <b>↗</b>
                </a>
              ))}
              <div className="hero-side-bottom">
                For immediate emergencies, contact the appropriate official
                emergency service.
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="container hero-bottom-inner">
              <span>01 / EMERGENCY RESPONSE INFORMATION</span>
              <a href="#about">DISCOVER ERICC ↓</a>
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <div className="container intro-grid">
            <div>
              <span className="intro-number">01</span>
              <div>
                <strong>Emergency Information</strong>
                <small>Receiving and sharing critical information</small>
              </div>
            </div>
            <div>
              <span className="intro-number">02</span>
              <div>
                <strong>Rescue Coordination</strong>
                <small>Connecting relevant response channels</small>
              </div>
            </div>
            <div>
              <span className="intro-number">03</span>
              <div>
                <strong>Public Awareness</strong>
                <small>Promoting safer roads and preparedness</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container about-layout">
            <div className="about-visual">
              <img
                src="https://www.icrc.org/sites/default/files/styles/desktop_image/public/document/image_list/10-nigeria-v-p-ng-e-00564.jpg.webp?itok=0rs48J1f"
                alt="Emergency response volunteers carrying a stretcher"
              />
              <div className="about-caption">
                <span>OUR PURPOSE</span>
                <strong>Helping connect people with the right assistance.</strong>
              </div>
              <div className="about-index">ERICC / 2009</div>
            </div>

            <div className="about-copy">
              <span className="section-kicker">ABOUT THE CENTRE</span>
              <h2>
                A connection between
                <span> distress and response.</span>
              </h2>
              <p>
                The Emergency Rescue Information Control Centre (ERICC) is
                focused on emergency information, road rescue support and
                coordination. We aim to help road users communicate
                emergencies and access relevant response channels.
              </p>
              <p>
                Through information sharing, public awareness and engagement
                with relevant emergency stakeholders, ERICC seeks to
                contribute to safer roads and better-informed communities.
              </p>

              <div className="about-points">
                <div><span>✓</span> Emergency information reception</div>
                <div><span>✓</span> Rescue information dispatch</div>
                <div><span>✓</span> Inter-agency coordination support</div>
                <div><span>✓</span> Road safety advocacy</div>
              </div>

              <a href="#services" className="text-link">
                EXPLORE WHAT WE DO <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">OUR AREAS OF OPERATION</span>
                <h2>Services built around <span>saving lives.</span></h2>
              </div>
              <p>
                Our work centres on emergency communication, information
                dispatch, rescue coordination and public safety awareness.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.no}>
                  <div className="service-card-top">
                    <span className="service-icon">{service.icon}</span>
                    <span className="service-no">{service.no}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href="#contact" aria-label={`Enquire about ${service.title}`}>
                    MAKE AN ENQUIRY <span>↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="coordination">
          <div className="coord-image">
            <img
              src="https://pbs.twimg.com/media/G84MZYhXwAA9NU3.jpg"
              alt="Emergency agencies working together in the field"
            />
          </div>
          <div className="coord-content">
            <span className="section-kicker">A CONNECTED RESPONSE</span>
            <h2>
              Emergencies require
              <span> collaboration.</span>
            </h2>
            <p>
              Road emergencies can require different forms of assistance.
              Effective communication helps relevant responders understand
              the situation and the support required.
            </p>
            <div className="agency-list">
              {["FRSC", "Fire Service", "Police", "NEMA", "Hospitals"].map(
                (agency) => (
                  <span key={agency}>{agency} <b>↗</b></span>
                )
              )}
            </div>
            <small>
              References to agencies describe coordination channels and do
              not imply formal endorsement or partnership.
            </small>
          </div>
        </section>

        <section className="gallery section" id="gallery">
          <div className="container">
            <div className="section-heading gallery-heading">
              <div>
                <span className="section-kicker">EMERGENCY RESPONSE IN ACTION</span>
                <h2>Rescue. Response. <span>People.</span></h2>
              </div>
              <p>
                Real-world emergency response photography illustrating the
                work of rescue and humanitarian teams.
              </p>
            </div>

            <div className="gallery-grid">
              {gallery.map((item, i) => (
                <button
                  className={`gallery-item gallery-item-${i + 1}`}
                  key={item.title}
                  onClick={() => setActiveImage(item)}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="gallery-overlay">
                    <small>{item.category}</small>
                    <strong>{item.title}</strong>
                    <i>↗</i>
                  </span>
                </button>
              ))}
            </div>
            <p className="gallery-disclaimer">
              Illustrative photographs of emergency response activities.
              They are not presented as ERICC's own operation records.
            </p>
          </div>
        </section>

        <section className="safety">
          <div className="container safety-layout">
            <div>
              <span className="section-kicker">ROAD SAFETY IS EVERYONE'S RESPONSIBILITY</span>
              <h2>Be alert. Be prepared. <span>Protect lives.</span></h2>
            </div>
            <a href="#contact" className="button white-button">
              Connect With ERICC <span>↗</span>
            </a>
          </div>
        </section>

        <section className="marshal section" id="marshal">
          <div className="container marshal-layout">
            <div className="marshal-copy">
              <span className="section-kicker">COMMUNITY PARTICIPATION</span>
              <h2>
                Become a
                <span> Rescue Marshal.</span>
              </h2>
              <p>
                Interested in contributing to road safety awareness,
                emergency preparedness and community support? Register your
                interest in participating in the Rescue Marshal initiative.
              </p>
              <div className="marshal-benefits">
                <div><span>01</span> Support road safety awareness</div>
                <div><span>02</span> Encourage emergency preparedness</div>
                <div><span>03</span> Participate in community initiatives</div>
              </div>
            </div>

            <form className="marshal-form" onSubmit={submitMarshal}>
              <div className="form-heading">
                <span>RESCUE MARSHAL PROGRAMME</span>
                <h3>Register your interest</h3>
                <p>Complete the form and our team can follow up with you.</p>
              </div>
              <label>Full name</label>
              <input
                required
                value={marshal.name}
                onChange={(e) => setMarshal({ ...marshal, name: e.target.value })}
                placeholder="Your full name"
              />
              <label>Phone number</label>
              <input
                required
                type="tel"
                value={marshal.phone}
                onChange={(e) => setMarshal({ ...marshal, phone: e.target.value })}
                placeholder="Your phone number"
              />
              <label>Email address</label>
              <input
                required
                type="email"
                value={marshal.email}
                onChange={(e) => setMarshal({ ...marshal, email: e.target.value })}
                placeholder="Your email"
              />
              <label>Location</label>
              <input
                required
                value={marshal.location}
                onChange={(e) => setMarshal({ ...marshal, location: e.target.value })}
                placeholder="City or state"
              />
              <label>Why would you like to participate?</label>
              <textarea
                required
                value={marshal.reason}
                onChange={(e) => setMarshal({ ...marshal, reason: e.target.value })}
                placeholder="Tell us briefly..."
                rows="3"
              />
              <button className="button red-button form-button" type="submit">
                Submit Expression of Interest ↗
              </button>
              <small>Submitting opens your email app to send your details to ERICC.</small>
            </form>
          </div>
        </section>

        <section className="faq section">
          <div className="container faq-layout">
            <div>
              <span className="section-kicker">NEED CLARITY?</span>
              <h2>Frequently asked <span>questions.</span></h2>
              <p>Find out more about ERICC and the ways you can connect with us.</p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <div className="faq-item" key={faq.q}>
                  <button
                    onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}
                    aria-expanded={activeFaq === i}
                  >
                    <span>{faq.q}</span>
                    <b>{activeFaq === i ? "−" : "+"}</b>
                  </button>
                  {activeFaq === i && <p>{faq.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy">
              <span className="section-kicker">GET IN TOUCH</span>
              <h2>
                Let's make
                <span> communication count.</span>
              </h2>
              <p>
                For enquiries, information or Rescue Marshal participation,
                contact the Emergency Rescue Information Control Centre.
              </p>

              <div className="contact-entry">
                <span>☎</span>
                <div>
                  <small>PHONE LINES</small>
                  {phones.map((phone) => (
                    <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="contact-entry">
                <span>✉</span>
                <div>
                  <small>EMAIL</small>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>
              <div className="contact-entry">
                <span>⌖</span>
                <div>
                  <small>LOCATION</small>
                  <p>Ministry of Works & Transport Building, Agodi, Ibadan, Oyo State.</p>
                </div>
              </div>
              <a className="whatsapp-link" href={wa("Hello ERICC, I would like to make an enquiry.")} target="_blank" rel="noreferrer">
                Message us on WhatsApp ↗
              </a>
            </div>

            <form className="contact-form" onSubmit={submitContact}>
              <span className="section-kicker">SEND AN ENQUIRY</span>
              <h3>How can we help?</h3>
              <div className="form-row">
                <div>
                  <label>Your name</label>
                  <input
                    required
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label>Phone number</label>
                  <input
                    required
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    placeholder="Phone number"
                  />
                </div>
              </div>
              <label>Enquiry subject</label>
              <select
                value={contact.subject}
                onChange={(e) => setContact({ ...contact, subject: e.target.value })}
              >
                <option>General enquiry</option>
                <option>Emergency information</option>
                <option>Rescue Marshal programme</option>
                <option>Partnership enquiry</option>
                <option>Road safety awareness</option>
              </select>
              <label>Your message</label>
              <textarea
                required
                rows="5"
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
                placeholder="Write your message here..."
              />
              <button type="submit" className="button red-button form-button">
                Send Enquiry ↗
              </button>
              <small>This form opens your email application. It does not dispatch emergency services.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-about">
            <a href="#home" className="brand footer-brand">
              <span className="brand-symbol"><span>E</span><i></i></span>
              <span className="brand-name">ERICC<small>EMERGENCY RESCUE INFORMATION</small></span>
            </a>
            <p>
              Emergency information, rescue coordination and road safety
              awareness. Working towards safer roads and better-informed
              communities.
            </p>
          </div>
          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#about">About ERICC</a>
            <a href="#services">Our Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#marshal">Rescue Marshal</a>
          </div>
          <div className="footer-column">
            <h4>CONTACT</h4>
            {phones.map((phone) => (
              <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>{phone}</a>
            ))}
            <a href={`mailto:${email}`}>{email}</a>
          </div>
          <div className="footer-column">
            <h4>IMPORTANT</h4>
            <p>
              ERICC is not a substitute for official emergency response
              agencies. For immediate danger, contact the appropriate
              emergency service directly.
            </p>
            <a href="https://rescueteamnigeria.org.ng/" target="_blank" rel="noreferrer">
              Rescue Team Nigeria ↗
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <span>© {new Date().getFullYear()} ERICC. All rights reserved.</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>

      <a className="floating-contact" href="tel:07034640202" aria-label="Call ERICC">
        ☎
      </a>

      {activeImage && (
        <div className="lightbox" onClick={() => setActiveImage(null)}>
          <button aria-label="Close image">✕</button>
          <img src={activeImage.image} alt={activeImage.title} />
          <strong>{activeImage.title}</strong>
        </div>
      )}
    </div>
  );
}

export default App;
