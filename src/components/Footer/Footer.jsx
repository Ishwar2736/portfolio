import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <h3 className="footer-logo">Ishwar S Patil</h3>

        <p className="footer-text">
          &copy; {year} Ishwar S Patil. All Rights Reserved.
        </p>

        <div className="footer-social">
          <a
            href="https://www.linkedin.com/in/ishwar-patil-542611353/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Ishwar2736"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:your_email@example.com">
            Email
          </a>
        </div>

        <p className="footer-made">
          Built with ❤️ using React
        </p>
      </div>
    </footer>
  );
}

export default Footer;