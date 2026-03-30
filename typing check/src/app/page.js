import React from 'react'
import HomePage from '@/pages/HomePage'

export const metadata = {
  title: "Free Typing Speed Test Online — Check Your WPM | TypingSpeedCheck",
  description:
    "Take our free typing speed test online and check your WPM instantly. Practice typing, improve your typing speed, and track accuracy with our WPM test — no signup needed at TypingSpeedCheck.com.",
  alternates: {
    canonical: "https://typingspeedcheck.com/",
  },
  openGraph: {
    title: "Free Typing Speed Test Online — Check Your WPM",
    description:
      "Check your typing speed with our free WPM test online. Improve typing speed with structured typing practice at TypingSpeedCheck.com.",
    url: "https://typingspeedcheck.com/",
  },
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How Can I Improve My Typing Speed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Practice consistently with proper ten-finger technique using the home-row layout. Take a free typing speed test at TypingSpeedCheck.com regularly to track your WPM. Aim for 10-15 minutes of focused typing practice every day.",
      },
    },
    {
      "@type": "Question",
      name: "What Is a WPM Test Online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A WPM test online measures how many words you type correctly per minute. At TypingSpeedCheck.com, our free WPM test tracks your speed and accuracy in real time and gives you instant results.",
      },
    },
    {
      "@type": "Question",
      name: "What Is the Average Typing Speed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The average person types between 38 and 40 words per minute (WPM). Professional typists typically average 65-75 WPM. Check your typing speed at TypingSpeedCheck.com to see where you rank.",
      },
    },
    {
      "@type": "Question",
      name: "Is TypingSpeedCheck a Free Typing Test?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — TypingSpeedCheck is 100% free with no signup required. Take our free WPM test online at typingspeedcheck.com and get instant results anytime.",
      },
    },
    {
      "@type": "Question",
      name: "How Many WPM Is a Good Typing Speed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most professional work, 50-60 WPM is good. Advanced positions require 80-95 WPM. Use our free typing practice at TypingSpeedCheck.com to improve your WPM progressively.",
      },
    },
  ],
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TypingSpeedCheck",
  url: "https://typingspeedcheck.com",
  description:
    "Free online typing speed test and WPM tracker. Check your typing speed, improve WPM, and practice typing for free at TypingSpeedCheck.com.",
  sameAs: [],
}

const page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HomePage />
    </>
  )
}

export default page

