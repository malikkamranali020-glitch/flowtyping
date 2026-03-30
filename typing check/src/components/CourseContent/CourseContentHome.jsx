"use client";
import Link from "next/link";
import levels from "@/data/course";

const CourseContentHome = () => {
    return (
        <section className="course-section py-5">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title h1">
                        Free Typing Practice — Improve Your Typing Speed Level by Level
                    </h2>
                    <p className="section-subtitle">
                        Follow our structured WPM typing course — from beginner to advanced — and master typing with typed words, accuracy tracking, and real-time speed tests.
                    </p>
                </div>

                <div className="row g-4">
                    {levels.slice(0, 6).map((level) => (
                        <div key={level.id} className="col-md-6 col-lg-4">
                            <div className="modern-card h-100">

                                <div className="card-top">
                                    <span className="level-pill">
                                        Level {String(level.id).padStart(2, "0")}
                                    </span>
                                </div>

                                <div className="card-content">
                                    <h5>{level.title}</h5>
                                    <p>{level.description}</p>
                                </div>

                                <div className="card-footer">
                                    <Link
                                        href={`/typing-course/level-${level.id}`}
                                        className="learn-btn"
                                    >
                                        Start Learning →
                                    </Link>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
                <div className="d-flex justify-content-center align-items-center mt-5">
                    <Link href="/typing-course" className="btn custom-btn">
                        Explore All Levels
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default CourseContentHome;