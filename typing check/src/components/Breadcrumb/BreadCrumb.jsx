"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BreadcrumbSection = ({
  backgroundImage = "/assets/hero.avif",
}) => {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter((segment) => segment);

  const formatText = (text) =>
    text
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const pageTitle =
    pathSegments.length === 0
      ? "Home"
      : formatText(pathSegments[pathSegments.length - 1]);

  // BreadcrumbList JSON-LD schema
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://typingspeedcheck.com/",
    },
    ...pathSegments.map((segment, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name: formatText(segment),
      item: `https://typingspeedcheck.com/${pathSegments
        .slice(0, index + 1)
        .join("/")}`,
    })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <section
      className="breadcrumb-section d-flex align-items-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="overlay"></div>

      <div className="container text-center position-relative z-2">
        <h1 className="breadcrumb-title">{pageTitle}</h1>

        <nav aria-label="breadcrumb" className="mt-3">
          <ol className="breadcrumb justify-content-center mb-0">
            <li className="breadcrumb-item">
              <Link href="/">Home</Link>
            </li>

            {pathSegments.map((segment, index) => {
              const href = "/" + pathSegments.slice(0, index + 1).join("/");
              const isLast = index === pathSegments.length - 1;

              return (
                <li
                  key={index}
                  className={`breadcrumb-item ${isLast ? "active" : ""}`}
                  aria-current={isLast ? "page" : undefined}
                >
                  {isLast ? (
                    formatText(segment)
                  ) : (
                    <Link href={href}>{formatText(segment)}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
};

export default BreadcrumbSection;