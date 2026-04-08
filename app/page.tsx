import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import ExperienceTimeline from '@/components/ExperienceTimeline'
import Education from '@/components/Education'
import Certifications from '@/components/Certifications'
import Skills from '@/components/Skills'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ExperienceTimeline />
        <Education />
        <Certifications />
        <Skills />
      </main>
      <Footer />
    </>
  )
}
