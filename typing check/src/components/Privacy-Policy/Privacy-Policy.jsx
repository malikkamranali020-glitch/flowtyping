
"use client"
import React from 'react';
import { useEffect } from 'react';

import { policyCards } from '@/data/policyCards';
const PrivacyPolicy = () => {
     useEffect(() => {
          window.scrollTo(0, 0);
      }, []);

    const PolicyCard = ({ icon: Icon, title, content }) => (
        <div className="cc-privacy-card">
            <div className="cc-privacy-icon-wrapper">
                <Icon size={24} className="cc-privacy-icon" />
            </div>
            <h3 className="cc-privacy-card-title">{title}</h3>
            <p className="cc-privacy-card-content">{content}</p>
        </div>
    );
    return (
        <div className="cc-privacy-container">
            <style>
                {`
                 /* === Core Reset and Fonts === */
.cc-privacy-container {
  font-family: "Inter", "Segoe UI", Roboto, sans-serif;
  min-height: 100vh;
  background: #f9fafb;
  color: #1f2937;
  line-height: 1.6;
}

/* === Layout Utility === */
.cc-privacy-section-padding {
  padding: 5rem 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .cc-privacy-section-padding {
    padding: 7rem 2rem;
  }
}

/* === Header === */
.cc-privacy-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 2rem;
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
  box-shadow: 0 4px 6px rgba(0,0,0,0.03);
}

.cc-privacy-logo {
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: 800;
  color: #111827;
  letter-spacing: -0.02em;
}

.cc-privacy-logo-icon {
  margin-right: 0.6rem;
  color: #2563EB;
  font-size: 1.6rem;
}

.cc-privacy-nav-links {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  font-weight: 500;
}

.cc-privacy-nav-link {
  color: #4b5563;
  text-decoration: none;
  padding: 0.25rem 0;
  transition: all 0.2s ease;
}

.cc-privacy-nav-link:hover {
  color: #2563eb;
  font-weight: 600;
}

/* === Buttons === */
.cc-privacy-get-started-btn,
.cc-privacy-contact-sales-btn {
  font-weight: 600;
  padding: 0.6rem 1.25rem;
  border-radius: 0.6rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cc-privacy-get-started-btn {
  background-color: #2563eb;
  color: #fff;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.2);
}

.cc-privacy-get-started-btn:hover {
  background-color: #1d4ed8;
  transform: translateY(-2px);
}

.cc-privacy-contact-sales-btn {
  background: transparent;
  color: #2563eb;
  border: 1px solid #2563eb;
}

.cc-privacy-contact-sales-btn:hover {
  background: #eff6ff;
}

/* === Hero Section === */
.cc-privacy-hero {
  text-align: center;
  margin-bottom: 5rem;
}

.cc-privacy-main-heading {
  font-size: clamp(2.2rem, 5vw, 3rem);
  font-weight: 900;
  margin-bottom: 1rem;
  color: #111827;
}

.cc-privacy-sub-heading {
  font-size: 1.125rem;
  color: #6b7280;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.7;
}

/* === Grid (Cleaner, Nicer Layout) === */
.cc-privacy-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  margin-top: 2.5rem;
}

.cc-privacy-card {
  background: #ffffff;
  border-radius: 1rem;
  border: 1px solid #e5e7eb;
  padding: 2.5rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.04);
  transition: all 0.3s ease;
}

.cc-privacy-card:hover {
  box-shadow: 0 10px 24px rgba(0,0,0,0.08);
  transform: translateY(-3px);
}

.cc-privacy-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #2563eb20, #3b82f620);
  color: #2563eb;
  padding: 1rem;
  border-radius: 0.75rem;
  margin-bottom: 1.25rem;
  font-size: 1.75rem;
}

.cc-privacy-card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
}

.cc-privacy-card-content {
  color: #4b5563;
  font-size: 0.95rem;
  line-height: 1.7;
}

/* === Footer === */
.cc-privacy-footer {
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
  margin-top: 6rem;
}

.cc-privacy-footer-content {
  text-align: center;
  padding: 3rem 1.5rem;
  max-width: 1000px;
  margin: 0 auto;
}

.cc-privacy-footer-questions {
  font-size: 1.05rem;
  color: #4b5563;
  margin-bottom: 1rem;
}

.cc-privacy-email-link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 500;
}

.cc-privacy-email-link:hover {
  text-decoration: underline;
}

.cc-privacy-footer-nav {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin: 2rem 0;
}

.cc-privacy-footer-link {
  font-size: 0.9rem;
  color: #6b7280;
  text-decoration: none;
  transition: all 0.2s ease;
}

.cc-privacy-footer-link:hover {
  color: #2563eb;
  font-weight: 600;
}

.cc-privacy-copyright {
  font-size: 0.8rem;
  color: #9ca3af;
}

                `}
            </style>
            <main className="cc-privacy-section-padding">
                <section className="cc-privacy-hero">
                    <h1 className="cc-privacy-main-heading">
                        Your Privacy, Simplified.
                    </h1>
                    <p className="cc-privacy-sub-heading">
                        At TypingSpeedCheck, we believe your privacy should be easy to understand. Here&apos;s a clear breakdown of how we handle data from our free typing speed test platform.
                    </p>
                </section>
                <section>
                    <div className="cc-privacy-grid">
                        {policyCards.map((card, index) => (
                            <PolicyCard key={index} {...card} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};
export default PrivacyPolicy;
