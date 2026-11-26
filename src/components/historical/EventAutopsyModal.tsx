import React from "react";
import { HistoricalYearRecord } from "../../data/historicalErrorData";
import { AccessibleModal } from "../common/AccessibleModal";

interface EventAutopsyModalProps {
  event: HistoricalYearRecord | null;
  unit: string;
  onClose: () => void;
}

export const EventAutopsyModal: React.FC<EventAutopsyModalProps> = ({ event, unit, onClose }) => {
  return (
    <AccessibleModal
      isOpen={Boolean(event)}
      onClose={onClose}
      labelledBy="event-autopsy-title"
      backdropClassName="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      containerClassName="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-5 space-y-4 text-slate-800"
    >
      {event && (
        <>
          <div className="flex items-start justify-between border-b border-slate-100 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900">
                  {event.year} Synoptic Autopsy
                </span>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                    event.isBust
                      ? "bg-rose-100 text-rose-900 border border-rose-300"
                      : "bg-emerald-100 text-emerald-900"
                  }`}
                >
                  {event.bustSeverity}
                </span>
              </div>
              <h2 id="event-autopsy-title" className="text-base font-black text-slate-900 mt-1">
                {event.eventName}
              </h2>
            </div>

            <button
              type="button"
              aria-label="Close autopsy modal"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 grid grid-cols-3 gap-2 text-center text-xs">
            <div>
              <div className="text-[10px] text-slate-700 font-semibold">Forecast</div>
              <div className="font-black text-sky-800 text-base">
                {event.forecastValue} {unit}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-700 font-semibold">Actual</div>
              <div className="font-black text-emerald-800 text-base">
                {event.actualValue} {unit}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-700 font-semibold">Error Residual</div>
              <div className="font-black text-rose-700 text-base">
                {event.errorDelta > 0 ? `+${event.errorDelta}` : event.errorDelta} {unit}
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <span className="font-bold text-slate-900">Synoptic Weather Regime:</span>
              <p className="text-slate-700">{event.synopticSystem}</p>
            </div>
            <div>
              <span className="font-bold text-slate-900">Evaluating NWP Model &amp; Horizon:</span>
              <p className="text-slate-700">
                {event.nwpModel} Operational Run at +{event.leadTimeHours}h Lead Time
              </p>
            </div>
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-950">
              <span className="font-black block mb-0.5">Physical Cause of Forecast Bust:</span>
              <p className="leading-relaxed">{event.primaryCause}</p>
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Close Autopsy
            </button>
          </div>
        </>
      )}
    </AccessibleModal>
  );
};
