import React from 'react'
import CourseContentPage from '@/pages/CourseContentPage'

export const metadata = {
  title: "Free Typing Course Online — Improve Typing Speed Level by Level",
  description:
    "Start our free typing course online and improve your typing speed from beginner to advanced. Structured WPM practice levels designed to help you check typing speed and type faster every day.",
  alternates: {
    canonical: "https://typingspeedcheck.com/typing-course",
  },
  openGraph: {
    title: "Free Typing Course — Improve Typing Speed Online | TypingSpeedCheck",
    description:
      "Structured typing practice free online — from beginner to advanced. Improve your WPM with our level-based typing course at TypingSpeedCheck.com.",
    url: "https://typingspeedcheck.com/typing-course",
  },
}

const page = () => {
  return (
    <>
      <CourseContentPage />
    </>
  )
}

export default page

