import React from 'react'
import BreadcrumbSection from '@/components/Breadcrumb/BreadCrumb'
import TypingCourseSection from '@/components/CourseContent/CourseContent'
import FAQ from '@/components/FAQ/FAQ'
import AboutCTA from '@/components/CTA/CTA'
const CourseContentPage = () => {
    return (
        <>
        <BreadcrumbSection />
            <TypingCourseSection />
            <FAQ />
            <AboutCTA />
        </>
    )
}

export default CourseContentPage
