import React from 'react'
import BreadcrumbSection from '@/components/Breadcrumb/BreadCrumb'
import OurMission from '@/components/OurMission/OurMission'
import FeaturesPreview from '@/components/WhyChooseUs/NewFeatures'
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs'
import AboutCTA from '@/components/CTA/CTA'
const AboutPage = () => {
  return (
    <>
    <BreadcrumbSection />
    <OurMission />
      <WhyChooseUs />
      <FeaturesPreview />
      <AboutCTA />
    </>
  )
}

export default AboutPage
