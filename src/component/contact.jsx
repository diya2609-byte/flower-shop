
function Contact() {
  return (
    <section className="contact">
      <div className="contact-content">
        <p className="tagline">GET IN TOUCH</p>

        <h2>Let's Make Your Moments Special</h2>

        <p>
          Have a question or want to order a beautiful bouquet?
          We would love to hear from you.
        </p>

        <form className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>

          <button type="submit" className="primary-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
