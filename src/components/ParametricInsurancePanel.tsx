import React, { useState } from "react";
import { motion } from "motion/react";
import type { ParametricInsurancePolicy, CycloneSystem, SurgeMetrics } from "../types/cyclone";
import MonetizationOnRounded from "@mui/icons-material/MonetizationOnRounded";
import AccountBalanceRounded from "@mui/icons-material/AccountBalanceRounded";
import BoltRounded from "@mui/icons-material/BoltRounded";
import VerifiedRounded from "@mui/icons-material/VerifiedRounded";
import ReceiptLongRounded from "@mui/icons-material/ReceiptLongRounded";
import MedicalServicesRounded from "@mui/icons-material/MedicalServicesRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";
import ElectricBoltRounded from "@mui/icons-material/ElectricBoltRounded";
import HandshakeRounded from "@mui/icons-material/HandshakeRounded";
import { PayoutCertificateModal } from "./parametric/PayoutCertificateModal";

interface ParametricInsurancePanelProps {
  policy: ParametricInsurancePolicy;
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
}

export const ParametricInsurancePanel: React.FC<ParametricInsurancePanelProps> = ({
  policy,
  cyclone,
}) => {
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const totalPool = policy.totalLiquidityPoolUsd;
  const disbursed = policy.disbursedAmountUsd;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 text-xs font-sans"
    >
      <div className="bg-white border-2 border-amber-200 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-100 text-amber-900 rounded-2xl">
            <MonetizationOnRounded fontSize="medium" />
          </div>
          <div>
            <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
              Community Emergency Relief Fund (Demo Simulation)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Learn how parametric relief works: Instead of waiting weeks after a storm, pre-agreed funds unlock <strong>before landfall</strong> when weather thresholds are crossed.
            </p>
          </div>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 self-start sm:self-auto shrink-0">
          Demo Data
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        <motion.div
          whileHover={{ y: -3, scale: 1.01 }}
          className="bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-xs"
        >
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
            <AccountBalanceRounded fontSize="small" />
            <span>Total Emergency Pool</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-slate-900">
              ${(totalPool / 1_000_000).toFixed(1)}M
            </span>
            <span className="text-xs text-slate-600 font-semibold">USD (Demo)</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-600 leading-snug">
            Simulated pool illustrating pre-arranged disaster liquidity.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3, scale: 1.01 }}
          className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 shadow-xs"
        >
          <div className="text-xs font-bold text-emerald-900 uppercase tracking-wide flex items-center gap-1.5">
            <MonetizationOnRounded fontSize="small" />
            <span>Simulated Payout</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-emerald-950">
              ${(disbursed / 1_000_000).toFixed(1)}M
            </span>
            <span className="text-xs text-emerald-800 font-bold">Demo Trigger</span>
          </div>
          <p className="mt-1.5 text-xs text-emerald-900 leading-snug font-medium">
            Modeled pre-landfall release 18 hours before storm impact.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3, scale: 1.01 }}
          className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 shadow-xs"
        >
          <div className="text-xs font-bold text-sky-900 uppercase tracking-wide flex items-center gap-1.5">
            <BoltRounded fontSize="small" />
            <span>Automatic Trigger</span>
          </div>
          <div className="mt-1">
            <span className="text-lg font-black text-sky-950 flex items-center gap-1">
              <VerifiedRounded className="text-sky-700" fontSize="small" />
              <span>
                {policy.claimStatus === "APPROVED - IMMEDIATE PAYOUT"
                  ? "Demo Approved ($15M)"
                  : policy.claimStatus}
              </span>
            </span>
          </div>
          <p className="mt-1.5 text-xs text-sky-900 leading-snug">
            Demo scenario winds exceed the modeled payout threshold.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3, scale: 1.01 }}
          className="bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-xs"
        >
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
            <HandshakeRounded fontSize="small" />
            <span>Modeled Beneficiary</span>
          </div>
          <div className="mt-1 font-bold text-slate-900 text-sm truncate">{policy.insuredEntity}</div>
          <div className="text-xs text-slate-600 mt-1">Demo Policy #{policy.policyNumber}</div>
        </motion.div>
      </div>

      <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 mb-3 gap-2">
          <div>
            <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <ReceiptLongRounded className="text-amber-800" fontSize="small" />
              <span>How Parametric Thresholds Unlock Aid (Demo Model)</span>
            </span>
            <p className="text-xs text-slate-600 mt-0.5">
              When wind or surge readings cross agreed thresholds, modeled aid unlocks automatically.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowCertificateModal(true)}
            className="px-3.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 rounded-xl text-xs font-bold transition-colors cursor-pointer self-start sm:self-auto flex items-center gap-1.5"
          >
            <VerifiedRounded fontSize="inherit" />
            <span>View Relief Certificate</span>
          </motion.button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-700 uppercase text-[11px] font-bold">
                <th className="py-2.5 px-3">Weather Condition</th>
                <th className="py-2.5 px-3">Trigger Level</th>
                <th className="py-2.5 px-3">Demo Reading</th>
                <th className="py-2.5 px-3">Modeled Aid</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Reference Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(policy?.triggers || []).map((trigger) => {
                const isTriggered = trigger.status === "TRIGGERED";
                return (
                  <tr key={trigger.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-900">{trigger.parameter}</td>
                    <td className="py-3 px-3 text-slate-700 font-semibold">{trigger.threshold}</td>
                    <td className="py-3 px-3 font-black text-sky-800">{trigger.currentObserved}</td>
                    <td className="py-3 px-3 text-emerald-800 font-black">
                      ${(trigger.payoutAmountUsd / 1_000_000).toFixed(1)} Million
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit ${
                          isTriggered
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        <VerifiedRounded fontSize="inherit" />
                        <span>{isTriggered ? "Triggered (Demo)" : "Pending"}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600">{trigger.verificationSource}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs">
        <div className="border-b border-slate-100 pb-2.5 mb-3">
          <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
            <MonetizationOnRounded className="text-emerald-700" fontSize="small" />
            <span>Example Shelter Allocation ($15.0M Demo Breakdown):</span>
          </span>
          <p className="text-xs text-slate-600 mt-0.5">
            Illustrative distribution of pre-positioned supplies before landfall
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <motion.div whileHover={{ y: -2 }} className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200">
            <WaterDropRounded className="text-blue-700" fontSize="medium" />
            <div className="font-bold text-blue-950 text-xs mt-1">Clean Water &amp; Baby Food ($5.5M)</div>
            <p className="text-[11px] text-blue-900 mt-1 leading-snug">
              Bottled drinking water, baby formula, water purification drops, and shelf-stable meal packs.
            </p>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
            <ElectricBoltRounded className="text-amber-800" fontSize="medium" />
            <div className="font-bold text-amber-950 text-xs mt-1">Backup Power &amp; Fuel ($4.5M)</div>
            <p className="text-[11px] text-amber-900 mt-1 leading-snug">
              Diesel for hospital generators, mobile phone charging stations, and emergency radio links.
            </p>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
            <MedicalServicesRounded className="text-emerald-700" fontSize="medium" />
            <div className="font-bold text-emerald-950 text-xs mt-1">Rescue Boats &amp; Medical Aid ($5.0M)</div>
            <p className="text-[11px] text-emerald-900 mt-1 leading-snug">
              Inflatable swift-water rescue craft, emergency trauma kits, blankets, and temporary roofing tarps.
            </p>
          </motion.div>
        </div>
      </div>

      <PayoutCertificateModal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
        cyclone={cyclone}
      />
    </motion.div>
  );
};
