import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { FeaturedWork } from './components/FeaturedWork';
import { NewsletterPublication } from './components/NewsletterPublication';
import { Services } from './components/Services';
import { ResearchTimeline } from './components/ResearchTimeline';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { NewsletterModal } from './components/NewsletterModal';
import { SearchModal } from './components/SearchModal';
import { CaseStudy, NewsletterEdition } from './types';

export default function App() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [selectedEdition, setSelectedEdition] = useState<NewsletterEdition | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'work', 'newsletter', 'expertise', 'services', 'research', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#222222] font-sans antialiased selection:bg-[#9AA89A]/30 selection:text-[#222222]">
      
      {/* Sticky Header */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Page Content */}
      <main>
        <Hero />
        <About />
        <Expertise />
        <FeaturedWork onSelectCaseStudy={(cs) => setSelectedCaseStudy(cs)} />
        <NewsletterPublication onSelectEdition={(ed) => setSelectedEdition(ed)} />
        <Services />
        <ResearchTimeline />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Overlays & Modals */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />

      <NewsletterModal
        edition={selectedEdition}
        onClose={() => setSelectedEdition(null)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectCaseStudy={(cs) => setSelectedCaseStudy(cs)}
        onSelectEdition={(ed) => setSelectedEdition(ed)}
      />

    </div>
  );
}
