import React from 'react'
import ContactUsPage from '@/pages/ContactUsPage'

export const metadata = {
  title: "Contact Us — Get in Touch with TypingSpeedCheck",
  description:
    "Have questions about our free typing speed test or WPM test online? Contact the TypingSpeedCheck team — we're here to help you improve your typing speed.",
  alternates: {
    canonical: "https://typingspeedcheck.com/contact-us",
  },
  openGraph: {
    title: "Contact TypingSpeedCheck — Free Typing Speed Test Support",
    description:
      "Reach out to us for support, feedback, or questions about our typing speed test and WPM test online tools.",
    url: "https://typingspeedcheck.com/contact-us",
  },
}

const page = () => {
  return (
    <>
      <ContactUsPage />
    </>
  )
}

export default page
