import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    // Remove error when user starts typing
    setErrors((prev) => ({
      ...prev,
      [id]: "",
    }));

    setStatus("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("");

    if (!validateForm()) {
      return;
    }

    setIsSending(true);

    try {
      await emailjs.send(
        "service_lrf8rpg",
        "template_jfx0rni",
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: "e-Gn_6Nb5swm-i2ho",
        }
      );

      setStatus(
        "Message sent successfully! I'll get back to you soon."
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus(
        "Something went wrong. Please try again or contact me directly by email."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-heading">

        <p className="contact-label">
          GET IN TOUCH
        </p>

        <h2 className="contact-title">
          Let's build something{" "}
          <span>great.</span>
        </h2>

        <p className="contact-description">
          Have a project, opportunity, or just want to connect?
          Feel free to reach out. I'm always open to discussing
          new opportunities and ideas.
        </p>

      </div>

      <div className="contact-grid">

        {/* LEFT SIDE */}

        <div className="contact-info">

          <div className="contact-info-item">
            <div className="contact-icon">
              @
            </div>

            <div>
              <span>Email</span>

              <a href="mailto:harshmodi841@gmail.com">
                harshmodi841@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              in
            </div>

            <div>
              <span>LinkedIn</span>

              <a
                href="https://www.linkedin.com/in/harsh-modi-8595a1254"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/harsh-modi-8595a1254
              </a>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              GH
            </div>

            <div>
              <span>GitHub</span>

              <a
                href="https://github.com/HarshModi841"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/HarshModi841
              </a>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
        >

          {/* Name + Email */}

          <div className="contact-form-row">

            <div className="contact-field">

              <label htmlFor="name">
                Name
              </label>

              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className={errors.name ? "input-error" : ""}
              />

              {errors.name && (
                <span className="field-error">
                  {errors.name}
                </span>
              )}

            </div>

            <div className="contact-field">

              <label htmlFor="email">
                Email
              </label>

              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={errors.email ? "input-error" : ""}
              />

              {errors.email && (
                <span className="field-error">
                  {errors.email}
                </span>
              )}

            </div>

          </div>

          {/* Subject */}

          <div className="contact-field">

            <label htmlFor="subject">
              Subject
            </label>

            <input
              id="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What would you like to discuss?"
              className={errors.subject ? "input-error" : ""}
            />

            {errors.subject && (
              <span className="field-error">
                {errors.subject}
              </span>
            )}

          </div>

          {/* Message */}

          <div className="contact-field">

            <label htmlFor="message">
              Message
            </label>

            <textarea
              id="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className={errors.message ? "input-error" : ""}
            />

            {errors.message && (
              <span className="field-error">
                {errors.message}
              </span>
            )}

          </div>

          {/* Submit */}

          <button
            type="submit"
            className="contact-submit"
            disabled={isSending}
          >
            {isSending ? "Sending..." : "Send Message"}

            {!isSending && (
              <span>→</span>
            )}
          </button>

          {/* Success / Server Error */}

          {status && (
            <p
              className={`contact-status ${
                status.startsWith("Message sent")
                  ? "success"
                  : "error"
              }`}
            >
              {status}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;