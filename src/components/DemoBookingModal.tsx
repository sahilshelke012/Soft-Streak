import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { DemoBookingSection } from './DemoBookingSection';

interface DemoBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProduct?: string;
  enquiryTitle?: string;
}

export const DemoBookingModal: React.FC<DemoBookingModalProps> = ({
  isOpen,
  onClose,
  preselectedProduct,
  enquiryTitle,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl z-10 overflow-hidden my-auto animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2 rounded-xl bg-white text-slate-500 hover:text-[#171923] border border-slate-200 hover:border-slate-300 transition-colors shadow-soft-sm"
          aria-label="Close demo booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        <DemoBookingSection
          preselectedProduct={preselectedProduct}
          enquiryTitle={enquiryTitle}
          isModal={true}
          onSuccess={() => {}}
        />
      </div>
    </div>
  );
};
