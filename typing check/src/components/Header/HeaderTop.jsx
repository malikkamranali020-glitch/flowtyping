"use client"
import React from "react";
import Link from "next/link";

const HeaderTop = () => {
  return (
    <div className="header-top pt-3 pb-1">
      <p>
        🎯 Free Typing Speed Test Online — Check Your WPM at{" "}
        <Link href="/" style={{ color: "inherit", fontWeight: "600" }}>
          TypingSpeedCheck.com
        </Link>
      </p>
    </div>
  );
};

export default HeaderTop;

