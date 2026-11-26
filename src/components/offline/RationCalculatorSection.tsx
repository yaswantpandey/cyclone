import React, { useState } from "react";
import { motion } from "motion/react";
import CalculateRounded from "@mui/icons-material/CalculateRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";
import RestaurantRounded from "@mui/icons-material/RestaurantRounded";
import FlashlightOnRounded from "@mui/icons-material/FlashlightOnRounded";
import PetsRounded from "@mui/icons-material/PetsRounded";

interface RationCalculatorSectionProps {
  cycloneName: string;
}

export const RationCalculatorSection: React.FC<RationCalculatorSectionProps> = ({ cycloneName }) => {
  const [numAdults, setNumAdults] = useState(2);
  const [numKids, setNumKids] = useState(2);
  const [numPets, setNumPets] = useState(1);
  const [numDays, setNumDays] = useState(3);

  const totalWaterLiters = Math.round(((numAdults + numKids) * 3.8 + numPets * 1.9) * numDays);
  const totalWaterGallons = Math.round(totalWaterLiters / 3.785);
  const totalCalories = (numAdults * 2000 + numKids * 1500) * numDays;
  const recommendedFlashlights = Math.max(2, numAdults + 1);
  const recommendedBatteries = recommendedFlashlights * 4;

  const counters = [
    { label: "Adults (18+)", value: numAdults, display: String(numAdults), dec: () => setNumAdults(Math.max(1, numAdults - 1)), inc: () => setNumAdults(numAdults + 1), highlight: false },
    { label: "Children", value: numKids, display: String(numKids), dec: () => setNumKids(Math.max(0, numKids - 1)), inc: () => setNumKids(numKids + 1), highlight: false },
    { label: "Pets (Dogs / Cats)", value: numPets, display: String(numPets), dec: () => setNumPets(Math.max(0, numPets - 1)), inc: () => setNumPets(numPets + 1), highlight: false },
    { label: "Days of Ration", value: numDays, display: `${numDays} Days`, dec: () => setNumDays(Math.max(1, numDays - 1)), inc: () => setNumDays(numDays + 1), highlight: true },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="bg-white border-2 border-amber-200 rounded-3xl p-4 sm:p-5 shadow-xs">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="p-2.5 bg-amber-100 text-amber-800 rounded-2xl">
            <CalculateRounded fontSize="medium" />
          </div>
          <div>
            <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
              Family Water & Survival Ration Calculator
            </h2>
            <p className="text-xs text-slate-600">
              Enter your family members to calculate exact water, calories, and flashlights for Cyclone {cycloneName}.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
          {counters.map((c) => (
            <div key={c.label} className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center">
              <span className="text-xs font-bold text-slate-600 block">{c.label}</span>
              <div className="flex items-center justify-center gap-3 mt-2">
                <button
                  type="button"
                  aria-label={`Decrease ${c.label}`}
                  onClick={c.dec}
                  className="w-7 h-7 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  -
                </button>
                <span className={`text-lg font-black ${c.highlight ? "text-amber-800" : "text-slate-900"}`}>
                  {c.display}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${c.label}`}
                  onClick={c.inc}
                  className="w-7 h-7 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-50 to-white border-2 border-sky-200">
            <div className="flex items-center justify-between text-sky-800 font-bold text-xs">
              <span>Drinking Water</span>
              <WaterDropRounded fontSize="small" className="text-sky-600" />
            </div>
            <div className="text-2xl font-black text-sky-950 mt-1">{totalWaterLiters} Liters</div>
            <div className="text-xs font-bold text-sky-700 mt-0.5">(~{totalWaterGallons} Gallons)</div>
            <p className="text-[11px] text-slate-600 mt-2">
              Rule: 3.8L (1 gal) per human per day + 1.9L per pet per day for drinking & hygiene.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-white border-2 border-amber-200">
            <div className="flex items-center justify-between text-amber-800 font-bold text-xs">
              <span>Food Calories</span>
              <RestaurantRounded fontSize="small" className="text-amber-700" />
            </div>
            <div className="text-2xl font-black text-amber-950 mt-1">
              {totalCalories.toLocaleString()} kcal
            </div>
            <div className="text-xs font-bold text-amber-800 mt-0.5">
              ~{Math.round(totalCalories / 450)} Ready-to-Eat Cans
            </div>
            <p className="text-[11px] text-slate-600 mt-2">
              Ready-to-eat stews, tuna, peanut butter, and granola bars requiring no cooking.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-200">
            <div className="flex items-center justify-between text-emerald-800 font-bold text-xs">
              <span>Flashlights & Power</span>
              <FlashlightOnRounded fontSize="small" className="text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-emerald-950 mt-1">
              {recommendedFlashlights} Lights
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-0.5">
              + {recommendedBatteries} Spare Batteries
            </div>
            <p className="text-[11px] text-slate-600 mt-2">
              Minimum 1 hands-free headlamp per adult plus spare AA/D cells in a dry ziplock.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200">
            <div className="flex items-center justify-between text-purple-800 font-bold text-xs">
              <span>Pet Survival Bag</span>
              <PetsRounded fontSize="small" className="text-purple-600" />
            </div>
            <div className="text-2xl font-black text-purple-950 mt-1">
              {numPets * numDays * 2} Meals
            </div>
            <div className="text-xs font-bold text-purple-700 mt-0.5">
              + {numPets} Secure Carrier / Leashes
            </div>
            <p className="text-[11px] text-slate-600 mt-2">
              Pack collars with written phone numbers, pet vaccination records, and a warm towel.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
