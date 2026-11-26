import React, { useState } from "react";
import { motion } from "motion/react";
import type { CycloneSystem, CycloneCategory } from "../types/cyclone";
import ScienceRounded from "@mui/icons-material/ScienceRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import SpeedRounded from "@mui/icons-material/SpeedRounded";
import AirRounded from "@mui/icons-material/AirRounded";
import RocketLaunchRounded from "@mui/icons-material/RocketLaunchRounded";
import PlaceRounded from "@mui/icons-material/PlaceRounded";
import { AccessibleModal } from "./common/AccessibleModal";

interface CustomScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyCustomScenario: (customCyclone: CycloneSystem) => void;
  baseCyclone: CycloneSystem;
}

const CYCLONE_CATEGORIES: readonly CycloneCategory[] = [
  "Cyclonic Storm (CS)",
  "Severe Cyclonic Storm (SCS)",
  "Very Severe Cyclonic Storm (VSCS)",
  "Extremely Severe Cyclonic Storm (ESCS)",
  "Super Cyclonic Storm (SuCS)",
];

function isCycloneCategory(value: string): value is CycloneCategory {
  return (CYCLONE_CATEGORIES as readonly string[]).includes(value);
}

export const CustomScenarioModal: React.FC<CustomScenarioModalProps> = ({
  isOpen,
  onClose,
  onApplyCustomScenario,
  baseCyclone,
}) => {
  const [name, setName] = useState("SUPER-SPINNER");
  const [category, setCategory] = useState<CycloneCategory>(
    "Extremely Severe Cyclonic Storm (ESCS)"
  );
  const [pressure, setPressure] = useState<number>(945);
  const [windSpeed, setWindSpeed] = useState<number>(205);
  const [forwardSpeed, setForwardSpeed] = useState<number>(18);
  const [landfallEta, setLandfallEta] = useState<number>(14);
  const [landfallZone, setLandfallZone] = useState("Dhamra Estuary & Sundarbans Coast");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const r34 = Math.round(windSpeed * 1.55);
    const r50 = Math.round(windSpeed * 0.78);
    const r64 = Math.round(windSpeed * 0.38);

    const custom: CycloneSystem = {
      ...baseCyclone,
      id: `custom-${Date.now()}`,
      name: name.toUpperCase(),
      category,
      centralPressureHpa: pressure,
      maxWindSpeedKmph: windSpeed,
      gustsKmph: Math.round(windSpeed * 1.25),
      forwardSpeedKmph: forwardSpeed,
      landfallEstimateHours: landfallEta,
      landfallZone,
      windRadii: {
        r34Km: r34,
        r50Km: r50,
        r64Km: r64,
      },
      synopticOverview: `Custom simulated storm: ${name} (${category}) with central pressure ${pressure} hPa and maximum sustained winds of ${windSpeed} km/h approaching ${landfallZone}.`,
    };

    onApplyCustomScenario(custom);
    onClose();
  };

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="custom-scenario-title"
      containerClassName="bg-white border-t-2 sm:border-2 border-indigo-100 rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 text-xs font-sans space-y-4 text-slate-700 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700">
            <ScienceRounded fontSize="medium" />
          </div>
          <div>
            <h2 id="custom-scenario-title" className="font-extrabold text-slate-900 text-sm sm:text-base">
              Storm Weather Lab (Demo Simulator)
            </h2>
            <p className="text-xs text-indigo-800">
              Design your own storm and see how high the waves rise!
            </p>
          </div>
        </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Storm Weather Lab"
            className="text-slate-600 hover:text-slate-900 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-sm font-bold cursor-pointer"
          >
            <CloseRounded fontSize="small" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-storm-name" className="text-xs font-bold text-slate-700 block mb-1">
                Name Your Storm:
              </label>
              <input
                id="custom-storm-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              />
            </div>
            <div>
              <label htmlFor="custom-storm-tier" className="text-xs font-bold text-slate-700 block mb-1">
                Storm Strength Tier:
              </label>
              <select
                id="custom-storm-tier"
                value={category}
                onChange={(e) => {
                  if (isCycloneCategory(e.target.value)) {
                    setCategory(e.target.value);
                  }
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <option value="Cyclonic Storm (CS)">Cyclonic Storm (65-88 km/h)</option>
                <option value="Severe Cyclonic Storm (SCS)">Severe Storm (89-117 km/h)</option>
                <option value="Very Severe Cyclonic Storm (VSCS)">Very Severe Storm (118-165 km/h)</option>
                <option value="Extremely Severe Cyclonic Storm (ESCS)">Extremely Severe Storm (166-220 km/h)</option>
                <option value="Super Cyclonic Storm (SuCS)">Super Cyclone (&gt;220 km/h)</option>
              </select>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <label htmlFor="custom-wind-speed" className="text-slate-800 flex items-center gap-1">
                  <AirRounded fontSize="inherit" className="text-rose-600" />
                  <span>Maximum Wind Speed:</span>
                </label>
                <span className="text-rose-700 font-black text-sm">{windSpeed} km/h</span>
              </div>
              <input
                id="custom-wind-speed"
                type="range"
                min="90"
                max="260"
                value={windSpeed}
                onChange={(e) => setWindSpeed(parseInt(e.target.value, 10))}
                className="w-full accent-rose-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <span className="text-[11px] text-slate-600 block mt-1">
                {windSpeed > 200
                  ? "💨 Super destructive gusts! Capable of uprooting big trees."
                  : "Strong tropical storm winds."}
              </span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <label htmlFor="custom-pressure" className="text-slate-800 flex items-center gap-1">
                  <SpeedRounded fontSize="inherit" className="text-sky-700" />
                  <span>Center Air Pressure:</span>
                </label>
                <span className="text-sky-800 font-black">{pressure} hPa</span>
              </div>
              <input
                id="custom-pressure"
                type="range"
                min="910"
                max="995"
                value={pressure}
                onChange={(e) => setPressure(parseInt(e.target.value, 10))}
                className="w-full accent-sky-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <span className="text-[11px] text-slate-600 block mt-1">
                Fun Fact: Lower air pressure sucks up the ocean water beneath the storm like a straw!
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs font-bold mb-1">
                <label htmlFor="custom-forward-speed">Forward Speed:</label>
                <span className="text-indigo-700 font-bold">{forwardSpeed} km/h</span>
              </div>
              <input
                id="custom-forward-speed"
                type="range"
                min="10"
                max="30"
                value={forwardSpeed}
                onChange={(e) => setForwardSpeed(parseInt(e.target.value, 10))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs font-bold mb-1">
                <label htmlFor="custom-landfall-eta">Time to Coast:</label>
                <span className="text-amber-800 font-bold">{landfallEta} hours</span>
              </div>
              <input
                id="custom-landfall-eta"
                type="range"
                min="6"
                max="36"
                value={landfallEta}
                onChange={(e) => setLandfallEta(parseInt(e.target.value, 10))}
                className="w-full accent-amber-700 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-landfall-zone"
              className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1"
            >
              <PlaceRounded fontSize="inherit" className="text-rose-600" />
              <span>Target Coastline Destination:</span>
            </label>
            <input
              id="custom-landfall-zone"
              type="text"
              value={landfallZone}
              onChange={(e) => setLandfallZone(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-sky-600 to-indigo-700 hover:from-sky-700 hover:to-indigo-800 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
            >
              <RocketLaunchRounded fontSize="small" />
              <span>Launch Simulation!</span>
            </motion.button>
          </div>
        </form>
    </AccessibleModal>
  );
};
