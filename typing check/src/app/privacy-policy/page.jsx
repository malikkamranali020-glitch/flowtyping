import React from 'react'
import PrivacyPolicy from '@/pages/privacyPolicyPage'

export const metadata = {
  title: "Privacy Policy — TypingSpeedCheck",
  description:
    "Read the privacy policy of TypingSpeedCheck — your trusted free typing speed test and WPM test online platform. We are committed to protecting your data.",
  alternates: {
    canonical: "https://typingspeedcheck.com/privacy-policy",
  },
}

const page = () => {
  return (
    <div>
      <PrivacyPolicy />
    </div>
  )
}

export default page

