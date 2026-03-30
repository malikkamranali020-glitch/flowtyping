"use client"
import React from "react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="hero-section d-flex flex-column justify-content-center align-items-center text-center p-3 sm:p-5">
      <div className="my-3 sm:my-5 hero-text">
        <img
          src="/assets/logo-success.svg"
          alt="TypingSpeedCheck — Free Typing Speed Test Online"
          className="hero-logo mb-4"
        />
        <h1 className="mb-3 fs-1">
          Free Typing Speed Test — Check Your WPM Online
        </h1>
        <h2 className="fs-4 fw-normal text-muted mb-0">
          Improve typing speed with free typing practice &amp; WPM test online
        </h2>
      </div>
      <Link
        href="https://www.youtube.com/watch?v=as7NxafufoQ"
        target="_blank"
        rel="noopener noreferrer"
        className="video-overlay mt-lg-5 mt-2"
        aria-label="Watch typing speed test tutorial on YouTube"
      >
        <div className="overlay-content d-flex flex-column flex-md-row justify-content-center align-items-center">
          <div className="mb-2 mb-md-0">
            <img src="/assets/video-icon.webp" alt="Play video tutorial" />
          </div>
          <h2 className="text-center text-md-start ms-md-3">Watch on YouTube</h2>
        </div>
      </Link>
    </section>
  );
};

export default HeroSection;

