import React from 'react';
import { CrmPreview } from './CrmPreview';
import { 
  ArrowRight, 
  MessageSquare, 
  Calendar, 
  ShieldCheck,
  Sparkles,
  CheckCircle
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

interface HeroProps {
  onOpenDemoModal: (productName?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal }) => {
  return (
    <section id="home" className="relative pt-10 pb-20 md:pt-16 md:pb-24 hero-grid-fade overflow-hidden border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Subtitle & CTAs (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Large Bold Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171923] leading-[1.12]">
              The Modern CRM &{' '}
              <span className="text-[#E52430]">Ready-to-Use</span> Business Software Platform
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-[#626773] leading-relaxed max-w-xl font-normal">
              Eliminate long development cycles and software headaches. <strong className="text-[#171923] font-semibold">SoftStreak</strong> gives 
              small and medium-sized business owners, founders, and managers ready-to-deploy CRM pipelines, automated email tools, WhatsApp communication, and business automation.
            </p>

            {/* Dual CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {/* Primary Red Button */}
              <button
                onClick={() => onOpenDemoModal('SoftStreak Platform')}
                className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold shadow-soft-sm hover:shadow-red-sm"
              >
                <Calendar className="w-4 h-4 text-white/90" />
                <span>Get a Free Live Demo</span>
                <ArrowRight className="w-4 h-4 text-white/90" />
              </button>

              {/* Secondary Button */}
              <a
                href={buildWhatsAppUrl("Hello SoftStreak team, I would like to enquire about your CRM and business software.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold shadow-soft-sm"
              >
                <MessageSquare className="w-4 h-4 text-[#E52430]" />
                <span>Instant WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Value Highlights */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-[#626773]">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#E52430] shrink-0" />
                <span className="font-medium text-[#171923]">Ready to Deploy in Days</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E52430] shrink-0" />
                <span className="font-medium text-[#171923]">Tavreville Governance</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Sparkles className="w-4 h-4 text-[#E52430] shrink-0" />
                <span className="font-medium text-[#171923]">Zero Tech Bloat</span>
              </div>
            </div>

          </div>

          {/* Right Column: High-End Product Dashboard Preview (6 cols) */}
          <div className="min-w-0 lg:col-span-6">
            <CrmPreview onOpenDemo={onOpenDemoModal} />
          </div>

        </div>

      </div>
    </section>
  );
};
