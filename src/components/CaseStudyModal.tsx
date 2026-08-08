import React, { useState, useEffect } from 'react';
import { CaseStudy } from '../types';
import { X, Clock, ArrowUpRight, CheckCircle, BookOpen, Share2, Sparkles, FileText, Upload, ExternalLink, FileUp } from 'lucide-react';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ caseStudy, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [customPdfUrl, setCustomPdfUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!caseStudy) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileObjectUrl = URL.createObjectURL(file);
      setCustomPdfUrl(fileObjectUrl);
      setUploadedFileName(file.name);
    }
  };

  const activePdfUrl = customPdfUrl || caseStudy.pdfUrl;

  const getEmbedUrl = (url?: string) => {
    if (!url) return '';
    if (url.includes('drive.google.com/file/d/')) {
      return url.replace(/\/view(\?.*)?$/, '/preview').replace(/\/edit(\?.*)?$/, '/preview');
    }
    return url;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#222222]/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-10 animate-fade-in overflow-y-auto">
      
      <div className="bg-[#FFFFFF] border border-[#EAE5DC] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative my-auto">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-[#FFFFFF]/90 backdrop-blur-md px-8 py-5 border-b border-[#EAE5DC] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#777777]">
            <BookOpen className="w-4 h-4 text-[#9AA89A]" />
            <span>{caseStudy.isSample ? 'Sample Work Document Reader' : 'Case Study Reader'}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-[#FAF8F4] text-[#777777] hover:text-[#222222] transition-colors text-xs flex items-center gap-1.5"
              title="Copy Link"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">{copied ? 'Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#FAF8F4] text-[#777777] hover:text-[#222222] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-8 sm:p-12 space-y-10">
          
          {/* Cover & Meta */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#777777] uppercase tracking-wider font-semibold">
              <span className="px-3 py-1 rounded-full bg-[#F1F4F1] text-[#9AA89A]">
                {caseStudy.category}
              </span>
              {caseStudy.isSample && (
                <span className="px-3 py-1 rounded-full bg-[#FAF0E6] text-[#C7A56A] border border-[#C7A56A]/30">
                  Sample Work
                </span>
              )}
              <span>•</span>
              <span>{caseStudy.readTime}</span>
              <span>•</span>
              <span>{caseStudy.date}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#222222] leading-tight">
              {caseStudy.title}
            </h1>

            <p className="text-sm font-semibold uppercase tracking-wider text-[#777777]">
              Type / Source: <span className="text-[#222222]">{caseStudy.clientType}</span>
            </p>
          </div>

          {/* External Manuscript / PubMed Link Banner */}
          {caseStudy.externalUrl && (
            <div className="p-6 rounded-2xl bg-[#F1F4F1] border border-[#9AA89A]/40 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-[#9AA89A]" />
                    <h3 className="text-sm font-semibold text-[#222222]">
                      PubMed Published Manuscript
                    </h3>
                  </div>
                  <p className="text-xs text-[#555555]">
                    Access the complete peer-reviewed research manuscript published in <em>Clinical Pharmacology in Drug Development</em> via PubMed Central (PMC).
                  </p>
                </div>

                <a
                  href={caseStudy.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#222222] text-[#FAF8F4] text-xs font-semibold hover:bg-[#9AA89A] hover:text-[#222222] transition-colors inline-flex items-center gap-2 shrink-0 shadow-2xs"
                >
                  <span>Navigate to Published Manuscript</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {/* Sample Work PDF Upload & Link Workspace */}
          {caseStudy.isSample && (
            <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#9AA89A]" />
                    <h3 className="text-sm font-semibold text-[#222222]">
                      Sample Work Document (.PDF)
                    </h3>
                  </div>
                  <p className="text-xs text-[#777777]">
                    Attach or preview the complete sample PDF document for this patient education material.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activePdfUrl && (
                    <a
                      href={activePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#EAE5DC] text-[#222222] text-xs font-medium hover:border-[#9AA89A] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Open in Google Drive</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#9AA89A]" />
                    </a>
                  )}
                  <label className="cursor-pointer px-4 py-2 rounded-xl bg-[#222222] text-[#FAF8F4] text-xs font-medium hover:bg-[#9AA89A] transition-colors inline-flex items-center gap-2 shrink-0">
                    <FileUp className="w-3.5 h-3.5" />
                    <span>{uploadedFileName ? 'Replace PDF File' : 'Upload / Attach PDF'}</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {uploadedFileName && (
                <div className="p-3 rounded-xl bg-[#F1F4F1] text-xs text-[#222222] font-medium flex items-center justify-between border border-[#9AA89A]/30">
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#9AA89A]" />
                    <span>Attached Document: <strong>{uploadedFileName}</strong></span>
                  </span>
                  <a
                    href={activePdfUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9AA89A] hover:underline text-xs flex items-center gap-1"
                  >
                    <span>Open Fullscreen</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              {activePdfUrl ? (
                <div className="rounded-xl overflow-hidden border border-[#EAE5DC] bg-[#FFFFFF] mt-4">
                  <iframe
                    src={getEmbedUrl(activePdfUrl)}
                    title="PDF Document Preview"
                    className="w-full h-[550px] border-0"
                  />
                </div>
              ) : (
                <div className="p-8 border border-dashed border-[#CBD5E1] rounded-xl text-center space-y-2 bg-[#FFFFFF]">
                  <FileText className="w-8 h-8 text-[#9AA89A] mx-auto opacity-60" />
                  <p className="text-xs font-medium text-[#444444]">
                    Sample Material Prepared & Ready for PDF Attachment
                  </p>
                  <p className="text-[11px] text-[#777777] max-w-md mx-auto">
                    Click "Upload / Attach PDF" above to upload your PDF file (e.g., <em>UTERINE_AND_VAGINAL_DISEASES_IN_WOMEN.pdf</em>) to view it directly inside this interactive portfolio reader.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Hero Thumbnail */}
          {!caseStudy.isSample && (
            <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-[#EAE5DC] border border-[#EAE5DC]">
              <img
                src={caseStudy.image}
                alt={caseStudy.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Core Brief Grid: Challenge & Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#B79BA8]">
                Background & Need
              </p>
              <p className="text-sm text-[#444444] leading-relaxed">
                {caseStudy.challenge}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F1F4F1] border border-[#9AA89A]/30 space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#9AA89A]">
                The Editorial & Clinical Approach
              </p>
              <p className="text-sm text-[#444444] leading-relaxed">
                {caseStudy.approach}
              </p>
            </div>
          </div>

          {/* Measurable Impact */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-medium text-[#222222]">
              Key Highlights & Medical Rigor
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {caseStudy.impact.map((imp, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#FAF8F4] border border-[#EAE5DC] flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-[#9AA89A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#222222] font-medium leading-relaxed">
                    {imp}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div className="space-y-3 pt-4 border-t border-[#EAE5DC]">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#777777]">
              Key Deliverables Included
            </p>
            <div className="flex flex-wrap gap-2">
              {caseStudy.deliverables.map((del, i) => (
                <span key={i} className="px-3.5 py-1.5 rounded-lg bg-[#FAF8F4] text-xs font-semibold text-[#222222] border border-[#EAE5DC]">
                  {del}
                </span>
              ))}
            </div>
          </div>

          {/* Full Narrative Text / Outline if available */}
          {caseStudy.fullContent && (
            <div className="space-y-4 pt-6 border-t border-[#EAE5DC]">
              <h3 className="font-serif text-2xl font-medium text-[#222222]">
                Detailed Content Structure & Overview
              </h3>
              <p className="text-sm text-[#444444] leading-relaxed whitespace-pre-line font-serif text-base sm:text-lg">
                {caseStudy.fullContent}
              </p>
            </div>
          )}

          {/* Peer-Reviewed Citations */}
          {caseStudy.citations && caseStudy.citations.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] space-y-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#777777]">
                Clinical Literature Citations
              </p>
              <ol className="space-y-2 list-decimal list-inside text-xs text-[#555555] font-mono">
                {caseStudy.citations.map((cit, idx) => (
                  <li key={idx} className="leading-relaxed">{cit}</li>
                ))}
              </ol>
              {caseStudy.externalUrl && (
                <div className="pt-2 border-t border-[#EAE5DC]">
                  <a
                    href={caseStudy.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9AA89A] hover:text-[#222222] transition-colors"
                  >
                    <span>View Published Manuscript on PubMed Central (PMC12965043)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Bottom Action */}
          <div className="pt-6 border-t border-[#EAE5DC] flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-widest font-medium"
            >
              Close Reader
            </button>

            <a
              href="#contact"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#9AA89A] text-[#222222] text-xs uppercase tracking-widest font-semibold hover:bg-[#C7A56A] transition-colors"
            >
              Request Patient Education Brief
            </a>
          </div>

        </div>

      </div>

    </div>
  );
};
