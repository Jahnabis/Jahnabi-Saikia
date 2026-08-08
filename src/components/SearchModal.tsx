import React, { useState, useEffect } from 'react';
import { FEATURED_CASE_STUDIES, NEWSLETTER_EDITIONS, EXPERTISE_LIST, RESEARCH_PAPERS } from '../data/portfolioData';
import { Search, X, BookOpen, Feather, Microscope, ArrowUpRight } from 'lucide-react';
import { CaseStudy, NewsletterEdition } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onSelectEdition: (edition: NewsletterEdition) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectCaseStudy,
  onSelectEdition,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const lowerQuery = query.toLowerCase().trim();

  const matchingCaseStudies = FEATURED_CASE_STUDIES.filter(
    cs => cs.title.toLowerCase().includes(lowerQuery) || cs.summary.toLowerCase().includes(lowerQuery) || cs.category.toLowerCase().includes(lowerQuery)
  );

  const matchingNewsletters = NEWSLETTER_EDITIONS.filter(
    ne => ne.title.toLowerCase().includes(lowerQuery) || ne.excerpt.toLowerCase().includes(lowerQuery) || ne.topic.toLowerCase().includes(lowerQuery)
  );

  const matchingExpertise = EXPERTISE_LIST.filter(
    exp => exp.title.toLowerCase().includes(lowerQuery) || exp.description.toLowerCase().includes(lowerQuery)
  );

  const matchingResearch = RESEARCH_PAPERS.filter(
    res => res.title.toLowerCase().includes(lowerQuery) || res.abstract.toLowerCase().includes(lowerQuery) || res.institution.toLowerCase().includes(lowerQuery)
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#222222]/50 backdrop-blur-xs flex items-start justify-center pt-20 px-4 animate-fade-in">
      <div className="bg-[#FFFFFF] border border-[#EAE5DC] rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden relative flex flex-col max-h-[80vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#EAE5DC] flex items-center gap-3 bg-[#FAF8F4]">
          <Search className="w-5 h-5 text-[#777777] ml-2" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PCOS, patient education, manuscripts, ICMR, thyroid, hormone health..."
            className="w-full bg-transparent text-sm text-[#222222] placeholder-[#777777] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-2 text-[#777777] hover:text-[#222222] rounded-full hover:bg-[#EAE5DC]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-6 overflow-y-auto space-y-6 flex-grow">
          
          {/* Quick Shortcuts hint if query empty */}
          {!lowerQuery && (
            <div className="text-center py-8 space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#777777]">
                Quick Topic Searches
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['PCOS', 'Patient Education', 'Manuscripts', 'ICMR Research', 'Thyroid', 'Endocrinology'].map((topic) => (
                  <button
                    key={topic}
                    onClick={() => setQuery(topic)}
                    className="px-3 py-1.5 rounded-full bg-[#FAF8F4] text-xs font-medium text-[#222222] border border-[#EAE5DC] hover:border-[#9AA89A]"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Case Studies */}
          {matchingCaseStudies.length > 0 && (
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-[#9AA89A]">
                Case Studies ({matchingCaseStudies.length})
              </p>
              <div className="space-y-2">
                {matchingCaseStudies.map((cs) => (
                  <div
                    key={cs.id}
                    onClick={() => {
                      onSelectCaseStudy(cs);
                      onClose();
                    }}
                    className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#EAE5DC] hover:border-[#9AA89A] cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#222222] group-hover:text-[#9AA89A]">
                        {cs.title}
                      </p>
                      <p className="text-[11px] text-[#777777]">{cs.category}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#222222]" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Newsletters */}
          {matchingNewsletters.length > 0 && (
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-[#9AA89A]">
                Newsletter Modules ({matchingNewsletters.length})
              </p>
              <div className="space-y-2">
                {matchingNewsletters.map((ne) => (
                  <div
                    key={ne.id}
                    onClick={() => {
                      onSelectEdition(ne);
                      onClose();
                    }}
                    className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#EAE5DC] hover:border-[#9AA89A] cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#222222] group-hover:text-[#9AA89A]">
                        {ne.title}
                      </p>
                      <p className="text-[11px] text-[#777777]">{ne.topic} • {ne.moduleNumber}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#222222]" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Research Papers */}
          {matchingResearch.length > 0 && (
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-[#9AA89A]">
                Research & Publications ({matchingResearch.length})
              </p>
              <div className="space-y-2">
                {matchingResearch.map((res) => (
                  <a
                    key={res.id}
                    href="#research"
                    onClick={onClose}
                    className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#EAE5DC] hover:border-[#9AA89A] block group"
                  >
                    <p className="text-xs font-semibold text-[#222222] group-hover:text-[#9AA89A]">
                      {res.title}
                    </p>
                    <p className="text-[11px] text-[#777777]">{res.institution} • {res.year}</p>
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-3 bg-[#FAF8F4] border-t border-[#EAE5DC] text-[11px] text-[#777777] flex items-center justify-between px-6">
          <span>Press ESC to exit</span>
          <span>Jahnabi Saikia Portfolio Index</span>
        </div>

      </div>
    </div>
  );
};
