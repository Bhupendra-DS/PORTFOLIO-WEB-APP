import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import ResumeViewer from '@/components/ResumeViewer';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Education from '@/components/sections/Education';
import Experience from '@/components/sections/Experience';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import CaseStudy from '@/components/work/CaseStudy';

export default function Index() {
  return (
    <>
      <a href="#main" className="btn-primary fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
      <CaseStudy />
      <ResumeViewer />
    </>
  );
}
