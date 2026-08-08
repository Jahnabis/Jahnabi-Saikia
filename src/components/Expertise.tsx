import React, { useState } from 'react';
import { EXPERTISE_LIST } from '../data/portfolioData';
import { ExpertiseItem } from '../types';
import { FileText, Microscope, Shield, Sparkles, HeartPulse, Newspaper, Search, Users, Database, Activity, ArrowUpRight, X } from 'lucide-react';

export const Expertise: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalItem, setActiveModalItem] = useState<ExpertiseItem | null>(null);

  const categories = ['All', 'Writing', 'Research', 'Education', 'Strategy'];

  const filteredList = selectedCategory === 'All'
    ? EXPERTISE_LIST
    : EXPERTISE_LIST.filter(item => item.category === selectedCategory);

  const getIcon = (id: string) => {
    switch (id) {
      case 'patient-ed': return <Users className="w-5 h-5 text-[#9AA89A]" />;
      case 'industry-promo': return <Sparkles className="w-5 h-5 text-[#C7A56A]" />;
      case 'sci-writing': return <Microscope className="w-5 h-5 text-[#9AA89A]" />;
      case 'sci-comm': return <Sparkles className="w-5 h-5 text-[#9AA89A]" />;
      case 'womens-health': return <HeartPulse className="w-5 h-5 text-[#B79BA8]" />;
      case 'med-journalism': return <Newspaper className="w-5 h-5 text-[#9AA89A]" />;
      case 'seo-healthcare': return <Search className="w-5 h-5 text-[#C7A56A]" />;
      case 'patient-ed': return <Users className="w-5 h-5 text-[#9AA89A]" />;
      case 'evidence-review': return <Database className="w-5 h-5 text-[#9AA89A]" />;
      case 'clinical-res': return <Activity className="w-5 h-5 text-[#9AA89A]" />;
      default: return <FileText className="w-5 h-5 text-[#9AA89A]" />;
    }
  };

  return (
    <section id="expertise" className="py-24 bg-[#FAF8F4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            02 / EXPERTISE
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        {/* Title & Filter bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222222] font-normal tracking-tight">
              Domains & Capabilities
            </h2>
            <p className="text-sm text-[#777777] font-normal mt-2 max-w-xl">
              Specialized disciplines spanning patient education materials, manuscript writing & editing, and evidence-based science communication.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#222222] text-[#FAF8F4] shadow-2xs'
                    : 'bg-[#FFFFFF] text-[#555555] hover:bg-[#F1F4F1] border border-[#EAE5DC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 10 Large Minimal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredList.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className="group p-8 rounded-2xl bg-[#FFFFFF] border border-[#EAE5DC] hover:border-[#9AA89A] hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Header with Icon and Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#EAE5DC] group-hover:bg-[#F1F4F1] transition-colors">
                    {getIcon(item.id)}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#777777] px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#EAE5DC]">
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl font-medium text-[#222222] group-hover:text-[#9AA89A] transition-colors mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#555555] font-normal leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bottom Deliverables Pill Preview */}
              <div className="pt-4 border-t border-[#EAE5DC] flex items-center justify-between text-xs text-[#777777]">
                <span className="font-medium text-[#222222]">
                  {item.deliverables.length} Key Deliverables
                </span>
                <span className="flex items-center gap-1 group-hover:text-[#222222] transition-colors">
                  <span>Inspect Brief</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9AA89A]" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal for Selected Expertise Card */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-[#222222]/40 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="bg-[#FFFFFF] border border-[#EAE5DC] rounded-2xl max-w-lg w-full p-8 shadow-xl relative space-y-6">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#FAF8F4] text-[#777777] hover:text-[#222222] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-[#F1F4F1]">
                {getIcon(activeModalItem.id)}
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-[#777777]">
                  {activeModalItem.category}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#222222]">
                  {activeModalItem.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#444444] leading-relaxed">
              {activeModalItem.description}
            </p>

            <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#EAE5DC]">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#222222] mb-1">
                Strategic Impact
              </p>
              <p className="text-xs text-[#555555] italic">
                "{activeModalItem.impactNote}"
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                Typical Deliverables
              </p>
              <div className="flex flex-wrap gap-2">
                {activeModalItem.deliverables.map((del, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-[#F1F4F1] text-xs font-medium text-[#222222] border border-[#9AA89A]/30"
                  >
                    {del}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAE5DC] flex justify-end">
              <a
                href="#contact"
                onClick={() => setActiveModalItem(null)}
                className="px-6 py-2.5 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-widest font-medium hover:bg-[#C7A56A] transition-colors"
              >
                Request Scope
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
