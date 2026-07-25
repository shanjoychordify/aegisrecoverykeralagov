import React from 'react';
import { ShieldAlert, AlertTriangle, Phone, X, CheckCircle2 } from 'lucide-react';

interface NaloxoneGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NaloxoneGuideModal: React.FC<NaloxoneGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div id="naloxone-guide-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div id="naloxone-guide-modal-container" className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-red-200 my-8">
        <div id="naloxone-guide-header" className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div id="naloxone-guide-title-block" className="flex items-center gap-3">
            <div id="naloxone-guide-icon-badge" className="p-3 bg-red-100 text-red-600 rounded-xl">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <h2 id="naloxone-guide-heading" className="text-xl font-bold text-slate-900">Naloxone (Narcan) Overdose Emergency Guide</h2>
              <p id="naloxone-guide-subtitle" className="text-xs text-red-600 font-semibold">Clinician-Reviewed Life-Saving Protocol</p>
            </div>
          </div>
          <button
            id="naloxone-guide-close-btn"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div id="naloxone-guide-body" className="mt-6 space-y-6">
          <div id="naloxone-emergency-alert-callout" className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-xl flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h3 id="naloxone-step1-call-heading" className="text-sm font-bold text-red-900">STEP 1: CALL 911 IMMEDIATELY</h3>
              <p id="naloxone-step1-call-text" className="text-xs text-red-800 mt-1">
                State clearly: &quot;Someone is unresponsive and having a breathing emergency at [Your Location].&quot; Good Samaritan Laws protect individuals seeking emergency medical aid for an overdose.
              </p>
              <div id="naloxone-call911-btn-wrapper" className="mt-3">
                <a
                  id="naloxone-dial-911-link"
                  href="tel:911"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white font-bold text-sm rounded-lg hover:bg-red-700 transition-colors shadow-md"
                >
                  <Phone className="w-4 h-4" /> DIAL 911 NOW
                </a>
              </div>
            </div>
          </div>

          <div id="naloxone-steps-list" className="space-y-4">
            <h3 id="naloxone-steps-heading" className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              How to Administer Nasal Naloxone (Narcan)
            </h3>

            <div id="naloxone-step-item-1" className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-start">
              <span id="naloxone-step-number-1" className="w-7 h-7 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0">1</span>
              <div>
                <h4 id="naloxone-step-title-1" className="text-xs font-bold text-slate-900">Peel &amp; Hold</h4>
                <p id="naloxone-step-desc-1" className="text-xs text-slate-600 mt-0.5">Peel back red tab on package to remove device. Hold nozzle between index and middle finger, thumb on plunger.</p>
              </div>
            </div>

            <div id="naloxone-step-item-2" className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-start">
              <span id="naloxone-step-number-2" className="w-7 h-7 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0">2</span>
              <div>
                <h4 id="naloxone-step-title-2" className="text-xs font-bold text-slate-900">Insert Tip into Nostril</h4>
                <p id="naloxone-step-desc-2" className="text-xs text-slate-600 mt-0.5">Tilt person&apos;s head back slightly. Gently insert nozzle tip into one nostril until your fingers touch their nose.</p>
              </div>
            </div>

            <div id="naloxone-step-item-3" className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-start">
              <span id="naloxone-step-number-3" className="w-7 h-7 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0">3</span>
              <div>
                <h4 id="naloxone-step-title-3" className="text-xs font-bold text-slate-900">Press Plunger Firmly</h4>
                <p id="naloxone-step-desc-3" className="text-xs text-slate-600 mt-0.5">Press plunger firmly to release entire dose into nostril.</p>
              </div>
            </div>

            <div id="naloxone-step-item-4" className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-start">
              <span id="naloxone-step-number-4" className="w-7 h-7 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0">4</span>
              <div>
                <h4 id="naloxone-step-title-4" className="text-xs font-bold text-slate-900">Recovery Position &amp; Second Dose</h4>
                <p id="naloxone-step-desc-4" className="text-xs text-slate-600 mt-0.5">Turn person onto their side (recovery position). If unresponsive after 2–3 minutes, administer 2nd dose in other nostril.</p>
              </div>
            </div>
          </div>
        </div>

        <div id="naloxone-guide-footer" className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
          <button
            id="naloxone-guide-dismiss-btn"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors"
          >
            I Understand the Protocol
          </button>
        </div>
      </div>
    </div>
  );
};
