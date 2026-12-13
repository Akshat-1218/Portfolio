import React, { useState } from "react";
import "./Contact.scss";
import { mobileNumber, email } from "../../constants/contactConstants";

/**
 * @author Sisvanthkumar Sathivadivel
 * @description Contact component for the portfolio website. This section includes a form for visitors to get in touch, as well as contact information and social media links.
 * @returns Contact section with a form to get in touch, including contact information and social links.
 * The form sends messages to Formspree asynchronously and reports the result without leaving the page.
 * 
 */
export default function Contact() {
  const [submissionStatus, setSubmissionStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmissionStatus("submitting");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        console.error(`Contact form submission failed with status ${response.status}.`);
        setSubmissionStatus("error");
        return;
      }

      form.reset();
      setSubmissionStatus("success");
    } catch (error) {
      console.error("Contact form submission failed.", error);
      setSubmissionStatus("error");
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__bg" aria-hidden="true" />

      <div className="contact-header">
        <p className="contact-sub-heading">06. Contact</p>
        <h2>GET IN TOUCH</h2>
        <p className="contact-description">
          Computer Science & Engineering student focused on full-stack development and currently seeking software development internships.
        </p>
      </div>

      <div className="contact__container">

        <div className="contact__left">
          <h2 className="contact__title">
            Let’s build <br />
            something <br />
            <span className="contact__titleAccent">useful.</span>
          </h2>

          <p className="contact__desc">
            I'm Akshat Pandey, an aspiring full-stack developer who enjoys turning ideas into practical, user-friendly applications. If you have an internship opportunity or a project to discuss, I'd love to connect.
          </p>

          <div className="contact__info">
            <a className="contact__email" href={`mailto:${email}`}>
              {email}
            </a>
            <div className="contact__phone">{mobileNumber}</div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="contact__card">
          <form
            className="contact__form"
            action="https://formspree.io/f/xzegrezz" 
            method="POST"
            onSubmit={handleSubmit}
            aria-busy={submissionStatus === "submitting"}
            onKeyDownCapture={(e) => {
              const isField =
                e.target instanceof HTMLInputElement ||
                e.target instanceof HTMLTextAreaElement ||
                e.target instanceof HTMLSelectElement ||
                e.target.isContentEditable;

              if (isField && e.key === " ") e.stopPropagation();
            }}
          >
            {/* optional extras */}
            <input type="hidden" name="_subject" value="Portfolio Contact" />
            <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />

            <label className="field">
              <span className="field__label">NAME</span>
              <input
                className="field__input"
                name="name"
                placeholder="Your name"
                required
                autoComplete="name"
              />
            </label>

            <label className="field">
              <span className="field__label">EMAIL</span>
              <input
                className="field__input"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </label>

            <label className="field">
              <span className="field__label">MESSAGE</span>
              <textarea
                className="field__textarea"
                name="message"
                placeholder="Share an internship opportunity, project idea, or message..."
                rows={5}
                required
              />
            </label>

            <button
              type="submit"
              className="contact__btn"
              disabled={submissionStatus === "submitting"}
            >
              {submissionStatus === "submitting" ? "SENDING..." : "SEND MESSAGE"}
            </button>
            {submissionStatus === "success" && (
              <p className="contact__formStatus contact__formStatus--success" role="status">
                Thanks for reaching out. Your message has been sent.
              </p>
            )}
            {submissionStatus === "error" && (
              <p className="contact__formStatus contact__formStatus--error" role="alert">
                Your message could not be sent. Please try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* FOOTER */}
      <div className="contact__footer">
        <div className="contact__footerInner">
          <div className="contact__copyright">
            © {new Date().getFullYear()} Akshat Pandey. All rights reserved.
          </div>

          <div className="contact__links">
            <a
              href="https://www.linkedin.com/in/akshat-pandey-a1b12a300"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Akshat-1218"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}