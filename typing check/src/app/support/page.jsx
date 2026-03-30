import React from 'react'
import Support from '@/pages/supportPage'

export const metadata = {
  title: "Support — Help Center for TypingSpeedCheck",
  description:
    "Need help with our free typing speed test or WPM test online? Visit the TypingSpeedCheck support center for guides, tips, and assistance to improve your typing speed.",
  alternates: {
    canonical: "https://typingspeedcheck.com/support",
  },
  openGraph: {
    title: "Support — TypingSpeedCheck Help Center",
    description:
      "Get support for our free WPM typing test. Find answers, guides, and tips to improve typing speed at TypingSpeedCheck.com.",
    url: "https://typingspeedcheck.com/support",
  },
}

const page = () => {
  return (
    <div>
      <Support />
    </div>
  )
}

export default page

