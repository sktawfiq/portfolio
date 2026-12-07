import SocialLinks from "./SocialLinks.jsx"

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <h2>Let's Connect</h2>

      <p>
        I'm interested in junior frontend and web development
        opportunities, collaboration, and learning from other
        developers.
      </p>

      <p>
        Feel free to reach out to discuss opportunities or projects.
      </p>

      <a
        className="btn-primary"
        href="mailto:YOUR_EMAIL@example.com"
      >
        Email Me
      </a>

      <SocialLinks />

      <a
        className="resume-link"
        href="mailto:YOUR_EMAIL@example.com?subject=Resume%20Request"
      >
        Request My Resume
      </a>
    </section>
  )
}

export default Contact