import React from 'react'
import AboutPage from '@/pages/AboutPage'

export const metadata = {
  title: "About Us — Our Mission to Help You Improve Typing Speed",
  description:
    "Learn about TypingSpeedCheck — our mission is to help every student, professional, and beginner improve their typing speed and accuracy with free typing practice tools online.",
  alternates: {
    canonical: "https://typingspeedcheck.com/about-us",
  },
  openGraph: {
    title: "About TypingSpeedCheck — Free Typing Speed Test Platform",
    description:
      "Discover the team behind TypingSpeedCheck and how our free WPM test and typing practice tools help you type faster and smarter.",
    url: "https://typingspeedcheck.com/about-us",
  },
}

const page = () => {
  return (
    <div>
      <AboutPage />
    </div>
  )
}

export default page
