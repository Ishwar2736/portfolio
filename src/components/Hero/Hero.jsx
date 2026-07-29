import "./Hero.css";

function Hero() {
  const hour = new Date().getHours();

  let greeting = "";

  if (hour < 12) {
    greeting = "Good Morning ☀️";
  } else if (hour < 17) {
    greeting = "Good Afternoon 🌤️";
  } else {
    greeting = "Good Evening 🌙";
  }

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        
        <h1>
          Hi, I’m <span className="highlight">Ishwar S Patil</span>
        </h1>

        <h2 className="greeting">{greeting}</h2>

        <p className="tagline">
          I build thoughtful web experiences with clean design, solid frontend development, and a focus on usability.
        </p>

        <div className="hero-buttons">
          <a href="#Projects" className="btn btn-primary">
            View My Work
          </a>

          <a href="#Contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-panel">
        <div className="hero-panel-card">
          <span className="hero-panel-label">Current focus</span>
          <strong>Frontend development and UI design</strong>
          <p>Focused on responsive interfaces that feel polished and easy to use.</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;