import React from 'react';
import { ArrowUp, Feather, Mail, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#222222] text-[#FAF8F4] pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#333333]">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-light text-[#FAF8F4]">
                Jahnabi Saikia
              </span>
              <span className="text-[#9AA89A]">•</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#9AA89A]">
                Science Communication & Medical Writing
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#AAAAAA] max-w-md leading-relaxed">
              Medical Writer, Science Communicator, and Researcher bridging the gap between clinical trial literature and public health understanding.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-[#9AA89A]">
              <a href="mailto:jasaikia@gmail.com" className="hover:underline flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                <span>jasaikia@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/jahnabi-saikia" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
            <p className="text-[11px] text-[#888888]">
              Guwahati, Assam, India • Profiles: ResearchGate | Drlogy | Dr. Peace Lily Blog | Medium
            </p>
          </div>

          {/* Quick Index */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#777777]">
              Navigation Index
            </p>
            <ul className="space-y-2 text-xs text-[#CCCCCC]">
              <li><a href="#about" className="hover:text-[#9AA89A] transition-colors">About & Narrative</a></li>
              <li><a href="#work" className="hover:text-[#9AA89A] transition-colors">Selected Case Studies</a></li>
              <li><a href="#newsletter" className="hover:text-[#9AA89A] transition-colors">The Hormone Health Writer</a></li>
              <li><a href="#expertise" className="hover:text-[#9AA89A] transition-colors">Domains & Capabilities</a></li>
              <li><a href="#services" className="hover:text-[#9AA89A] transition-colors">Services & Brief Builder</a></li>
              <li><a href="#research" className="hover:text-[#9AA89A] transition-colors">Research & Publications</a></li>
            </ul>
          </div>

          {/* Core Focus */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#777777]">
              Research Heritage
            </p>
            <p className="text-xs text-[#AAAAAA] leading-relaxed">
              National Institute of Pharmaceutical Education and Research (NIPER) & Indian Council of Medical Research (ICMR) Alum.
            </p>
            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="px-4 py-2 rounded-full bg-[#333333] hover:bg-[#9AA89A] hover:text-[#222222] transition-colors text-xs font-medium uppercase tracking-wider flex items-center gap-2"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] text-[#777777]">
          <p className="max-w-xl text-balance">
            Disclaimer: Content provided across this portfolio and publication is intended solely for educational, scientific communication, and professional inquiry purposes and does not constitute medical advice or clinical diagnosis.
          </p>

          <p className="shrink-0">
            © {new Date().getFullYear()} Jahnabi Saikia. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};
