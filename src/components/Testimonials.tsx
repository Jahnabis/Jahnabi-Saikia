import React from 'react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import { Quote, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#FFFFFF] relative border-b border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            06 / TESTIMONIALS & ENDORSEMENTS
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        {/* Title */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222222] font-normal tracking-tight mb-16 max-w-2xl">
          What Healthcare Leaders & Editors Say
        </h2>

        {/* Large Editorial Quotation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="p-8 sm:p-10 rounded-3xl bg-[#FAF8F4] border border-[#EAE5DC] flex flex-col justify-between relative group hover:border-[#9AA89A] transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-[#9AA89A]/40 mb-6" />

              <blockquote className="font-serif text-lg sm:text-xl text-[#222222] font-normal leading-relaxed italic mb-8">
                "{t.quote}"
              </blockquote>

              <div className="pt-6 border-t border-[#EAE5DC]">
                <p className="font-serif text-base font-semibold text-[#222222]">
                  {t.author}
                </p>
                <p className="text-xs text-[#777777] font-medium uppercase tracking-wider mt-0.5">
                  {t.role}
                </p>
                <p className="text-xs text-[#9AA89A] font-semibold mt-1">
                  {t.organization}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
