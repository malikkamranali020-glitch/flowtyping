import React from 'react';
import {additionalOptions, quickAccess, recentTickets} from '@/data/support'
const Support = () => {
    const SupportCard = ({ icon: Icon, title, description, color }) => (
        <div className="acme-support-card" style={{ '--icon-color': color }}>
            <div className="acme-support-card-icon-wrapper">
                <Icon size={24} className="acme-support-card-icon" />
            </div>
            <div className="acme-support-card-content">
                <h3 className="acme-support-card-title">{title}</h3>
                <p className="acme-support-card-description">{description}</p>
            </div>
        </div>
    );
    return (
        <div className="acme-support-container">
            <style>
                {`
                    /* --- Core Reset and Fonts --- */
                    .acme-support-container {
                        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                        min-height: 100vh;
                        background-color: #f9fafb; /* Light Gray Background */
                        color: #1f2937;
                    }
                    
                    /* --- Header Styles --- */
                    .acme-support-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: 1rem 2rem;
                        background-color: #ffffff;
                        border-bottom: 1px solid #e5e7eb;
                    }

                    .acme-support-logo {
                        display: flex;
                        align-items: center;
                        font-size: 1.125rem;
                        font-weight: 700;
                        color: #1f2937;
                    }

                    .acme-support-logo-icon {
                        margin-right: 0.25rem;
                        color: #1f2937; 
                    }
                    
                    .acme-support-nav {
                        display: none; /* Hide standard links on mobile to save space */
                        gap: 1.5rem;
                        align-items: center;
                        font-size: 0.9375rem;
                        font-weight: 500;
                        color: #4b5563;
                    }

                    @media (min-width: 768px) {
                        .acme-support-nav {
                            display: flex;
                        }
                    }
                    
                    .acme-support-nav-link {
                        color: inherit;
                        text-decoration: none;
                        transition: color 150ms ease;
                        padding: 0.5rem 0;
                    }
                    
                    .acme-support-nav-link:hover {
                        color: #1f2937;
                    }
                    
                    .acme-support-profile-actions {
                        display: flex;
                        align-items: center;
                        gap: 1.25rem;
                        color: #4b5563;
                    }
                    
                    .acme-support-icon-btn {
                        cursor: pointer;
                        transition: color 150ms ease;
                        display: none; /* Hide on mobile to save space */
                    }
                    
                    @media (min-width: 768px) {
                        .acme-support-icon-btn {
                            display: block;
                        }
                    }

                    .acme-support-icon-btn:hover {
                        color: #1f2937;
                    }

                    .acme-support-avatar {
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        overflow: hidden;
                        border: 2px solid #e5e7eb;
                        cursor: pointer;
                    }
                    
                    .acme-support-avatar-img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        display: block;
                    }

                    /* --- Main Layout Grid --- */
                    .acme-support-layout {
                        padding: 2rem 1rem;
                        max-width: 1200px;
                        margin: 0 auto;
                        display: grid;
                        grid-template-columns: 1fr;
                        gap: 2.5rem;
                    }

                    @media (min-width: 1024px) {
                        .acme-support-layout {
                            grid-template-columns: 2fr 1fr; /* Two-column layout on desktop */
                            padding: 3rem 2rem;
                        }
                    }

                    /* --- Main Content Title Area --- */
                    .acme-support-hero-heading {
                        grid-column: 1 / -1; /* Spans all columns */
                        margin-bottom: 1.5rem;
                        padding-top: 1rem;
                    }
                    
                    .acme-support-main-title {
                        font-size: 2.25rem;
                        font-weight: 800;
                        margin-bottom: 0.5rem;
                    }

                    .acme-support-subtitle {
                        font-size: 1rem;
                        color: #4b5563;
                        font-weight: 500;
                    }

                    /* --- Left Column Sections (Tickets & Recommendations) --- */
                    .acme-support-left-col {
                        display: flex;
                        flex-direction: column;
                        gap: 2.5rem;
                    }

                    .acme-support-section-title {
                        font-size: 1.5rem;
                        font-weight: 700;
                        margin-bottom: 1.25rem;
                    }

                    /* --- Recent Tickets Style --- */
                    .acme-support-ticket {
                        padding: 1rem 0;
                        border-bottom: 1px solid #e5e7eb;
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-start;
                    }
                    
                    .acme-support-ticket:last-of-type {
                        border-bottom: none;
                        margin-bottom: 1.5rem;
                    }

                    .acme-support-ticket-info {
                        max-width: 80%;
                    }

                    .acme-support-ticket-id {
                        font-size: 1.125rem;
                        font-weight: 600;
                        margin-bottom: 0.25rem;
                    }

                    .acme-support-ticket-status {
                        font-size: 0.875rem;
                        color: #4b5563;
                        line-height: 1.4;
                        margin-bottom: 0.5rem;
                    }
                    
                    .acme-support-ticket-details {
                        font-size: 0.875rem;
                        color: #1e40af; /* Blue link */
                        font-weight: 600;
                        text-decoration: none;
                        cursor: pointer;
                    }

                    .acme-support-ticket-time {
                        font-size: 0.875rem;
                        color: #9ca3af;
                        white-space: nowrap;
                    }

                    .acme-support-view-all-btn {
                        background-color: #e5e7eb;
                        color: #1f2937;
                        padding: 0.75rem 1.5rem;
                        border-radius: 0.5rem;
                        border: none;
                        cursor: pointer;
                        font-weight: 600;
                        font-size: 1rem;
                        width: 100%;
                        transition: background-color 150ms ease;
                    }
                    
                    .acme-support-view-all-btn:hover {
                        background-color: #d1d5db;
                    }

                    /* --- Personalized Recommendations Style --- */
                    .acme-support-recommendation {
                        padding: 1rem 0;
                        border-bottom: 1px solid #e5e7eb;
                    }

                    .acme-support-recommendation:last-of-type {
                        border-bottom: none;
                    }

                    .acme-support-rec-title {
                        font-size: 1rem;
                        font-weight: 600;
                        margin-bottom: 0.25rem;
                    }

                    .acme-support-rec-description {
                        font-size: 0.875rem;
                        color: #4b5563;
                        line-height: 1.4;
                        margin-bottom: 0.5rem;
                    }

                    .acme-support-rec-link {
                        font-size: 0.875rem;
                        color: #1e40af; /* Blue link */
                        font-weight: 600;
                        text-decoration: none;
                        cursor: pointer;
                    }

                    /* --- Right Column Sections (Quick Access & Additional Options) --- */
                    .acme-support-right-col {
                        display: flex;
                        flex-direction: column;
                        gap: 2.5rem;
                    }

                    /* --- Support Card Styles --- */
                    .acme-support-card {
                        padding: 1rem;
                        background-color: #ffffff;
                        border-radius: 0.5rem;
                        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
                        display: flex;
                        gap: 1rem;
                        align-items: center;
                        cursor: pointer;
                        transition: box-shadow 150ms ease, transform 150ms ease;
                    }

                    .acme-support-card:hover {
                        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                        transform: translateY(-1px);
                    }

                    .acme-support-card-icon-wrapper {
                        display: inline-flex;
                        padding: 0.75rem;
                        background-color: var(--icon-color, #e5e7eb); /* Icon color background */
                        color: #ffffff;
                        border-radius: 0.375rem;
                        flex-shrink: 0;
                    }

                    .acme-support-card-icon {
                        color: #ffffff;
                    }

                    .acme-support-card-title {
                        font-size: 1rem;
                        font-weight: 600;
                        margin-bottom: 0.25rem;
                    }

                    .acme-support-card-description {
                        font-size: 0.875rem;
                        color: #4b5563;
                    }
                `}
            </style>
            <main className="acme-support-layout"> 
                <section className="acme-support-hero-heading">
                    <h1 className="acme-support-main-title">Customer Support</h1>
                    <p className="acme-support-subtitle">
                        We're here to help. Choose from the options below to get assistance.
                    </p>
                </section>
                <div className="acme-support-left-col">
                    <div>
                        <h2 className="acme-support-section-title">Recent Support Tickets</h2>
                        <div>
                            {recentTickets.map((ticket) => (
                                <div key={ticket.id} className="acme-support-ticket">
                                    <div className="acme-support-ticket-info">
                                        <div className="acme-support-ticket-id">Ticket #{ticket.id}: {ticket.title}</div>
                                        <p className="acme-support-ticket-status">
                                            Status: {ticket.status}
                                        </p>
                                        <a href="#" className="acme-support-ticket-details">View Details</a>
                                    </div>
                                    <div className="acme-support-ticket-time">{ticket.time}</div>
                                </div>
                            ))}
                        </div>
                        <button className="acme-support-view-all-btn">View All Tickets</button>
                    </div>
                    <div>
                        <h2 className="acme-support-section-title">Personalized Recommendations</h2>
                        <div className="acme-support-recommendation">
                            <h3 className="acme-support-rec-title">Troubleshooting common login issues</h3>
                            <p className="acme-support-rec-description">
                                Based on your recent login attempts, we recommend this article.
                            </p>
                            <a href="#" className="acme-support-rec-link">Read Article</a>
                        </div> 
                        <div className="acme-support-recommendation">
                            <h3 className="acme-support-rec-title">Guide to setting up your new device</h3>
                            <p className="acme-support-rec-description">
                                Since you just purchased a new device, this guide might be helpful.
                            </p>
                            <a href="#" className="acme-support-rec-link">Read Guide</a>
                        </div>
                    </div>
                </div>
                <div className="acme-support-right-col">
                    <div>
                        <h2 className="acme-support-section-title">Quick Access</h2>
                        {quickAccess.map((option, index) => (
                            <SupportCard key={index} {...option} />
                        ))}
                    </div>
                    <div>
                        <h2 className="acme-support-section-title">Additional Support Options</h2>
                        {additionalOptions.map((option, index) => (
                            <SupportCard key={index} {...option} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Support;
