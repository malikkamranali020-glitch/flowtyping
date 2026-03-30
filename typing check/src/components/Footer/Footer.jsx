"use client"
import Link from "next/link"
import {  ArrowRight } from "lucide-react"
import { quickLinks, categories } from "@/data/staticData"

export default function Footer() {
  return (
    <footer className="custom-footer text-white position-relative">
      {/* Gradient Divider */}
      <div
        style={{
          height: "1px",
          width: "100%",
        }}
      ></div>

      <div className="container py-5">
        <div className="row g-4">
          {/* About Section */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="h3 mb-3 navbar-brand"><img src="/assets/typing1.png" alt="TypingSpeedCheck — Free Typing Speed Test" /></div>
            <p className="small mb-4">
              TypingSpeedCheck is your free online typing speed test and WPM tracker. Practice typing, check your speed, and improve your words per minute — all for free.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-sm-6 col-lg-3">
            <h3 className="h6 mb-3">Quick Links</h3>
            <ul className="list-unstyled small">
              {quickLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <Link href={link.href} className="text-white text-decoration-none d-flex gap-1">
                    <ArrowRight size={14} className="opacity-50 arrow-icon" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Categories */}
          <div className="col-12 col-sm-6 col-lg-3">
            <h3 className="h6 mb-3">Top Categories</h3>
            <ul className="list-unstyled small">
              {categories.map((category, index) => (
                <li key={index} className="mb-2">
                  <Link
                    href={`${category.href}`}
                    className="text-white text-decoration-none d-flex  gap-1"
                  >
                    <ArrowRight size={14} className="opacity-50 arrow-icon" />
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-sm-6 col-lg-3">
            <h3 className="h6 mb-3">Improve Your Typing</h3>
            <p className="small mb-3">Get weekly typing tips, WPM improvement guides, and free practice resources delivered to your inbox.</p>
            <form className="position-relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="form-control rounded-pill pe-5"
              />
              <button
                type="submit"
                className="btn btn-primary position-absolute top-0 end-0 bottom-0 rounded-pill"
                style={{ margin: "2px" }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-top border-secondary">
        <div className="container py-3 text-center small">
          © {new Date().getFullYear()} Typingspeedcheck. All rights reserved.Developed by  <a className="foot-link" href="https://oxmite.com" target="_blank">Oxmite Digital Ltd</a>
        </div>
      </div>
    </footer>
  )
}