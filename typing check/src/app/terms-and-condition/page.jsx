import React from 'react'
import TermsAndConditions from '@/pages/termsAndConditionPage'

export const metadata = {
  title: "Terms & Conditions — TypingSpeedCheck",
  description:
    "Read the terms and conditions for using TypingSpeedCheck — the free typing speed test and WPM test online platform. Understand your rights and responsibilities.",
  alternates: {
    canonical: "https://typingspeedcheck.com/terms-and-condition",
  },
}

const page = () => {
  return (
    <div>
      <TermsAndConditions />
    </div>
  )
}

export default page

