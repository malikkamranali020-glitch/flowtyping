import Link from "next/link";

export const metadata = {
  title: "404 — Page Not Found | TypingSpeedCheck",
  description:
    "Oops! This page doesn't exist on TypingSpeedCheck. Head back to take your free typing speed test or check your WPM online.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px 20px",
      }}
    >
      <h1 style={{ fontSize: "5rem", fontWeight: "800", color: "#00c057" }}>
        404
      </h1>
      <h2 style={{ fontSize: "1.5rem", fontWeight: "600", marginBottom: "12px" }}>
        Page Not Found
      </h2>
      <p style={{ color: "#6c757d", maxWidth: "480px", marginBottom: "32px" }}>
        This page doesn&apos;t exist on TypingSpeedCheck. But your typing
        practice doesn&apos;t have to stop — take a free typing speed test or
        explore our WPM test online right now.
      </p>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/" className="btn custom-btn">
          Take Free Typing Speed Test
        </Link>
        <Link href="/typing-course" className="btn btn-outline-secondary">
          Explore Typing Courses
        </Link>
      </div>
    </div>
  );
}
