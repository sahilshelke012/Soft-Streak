import React, { useState, useId } from 'react';
import { 
  Calendar, 
  Building, 
  Mail, 
  Phone, 
  User, 
  CheckCircle, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { productsData } from '../data/products';
import { buildWhatsAppUrl } from '../config/siteConfig';

const companySizes = ['1–10 employees', '11–50 employees', '51–200 employees', '201–500 employees', '500+ employees'];
const timeSlots = ['09:00 AM – 11:00 AM', '11:00 AM – 01:00 PM', '01:00 PM – 03:00 PM', '03:00 PM – 05:00 PM'];
const fieldClass = 'block w-full min-w-0 py-2.5 rounded-xl clean-input demo-booking-field text-sm';
const schedulingFieldClass = `${fieldClass} px-3.5`;
const contactFieldClass = `${fieldClass} pl-10 pr-4 appearance-none opacity-100`;
const suiteOption = 'Entire Business Software Suite';

const demoContact = {
  companyName: 'DevRevel LLP',
  businessEmail: 'info@devrevel.com',
  whatsappNumber: '+91 987 987 7959',
};

interface DemoBookingSectionProps {
  preselectedProduct?: string;
  enquiryTitle?: string;
  onSuccess?: () => void;
  isModal?: boolean;
}

export const DemoBookingSection: React.FC<DemoBookingSectionProps> = ({
  preselectedProduct = '',
  enquiryTitle,
  onSuccess,
  isModal = false,
}) => {
  const [fullName, setFullName] = useState('');
  const fieldId = useId();
  const defaultProduct = preselectedProduct || productsData[0].name;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<{ name: string; product: string; whatsappUrl: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = fullName.trim();
    if (!name) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const fields = new FormData(e.currentTarget);
    const businessEmail = String(fields.get('businessEmail') ?? '').trim();
    const phoneNumber = String(fields.get('phoneNumber') ?? '').trim();
    const companyName = String(fields.get('companyName') ?? '').trim();
    const product = String(fields.get('preferredProduct') ?? '');
    const companySize = String(fields.get('companySize') ?? '');
    const timeSlot = String(fields.get('preferredTimeSlot') ?? '');
    const notes = String(fields.get('additionalNotes') ?? '').trim();

    if (!/\d/.test(phoneNumber)) {
      setErrorMessage('Please enter your WhatsApp number.');
      return;
    }

    if (!product || !companySize || !timeSlot) {
      setErrorMessage('Please select a software solution, company size, and time slot.');
      return;
    }

    const message = [
      `Hello ${demoContact.companyName}, my name is ${name}. ${enquiryTitle ? 'I have a SoftStreak enquiry.' : 'I would like to request a SoftStreak demo.'}`,
      `WhatsApp number: ${phoneNumber}`,
      businessEmail && `Business email: ${businessEmail}`,
      companyName && `Company name: ${companyName}`,
      `${enquiryTitle ? 'Enquiry topic' : 'Software solution'}: ${product}`,
      `Company headcount: ${companySize}`,
      `Preferred time slot: ${timeSlot}`,
      notes && `Specific requirements or current challenges: ${notes}`,
    ].filter(Boolean).join('\n');

    const whatsappUrl = buildWhatsAppUrl(message, demoContact.whatsappNumber);

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRequest({ name, product, whatsappUrl });

      // Trigger Marketing Conversion Events for Google and Meta Ads if present
      if (typeof window !== 'undefined') {
        const win = window as any;
        if (win.fbq) {
          win.fbq('track', 'Lead', {
            content_name: product,
            content_category: 'DemoBooking',
          });
        }
        if (win.gtag) {
          win.gtag('event', 'generate_lead', {
            event_category: 'DemoBooking',
            event_label: product,
          });
        }
      }

      if (onSuccess) onSuccess();
    }, 900);
  };

  return (
    <div className={`w-full ${isModal ? '' : 'py-20 border-t border-b border-[#EEF0F3]'}`} id={isModal ? undefined : 'book-demo'}>
      <div className={`${isModal ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}`}>
        
        {!isModal && (
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-[#E52430] text-xs font-bold mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>Interactive Walkthrough</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171923] tracking-tight">
              Schedule Your Free Product Walkthrough
            </h2>

            <p className="mt-3.5 text-base sm:text-lg text-[#252832]">
              See how our ready-to-use business software functions with your specific team workflow. 
              No obligations, no pressure.
            </p>
          </div>
        )}

        <div className={`mx-auto ${isModal ? 'max-w-full' : 'max-w-4xl'}`}>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-lg overflow-hidden">
            
            {/* Form Header Info Banner */}
            <div className="bg-[#F7F8FA] p-6 sm:p-7 border-b border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase font-bold text-[#E52430] tracking-wider">
                  {enquiryTitle ? 'SoftStreak Enquiry' : 'Direct Specialist Demo'}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#171923] mt-0.5">
                  {enquiryTitle ?? (isModal ? 'Book a Product Demonstration' : 'Reserve Your Live Demonstration')}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#252832] bg-white px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-soft-sm">
                <ShieldCheck className="w-4 h-4 text-[#E52430]" />
                <span className="font-semibold">Zero spam guarantee</span>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-6 sm:p-8">
              {submittedRequest ? (
                <div className="py-10 text-center space-y-5 animate-in zoom-in-95 duration-200" role="status">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-soft-sm">
                    <CheckCircle className="w-8 h-8" />
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold text-[#171923]">
                      Demo Request Ready
                    </h4>
                    <p className="text-sm text-[#252832] max-w-md mx-auto mt-2 leading-relaxed">
                      Thank you, <strong className="text-[#171923]">{submittedRequest.name}</strong>. Your request for{' '}
                      <span className="text-[#E52430] font-bold">{submittedRequest.product}</span> is ready to send to {demoContact.companyName} via WhatsApp.
                    </p>
                  </div>

                  {/* Immediate WhatsApp Connect Button */}
                  <div className="p-5 rounded-2xl bg-[#F7F8FA] border border-slate-200 max-w-md mx-auto space-y-3">
                    <div className="text-xs text-slate-600 font-medium">
                      Open WhatsApp to send your demo request.
                    </div>
                    <a
                      href={submittedRequest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-xs font-bold text-[#171923] bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition shadow-soft-sm"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>

                  <button
                    onClick={() => {
                      setSubmittedRequest(null);
                      setErrorMessage('');
                      setFullName('');
                    }}
                    className="text-xs text-[#E52430] hover:underline font-bold"
                  >
                    Submit another booking request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} onChange={() => setErrorMessage('')} className="space-y-5">
                  {errorMessage && (
                    <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-[#E52430] text-xs font-medium">
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label htmlFor={`${fieldId}-preferredProduct`} className="block text-xs font-bold text-[#252832] mb-1.5">
                      {enquiryTitle ? 'Enquiry Topic' : 'Select Software Solution'}
                    </label>
                    <select
                      key={defaultProduct}
                      id={`${fieldId}-preferredProduct`}
                      name="preferredProduct"
                      defaultValue={defaultProduct}
                      className={schedulingFieldClass}
                      required
                    >
                      {enquiryTitle ? <option value={defaultProduct}>{defaultProduct}</option> : (
                        <>
                          {defaultProduct !== suiteOption && !productsData.some((product) => product.name === defaultProduct) && (
                            <option value={defaultProduct}>{defaultProduct}</option>
                          )}
                          {productsData.map((product) => (
                            <option key={product.id} value={product.name}>
                              {product.name} — {product.shortTagline}
                            </option>
                          ))}
                          <option value={suiteOption}>{suiteOption}</option>
                        </>
                      )}
                    </select>
                  </div>

                  {/* Demo Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor={`${fieldId}-fullName`} className="block text-xs font-bold text-[#252832] mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id={`${fieldId}-fullName`}
                          name="fullName"
                          value={fullName}
                          onChange={(event) => setFullName(event.target.value)}
                          autoComplete="name"
                          placeholder="e.g. Alex Johnson"
                          className={contactFieldClass}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`${fieldId}-businessEmail`} className="block text-xs font-bold text-[#252832] mb-1.5">
                        Business Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          id={`${fieldId}-businessEmail`}
                          name="businessEmail"
                          placeholder={demoContact.businessEmail}
                          autoComplete="email"
                          className={contactFieldClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor={`${fieldId}-phoneNumber`} className="block text-xs font-bold text-[#252832] mb-1.5">
                        WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          id={`${fieldId}-phoneNumber`}
                          name="phoneNumber"
                          placeholder={demoContact.whatsappNumber}
                          autoComplete="tel"
                          required
                          className={contactFieldClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`${fieldId}-companyName`} className="block text-xs font-bold text-[#252832] mb-1.5">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-slate-400/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id={`${fieldId}-companyName`}
                          name="companyName"
                          placeholder="Your Company / Venture"
                          autoComplete="organization"
                          className={contactFieldClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor={`${fieldId}-companySize`} className="block text-xs font-bold text-[#252832] mb-1.5">
                        Company Headcount / Size
                      </label>
                      <select
                        id={`${fieldId}-companySize`}
                        name="companySize"
                        defaultValue={companySizes[1]}
                        className={schedulingFieldClass}
                        required
                      >
                        {companySizes.map((size) => <option key={size}>{size}</option>)}
                      </select>
                    </div>

                    <div>
                      <label htmlFor={`${fieldId}-preferredTimeSlot`} className="block text-xs font-bold text-[#252832] mb-1.5">
                        Preferred Time Slot
                      </label>
                      <select
                        id={`${fieldId}-preferredTimeSlot`}
                        name="preferredTimeSlot"
                        className={schedulingFieldClass}
                        required
                      >
                        {timeSlots.map((slot) => <option key={slot}>{slot}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`${fieldId}-additionalNotes`} className="block text-xs font-bold text-[#252832] mb-1.5">
                      Specific Requirements or Current Challenges (Optional)
                    </label>
                    <textarea
                      id={`${fieldId}-additionalNotes`}
                      name="additionalNotes"
                      rows={2}
                      placeholder="Tell us what business operations you are looking to streamline..."
                      className={`${schedulingFieldClass} resize-y`}
                    />
                  </div>

                  {/* Submission and CTAs */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-slate-500 font-medium text-center sm:text-left">
                      {demoContact.companyName}. Confidential consultation.
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-white bg-[#E52430] hover:bg-[#CF1B27] rounded-xl shadow-soft-sm hover:shadow-red-sm transition-all duration-200 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Processing Booking...</span>
                      ) : (
                        <>
                          <Calendar className="w-4 h-4 text-white/90" />
                          <span>{enquiryTitle ? 'Prepare Enquiry' : 'Confirm Product Demo'}</span>
                          <ArrowRight className="w-4 h-4 text-white/90" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
