function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Get In Touch</h2>

      <div className="contact-container">
        
        {/* Left Side - Info */}
        <div className="contact-info">
          <h3>Let's Talk</h3>
          <p>I’m open to new opportunities and collaborations.</p>

          <p><strong>Email:</strong> your@email.com</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
        </div>

        {/* Right Side - Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>

      </div>
    </section>
  );
}

export default Contact;