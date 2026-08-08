import React, { useState } from 'react';
import { Mail, Linkedin, ArrowUpRight, CheckCircle2, Send, Clock, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    projectType: 'Medical & Scientific Writing',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/jasaikia@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[Portfolio Inquiry] ${formData.projectType} — ${formData.name}`,
          Name: formData.name,
          Email: formData.email,
          Organization: formData.organization || 'N/A',
          EngagementFocus: formData.projectType,
          Message: formData.message,
          _template: 'table'
        })
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        // Fallback to mailto link if endpoint fails
        window.location.href = `mailto:jasaikia@gmail.com?subject=${encodeURIComponent(`[Portfolio Project Brief] ${formData.projectType} - ${formData.name}`)}&body=${encodeURIComponent(formData.message)}`;
        setSubmitted(true);
      }
    } catch (err) {
      // Fallback to mailto link on network issue
      window.location.href = `mailto:jasaikia@gmail.com?subject=${encodeURIComponent(`[Portfolio Project Brief] ${formData.projectType} - ${formData.name}`)}&body=${encodeURIComponent(formData.message)}`;
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF8F4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9AA89A]">
            07 / INITIATE DIALOGUE
          </span>
          <div className="h-[1px] bg-[#EAE5DC] flex-grow max-w-xs" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Channels & Information */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#EAE5DC] space-y-6 shadow-2xs">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#777777]">
                Direct Contact Channels
              </p>

              {/* Email Button */}
              <a
                href="mailto:jasaikia@gmail.com"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] hover:border-[#9AA89A] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#F1F4F1] text-[#9AA89A]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#777777] font-medium uppercase tracking-wider">Direct Email</p>
                    <p className="text-sm font-semibold text-[#222222]">jasaikia@gmail.com</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#222222] transition-colors" />
              </a>

              {/* LinkedIn Button */}
              <a
                href="https://linkedin.com/in/jahnabi-saikia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF8F4] border border-[#EAE5DC] hover:border-[#9AA89A] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#F1F4F1] text-[#0A66C2]">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#777777] font-medium uppercase tracking-wider">LinkedIn Network</p>
                    <p className="text-sm font-semibold text-[#222222]">linkedin.com/in/jahnabi-saikia</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#222222] transition-colors" />
              </a>

              {/* Response SLA Note */}
              <div className="pt-4 border-t border-[#EAE5DC] flex items-center gap-3 text-xs text-[#777777]">
                <Clock className="w-4 h-4 text-[#9AA89A] shrink-0" />
                <span>Typical response window: 24–48 hours for clinical & editorial inquiries.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#EAE5DC] shadow-sm">
              
              {submitted ? (
                <div className="py-12 px-6 text-center space-y-4 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-[#F1F4F1] text-[#9AA89A] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-3xl font-medium text-[#222222]">
                    Brief Successfully Transmitted
                  </h3>
                  <p className="text-sm text-[#555555] max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name}. Jahnabi will review your inquiry alongside current editorial commitments and reply within 24 to 48 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', organization: '', projectType: 'Medical & Scientific Writing', message: '' });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-widest font-medium"
                  >
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Sarah Jenkins"
                        className="w-full bg-[#FAF8F4] border border-[#EAE5DC] rounded-xl px-4 py-3 text-xs text-[#222222] focus:outline-none focus:border-[#9AA89A]"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="s.jenkins@healthinstitute.org"
                        className="w-full bg-[#FAF8F4] border border-[#EAE5DC] rounded-xl px-4 py-3 text-xs text-[#222222] focus:outline-none focus:border-[#9AA89A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Organization */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                        Organization / Publication
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Metabolic Health Corp"
                        className="w-full bg-[#FAF8F4] border border-[#EAE5DC] rounded-xl px-4 py-3 text-xs text-[#222222] focus:outline-none focus:border-[#9AA89A]"
                      />
                    </div>

                    {/* Project Type */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                        Engagement Focus
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-[#FAF8F4] border border-[#EAE5DC] rounded-xl px-4 py-3 text-xs text-[#222222] font-medium focus:outline-none focus:border-[#9AA89A]"
                      >
                        <option value="Patient Education Materials">Patient Education Materials</option>
                        <option value="Manuscript Writing & Editing">Manuscript Writing & Editing</option>
                        <option value="Science Communication & Health Content">Science Communication & Health Content</option>
                        <option value="Literature Review & Data Synthesis">Literature Review & Data Synthesis</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#777777]">
                      Project Overview & Target Objectives *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your target audience, key clinical or narrative objectives, and estimated timeline..."
                      className="w-full bg-[#FAF8F4] border border-[#EAE5DC] rounded-xl p-4 text-xs text-[#222222] focus:outline-none focus:border-[#9AA89A] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-full bg-[#222222] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C7A56A] disabled:bg-[#888888] transition-all duration-300 flex items-center justify-center gap-2 shadow-2xs cursor-pointer disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-[#FAF8F4] border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Project Brief</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
