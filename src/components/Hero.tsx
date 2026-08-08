import React from 'react';
import { ArrowDownRight, BookOpen, Sparkles, Feather, ArrowUpRight } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex flex-col justify-between overflow-hidden bg-[#FAF8F4]">
      {/* Background Subtle Grid Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#EAE5DC_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-8">
            
            {/* Status pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#EAE5DC] text-[11px] font-medium tracking-wide text-[#555555] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#9AA89A] animate-pulse"></span>
              <span>Medical Writer & Science Communicator</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal tracking-tight text-[#222222] leading-[1.08] text-balance">
              {HERO_DATA.heading}
            </h1>

            {/* Subheading & Credentials */}
            <div className="space-y-4 border-l-2 border-[#9AA89A] pl-5 py-1">
              <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.16em] text-[#222222]">
                Medical Writer &nbsp;•&nbsp; Science Communicator &nbsp;•&nbsp; Women's Hormone Health Educator
              </p>
              <p className="text-base sm:text-lg text-[#555555] font-normal leading-relaxed max-w-2xl text-pretty">
                {HERO_DATA.bioShort}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="px-7 py-3.5 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C7A56A] transition-all duration-300 flex items-center gap-2 shadow-xs group"
              >
                <span>View Portfolio</span>
                <ArrowDownRight className="w-4 h-4 text-[#FAF8F4] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#newsletter"
                className="px-7 py-3.5 rounded-full bg-[#FFFFFF] text-[#222222] border border-[#EAE5DC] text-xs uppercase tracking-[0.18em] font-medium hover:border-[#9AA89A] hover:bg-[#F1F4F1] transition-all duration-300 flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-[#9AA89A]" />
                <span>Read Newsletter</span>
              </a>
            </div>

            {/* Micro quote tag */}
            <p className="text-xs text-[#777777] italic pt-2">
              "Evidence meets storytelling — de-jargonizing complex endocrinology & clinical research."
            </p>
          </div>

          {/* Right Column: Editorial Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame border */}
              <div className="absolute -inset-3 rounded-[2rem] border border-[#EAE5DC] pointer-events-none transform rotate-1 hidden sm:block" />
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-sm bg-[#EAE5DC] aspect-[3/4] group">
                <img
                  src={HERO_DATA.portraitUrl}
                  alt="Jahnabi Saikia — Medical Writer & Science Communicator"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Subtle Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/30 via-transparent to-transparent pointer-events-none" />

                {/* Caption Badge on Image */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#FFFFFF]/90 backdrop-blur-md p-4 rounded-xl border border-[#EAE5DC] shadow-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-serif text-base font-semibold text-[#222222]">
                        Jahnabi Saikia
                      </p>
                      <p className="text-[11px] text-[#777777] uppercase tracking-wider font-medium">
                        Biomedical Researcher & Medical Writer
                      </p>
                    </div>
                    <div className="p-2 rounded-full bg-[#F1F4F1] text-[#9AA89A]">
                      <Feather className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="mt-16 pt-8 border-t border-[#EAE5DC] grid grid-cols-2 md:grid-cols-4 gap-6">
          {HERO_DATA.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col space-y-1">
              <span className="font-serif text-2xl sm:text-3xl font-medium text-[#222222]">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-[0.15em] font-medium text-[#777777]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
