function Hero() {
  return (
    <section className="hero" id="home">
      <p className="hero-intro">Hello, I'm</p>

      <h1>SK Tawfiq</h1>

      <h2>Junior Frontend Developer</h2>

      <p className="hero-description">
        I build responsive, user-friendly web interfaces
        and continuously improve my skills through practical
        projects and real-world development.
      </p>

      <div className="hero-actions">
        <a href="#projects" className="btn-primary">
          Explore My Projects
        </a>

        <a href="#contact" className="btn-secondary">
          Contact Me
        </a>
      </div>
    </section>
  )
}

export default Hero