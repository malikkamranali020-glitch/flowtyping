import React from "react";
import { newFeatures } from "@/data/features";
import Link from "next/link";
const FeaturesPreview = () => {



  return (
    <section className="features-section">
        <div className="hr"><hr /></div>
      <div className="container py-5">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold h1">Powerful Typing Features</h2>
          <p className="text-muted">
            Everything you need to improve your typing performance.
          </p>
        </div>

        {/* Dynamic Grid */}
        <div className="row">
          {newFeatures.map((feature, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>
              <div className="feature-card text-center">
                <div className="feature-card-icon">
                  {feature.icon}
                </div>
                <h5 className="mt-3">{feature.title}</h5>
                <p className="text-muted">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-4">
          <Link href="/features" className="btn custom-btn px-4">
            View All Features
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturesPreview;