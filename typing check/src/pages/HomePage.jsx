"use client"
import React from 'react'
import TypingTest from '@/components/TypingTest'
import CourseContentHome from '@/components/CourseContent/CourseContentHome'
import HeroSection from '@/components/Hero/Hero'
import HelpDesk from '@/components/HelpDesk/HelpDesk'
import FAQ from '@/components/FAQ/FAQ'
const HomePage = () => {
  return (
    <>
      <TypingTest />
      <CourseContentHome />
      <HeroSection />
      <HelpDesk />
      <FAQ />

    </>
  )
}

export default HomePage
