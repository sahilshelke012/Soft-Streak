import { useId } from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "SoftStreak replaced our scattered spreadsheets with an intuitive, unified pipeline. Our sales team had zero learning curve, and the guided setup saved us months of development.",
    author: "[Sarah M. - Founder & CEO]",
    company: "[Sample SMB Client - Logistics]",
    role: "Logistics & Fleet Operations",
    highlight: "Saved 15+ hours/week in manual reporting"
  },
  {
    quote: "Operating under Tavreville gave us the confidence to commit. The WhatsApp automation and CRM deal stages are rock-solid, and human support responded within minutes whenever we needed guidance.",
    author: "[David K. - Managing Director]",
    company: "[Sample SMB Client - B2B Services]",
    role: "Commercial Real Estate Agency",
    highlight: "Unified WhatsApp and Email Lead Capture"
  },
  {
    quote: "Having ready-to-use business software tailored for SMB budgets is exactly what we needed. No surprise agency invoices, no custom coding bugs — just dependable business tools that work.",
    author: "[Elena R. - Head of Operations]",
    company: "[Sample SMB Client - Healthcare]",
    role: "Multi-Specialty Care Practice",
    highlight: "Rapid 4-Day Deployment"
  }
];

export function TestimonialsSection() {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="py-20 relative border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 id={headingId} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171923] tracking-tight">
            Trusted by Growing Businesses &amp;{' '}
            <span className="text-[#E52430]">Founders</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-[#626773]">
            See why small and medium-sized business owners choose SoftStreak’s ready-to-use software ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {testimonials.map((item) => (
            <div
              key={item.author}
              className="h-full bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E7EB] shadow-soft flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#E52430]" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-7 h-7 text-slate-200" aria-hidden="true" />
                </div>

                <blockquote className="text-sm text-[#252832] leading-relaxed italic mb-6">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <div className="p-2.5 rounded-xl bg-[#F7F7F8] border border-slate-100 mb-4">
                  <span className="text-[10px] font-bold text-[#E52430] uppercase tracking-wider block">
                    Sample Outcome
                  </span>
                  <span className="text-xs font-bold text-[#171923]">{item.highlight}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="font-bold text-sm text-[#171923]">{item.author}</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">
                  {item.role} &bull; {item.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
