"use client"
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleNavbar = () => setIsOpen(!isOpen);
  const closeNavbar = () => setIsOpen(false);

  return (
    <nav className="navbar custom-navbar py-3 shadow-sm position-relative">
      <div className="container d-flex justify-content-between align-items-center">

        {/* Logo */}
        <div className="navbar-left">
          <Link className="navbar-brand fw-bold d-flex align-items-center" href="/" onClick={closeNavbar} aria-label="TypingSpeedCheck — Home">
            <img src="/assets/typing1.png" alt="TypingSpeedCheck Logo" />
          </Link>
        </div>

        {/* Center Nav Links */}
        <div className="navbar-center d-none d-lg-flex flex-grow-1 justify-content-center">
          <ul className="navbar-nav d-flex flex-row gap-4 mb-0">
            <li className="nav-item">
              <Link className="nav-link" href="/" onClick={closeNavbar}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/about-us" onClick={closeNavbar}>About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/typing-course" onClick={closeNavbar}>Courses</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/features" onClick={closeNavbar}>Features</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/contact-us" onClick={closeNavbar}>Contact Us</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/support" onClick={closeNavbar}>Support</Link>
            </li>
          </ul>
        </div>

        {/* Right Button + Mobile Toggler */}
        <div className="navbar-right d-flex align-items-center">
          <div className="d-none d-lg-block">
            <Link href="/">
              <button className="btn custom-btn">Start typing...</button>
            </Link>
          </div>
          <button
            className="navbar-toggler myBtn border-0 d-lg-none ms-2"
            type="button"
            onClick={toggleNavbar}
          >
            {isOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && <div className="mobile-overlay" onClick={closeNavbar}></div>}

      {/* Mobile Drawer */}
      <div className={`collapse navbar-collapse custom-collapse ${isOpen ? "show" : ""}`}>
        <ul className="navbar-nav flex-column mt-5 gap-3">
          <li className="nav-item">
            <Link className="nav-link" href="/" onClick={closeNavbar}>Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/about-us" onClick={closeNavbar}>About</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/typing-course" onClick={closeNavbar}>Courses</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/features" onClick={closeNavbar}>Features</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/contact-us" onClick={closeNavbar}>Contact Us</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/support" onClick={closeNavbar}>Support</Link>
          </li>
          <div className="mt-3">
            <Link href="/">
              <button className="btn custom-btn">Start typing...</button>
            </Link>
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;