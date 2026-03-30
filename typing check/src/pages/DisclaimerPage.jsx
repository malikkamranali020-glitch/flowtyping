"use client"
import React from 'react';
import { Bell, User } from 'lucide-react';

const DisclaimerPage = () => {
    return (
        <div className="hf-disclaimer-container">
            <style>
                {`
                    /* --- Core Reset and Fonts --- */
                    .hf-disclaimer-container {
                        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                        min-height: 100vh;
                        background-color: #ffffff;
                        color: #1f2937;
                    }
                    
                    /* --- Header Styles --- */
                    .hf-disclaimer-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: 1rem 2rem;
                        border-bottom: 1px solid #f3f4f6;
                        max-width: 1200px;
                        margin: 0 auto;
                    }

                    .hf-disclaimer-logo {
                        font-size: 1.25rem;
                        font-weight: 700;
                        color: #1f2937;
                    }
                    
                    .hf-disclaimer-nav {
                        display: none; /* Hidden on mobile */
                        gap: 2rem;
                        align-items: center;
                        font-size: 0.9375rem;
                        font-weight: 500;
                    }

                    @media (min-width: 768px) {
                        .hf-disclaimer-nav {
                            display: flex;
                        }
                    }
                    
                    .hf-disclaimer-nav-link {
                        color: #4b5563;
                        text-decoration: none;
                        transition: color 150ms ease;
                        padding: 0.5rem 0;
                    }
                    
                    .hf-disclaimer-nav-link:hover {
                        color: #2563EB;
                    }
                    
                    .hf-disclaimer-profile {
                        display: flex;
                        align-items: center;
                        gap: 1.5rem;
                        color: #4b5563;
                    }
                    
                    .hf-disclaimer-bell-icon {
                        cursor: pointer;
                    }

                    .hf-disclaimer-avatar {
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        overflow: hidden;
                        border: 2px solid #e5e7eb;
                        cursor: pointer;
                    }
                    
                    .hf-disclaimer-avatar-img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        display: block;
                    }

                    /* --- Main Content Section --- */
                    .hf-disclaimer-main-content {
                        padding: 4rem 1.5rem 6rem;
                        max-width: 900px;
                        margin: 0 auto;
                        line-height: 1.6;
                    }

                    @media (min-width: 768px) {
                        .hf-disclaimer-main-content {
                            padding: 6rem 2rem 8rem;
                        }
                    }

                    .hf-disclaimer-heading {
                        font-size: 2.25rem;
                        font-weight: 800;
                        margin-bottom: 2rem;
                        color: #1f2937;
                    }

                    .hf-disclaimer-paragraph {
                        font-size: 1rem;
                        color: #4b5563;
                        margin-bottom: 1.5rem;
                    }

                    /* --- Footer Styles --- */
                    .hf-disclaimer-footer {
                        border-top: 1px solid #f3f4f6;
                    }

                    .hf-disclaimer-footer-nav {
                        display: flex;
                        justify-content: center;
                        gap: 2rem;
                        padding: 1.5rem 1rem 0.75rem;
                    }

                    .hf-disclaimer-footer-link {
                        text-decoration: none;
                        font-size: 0.875rem;
                        color: #4b5563;
                        transition: color 150ms ease;
                    }
                    
                    .hf-disclaimer-footer-link:hover {
                        color: #1f2937;
                    }

                    .hf-disclaimer-copyright {
                        font-size: 0.8rem;
                        color: #6b7280;
                        text-align: center;
                        padding-bottom: 1.5rem;
                    }
                `}
            </style>
            <main className="hf-disclaimer-main-content">
                <h1 className="hf-disclaimer-heading">Disclaimer</h1> 
                <p className="hf-disclaimer-paragraph">
                    The information provided on this website is for general informational purposes only and should not be construed as medical advice. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
                </p>
                <p className="hf-disclaimer-paragraph">
                    While we strive to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose. Any reliance you place on such information is therefore strictly at your own risk.
                </p>
                <p className="hf-disclaimer-paragraph">
                    In no event will we be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.
                </p>
                <p className="hf-disclaimer-paragraph">
                    Through this website, you may be able to link to other websites which are not under the control of HealthFirst. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.
                </p>
                <p className="hf-disclaimer-paragraph">
                    Every effort is made to keep the website up and running smoothly. However, HealthFirst takes no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control.
                </p>
                <p className="hf-disclaimer-paragraph">
                    The content on this website is protected by copyright and may not be reproduced, distributed, or used in any manner without the express written permission of HealthFirst. All trademarks and logos displayed on this website are the property of their respective owners.
                </p>
            </main>
        </div>
    );
};
export default DisclaimerPage;
