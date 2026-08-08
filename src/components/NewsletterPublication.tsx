import React, { useState } from 'react';
import { NEWSLETTER_EDITIONS } from '../data/portfolioData';
import { NewsletterEdition } from '../types';
import { BookOpen, Clock, Tag, ArrowRight, Mail, CheckCircle2, Feather, ExternalLink, Linkedin } from 'lucide-react';

interface NewsletterPublicationProps {
  onSelectEdition: (edition: NewsletterEdition) => void;
}

export const NewsletterPublication: React.FC<NewsletterPublicationProps> = ({ onSelectEdition }) => {
  const LINKEDIN_NEWSLETTER_URL = "https://www.linkedin.com/newsletters/the-hormone-health-writer-7221393849514876929/";

  return (
    <section id="newsletter" className="py-24 bg-[#FAF8F4] relative border-b border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            04 / FEATURED PUBLICATION
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        {/* Standalone Publication Header Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#222222] text-[#FAF8F4] relative overflow-hidden shadow-lg">
          
          {/* Subtle Ambient Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#9AA89A]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#333333] border border-[#444444] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9AA89A]">
                <Feather className="w-3.5 h-3.5 text-[#9AA89A]" />
                <span>Flagship LinkedIn Newsletter</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#FAF8F4] tracking-tight">
                The Hormone Health Writer
              </h2>

              <p className="text-sm sm:text-base text-[#D5CFC5] font-normal leading-relaxed max-w-2xl">
                A specialized medical newsletter translating reproductive endocrinology, cortisol pathways, and female metabolic health into rigorous, accessible science communication.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={LINKEDIN_NEWSLETTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#0A66C2] text-[#FFFFFF] text-xs uppercase tracking-widest font-semibold hover:bg-[#004182] transition-colors flex items-center gap-2 shadow-md"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>Subscribe on LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={LINKEDIN_NEWSLETTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#333333] text-[#FAF8F4] border border-[#444444] text-xs uppercase tracking-widest font-semibold hover:bg-[#444444] transition-colors flex items-center gap-2"
                >
                  <span>Explore Newsletter on LinkedIn</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* LinkedIn Newsletter Info Box */}
            <div className="lg:col-span-4 bg-[#2D2D2D] p-6 sm:p-8 rounded-2xl border border-[#444444] space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#9AA89A]">
                <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                <span>Official Publication</span>
              </div>
              
              <p className="text-xs text-[#D5CFC5] leading-relaxed">
                Featured on LinkedIn for health professionals, researchers, and patients seeking evidence-based analysis of female hormones and endocrine health.
              </p>

              <div className="p-4 rounded-xl bg-[#222222] border border-[#444444] space-y-2">
                <p className="text-[10px] uppercase tracking-widest font-semibold text-[#777777]">
                  Publication Focus
                </p>
                <p className="text-xs text-[#FAF8F4] font-medium leading-relaxed">
                  Female Endocrinology • Thyroid & Metabolic Health • Science Communication
                </p>
              </div>

              <a
                href={LINKEDIN_NEWSLETTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#9AA89A] text-[#222222] text-xs uppercase tracking-widest font-semibold hover:bg-[#C7A56A] transition-colors flex items-center justify-center gap-2 text-center block"
              >
                <span>Visit Newsletter Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
