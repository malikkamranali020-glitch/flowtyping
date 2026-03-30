"use client"
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import {faqs1, faqs2} from '@/data/faq'
const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const toggleFAQ = (array, index) => {
        const key = `${array}-${index}`;
        setOpenIndex(openIndex === key ? null : key)};
    const renderFAQs = (faqs, arrayName) => {
        return faqs.map((faq, index) => (
            <div key={index} className="mb-3">
                <div className="faq-btn w-100  rounded rounded-2 overflow-hidden">
                    <button
                        className={` faq-question w-100 text-start p-3 btn btn-link text-decoration-none d-block d-md-flex justify-content-md-between align-items-center ${openIndex === `${arrayName}-${index}` ? "fw-bold" : "fw-normal"
                            } text-dark`}
                        onClick={() => toggleFAQ(arrayName, index)}
                    >
                        {faq.question}
                        <FaChevronDown
                            className={`faq-icon transition-transform ${openIndex === `${arrayName}-${index}` ? "rotate-180" : ""
                                }`}
                        />
                    </button>
                    <div
                        className={`faq-answer ${openIndex === `${arrayName}-${index}` ? "open" : ""
                            } px-3 text-muted`}
                    >
                        {faq.answer}
                    </div>
                </div>
            </div>
        ));
    };
    return (
    <div className="container py-3 sm:py-5">
            <h2 className="fw-bold mb-2 h1">Frequently Asked Questions</h2>
            <p className="text-muted mb-4">Everything you need to know about our free typing speed test, WPM test online, and typing practice tools.</p>
            <div className="row">
                <div className="col-12  col-lg-6">{renderFAQs(faqs1, "faqs1")}</div>
                <div className="col-12  col-lg-6">{renderFAQs(faqs2, "faqs2")}</div>
            </div>
        </div>
    );
};
export default FAQ;
