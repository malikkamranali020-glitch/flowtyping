"use client";
import React, { useState } from "react";
import { Globe, Phone, Mail } from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const { name, email, subject, message } = formData;
    const recipient = "odl.official.info@gmail.com";

    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipient
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.open(gmailURL, "_blank");

    setLoading(false);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="premium-contact-container">
      <div className="container py-5">
        <div className="row premium-contact-wrapper shadow-sm">

          {/* LEFT SIDE - FORM */}
          <div className="col-lg-7 premium-form-section">
            <h2 className="mb-3">Get In Touch</h2>
            <p className="text-muted mb-4">
              Have questions about our free typing speed test or WPM test online? We&apos;d love to hear from you — reach out and we&apos;ll get back to you promptly.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-control premium-input"
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-control premium-input"
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-control premium-input"
                />
              </div>

              <div className="mb-3">
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-control premium-input"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn custom-btn"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* RIGHT SIDE - CONTACT INFO */}
          <div className="col-lg-5 premium-info-section">
            <h4 className="mb-4">Contact Information</h4>

            <div className="info-item">
              <Globe size={20} />
              <div>
                <strong>Website</strong>
                <p>typingspeedcheck.com</p>
              </div>
            </div>

            <div className="info-item">
              <Phone size={20} />
              <div>
                <strong>Phone</strong>
                <p>+92 300 0296319</p>
              </div>
            </div>

            <div className="info-item">
              <Mail size={20} />
              <div>
                <strong>Email</strong>
                <p>odl.official.info@gmail.com</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        .premium-contact-container {
          background: linear-gradient(135deg, #f8fbff, #eef3ff);
          min-height: 100vh;
        }

        .premium-contact-wrapper {
          background: #ffffff;
          border-radius: 20px;
          overflow: hidden;
        }

        .premium-form-section {
          padding: 50px;
        }

        .premium-info-section {
          background: #0d6efd;
          color: white;
          padding: 50px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .premium-input {
          border-radius: 10px;
          padding: 12px 15px;
          border: 1px solid #e0e0e0;
          transition: 0.3s ease;
        }

        .premium-input:focus {
          border-color: #0d6efd;
          box-shadow: 0 0 0 2px rgba(13, 110, 253, 0.1);
        }

        .premium-btn {
          background: #0d6efd;
          color: white;
          padding: 10px 25px;
          border-radius: 30px;
          border: none;
          transition: 0.3s ease;
        }

        .premium-btn:hover {
          background: #0b5ed7;
          transform: translateY(-2px);
        }

        .info-item {
          display: flex;
          gap: 15px;
          align-items: flex-start;
          margin-bottom: 25px;
        }

        .info-item p {
          margin: 0;
          opacity: 0.9;
        }

        @media (max-width: 991px) {
          .premium-info-section {
            border-top: 1px solid rgba(255,255,255,0.2);
          }
        }
      `}</style>
    </div>
  );
};

export default ContactUs;