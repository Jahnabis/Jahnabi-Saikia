import React, { useState } from 'react';
import { SERVICES_PACKAGES } from '../data/portfolioData';
import { ServicePackage } from '../types';
import { Check, ArrowRight, Sparkles, Sliders, Send } from 'lucide-react';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>('patient-ed-suite');
  const [projectScope, setProjectScope] = useState<string>('Standard Brief');
  const [urgency, setUrgency] = useState<string>('Standard (2-4 weeks)');
  const [estimatedNotice, setEstimatedNotice] = useState<string>('');

  const handleCalculateEstimate = () => {
    setEstimatedNotice(`Brief Reserved: ${selectedService.toUpperCase()} • Scope: ${projectScope} • Timeline: ${urgency}`);
  };

  return (
    <section id="services" className="py-24 bg-[#FFFFFF] relative border-b border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            04 / SERVICES & ENGAGEMENT
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222222] font-normal tracking-tight">
              Medical Writing & Editorial Engagements
            </h2>
            <p className="text-sm text-[#777777] font-normal mt-2 max-w-xl">
              Specialized partnerships for patient education materials, manuscript writing & editing, and evidence-backed science communication.
            </p>
          </div>
        </div>

        {/* Luxury Pricing Style Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-8 rounded-3xl transition-all duration-300 flex flex-col justify-between relative ${
                pkg.badge
                  ? 'bg-[#FAF8F4] border-2 border-[#9AA89A] shadow-md'
                  : 'bg-[#FFFFFF] border border-[#EAE5DC] hover:border-[#9AA89A]'
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-[#9AA89A] text-[#222222] text-[10px] uppercase font-bold tracking-widest shadow-2xs">
                  {pkg.badge}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#777777] mb-1">
                    {pkg.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#222222]">
                    {pkg.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {pkg.description}
                </p>

                <div className="p-4 rounded-2xl bg-[#F1F4F1] border border-[#9AA89A]/20">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-[#777777] mb-1">
                    Ideal For
                  </p>
                  <p className="text-xs font-medium text-[#222222]">
                    {pkg.idealFor}
                  </p>
                </div>

                {/* Deliverables List */}
                <div className="space-y-3 pt-2">
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-[#777777]">
                    Core Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {pkg.deliverables.map((del, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-[#222222]">
                        <Check className="w-3.5 h-3.5 text-[#9AA89A] shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-8 mt-8 border-t border-[#EAE5DC] space-y-4">
                <div className="flex items-center justify-between text-xs text-[#777777]">
                  <span>Timeline</span>
                  <span className="font-semibold text-[#222222]">{pkg.timeline}</span>
                </div>

                <a
                  href="#contact"
                  className="w-full py-3 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-widest font-semibold hover:bg-[#C7A56A] transition-colors text-center block shadow-2xs"
                >
                  Inquire Engagement
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Interactive Editorial Brief Builder / Scope Estimator */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF8F4] border border-[#EAE5DC] space-y-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#9AA89A]">
            <Sliders className="w-4 h-4 text-[#9AA89A]" />
            <span>Interactive Editorial Brief Builder</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Service Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                1. Engagement Type
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#EAE5DC] rounded-xl px-4 py-3 text-xs text-[#222222] font-medium focus:outline-none focus:border-[#9AA89A]"
              >
                {SERVICES_PACKAGES.map((s) => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>

            {/* Scope Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                2. Project Scale
              </label>
              <select
                value={projectScope}
                onChange={(e) => setProjectScope(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#EAE5DC] rounded-xl px-4 py-3 text-xs text-[#222222] font-medium focus:outline-none focus:border-[#9AA89A]"
              >
                <option value="Single Patient Guide / Article Brief">Single Patient Guide / Article Brief</option>
                <option value="Multi-Part Patient Educational Series">Multi-Part Patient Educational Series</option>
                <option value="Manuscript Writing & Editing Package">Manuscript Writing & Editing Package</option>
                <option value="Literature Review & Synthesis Package">Literature Review & Synthesis Package</option>
                <option value="Monthly Retainer Engagement">Monthly Retainer Engagement</option>
              </select>
            </div>

            {/* Urgency */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                3. Timeline Expectation
              </label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#EAE5DC] rounded-xl px-4 py-3 text-xs text-[#222222] font-medium focus:outline-none focus:border-[#9AA89A]"
              >
                <option value="Standard (2-4 weeks)">Standard (2-4 weeks)</option>
                <option value="Priority Expedited (1-2 weeks)">Priority Expedited (1-2 weeks)</option>
                <option value="Long-term Retainer (3+ months)">Long-term Retainer (3+ months)</option>
              </select>
            </div>

          </div>

          <div className="pt-4 border-t border-[#EAE5DC] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#555555]">
              Generate a pre-formatted brief to attach directly to your inquiry.
            </p>

            <button
              onClick={handleCalculateEstimate}
              className="px-6 py-3 rounded-full bg-[#9AA89A] text-[#222222] text-xs uppercase tracking-widest font-semibold hover:bg-[#C7A56A] transition-colors flex items-center gap-2"
            >
              <span>Build Brief Summary</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>

          {estimatedNotice && (
            <div className="p-4 rounded-xl bg-[#F1F4F1] border border-[#9AA89A] flex items-center justify-between text-xs font-semibold text-[#222222] animate-fade-in">
              <span>{estimatedNotice}</span>
              <a href="#contact" className="underline text-[#9AA89A] font-bold">
                Proceed to Contact &rarr;
              </a>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
