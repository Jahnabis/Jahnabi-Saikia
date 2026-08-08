import React from 'react';
import { ABOUT_DATA } from '../data/portfolioData';
import { Award, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#FFFFFF] relative border-y border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            01 / ABOUT
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222222] font-normal tracking-tight mb-16 max-w-3xl leading-tight">
          {ABOUT_DATA.title}
        </h2>

        {/* Two-Column Editorial Narrative Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Portrait & Academic Credentials Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="relative rounded-2xl overflow-hidden bg-[#FAF8F4] border border-[#EAE5DC] shadow-xs aspect-[4/5] group">
              <img
                src={ABOUT_DATA.portraitSecondary}
                alt="Jahnabi Saikia — Laboratory Research & Writing"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/40 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-4 left-4 right-4 bg-[#FAF8F4]/95 backdrop-blur-md p-4 rounded-xl border border-[#EAE5DC]">
                <p className="text-xs font-serif italic text-[#222222]">
                  "Science is only as impactful as the mind that understands it."
                </p>
              </div>
            </div>

            {/* Academic Credentials Box */}
            <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#222222]">
                <Award className="w-4 h-4 text-[#9AA89A]" />
                <span>Academic & Professional Credentials</span>
              </div>
              <ul className="space-y-2.5">
                {ABOUT_DATA.academicCredentials.map((cred, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#555555] leading-relaxed">
                    <CheckCircle className="w-3.5 h-3.5 text-[#9AA89A] shrink-0 mt-0.5" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Side: Narrative Story & Philosophy Tabs */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Story Paragraphs */}
            <div className="prose prose-stone max-w-none space-y-6">
              {ABOUT_DATA.storyParagraphs.map((para, idx) => (
                <p key={idx} className="text-base sm:text-lg text-[#444444] font-normal leading-relaxed text-pretty">
                  {para}
                </p>
              ))}
            </div>

            {/* Mission Statement Box */}
            <div className="p-6 rounded-2xl bg-[#FAF8F4] border-l-4 border-[#B79BA8] border-y border-r border-[#EAE5DC]">
              <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#B79BA8] mb-1">
                The Mission
              </p>
              <p className="font-serif text-lg text-[#222222] italic">
                "To eradicate female health misinformation by transforming peer-reviewed physiological science into empowering human literacy."
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
