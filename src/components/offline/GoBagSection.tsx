import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import AddRounded from "@mui/icons-material/AddRounded";
import RestartAltRounded from "@mui/icons-material/RestartAltRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";
import RestaurantRounded from "@mui/icons-material/RestaurantRounded";
import FlashlightOnRounded from "@mui/icons-material/FlashlightOnRounded";
import MedicalServicesRounded from "@mui/icons-material/MedicalServicesRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import FolderZipRounded from "@mui/icons-material/FolderZipRounded";
import PetsRounded from "@mui/icons-material/PetsRounded";
import CheckBoxRounded from "@mui/icons-material/CheckBoxRounded";
import CheckBoxOutlineBlankRounded from "@mui/icons-material/CheckBoxOutlineBlankRounded";
import { KitCategory, KitItem } from "../../data/emergencyKitItems";

interface GoBagSectionProps {
  kitItems: KitItem[];
  onTogglePackItem: (id: string) => void;
  onAddCustomItem: (name: string, category: KitCategory, reason: string) => void;
  onResetKit: () => void;
}

const CATEGORIES: Array<{ id: string; label: string; icon: React.ReactNode }> = [
  { id: "all", label: "All Items", icon: null },
  { id: "water", label: "Water", icon: <WaterDropRounded fontSize="inherit" /> },
  { id: "food", label: "Food", icon: <RestaurantRounded fontSize="inherit" /> },
  { id: "light", label: "Light & Radio", icon: <FlashlightOnRounded fontSize="inherit" /> },
  { id: "medical", label: "Medical", icon: <MedicalServicesRounded fontSize="inherit" /> },
  { id: "gear", label: "Gear & Tools", icon: <ShieldRounded fontSize="inherit" /> },
  { id: "docs", label: "Docs & Cash", icon: <FolderZipRounded fontSize="inherit" /> },
  { id: "kids", label: "Kids & Pets", icon: <PetsRounded fontSize="inherit" /> },
];

export const GoBagSection: React.FC<GoBagSectionProps> = ({
  kitItems,
  onTogglePackItem,
  onAddCustomItem,
  onResetKit,
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("all");
  const [showOnlyUnpacked, setShowOnlyUnpacked] = useState(false);
  const [showAddCustomModal, setShowAddCustomModal] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [customItemName, setCustomItemName] = useState("");
  const [customItemCategory, setCustomItemCategory] = useState<KitCategory>("gear");
  const [customItemReason, setCustomItemReason] = useState("");

  const totalItemsCount = kitItems.length;
  const packedItemsCount = kitItems.filter((item) => item.isPacked).length;
  const packedPercentage = totalItemsCount > 0 ? Math.round((packedItemsCount / totalItemsCount) * 100) : 0;

  const filteredKitItems = useMemo(
    () =>
      kitItems.filter((item) => {
        if (activeCategoryFilter !== "all" && item.category !== activeCategoryFilter) return false;
        if (showOnlyUnpacked && item.isPacked) return false;
        return true;
      }),
    [kitItems, activeCategoryFilter, showOnlyUnpacked]
  );

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customItemName.trim()) return;
    onAddCustomItem(customItemName.trim(), customItemCategory, customItemReason.trim());
    setCustomItemName("");
    setCustomItemReason("");
    setShowAddCustomModal(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-slate-900 text-sm">Go-Bag Packing Readiness</span>
              <span
                className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border ${
                  packedPercentage >= 80
                    ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                    : packedPercentage >= 50
                      ? "bg-amber-100 text-amber-800 border-amber-300"
                      : "bg-rose-100 text-rose-800 border-rose-300"
                }`}
              >
                {packedPercentage >= 100
                  ? "🎉 100% Fully Packed & Storm Ready!"
                  : packedPercentage >= 80
                    ? "🟢 Almost Ready (80%+ Packed)"
                    : packedPercentage >= 50
                      ? "🟡 In Progress (Halfway There)"
                      : "🔴 Needs Attention"}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Packed <strong className="text-slate-800 font-bold">{packedItemsCount}</strong> of{" "}
              <strong className="text-slate-800 font-bold">{totalItemsCount}</strong> survival essentials
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowAddCustomModal(true)}
              className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-300 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
            >
              <AddRounded fontSize="small" />
              <span>Add Custom Item</span>
            </button>

            {confirmingReset ? (
              <div className="flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-xl px-2 py-1">
                <button
                  type="button"
                  onClick={() => {
                    onResetKit();
                    setConfirmingReset(false);
                  }}
                  className="text-[11px] font-bold text-rose-700 hover:underline cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="text-[11px] font-semibold text-slate-600 hover:underline ml-1 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-label="Reset packing list"
                onClick={() => setConfirmingReset(true)}
                className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                title="Reset packing list"
              >
                <RestartAltRounded fontSize="small" />
              </button>
            )}
          </div>
        </div>

        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mt-3 p-0.5 border border-slate-200">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${packedPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`h-full rounded-full transition-colors ${
              packedPercentage >= 80
                ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                : packedPercentage >= 50
                  ? "bg-gradient-to-r from-amber-500 to-emerald-500"
                  : "bg-gradient-to-r from-rose-500 to-amber-500"
            }`}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  activeCategoryFilter === cat.id
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showOnlyUnpacked}
              onChange={(e) => setShowOnlyUnpacked(e.target.checked)}
              className="w-4 h-4 rounded text-rose-600 cursor-pointer"
            />
            <span>Show Unpacked Only</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredKitItems.map((item) => (
          <motion.button
            key={item.id}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onTogglePackItem(item.id)}
            className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between select-none ${
              item.isPacked
                ? "bg-emerald-50/70 border-emerald-300 shadow-xs"
                : "bg-white border-slate-200 hover:border-sky-300"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`text-xl ${item.isPacked ? "text-emerald-600" : "text-slate-400"}`}>
                    {item.isPacked ? <CheckBoxRounded /> : <CheckBoxOutlineBlankRounded />}
                  </span>
                  <div>
                    <div className={`font-bold text-xs sm:text-sm ${item.isPacked ? "text-emerald-950" : "text-slate-900"}`}>
                      {item.name}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 block">
                      {item.rationDetails}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                    item.isPacked
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                      : item.priority === "essential"
                        ? "bg-rose-100 text-rose-800 border border-rose-300"
                        : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {item.isPacked ? "✓ Packed" : item.priority === "essential" ? "Essential" : "Recommended"}
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed bg-white/70 p-2 rounded-xl border border-slate-100">
                💡 <strong className="font-semibold text-slate-800">Why needed:</strong> {item.whyNeeded}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {showAddCustomModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-5 border-2 border-slate-200 shadow-xl max-w-md w-full"
          >
            <h3 className="font-extrabold text-slate-900 text-sm mb-1">
              Add Personal Item to Go-Bag
            </h3>
            <p className="text-xs text-slate-600 mb-3">
              Add anything special your family needs (e.g. Grandma&apos;s glasses, insulin cooler, cat medication).
            </p>

            <form onSubmit={handleSubmitCustom} className="space-y-3">
              <div>
                <label htmlFor="custom-item-name" className="text-[11px] font-bold text-slate-700 block mb-1">
                  Item Name
                </label>
                <input
                  id="custom-item-name"
                  type="text"
                  placeholder="e.g. Insulin Cooler & Syringes"
                  value={customItemName}
                  onChange={(e) => setCustomItemName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                  required
                />
              </div>

              <div>
                <label htmlFor="custom-item-category" className="text-[11px] font-bold text-slate-700 block mb-1">
                  Category
                </label>
                <select
                  id="custom-item-category"
                  value={customItemCategory}
                  onChange={(e) => setCustomItemCategory(e.target.value as KitCategory)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-semibold"
                >
                  <option value="medical">Medical & Medicine</option>
                  <option value="water">Water & Hydration</option>
                  <option value="food">Food & Nutrition</option>
                  <option value="light">Light & Power</option>
                  <option value="gear">Gear & Safety Tools</option>
                  <option value="docs">Important Documents</option>
                  <option value="kids">Kids & Pet Care</option>
                </select>
              </div>

              <div>
                <label htmlFor="custom-item-reason" className="text-[11px] font-bold text-slate-700 block mb-1">
                  Why Needed
                </label>
                <input
                  id="custom-item-reason"
                  type="text"
                  placeholder="e.g. Kept cold with ice pack for daily glucose control"
                  value={customItemReason}
                  onChange={(e) => setCustomItemReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCustomModal(false)}
                  className="px-3.5 py-1.5 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Pack in Go-Bag
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};
