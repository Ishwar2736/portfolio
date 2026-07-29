import "./About.css";

function About() {
  return (
    <section id="About" className="about-section">
      <h2>About Me</h2>

      <div className="about-container">
        <div className="about-image">
          <img
            src="/profile.jpeg"
            alt="Ishwar S Patil"
            width="350"
            height="350"
          />
        </div>

        <div className="about-content">
          <h3>Developer focused on clean design and reliable execution</h3>

          <p>
            I’m a web developer from Bengaluru who enjoys building responsive,
            user-friendly websites with modern tools like HTML, CSS,
            JavaScript, and React.
          </p>

          <p>
            I care about both the visual experience and the quality of the build,
            creating interfaces that feel polished, fast, and easy to maintain.
          </p>

          <a href="#Contact" className="about-btn">
            Let’s Connect
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;