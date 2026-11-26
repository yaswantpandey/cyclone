import React from "react";
import { AccessibleModal } from "../common/AccessibleModal";

interface LegalInfoModalsProps {
  showTosModal: boolean;
  showPrivacyModal: boolean;
  onCloseTos: () => void;
  onClosePrivacy: () => void;
}

export const LegalInfoModals: React.FC<LegalInfoModalsProps> = ({
  showTosModal,
  showPrivacyModal,
  onCloseTos,
  onClosePrivacy,
}) => {
  return (
    <>
      <AccessibleModal
        isOpen={showTosModal}
        onClose={onCloseTos}
        labelledBy="tos-modal-title"
        backdropClassName="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
        containerClassName="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-5 text-xs space-y-3.5 text-slate-700 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 id="tos-modal-title" className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
            <span aria-hidden="true">📘</span>
            <span>How CycloneWatch Keeps Us Safe</span>
          </h2>
          <button
            type="button"
            aria-label="Close safety terms"
            onClick={onCloseTos}
            className="text-slate-700 hover:text-slate-950 font-bold text-sm cursor-pointer w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center"
          >
            ✕
          </button>
        </div>
        <div className="space-y-2.5 text-xs leading-relaxed text-slate-700">
          <p>
            1. <strong>Learning &amp; Safety Explorer (Demo Data)</strong>: CycloneWatch models big waves, river flooding, and town safety using curated demo datasets so families and emergency crews can prepare early.
          </p>
          <p>
            2. <strong>AI Guidance Disclaimer</strong>: AI-generated recommendations are for educational and preparedness support only. Always follow official IMD, NDMA, and local authority directives.
          </p>
          <p>
            3. <strong>Official Helplines (India)</strong>: Emergency <strong>112</strong> · NDMA Helpline <strong>1078 / 011-26701728</strong> · NDRF <strong>011-24363260</strong>.
          </p>
        </div>
        <div className="pt-2 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onCloseTos}
            className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold cursor-pointer"
          >
            Got It!
          </button>
        </div>
      </AccessibleModal>

      <AccessibleModal
        isOpen={showPrivacyModal}
        onClose={onClosePrivacy}
        labelledBy="privacy-modal-title"
        backdropClassName="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
        containerClassName="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-5 text-xs space-y-3.5 text-slate-700 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 id="privacy-modal-title" className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
            <span aria-hidden="true">🔒</span>
            <span>Privacy &amp; Family Safety Promise</span>
          </h2>
          <button
            type="button"
            aria-label="Close privacy notice"
            onClick={onClosePrivacy}
            className="text-slate-700 hover:text-slate-950 font-bold text-sm cursor-pointer w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center"
          >
            ✕
          </button>
        </div>
        <div className="space-y-2.5 text-xs leading-relaxed text-slate-700">
          <p>
            1. <strong>Zero Personal Tracking</strong>: We never track your personal identity, sell data, or use ads.
          </p>
          <p>
            2. <strong>Works Right On Your Device</strong>: Your custom storms, checklist tasks, and simulated radio messages stay right on your browser.
          </p>
          <p>
            3. <strong>Safe Learning Environment</strong>: Designed to be clean, educational, and friendly for students and families of all ages.
          </p>
        </div>
        <div className="pt-2 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClosePrivacy}
            className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold cursor-pointer"
          >
            Close
          </button>
        </div>
      </AccessibleModal>
    </>
  );
};
