import React from 'react';
import { Briefcase, Rocket, UserCheck, CheckCircle2 } from 'lucide-react';
import operationsImage from '../assets/business-operations.jpg';
import growthImage from '../assets/business-growth.jpg';
import reportingImage from '../assets/business-reporting.jpg';

export const TargetAudienceSection: React.FC = () => {
  const audiences = [
    {
      title: 'SMB Business Owners',
      badge: 'Operational Stability',
      icon: Briefcase,
      image: operationsImage,
      imageAlt: 'Business owner checking a payment notification at a desk',
      imageSize: { width: 736, height: 1307 },
      description: 'Gain full operational control with reliable, proven software systems without burning capital on risky custom code.',
      highlights: [
        'Predictable SaaS investment without surprise billing',
        'End-to-end oversight across staff, leads, and financials',
        'Compliance-ready audit trails and automated record keeping',
        'Protected continuity backed by Tavreville standards'
      ]
    },
    {
      title: 'Startup & Scale-up Founders',
      badge: 'Speed & Agility',
      icon: Rocket,
      image: growthImage,
      imageAlt: 'Founder giving a thumbs-up in front of a rising growth chart',
      imageSize: { width: 736, height: 1307 },
      description: 'Launch fast and punch above your weight class by automating repetitive operational tasks from day one.',
      highlights: [
        'Instant multi-channel WhatsApp customer engagement',
        'Transparent sales pipeline to forecast revenue growth',
        'AI automation connectors to replace tedious manual spreadsheets',
        'Scales smoothly as your headcount grows from 5 to 200+'
      ]
    },
    {
      title: 'Department & Branch Managers',
      badge: 'Execution Efficiency',
      icon: UserCheck,
      image: reportingImage,
      imageAlt: 'Manager holding a tablet with a reporting dashboard',
      imageSize: { width: 736, height: 1104 },
      description: 'Equip your team with intuitive tools that eliminate administrative chaos, data duplication, and manual reporting.',
      highlights: [
        'Zero learning curve with structured, role-based interfaces',
        'Automatic task reminders and status escalation alerts',
        'One-click operational reporting for executive leadership',
        'Responsive technical support whenever your team has questions'
      ]
    }
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 border-b border-[#EEF0F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E52430]">
            Tailored For Growth
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171923] tracking-tight mt-2">
            Who We Serve
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-[#252832]">
            SoftStreak eliminates software friction across every level of your organization.
          </p>
        </div>

        {/* Audience Cards */}
        <div className="mx-auto max-w-5xl space-y-7">
          {audiences.map((aud, i) => {
            const Icon = aud.icon;
            return (
              <section
                key={aud.title}
                aria-labelledby={`audience-${i}`}
                className="grid gap-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-center lg:gap-10 bg-[#F7F8FA] rounded-2xl p-5 sm:p-7 lg:p-8 border border-slate-200 shadow-soft"
              >
                <div className="aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <img
                    src={aud.image}
                    alt={aud.imageAlt}
                    width={aud.imageSize.width}
                    height={aud.imageSize.height}
                    decoding="async"
                    className="block h-full w-full object-contain"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 text-[#E52430] shadow-soft-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E52430] bg-red-50 border border-red-200 px-2.5 py-1 rounded-full">
                      {aud.badge}
                    </span>
                  </div>

                  <h2 id={`audience-${i}`} className="text-xl sm:text-2xl font-bold text-[#171923] mb-2">
                    {aud.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#252832] leading-relaxed mb-5">
                    {aud.description}
                  </p>

                  <h3 className="pt-4 border-t border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Core Advantages:
                  </h3>
                  <ul className="mt-2.5 space-y-2.5">
                    {aud.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#252832]">
                        <CheckCircle2 className="w-4 h-4 text-[#E52430] shrink-0 mt-0.5" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a href="/#products" className="mt-5 inline-block text-sm font-bold text-[#E52430] hover:underline">
                    View Matching Software Solutions &rarr;
                  </a>
                </div>
              </section>
            );
          })}
        </div>

      </div>
    </div>
  );
};
