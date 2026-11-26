import React from "react";
import { motion, AnimatePresence } from "motion/react";
import AppsRounded from "@mui/icons-material/AppsRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import OndemandVideoRounded from "@mui/icons-material/OndemandVideoRounded";
import ChatBubbleOutlineRounded from "@mui/icons-material/ChatBubbleOutlineRounded";
import ScienceRounded from "@mui/icons-material/ScienceRounded";

export interface NavTabItem {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  desc: string;
  highlight?: boolean;
  badge?: string;
}

export interface MobilePrimaryTab {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

interface MobileBottomNavProps {
  tabs: NavTabItem[];
  mobilePrimaryTabs: MobilePrimaryTab[];
  activeTab: string;
  isMoreTabActive: boolean;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: (open: boolean) => void;
  onSelectTab: (tabId: string) => void;
  onOpenAiAssistant: () => void;
  onOpenCustomModal: () => void;
  onOpenVideoScriptModal?: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  tabs,
  mobilePrimaryTabs,
  activeTab,
  isMoreTabActive,
  isMobileMenuOpen,
  onToggleMobileMenu,
  onSelectTab,
  onOpenAiAssistant,
  onOpenCustomModal,
  onOpenVideoScriptModal,
}) => {
  const handleSelect = (tabId: string) => {
    onSelectTab(tabId);
    onToggleMobileMenu(false);
  };

  return (
    <>
      <nav
        aria-label="Mobile Bottom App Bar"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-2 pt-1.5 pb-2 safe-area-bottom flex items-center justify-between"
      >
        {mobilePrimaryTabs.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSelect(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all touch-manipulation cursor-pointer relative ${
                isActive
                  ? "text-sky-600 font-black"
                  : "text-slate-500 hover:text-slate-800 font-semibold"
              }`}
            >
              <div
                className={`relative px-3.5 py-1 rounded-full transition-all flex items-center justify-center ${
                  isActive
                    ? "bg-sky-100 text-sky-700 shadow-xs"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {item.icon}
                {item.badge && (
                  <span
                    className={`absolute -top-1 -right-1 text-[9px] font-black px-1.5 py-0.2 rounded-full leading-tight shadow-xs ${
                      item.badge === "3D"
                        ? "bg-indigo-600 text-white"
                        : "bg-rose-500 text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] mt-0.5 leading-tight ${
                  isActive ? "text-sky-700 font-extrabold" : "text-slate-500"
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-0.5"
                />
              )}
            </motion.button>
          );
        })}

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleMobileMenu(!isMobileMenuOpen)}
          className={`flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all touch-manipulation cursor-pointer relative ${
            isMoreTabActive || isMobileMenuOpen
              ? "text-sky-600 font-black"
              : "text-slate-500 hover:text-slate-800 font-semibold"
          }`}
        >
          <div
            className={`relative px-3.5 py-1 rounded-full transition-all flex items-center justify-center ${
              isMoreTabActive || isMobileMenuOpen
                ? "bg-sky-100 text-sky-700 shadow-xs"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            <AppsRounded />
            {isMoreTabActive && !isMobileMenuOpen && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-sky-500 ring-2 ring-white" />
            )}
          </div>
          <span
            className={`text-[10px] mt-0.5 leading-tight ${
              isMoreTabActive ? "text-sky-700 font-extrabold" : "text-slate-500"
            }`}
          >
            {isMoreTabActive ? "More •" : "More"}
          </span>
          {isMoreTabActive && (
            <motion.div
              layoutId="activeTabIndicator"
              className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-0.5"
            />
          )}
        </motion.button>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onToggleMobileMenu(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs cursor-pointer"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full max-h-[85vh] bg-white rounded-t-3xl border-t border-slate-200 shadow-2xl p-4 pb-8 flex flex-col safe-area-bottom overflow-y-auto z-10"
            >
              <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-3 shrink-0" />

              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-sm">
                    🌀
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 leading-tight">
                      All CycloneWatch Modules
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Tap to jump directly to any weather station view
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close mobile menu"
                  onClick={() => onToggleMobileMenu(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <CloseRounded fontSize="small" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <motion.button
                      key={tab.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelect(tab.id)}
                      className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isActive
                          ? "bg-sky-50/90 border-sky-300 shadow-xs"
                          : "bg-slate-50/80 hover:bg-slate-100 border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isActive
                              ? "bg-sky-500 text-white shadow-xs"
                              : tab.highlight
                                ? "bg-indigo-100 text-indigo-700"
                                : "bg-white text-slate-600 border border-slate-200"
                          }`}
                        >
                          {tab.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-black text-slate-900">{tab.label}</span>
                            {isActive && (
                              <span className="text-[9px] bg-sky-600 text-white font-extrabold px-1.5 py-0.2 rounded-full">
                                Active
                              </span>
                            )}
                            {tab.badge && !isActive && (
                              <span className="text-[9px] bg-indigo-100 text-indigo-700 font-extrabold px-1.5 py-0.2 rounded-full border border-indigo-200">
                                {tab.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1">{tab.desc}</p>
                        </div>
                      </div>
                      <ChevronRightRounded
                        fontSize="small"
                        className={isActive ? "text-sky-600" : "text-slate-400"}
                      />
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                {onOpenVideoScriptModal && (
                  <button
                    type="button"
                    onClick={() => {
                      onToggleMobileMenu(false);
                      onOpenVideoScriptModal();
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
                  >
                    <OndemandVideoRounded fontSize="small" />
                    <span>Presentation Video Script & Pitch (3-4m)</span>
                  </button>
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleMobileMenu(false);
                      onOpenAiAssistant();
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
                  >
                    <ChatBubbleOutlineRounded fontSize="small" />
                    <span>Ask AI Assistant</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleMobileMenu(false);
                      onOpenCustomModal();
                    }}
                    className="py-2.5 px-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold flex items-center justify-center gap-1 active:scale-95 transition-transform"
                  >
                    <ScienceRounded fontSize="small" />
                    <span>Custom Lab</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
