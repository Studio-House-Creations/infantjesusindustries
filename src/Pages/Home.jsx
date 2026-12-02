import React from 'react'
import HeroSection from '../components/home/Hero'
import AboutSection from '../components/home/AboutSection'
import StatsSection from '../components/home/StatsSection'
import ServicesSection from '../components/home/ServiceSection'
import TestimonialsSection from '../components/home/TestimonialSection'

function Home() {
  return (
    <>
        <HeroSection/>
        <AboutSection/>
        <StatsSection/>
        <ServicesSection/>
        <TestimonialsSection/>
    </>
  )
}

export default Home