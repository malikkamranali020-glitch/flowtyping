"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import styled from "styled-components";
import Link from "next/link";
import { features, steps } from "@/data/features";

export default function Features() {
  return (
    <div className="bg-light min-vh-100">

      {/* ===== Hero Section ===== */}
      <section className="container text-center py-5">
        <h1 className="fw-bold display-5 gradient-text mb-3">
          Typing Speed Test Features — Built to Help You Improve WPM
        </h1>
        <p className="text-muted fs-5 w-75 mx-auto">
          Explore our powerful typing practice tools — real-time WPM tracking,
          accuracy analysis, and free typing tests designed for all skill levels.
        </p>
      </section>

      {/* ===== Features Grid ===== */}
      <section className="container pb-5">
        <div className="row g-4">
          {features.map((feature, i) => (
            <div className="col-md-6 col-lg-3" key={i}>
              <div className="custom-card text-center h-100 p-4 rounded-4">
                {feature.icon}
                <h5 className="fw-semibold mt-3">{feature.title}</h5>
                <p className="text-muted small">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== How It Works ===== */}
      <section className="container py-5 text-center">
        <h2 className="fw-bold mb-4 gradient-text">How It Works</h2>
        <p className="text-muted mb-5 w-75 mx-auto">
          Simple, fast, and effective — get started in just a few easy steps.
        </p>

        <div className="row g-4">
          {steps.map((step, i) => (
            <div className="col-md-6 col-lg-3" key={i}>
              <div className="custom-card p-4 rounded-4 h-100">
                {step.icon}
                <h6 className="fw-semibold mt-3">{step.title}</h6>
                <p className="text-muted small">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Stats Section ===== */}
      <section className="container py-5">
        <div className="custom-card p-5 rounded-4 text-center">
          <h2 className="fw-bold mb-4 gradient-text">Our Global Impact</h2>

          <div className="row justify-content-center g-4 mt-4">
            {[
              { number: "10K+", label: "Typing Tests Completed" },
              { number: "5K+", label: "Active Users" },
              { number: "45", label: "Avg. WPM Speed" },
              { number: "50+", label: "Countries Joined" },
            ].map((stat, i) => (
              <div className="col-12 col-sm-6 col-lg-3 d-flex justify-content-center" key={i}>
                <div className="circle-stat">
                  <h3 className="fw-bold text-primary">{stat.number}</h3>
                  <p className="mb-0">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="text-center py-5">
        <StyledWrapper>
          <Link href="/">
            <button className="btn custom-btn">
              Start Typing Test
            </button>
          </Link>
        </StyledWrapper>
      </section>

      {/* ===== Static Styles ===== */}
      <style jsx>{`
        .custom-card {
          background: white;
          border: none;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
        }

        .gradient-text {
          background: linear-gradient(90deg, #0d6efd, #6610f2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
}

const StyledWrapper = styled.div`
  .button {
    cursor: pointer;
    padding: 10px 24px;
    font-size: 18px;
    border-radius: 34px;
    border: 1px solid black;
    background: transparent;
    font-weight: 600;
    transition: 0.2s ease;
  }

  .button:hover {
    background: black;
    color: white;
  }
`;