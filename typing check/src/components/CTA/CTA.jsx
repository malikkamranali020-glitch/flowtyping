"use client";
import React from "react";
import Link from "next/link";

const AboutCTA = () => {
  return (
    <section className="about-cta-section py-5">
      <div className="container">
        <div className="cta-wrapper text-center mx-auto">
          
          <span className="cta-badge mb-3">Improve Faster</span>

          <h2 className="cta-title mb-3 h1">
            Ready to Improve Your Typing Skills?
          </h2>

          <p className="cta-text mb-4">
            Practice daily, track your progress, and boost your speed with our
            interactive typing tests designed for all skill levels.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link href="/" className="btn custom-btn">
              Start Typing Test
            </Link>

            <Link href="/features" className="btn btn-outline-primary cta-btn-secondary">
              View Features
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutCTA;