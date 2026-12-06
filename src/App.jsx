import { useEffect, useState } from "react";
import "./App.css";
import logo from "./assets/reigners.jpeg";
import photo1 from "./assets/1.jpeg";
import photo2 from "./assets/2.jpeg";
import photo4 from "./assets/4.jpeg";
import photo5 from "./assets/5.jpeg";
import video3 from "./assets/3.mp4";

const mediaItems = [
  { type: "image", src: photo1, alt: "Community members gathered at an outreach event" },
  { type: "image", src: photo2, alt: "Children learning together in a classroom" },
  { type: "image", src: photo4, alt: "Community supplies prepared for distribution" },
  { type: "image", src: photo5, alt: "Volunteers and families at a community event" },
  { type: "video", src: video3, alt: "A video from a Reigners Initiative community event" },
];

const focusAreas = [
  {
    number: "01",
    title: "Learning & education",
    description:
      "We believe children deserve the chance to learn, grow and imagine a brighter future.",
    image: photo2,
    alt: "Children taking part in a classroom lesson",
  },
  {
    number: "02",
    title: "Essential community support",
    description:
      "Practical support, offered with care and dignity, can make a meaningful difference.",
    image: photo4,
    alt: "Supplies gathered for a community outreach",
  },
  {
    number: "03",
    title: "Community partnerships",
    description:
      "Lasting progress starts by listening, working together and honoring local strengths.",
    image: photo1,
    alt: "Community members coming together at an outreach",
  },
];

function App() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [supportStatus, setSupportStatus] = useState("idle");
  const [supportForm, setSupportForm] = useState({
    name: "",
    email: "",
    supportType: "Volunteer",
    message: "",
  });

  const selectedMedia =
    selectedIndex !== null ? mediaItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + mediaItems.length) % mediaItems.length,
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % mediaItems.length,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const handleSupportChange = (event) => {
    const { name, value } = event.target;
    if (supportStatus !== "idle") setSupportStatus("idle");
    setSupportForm((current) => ({ ...current, [name]: value }));
  };

  const handleSupportSubmit = async (event) => {
    event.preventDefault();
    setSupportStatus("submitting");

    try {
      const payload = new URLSearchParams({
        "form-name": "support",
        ...supportForm,
      });
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: payload.toString(),
      });

      if (!response.ok) throw new Error("Failed to submit support form");

      setSupportStatus("success");
      setSupportForm({
        name: "",
        email: "",
        supportType: "Volunteer",
        message: "",
      });
    } catch {
      setSupportStatus("error");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <div className="topline">
        <div className="container topline-inner">
          <span>Caring, our priority.</span>
          <a href="#contact">
            Contact us <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Reigners Initiative home">
            <img src={logo} alt="" className="logo-img" />
            <span className="brand-name">
              Reigners Initiative
              <span>For the Needy</span>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <nav
            className={`nav${menuOpen ? " nav-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#work" onClick={closeMenu}>Program areas</a>
            <a href="#stories" onClick={closeMenu}>Community stories</a>
            <a href="#involved" onClick={closeMenu}>Get involved</a>
            <a className="nav-cta" href="#involved" onClick={closeMenu}>
              Support our work <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Reigners Initiative for the Needy · Ghana</p>
              <h1>Care is where <em>change</em> begins.</h1>
              <p className="hero-lede">
                Across Ghana&apos;s Eastern Region and Greater Accra, we bring
                people together to support children, families and communities
                with compassion, dignity and practical care.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#involved">
                  Be part of it <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#about">
                  Discover our purpose <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-note">
                <span className="note-mark" aria-hidden="true">“</span>
                <p>Small acts of care can open the door to a brighter future.</p>
              </div>
            </div>

            <div className="hero-visual">
              <img
                src={photo1}
                alt="Community members gathered during a Reigners Initiative outreach"
                className="hero-image"
              />
              <div className="hero-caption">
                <span className="caption-dot" />
                <span>Showing up for one another</span>
                <span className="caption-arrow" aria-hidden="true">↗</span>
              </div>
              <span className="hero-stamp" aria-hidden="true">CARE<br />FIRST</span>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>Rooted in compassion</span>
            <span className="hero-bottom-line" />
            <span>Focused on people</span>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="container intro-grid">
            <div className="section-heading">
              <p className="eyebrow">Who we are</p>
              <h2>Compassion, with <em>purpose.</em></h2>
            </div>
            <div className="intro-copy">
              <p>
                Reigners Initiative for the Needy brings people together to
                support children, families and communities across Ghana&apos;s
                Eastern Region and Greater Accra, with care and dignity.
              </p>
              <p>
                Our purpose is to encourage learning, respond to practical
                needs and create opportunities for people to thrive.
              </p>
              <a className="text-link" href="#work">
                What guides our work <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="container">
            <div className="work-heading">
              <div className="section-heading">
                <p className="eyebrow">Program areas</p>
                <h2>Care that meets <em>real needs.</em></h2>
              </div>
              <p>
                Our work centers on learning, practical support and community
                partnership. Specific initiatives should be shaped by needs
                identified with the people and communities involved.
              </p>
            </div>
            <div className="work-grid">
              {focusAreas.map((area) => (
                <article className="work-card" key={area.number}>
                  <div className="work-image-wrap">
                    <img src={area.image} alt={area.alt} className="work-image" />
                    <span className="work-number">{area.number}</span>
                  </div>
                  <div className="work-card-copy">
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="belief-section">
          <div className="container belief-inner">
            <span className="belief-mark" aria-hidden="true">✳</span>
            <p className="eyebrow">Our promise</p>
            <h2>“Caring, our priority.”</h2>
            <p className="belief-copy">
              A promise to see people first, act with compassion and keep
              showing up for one another.
            </p>
          </div>
        </section>

        <section className="stories-section section-pad" id="stories">
          <div className="container">
            <div className="stories-heading">
              <div className="section-heading">
                <p className="eyebrow">Community stories</p>
                <h2>Moments of <em>care in action.</em></h2>
              </div>
              <p>
                A look at the people, places and moments behind our work.
              </p>
            </div>
            <div className="gallery-grid">
              {mediaItems.map((item, index) => (
                <button
                  key={item.src}
                  className={`gallery-item${index === 0 ? " gallery-item-featured" : ""}`}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View ${item.alt}`}
                >
                  {item.type === "image" ? (
                    <img src={item.src} alt={item.alt} className="gallery-image" />
                  ) : (
                    <span className="gallery-video-thumb">
                      <video className="gallery-image" muted playsInline preload="metadata">
                        <source src={item.src} type="video/mp4" />
                      </video>
                      <span className="play-badge" aria-hidden="true">▶</span>
                      <span className="video-label">Watch a moment</span>
                    </span>
                  )}
                  {item.type === "image" && (
                    <span className="gallery-open" aria-hidden="true">↗</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="involved-section" id="involved">
          <div className="container involved-grid">
            <div className="involved-copy">
              <p className="eyebrow">There is a place for you</p>
              <h2>Good things happen when we <em>show up.</em></h2>
              <p>
                Whether you would like to volunteer, partner with us or learn
                how to give, we would love to hear from you.
              </p>
              <a
                className="button button-light"
                href="mailto:info@reignerinitiative.org?subject=Supporting%20Reigners%20Initiative"
              >
                Ask us how to give <span aria-hidden="true">↗</span>
              </a>
              <p className="giving-note">
                We&apos;ll share giving options directly—no payment details are
                collected on this website.
              </p>
            </div>

            <div className="support-card">
              <div className="support-card-heading">
                <span className="support-icon" aria-hidden="true">✳</span>
                <div>
                  <p className="eyebrow">Start a conversation</p>
                  <h3>How would you like to help?</h3>
                </div>
              </div>
              <form
                className="support-form"
                name="support"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSupportSubmit}
              >
                <input type="hidden" name="form-name" value="support" />
                <p className="honeypot">
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" />
                  </label>
                </p>
                <div className="form-row">
                  <label>
                    Your name
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={supportForm.name}
                      onChange={handleSupportChange}
                      required
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={supportForm.email}
                      onChange={handleSupportChange}
                      required
                    />
                  </label>
                </div>
                <label>
                  I&apos;m interested in
                  <select
                    name="supportType"
                    value={supportForm.supportType}
                    onChange={handleSupportChange}
                  >
                    <option>Volunteer</option>
                    <option>Partner / Sponsor</option>
                    <option>In-kind Donation</option>
                    <option>Mentorship / Professional Service</option>
                    <option>Learning about giving</option>
                  </select>
                </label>
                <label>
                  A little more about it
                  <textarea
                    name="message"
                    rows="3"
                    value={supportForm.message}
                    onChange={handleSupportChange}
                    placeholder="Tell us what you have in mind"
                    required
                  />
                </label>
                <button
                  className="button button-primary form-submit"
                  type="submit"
                  disabled={supportStatus === "submitting"}
                >
                  {supportStatus === "submitting" ? "Sending..." : "Send a message"}
                  <span aria-hidden="true">↗</span>
                </button>
                {supportStatus === "success" && (
                  <p className="form-feedback success-text" role="status">
                    Thank you for reaching out. We&apos;ll be in touch soon.
                  </p>
                )}
                {supportStatus === "error" && (
                  <p className="form-feedback error-text" role="alert">
                    We couldn&apos;t send your message just now. Please try again
                    or email us at info@reignerinitiative.org.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {selectedMedia && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={selectedMedia.alt}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            className="modal-close"
            type="button"
            aria-label="Close gallery"
            onClick={() => setSelectedIndex(null)}
          >
            ×
          </button>
          <button
            className="modal-nav modal-prev"
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + mediaItems.length) % mediaItems.length);
            }}
          >
            ‹
          </button>
          <div className="modal-body" onClick={(event) => event.stopPropagation()}>
            {selectedMedia.type === "image" ? (
              <img src={selectedMedia.src} alt={selectedMedia.alt} className="modal-content" />
            ) : (
              <video className="modal-content" controls autoPlay>
                <source src={selectedMedia.src} type="video/mp4" />
              </video>
            )}
            <p className="modal-caption">{selectedMedia.alt}</p>
          </div>
          <button
            className="modal-nav modal-next"
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % mediaItems.length);
            }}
          >
            ›
          </button>
        </div>
      )}

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#home" aria-label="Reigners Initiative home">
              <img src={logo} alt="" className="logo-img" />
              <span className="brand-name">
                Reigners Initiative
                <span>For the Needy</span>
              </span>
            </a>
            <p>Caring, our priority. Hope, built together.</p>
          </div>
          <div className="footer-links">
            <p className="eyebrow">Explore</p>
            <a href="#about">About us</a>
            <a href="#work">Program areas</a>
            <a href="#stories">Community stories</a>
            <a href="#involved">Get involved</a>
          </div>
          <div className="footer-contact" id="contact">
            <p className="eyebrow">Keep in touch</p>
            <a href="mailto:info@reignerinitiative.org">
              info@reignerinitiative.org
            </a>
            <a className="footer-contact-cta" href="#involved">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Reigners Initiative for the Needy</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
