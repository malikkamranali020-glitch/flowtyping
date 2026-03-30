import React from "react";
import { BsSpeedometer2, BsBullseye, BsShieldCheck, BsLaptop } from "react-icons/bs";
// import "./WhyChooseUs.css"

const WhyChooseUs = () => {
  return (
    <section className="why-section py-5">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-md-6">
            <span className="cta-badge">WHY CHOOSE US</span>

            <h2 className="fw-bold mt-3 h1">
              Improve Your Typing Speed Smarter
            </h2>

            <p className="text-muted mt-3">
              Practice with real-time analytics and boost your typing
              performance with accurate results.
            </p>

            <div className="mt-4">

              <div className="feature-item">
                <BsSpeedometer2 className="feature-icon" />
                <span>Real-Time WPM Tracking</span>
              </div>

              <div className="feature-item">
                <BsBullseye className="feature-icon" />
                <span>Instant Accuracy Calculation</span>
              </div>

              <div className="feature-item">
                <BsShieldCheck className="feature-icon" />
                <span>No Signup Required</span>
              </div>

              <div className="feature-item">
                <BsLaptop className="feature-icon" />
                <span>100% Free & Responsive</span>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="col-md-6 text-center mt-4 mt-md-0">
            <img
              src="/assets/home-image.webp"
              alt="Improve typing speed with free WPM test online at TypingSpeedCheck"
              className="img-fluid"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;