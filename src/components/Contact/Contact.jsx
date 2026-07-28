import "./Contact.css";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    setIsSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus("success");

        form.current.reset();

        setIsSending(false);

        setTimeout(() => {
          setStatus("");
        }, 3000);
      })
      .catch((error) => {
        console.error(error);

        setStatus("error");

        setIsSending(false);

        setTimeout(() => {
          setStatus("");
        }, 3000);
      });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <h2>Contact Us</h2>

          <p>
            Have a question, suggestion, or feedback?
            We'd love to hear from you!
          </p>
        </div>

        {status === "success" && (
          <div className="success-message">
            ✅ Message sent successfully! We'll get back to you soon.
          </div>
        )}

        {status === "error" && (
          <div className="error-message">
            ❌ Failed to send your message. Please try again.
          </div>
        )}

        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
        >

          <div className="input-group">

            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
            />

          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Write your message..."
            required
          ></textarea>

          <button
            type="submit"
            disabled={isSending}
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;