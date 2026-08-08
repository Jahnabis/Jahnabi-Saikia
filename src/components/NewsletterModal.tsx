import React, { useState, useEffect } from 'react';
import { NewsletterEdition } from '../types';
import { X, Clock, BookOpen, Share2, Mail, CheckCircle2, Feather, ExternalLink } from 'lucide-react';

interface NewsletterModalProps {
  edition: NewsletterEdition | null;
  onClose: () => void;
}

export const NewsletterModal: React.FC<NewsletterModalProps> = ({ edition, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!edition) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#222222]/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-10 animate-fade-in overflow-y-auto">
      
      <div className="bg-[#FAF8F4] border border-[#EAE5DC] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative my-auto">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-[#FAF8F4]/90 backdrop-blur-md px-8 py-5 border-b border-[#EAE5DC] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#777777]">
            <Feather className="w-4 h-4 text-[#9AA89A]" />
            <span>The Hormone Health Writer • {edition.moduleNumber}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-[#FFFFFF] text-[#777777] hover:text-[#222222] transition-colors text-xs flex items-center gap-1.5"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">{copied ? 'Link Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#FFFFFF] text-[#777777] hover:text-[#222222] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-8 sm:p-12 space-y-8 bg-[#FFFFFF]">
          
          {/* Header Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs text-[#777777] uppercase font-semibold tracking-wider">
              <span className="px-3 py-1 rounded-full bg-[#F1F4F1] text-[#9AA89A]">
                {edition.topic}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {edition.readTime}
              </span>
              <span>•</span>
              <span>{edition.publishDate}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#222222] leading-tight">
              {edition.title}
            </h1>

            <p className="text-base text-[#555555] font-serif italic border-l-2 border-[#9AA89A] pl-4 py-1">
              {edition.subtitle}
            </p>
          </div>

          {/* Key Physiological Insights Box */}
          <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] space-y-3">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#9AA89A]">
              Core Physiological Takeaways
            </p>
            <ul className="space-y-2">
              {edition.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#222222] font-medium leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9AA89A] shrink-0 mt-1.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* HTML Article Body */}
          <div 
            className="prose prose-stone max-w-none text-base text-[#333333] leading-relaxed space-y-4 font-serif"
            dangerouslySetInnerHTML={{ __html: edition.contentHtml }}
          />

          {/* Peer-Reviewed PubMed Citations */}
          {edition.citations && edition.citations.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#F1F4F1] border border-[#9AA89A]/30 space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#777777]">
                Peer-Reviewed Literature & PubMed Citations
              </p>
              <div className="space-y-2">
                {edition.citations.map((c) => (
                  <div key={c.number} className="text-xs text-[#444444] font-mono leading-relaxed flex items-start gap-2">
                    <span className="font-bold text-[#9AA89A]">[{c.number}]</span>
                    <span>{c.citation} {c.pmid && <span className="text-[#777777]">(PMID: {c.pmid})</span>}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subscribe Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#222222] text-[#FAF8F4] space-y-4">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#9AA89A]">
              Enjoyed this edition?
            </p>
            <p className="text-sm text-[#D5CFC5]">
              Get future modules of The Hormone Health Writer delivered directly to your inbox every fortnight.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-[#9AA89A]/20 border border-[#9AA89A] text-xs text-[#9AA89A] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you! You are subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-[#333333] border border-[#444444] rounded-xl px-4 py-2.5 text-xs text-[#FAF8F4] focus:outline-none focus:border-[#9AA89A] flex-grow"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#9AA89A] text-[#222222] text-xs uppercase tracking-widest font-semibold hover:bg-[#C7A56A] transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
