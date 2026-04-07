import React from 'react'
import Navbar from '../components/Navbar'
import Intro from '../components/Intro'
import About from '../components/About'
import Skill from '../components/Skill'
import ProjectsBanner from '../components/ProjectBanner'
import Exp from '../components/Exp'
import CertificatesBanner from '../components/CertificatesBanner'
// import BlogSection from '../components/BlogSection'
import ContactBanner from '../components/ContactBanner'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
     <Navbar />
      <Intro />
      <About />
      <Skill />
      <ProjectsBanner />
      <Exp />
      <CertificatesBanner />
      {/* <BlogSection /> */}
      <ContactBanner />
      <Footer />

    </>
  )
}

export default Home
