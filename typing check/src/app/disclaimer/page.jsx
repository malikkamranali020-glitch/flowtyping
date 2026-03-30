import React from 'react'
import DisclaimerPage from '@/pages/DisclaimerPage'

export const metadata = {
  title: "Disclaimer — TypingSpeedCheck",
  description:
    "Read the disclaimer for TypingSpeedCheck — the free typing speed test and WPM test online tool. Results and content are provided for informational purposes.",
  alternates: {
    canonical: "https://typingspeedcheck.com/disclaimer",
  },
}

const page = () => {
  return (
    <div>
      <DisclaimerPage />
    </div>
  )
}

export default page

