import React, { useState } from 'react';
import { RESEARCH_PAPERS } from '../data/portfolioData';
import { ResearchPaper } from '../types';
import { Microscope, Award, FileText, ExternalLink, ArrowUpRight, Sparkles, X } from 'lucide-react';

export const ResearchTimeline: React.FC = () => {
  const [activePaper, setActivePaper] = useState<ResearchPaper | null>(null);

  const getBadgeStyle = (inst: string) => {
    switch (inst) {
      case 'ICMR': return 'bg-[#9AA89A]/20 text-[#9AA89A] border-[#9AA89A]/40';
      case 'NIPER': return 'bg-[#B79BA8]/20 text-[#B79BA8] border-[#B79BA8]/40';
      default: return 'bg-[#C7A56A]/20 text-[#C7A56A] border-[#C7A56A]/40';
    }
  };

  return (
    <section id="research" className="py-24 bg-[#FAF8F4] relative border-b border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            05 / RESEARCH & PUBLICATIONS
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222222] font-normal tracking-tight">
              Academic Fellowships & Peer-Reviewed Work
            </h2>
            <p className="text-sm text-[#777777] font-normal mt-2 max-w-xl">
              Laboratory research at NIPER and ICMR investigating peptide drug delivery, endocrine biomarkers, and health literacy frameworks.
            </p>
          </div>
        </div>

        {/* Minimal Timeline */}
        <div className="relative border-l-2 border-[#EAE5DC] ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {RESEARCH_PAPERS.map((paper) => (
            <div key={paper.id} className="relative group">
              
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#FFFFFF] border-2 border-[#9AA89A] group-hover:bg-[#9AA89A] transition-colors" />

              {/* Card */}
              <div className="p-8 rounded-2xl bg-[#FFFFFF] border border-[#EAE5DC] hover:border-[#9AA89A] transition-all duration-300 space-y-4 shadow-2xs">
                
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getBadgeStyle(paper.institution)}`}>
                      {paper.institution}
                    </span>
                    <span className="text-xs font-semibold text-[#777777] uppercase tracking-wider">
                      {paper.year}
                    </span>
                  </div>

                  {paper.citationsCount && (
                    <span className="text-[11px] text-[#777777] font-medium bg-[#FAF8F4] px-2.5 py-1 rounded-md border border-[#EAE5DC]">
                      Citations: {paper.citationsCount}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-medium text-[#222222] group-hover:text-[#9AA89A] transition-colors">
                  {paper.title}
                </h3>

                <p className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                  {paper.journalOrGrant} &nbsp;•&nbsp; Role: <span className="text-[#222222]">{paper.role}</span>
                </p>

                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {paper.abstract}
                </p>

                {/* Key Findings List */}
                <div className="pt-3 border-t border-[#EAE5DC] space-y-1.5">
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-[#777777]">
                    Key Scientific Findings
                  </p>
                  <ul className="space-y-1">
                    {paper.keyFindings.map((finding, idx) => (
                      <li key={idx} className="text-xs text-[#222222] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9AA89A] mt-1.5 shrink-0" />
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    onClick={() => setActivePaper(paper)}
                    className="text-xs font-semibold text-[#9AA89A] hover:text-[#222222] transition-colors flex items-center gap-1"
                  >
                    <span>View Citation & DOI</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Citation Inspector Modal */}
      {activePaper && (
        <div className="fixed inset-0 z-50 bg-[#222222]/40 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="bg-[#FFFFFF] border border-[#EAE5DC] rounded-2xl max-w-lg w-full p-8 shadow-xl relative space-y-6">
            <button
              onClick={() => setActivePaper(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#FAF8F4] text-[#777777] hover:text-[#222222] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getBadgeStyle(activePaper.institution)}`}>
                {activePaper.institution}
              </span>
              <span className="text-xs text-[#777777] font-semibold">{activePaper.year}</span>
            </div>

            <h3 className="font-serif text-2xl font-medium text-[#222222]">
              {activePaper.title}
            </h3>

            <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#EAE5DC] space-y-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                Reference & Publication Citation
              </p>
              <p className="text-xs font-mono text-[#222222] break-all">
                {activePaper.doiOrRef ? `DOI: ${activePaper.doiOrRef}` : `Grant / Repository: ${activePaper.journalOrGrant}`}
              </p>
            </div>

            <p className="text-xs text-[#555555] leading-relaxed">
              {activePaper.abstract}
            </p>

            {activePaper.externalUrl && (
              <div className="pt-2">
                <a
                  href={activePaper.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#222222] text-[#FAF8F4] text-xs font-semibold hover:bg-[#9AA89A] hover:text-[#222222] transition-colors inline-flex items-center gap-2"
                >
                  <span>Open Published Manuscript on PubMed Central</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <div className="pt-4 border-t border-[#EAE5DC] flex justify-end">
              <button
                onClick={() => setActivePaper(null)}
                className="px-6 py-2.5 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-widest font-medium"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
