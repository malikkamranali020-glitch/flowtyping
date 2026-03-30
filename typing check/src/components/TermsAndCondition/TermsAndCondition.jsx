"use client"
import React, { useEffect } from 'react';
import { termsCards } from '@/data/terms';
const TermsAndConditions = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const TermsCard = ({ icon: Icon, title, content }) => (
        <div className="cc-terms-card">
            <div className="cc-terms-icon-wrapper">
                <Icon size={24} className="cc-terms-icon" />
            </div>
            <h3 className="cc-terms-card-title">{title}</h3>
            <p className="cc-terms-card-content">{content}</p>
        </div>
    );
    return (
        <div className="cc-terms-container">
            <style>
                {`
                    .cc-terms-container {
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                        min-height: 100vh;
                        background-color: #ffffff;
                        color: #1f2937;
                    }
                    .cc-terms-section-padding {
                        padding: 4rem 1.5rem;
                        max-width: 1200px;
                        margin: 0 auto;
                    }
                    @media (min-width: 768px) {
                        .cc-terms-section-padding {
                            padding: 6rem 2rem;
                        }
                    }
                    .cc-terms-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: 1rem 2rem;
                        border-bottom: 1px solid #f3f4f6;
                    }
                    .cc-terms-logo {
                        display: flex;
                        align-items: center;
                        font-size: 1.25rem;
                        font-weight: 700;
                        color: #1f2937;
                    }
                    .cc-terms-logo-icon {
                        margin-right: 0.5rem;
                        color: #2563EB;
                    }
                    .cc-terms-nav-links {
                        display: flex;
                        gap: 1.5rem;
                        align-items: center;
                        font-size: 0.875rem;
                        font-weight: 500;
                    }
                    .cc-terms-nav-link {
                        color: #4b5563;
                        text-decoration: none;
                        transition: color 150ms ease;
                        padding: 0.5rem 0;
                        display: none;
                    }
                    @media (min-width: 768px) {
                        .cc-terms-nav-link {
                            display: block;
                        }
                    }
                    .cc-terms-nav-link:hover {
                        color: #2563EB;
                        font-weight: 600;
                    }
                    .cc-terms-get-started-btn {
                        background-color: #2563EB;
                        color: #ffffff;
                        padding: 0.5rem 1rem;
                        border-radius: 0.5rem;
                        border: none;
                        cursor: pointer;
                        font-weight: 600;
                        transition: background-color 150ms ease;
                    }
                    .cc-terms-get-started-btn:hover {
                        background-color: #1D4ED8;
                    }
                    .cc-terms-contact-sales-btn {
                        background-color: transparent;
                        color: #2563EB;
                        padding: 0.5rem 1rem;
                        border-radius: 0.5rem;
                        border: 1px solid #2563EB;
                        cursor: pointer;
                        font-weight: 600;
                        transition: background-color 150ms ease, color 150ms ease;
                        display: none;
                    }
                    @media (min-width: 768px) {
                        .cc-terms-contact-sales-btn {
                            display: block;
                        }
                    }
                    .cc-terms-contact-sales-btn:hover {
                        background-color: #F3F4F6;
                    }
                    .cc-terms-hero {
                        text-align: center;
                        margin-bottom: 4rem;
                    }
                    .cc-terms-main-heading {
                        font-size: 2.5rem;
                        font-weight: 800;
                        line-height: 1.1;
                        margin-bottom: 1rem;
                    }
                    .cc-terms-sub-heading {
                        font-size: 1.125rem;
                        color: #4b5563;
                        max-width: 700px;
                        margin: 0 auto;
                        line-height: 1.5;
                    }
                    .cc-terms-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                        gap: 2rem;
                        margin-top: 2.5rem;
                    }
                    .cc-terms-card {
                        background: #ffffff;
                        border-radius: 1rem;
                        border: 1px solid #e5e7eb;
                        padding: 2.5rem;
                        box-shadow: 0 4px 10px rgba(0,0,0,0.04);
                        transition: all 0.3s ease;
                    }
                    .cc-terms-card:hover {
                        box-shadow: 0 10px 24px rgba(0,0,0,0.08);
                        transform: translateY(-3px);
                    }
                    .cc-terms-icon-wrapper {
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
                    .cc-terms-card-title {
                        font-size: 1.25rem;
                        font-weight: 700;
                        color: #111827;
                        margin-bottom: 0.5rem;
                    }
                    .cc-terms-card-content {
                        color: #4b5563;
                        font-size: 0.95rem;
                        line-height: 1.7;
                    }
                    .cc-terms-footer {
                        border-top: 1px solid #f3f4f6;
                        margin-top: 5rem;
                    }
                    .cc-terms-footer-content {
                        max-width: 1200px;
                        margin: 0 auto;
                        padding: 2rem 1.5rem;
                        text-align: center;
                    }
                    .cc-terms-footer-questions {
                        font-size: 1rem;
                        color: #4b5563;
                        margin-bottom: 1.5rem;
                    }
                    .cc-terms-email-link {
                        color: #2563EB;
                        text-decoration: none;
                        font-weight: 500;
                        transition: color 150ms ease;
                    }
                    .cc-terms-email-link:hover {
                        text-decoration: underline;
                        color: #1D4ED8;
                    }
                    .cc-terms-footer-nav {
                        display: flex;
                        justify-content: center;
                        gap: 2rem;
                        margin-bottom: 1.5rem;
                    }
                    .cc-terms-footer-link {
                        text-decoration: none;
                        font-size: 0.875rem;
                        color: #4b5563;
                        transition: color 150ms ease;
                    }
                    .cc-terms-footer-link:hover, .cc-terms-footer-link.active {
                        color: #2563EB;
                        font-weight: 600;
                    }
                    .cc-terms-copyright {
                        font-size: 0.8rem;
                        color: #6b7280;
                    }
                `}
            </style>

            <main className="cc-terms-section-padding">
                <section className="cc-terms-hero">
                    <h1 className="cc-terms-main-heading">Terms and Conditions of Use</h1>
                    <p className="cc-terms-sub-heading">
                        Welcome to TypingSpeedCheck! These terms govern your use of our free typing speed test and WPM test online. Please read carefully before using our platform.
                    </p>
                </section>

                <section>
                    <div className="cc-terms-grid">
                        {termsCards.map((card, index) => (
                            <TermsCard key={index} {...card} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default TermsAndConditions;
