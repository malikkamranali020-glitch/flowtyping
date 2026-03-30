import { FaArrowLeft } from "react-icons/fa";
import React from "react";
import Link from "next/link";
import { blogs } from "@/data/blogs";

// ✅ Dynamic metadata for each blog post (SEO)
export async function generateMetadata({ params }) {
  const { id } = await params;
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return {
      title: "Blog Not Found | TypingSpeedCheck",
      description: "This blog post could not be found on TypingSpeedCheck.",
    };
  }

  return {
    title: `${blog.title} | TypingSpeedCheck`,
    description: blog.des,
    alternates: {
      canonical: `https://typingspeedcheck.com/blogs/${blog.id}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.des,
      url: `https://typingspeedcheck.com/blogs/${blog.id}`,
      type: "article",
      images: blog.banner
        ? [{ url: blog.banner, alt: blog.title }]
        : undefined,
    },
    other: {
      "article:published_time": blog.date,
    },
  };
}

// ✅ Generate static params for known blog IDs
export function generateStaticParams() {
  return blogs.map((blog) => ({ id: String(blog.id) }));
}

// ✅ Server Component — no "use client" so metadata works
const BlogDetail = async ({ params }) => {
  const { id } = await params;
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return (
      <h2 className="text-center text-danger py-5">Blog not found</h2>
    );
  }

  // JSON-LD Article schema for rich results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.des,
    datePublished: blog.date,
    author: {
      "@type": "Person",
      name: "M Kamran",
      url: "https://typingspeedcheck.com/about-us",
    },
    publisher: {
      "@type": "Organization",
      name: "TypingSpeedCheck",
      url: "https://typingspeedcheck.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://typingspeedcheck.com/blogs/${blog.id}`,
    },
  };

  return (
    <div className="container py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="row justify-content-between">
        {/* Author Sidebar */}
        <div className="col-12 col-md-4 d-none d-md-block">
          <div className="p-3 text-center sticky-top" style={{ top: "100px" }}>
            <img
              src="/assets/image.png"
              alt="M Kamran — Typing Speed Expert at TypingSpeedCheck"
              className="rounded-circle mx-auto mb-3"
              width="180"
              height="180"
            />
            <h5 className="mb-1">M Kamran</h5>
            <p className="text-muted small mb-3">
              Typing speed enthusiast and founder of TypingSpeedCheck.com.
              Passionate about helping people improve their WPM and build
              better typing habits through free online typing practice.
            </p>
            <Link href="/about-us" className="btn custom-btn btn-sm">
              About the Author
            </Link>
          </div>
        </div>

        {/* Blog Content */}
        <div className="col-12 col-md-7">
          <p className="text-muted mb-2">{blog.date}</p>
          <h1 className="mb-3">{blog.title}</h1>
          <p className="lh-lg mb-4 text-muted">{blog.content1}</p>

          {blog.video && (
            <div className="ratio ratio-16x9 mb-5">
              <iframe
                src={blog.video}
                title={blog.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}

          <p className="lh-lg">{blog.content2}</p>

          {/* Internal Linking CTA */}
          <div className="mt-5 p-4 rounded" style={{ background: "var(--bs-light, #f8f9fa)" }}>
            <p className="mb-2 fw-semibold">Ready to improve your typing speed?</p>
            <div className="d-flex gap-3 flex-wrap">
              <Link href="/" className="btn custom-btn btn-sm">
                Take Free Typing Speed Test
              </Link>
              <Link href="/typing-course" className="btn btn-outline-secondary btn-sm">
                Start Typing Course
              </Link>
            </div>
          </div>

          <div className="btn-cont mt-4">
            <Link href="/" className="custom-back-btn" aria-label="Back to homepage">
              <FaArrowLeft />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
