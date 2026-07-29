import "./Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
  };

  return (
    <section id="Contact" className="contact-section">
      <h2>Contact Me</h2>

      <p className="contact-text">
        Have a project in mind or want to connect? Feel free to send me a
        message.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Message</label>

          <textarea
            rows="5"
            placeholder="Write your message..."
            required
          ></textarea>
        </div>

        <button type="submit" className="contact-btn">
          Send Message 🚀
        </button>
      </form>
    </section>
  );
}

export default Contact;