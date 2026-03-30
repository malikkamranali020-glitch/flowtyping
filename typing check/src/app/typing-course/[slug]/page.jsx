import levels from "@/data/course";
import Link from "next/link";
import BreadcrumbSection from "@/components/Breadcrumb/BreadCrumb";

// ✅ Dynamic metadata for each typing course level page
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const level = levels.find((lvl) => lvl.slug === slug);

  if (!level) {
    return {
      title: "Level Not Found | TypingSpeedCheck",
      description: "This typing course level could not be found.",
    };
  }

  return {
    title: `${level.title} — Free Typing Practice Level ${level.id} | TypingSpeedCheck`,
    description: `Practice typing with Level ${level.id}: ${level.title}. Improve your typing speed and check your WPM with our free structured typing course at TypingSpeedCheck.com.`,
    alternates: {
      canonical: `https://typingspeedcheck.com/typing-course/${level.slug}`,
    },
    openGraph: {
      title: `${level.title} — Typing Course Level ${level.id} | TypingSpeedCheck`,
      description: `Free typing practice — Level ${level.id}: ${level.title}. Improve your WPM and check typing speed at TypingSpeedCheck.com.`,
      url: `https://typingspeedcheck.com/typing-course/${level.slug}`,
    },
  };
}

// ✅ Pre-generate all known level slugs for static optimization
export function generateStaticParams() {
  return levels.map((level) => ({ slug: level.slug }));
}

// ✅ Server component — no "use client"
const LevelDetailPage = async ({ params }) => {
  const { slug } = await params;
  const level = levels.find((lvl) => lvl.slug === slug);

  if (!level) {
    return (
      <div className="container py-5 text-center">
        <h1 className="text-danger">Level Not Found</h1>
        <p className="text-muted">This typing course level does not exist.</p>
        <Link href="/typing-course" className="btn custom-btn mt-3">
          View All Typing Levels
        </Link>
      </div>
    );
  }

  // JSON-LD Course schema for rich results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${level.title} — Typing Course Level ${level.id}`,
    description: `Free typing practice course Level ${level.id}: ${level.title}. Improve your typing speed and WPM online at TypingSpeedCheck.com.`,
    provider: {
      "@type": "Organization",
      name: "TypingSpeedCheck",
      url: "https://typingspeedcheck.com",
    },
    url: `https://typingspeedcheck.com/typing-course/${level.slug}`,
  };

  return (
    <section className="level-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <BreadcrumbSection />

      <div className="container py-5">
        <div className="row g-5 align-items-start">

          {/* LEFT COLUMN: Content */}
          <div className="col-lg-7">

            {/* Level Badge */}
            <span className="level-badge mb-3 d-inline-block">
              Level {String(level.id).padStart(2, "0")}
            </span>

            {/* Title — H1 for correct heading hierarchy */}
            <h1 className="lesson-title mb-3">{level.title}</h1>

            {/* Description Highlight Box */}
            <div className="lesson-description mb-4">
              {level.description}
            </div>

            {/* Optional main image */}
            {level.image && (
              <div className="lesson-image-wrapper mb-4">
                <img
                  src={level.image}
                  alt={`${level.title} — typing course level ${level.id}`}
                  className="img-fluid rounded"
                />
              </div>
            )}

            {/* Step-by-step content */}
            <div className="lesson-steps">
              {level.content.map((item, index) => (
                <div key={index} className="step-card">
                  <div className="step-number">{index + 1}</div>
                  <div className="step-content">
                    <h6 className="mb-1">Step {index + 1}</h6>
                    <p className="mb-0">{item}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA with internal linking */}
            <div className="d-flex gap-3 flex-wrap mt-4">
              <Link href="/" className="btn custom-btn">
                Take Free Typing Speed Test
              </Link>
              <Link href="/typing-course" className="btn btn-outline-secondary">
                All Typing Levels →
              </Link>
            </div>

          </div>

          {/* RIGHT COLUMN: Media */}
          <div className="col-lg-5">
            <div className="level-media">
              {/* Images */}
              {level.images &&
                level.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${level.title} typing practice — level ${level.id} step ${idx + 1}`}
                    className="img-fluid rounded mb-4"
                  />
                ))}

              {/* Videos */}
              {level.videos &&
                level.videos.map((vid, idx) => (
                  <div key={idx} className="mb-4 ratio ratio-16x9">
                    <iframe
                      src={vid}
                      title={`Typing practice video — ${level.title} Level ${level.id}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LevelDetailPage;