import React, { useState } from 'react';
import { FEATURED_CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { ArrowUpRight, BookOpen, Clock, Tag, FileText, CheckCircle2 } from 'lucide-react';

interface FeaturedWorkProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({ onSelectCaseStudy }) => {
  return (
    <section id="work" className="py-24 bg-[#FFFFFF] relative border-b border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            03 / SELECTED WORK
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222222] font-normal tracking-tight">
              Selected Work & Patient Education Materials
            </h2>
            <p className="text-sm text-[#777777] font-normal mt-2 max-w-xl">
              Curated features including peer-reviewed journal publications and sample patient education booklets.
            </p>
          </div>
        </div>

        {/* Featured Case Studies List - Magazine Style Grid */}
        <div className="space-y-16">
          {FEATURED_CASE_STUDIES.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={project.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-8 sm:p-10 rounded-3xl bg-[#FAF8F4] border border-[#EAE5DC] hover:border-[#9AA89A] transition-all duration-500 shadow-2xs group`}
              >
                {/* Image Thumbnail Side */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#EAE5DC]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/30 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#FFFFFF]/90 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-[#222222] border border-[#EAE5DC]">
                        {project.category}
                      </span>
                      {project.isSample ? (
                        <span className="px-3 py-1 rounded-full bg-[#FAF0E6]/90 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-[#C7A56A] border border-[#C7A56A]/30">
                          Sample Work
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-[#EBF3ED]/90 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-[#9AA89A] border border-[#9AA89A]/30">
                          Published
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#222222]/80 text-[#FAF8F4] text-[10px] uppercase font-medium backdrop-blur-xs">
                      <Clock className="w-3 h-3 text-[#9AA89A]" />
                      <span>{project.readTime}</span>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-6`}>
                  
                  <div className="flex items-center gap-3 text-xs text-[#777777] font-medium uppercase tracking-wider">
                    <span>{project.clientType}</span>
                    <span>•</span>
                    <span>{project.date}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#222222] group-hover:text-[#9AA89A] transition-colors leading-tight">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#555555] font-normal leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Impact Bullets */}
                  <div className="space-y-2 pt-2 border-t border-[#EAE5DC]">
                    <p className="text-[10px] uppercase tracking-widest font-semibold text-[#777777]">
                      {project.isSample ? 'Key Highlights' : 'Publication Impact'}
                    </p>
                    <ul className="space-y-1">
                      {project.impact.slice(0, 2).map((imp, i) => (
                        <li key={i} className="text-xs text-[#222222] font-medium flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#9AA89A]" />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onSelectCaseStudy(project)}
                      className="px-6 py-3 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C7A56A] transition-all duration-300 flex items-center gap-2 shadow-2xs"
                    >
                      {project.isSample ? (
                        <>
                          <FileText className="w-3.5 h-3.5 text-[#C7A56A]" />
                          <span>View Sample / PDF</span>
                        </>
                      ) : (
                        <>
                          <span>Read Study Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#FAF8F4]" />
                        </>
                      )}
                    </button>

                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3 rounded-full bg-[#FFFFFF] border border-[#EAE5DC] text-[#222222] text-xs uppercase tracking-[0.15em] font-semibold hover:border-[#9AA89A] hover:bg-[#FAF8F4] transition-all duration-300 flex items-center gap-2 shadow-2xs"
                      >
                        <span>PubMed Published Manuscript</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#9AA89A]" />
                      </a>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
