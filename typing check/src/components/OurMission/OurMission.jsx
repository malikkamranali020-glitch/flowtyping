"use client";
import React from "react";
import { FaBolt, FaBullseye, FaSmile } from "react-icons/fa";
import Link from "next/link";
const OurMission = () => {
  return (
    <section className="mission-section py-5">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="mission-title mb-3 h1">Our Mission — Helping You Improve Typing Speed</h2>
            <p className="mission-text">
              At <span className="brand-name">TypingSpeedCheck</span>, our mission is to
              help individuals improve their typing speed and accuracy through
              a simple, engaging, and interactive platform.
            </p>
            <p className="mission-text">
              Whether you're a student, professional, or beginner, we provide
              real-time performance tracking and practical exercises to help
              you become faster and more confident with every keystroke.
            </p>

            <a href="/" className="btn custom-btn mission-btn mt-3">
              Take Free Typing Speed Test
            </a>
          </div>

          {/* Right Side Design Box */}
          <div className="col-lg-6 text-center">
            <div className="mission-card shadow-sm">
              <h4 className="mb-3">Why We Exist?</h4>
              <p>
                To make typing practice accessible, effective, and enjoyable
                for everyone.
              </p>
              <div className="stats-box mt-4">
                <div className="stat-card">
                  <FaBolt className="stat-icon" />
                  <h5>Fast</h5>
                  <p>Speed Focused</p>
                </div>

                <div className="stat-card">
                  <FaBullseye className="stat-icon" />
                  <h5>Accurate</h5>
                  <p>Error Tracking</p>
                </div>

                <div className="stat-card">
                  <FaSmile className="stat-icon" />
                  <h5>Simple</h5>
                  <p>User Friendly</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurMission;