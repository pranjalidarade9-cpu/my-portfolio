function Contact() {
    return (
<section className="section contact-section" id="contact">
          <h2>Let’s work together</h2>
          <p>
            Have a project in mind or an opportunity to discuss? Send me a message.
          </p>

         <form
            className="contact-form"
             action="https://formspree.io/f/mwlbvpra"
            method="POST"
          >
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required />

            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="5" required />

            <button className="button primary" type="submit">Send message</button>
          </form>

          <div className="contact-links">
            <a href="https://github.com/your-username"
              target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/your-username/"
              target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </section>
    )
}

export default Contact;