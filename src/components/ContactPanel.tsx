import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { WallObjectConfig } from '../types/portfolio';

interface ContactPanelProps {
  contactInfo: NonNullable<WallObjectConfig['contactInfo']>;
}

export const ContactPanel: React.FC<ContactPanelProps> = ({ contactInfo }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div className="space-y-4">
      {/* Direct Contact Cards */}
      <div className="grid grid-cols-1 gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-200/20 bg-black/25 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="h-4 w-4 text-violet-300 shrink-0" />
            <a
              href={`mailto:${contactInfo.email}`}
              className="truncate text-sm font-medium text-[#fdf6ee] hover:text-violet-200"
            >
              {contactInfo.email}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1 rounded-full border border-violet-300/35 bg-violet-500/20 px-2.5 py-1 text-[11px] font-medium text-violet-100 hover:bg-violet-500/40 cursor-pointer"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-violet-200/20 bg-black/25 px-3.5 py-2.5 text-sm text-[#fdf6ee]">
          <Phone className="h-4 w-4 text-violet-300 shrink-0" />
          <a href="tel:+639396204267" className="hover:text-violet-200">
            {contactInfo.phone}
          </a>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-violet-200/20 bg-black/25 px-3.5 py-2.5 text-sm text-[#e6d5c3]/90">
          <MapPin className="h-4 w-4 text-violet-300 shrink-0" />
          <span>{contactInfo.location}</span>
        </div>
      </div>

      {/* Resume & Digital Portfolio Downloads */}
      <div className="flex flex-wrap gap-2.5">
        <a
          href={contactInfo.resumePdf}
          download
          className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-full border border-violet-300/50 bg-gradient-to-r from-violet-600/80 to-purple-700/80 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all hover:from-violet-500 hover:to-purple-600"
        >
          <Download className="h-3.5 w-3.5" />
          Download Resume (PDF)
        </a>
        <a
          href={contactInfo.portfolioPdf}
          download
          className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-full border border-violet-200/30 bg-white/10 px-4 py-2 text-xs font-semibold text-[#fdf6ee] transition-colors hover:bg-white/15"
        >
          <FileText className="h-3.5 w-3.5" />
          Digital Portfolio (PDF)
        </a>
      </div>

      {/* Social Links */}
      <div className="grid grid-cols-2 gap-2">
        {contactInfo.socials.map((soc) => (
          <a
            key={soc.label}
            href={soc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-violet-200/20 bg-white/5 px-3 py-2 text-xs font-medium text-[#fdf6ee] transition-colors hover:border-violet-300/45 hover:bg-violet-500/20"
          >
            <span>{soc.label}</span>
            <ExternalLink className="h-3.5 w-3.5 text-violet-300" />
          </a>
        ))}
      </div>

      {/* Cover Letter Excerpt */}
      <div className="rounded-xl border-l-2 border-violet-400 bg-black/25 p-3.5 text-xs leading-relaxed text-[#e6d5c3]/85 space-y-2">
        <p className="font-semibold text-violet-200 uppercase tracking-wider text-[10px]">
          Cover Letter
        </p>
        {contactInfo.coverLetter.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  );
};
