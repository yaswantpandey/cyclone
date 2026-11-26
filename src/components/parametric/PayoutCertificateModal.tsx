import React from "react";
import type { CycloneSystem } from "../../types/cyclone";
import ReceiptLongRounded from "@mui/icons-material/ReceiptLongRounded";
import VerifiedRounded from "@mui/icons-material/VerifiedRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { AccessibleModal } from "../common/AccessibleModal";

interface PayoutCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  cyclone: CycloneSystem;
}

export const PayoutCertificateModal: React.FC<PayoutCertificateModalProps> = ({
  isOpen,
  onClose,
  cyclone,
}) => (
  <AccessibleModal
    isOpen={isOpen}
    onClose={onClose}
    labelledBy="payout-cert-title"
    backdropClassName="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    containerClassName="bg-white border-2 border-amber-200 rounded-3xl max-w-lg w-full p-6 text-xs shadow-2xl space-y-4"
  >
    <div className="flex items-center justify-between border-b border-amber-100 pb-3">
      <div className="flex items-center gap-2.5">
        <div className="p-2 bg-amber-100 text-amber-900 rounded-2xl">
          <ReceiptLongRounded fontSize="medium" />
        </div>
        <div>
          <h2 id="payout-cert-title" className="font-bold text-slate-900 text-sm">
            Emergency Relief Funding Certificate (Demo Data)
          </h2>
          <p className="text-[11px] text-slate-700">Simulated Early Action Trigger Model</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close relief certificate"
        className="text-slate-700 hover:text-slate-950 font-bold text-sm cursor-pointer p-1.5 rounded-full hover:bg-slate-100"
      >
        <CloseRounded fontSize="small" />
      </button>
    </div>

    <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-2 text-xs text-amber-950">
      <div className="flex justify-between gap-2">
        <span>Storm System:</span>
        <strong>
          {cyclone.name} ({cyclone.category})
        </strong>
      </div>
      <div className="flex justify-between gap-2">
        <span>Simulated Peak Wind Speed:</span>
        <strong>{cyclone.maxWindSpeedKmph} km/h (Demo Model)</strong>
      </div>
      <div className="flex justify-between gap-2">
        <span>Simulated Relief Authorized:</span>
        <strong className="text-emerald-800 text-sm">$15,000,000 USD (Demo)</strong>
      </div>
      <div className="flex justify-between gap-2">
        <span>Status:</span>
        <strong className="text-emerald-800 flex items-center gap-1">
          <VerifiedRounded fontSize="inherit" />
          <span>Demo Trigger Activated</span>
        </strong>
      </div>
    </div>

    <div className="text-slate-700 text-xs leading-relaxed">
      This demonstration illustrates how pre-arranged parametric triggers can unlock relief funds ahead of landfall to support swift-water rescue, clean drinking water, and shelter supplies.
    </div>

    <div className="pt-2 border-t border-slate-100 flex justify-end">
      <button
        type="button"
        onClick={onClose}
        className="px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white rounded-xl text-xs font-bold cursor-pointer"
      >
        Close Certificate
      </button>
    </div>
  </AccessibleModal>
);
