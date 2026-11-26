import React from "react";
import { motion } from "motion/react";
import EmojiEventsRounded from "@mui/icons-material/EmojiEventsRounded";
import { DetectiveMission } from "../../data/emergencyKitItems";

interface DetectiveMissionsSectionProps {
  missions: DetectiveMission[];
  onToggleMission: (id: number) => void;
}

export const DetectiveMissionsSection: React.FC<DetectiveMissionsSectionProps> = ({
  missions,
  onToggleMission,
}) => {
  const doneCount = missions.filter((m) => m.done).length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="bg-white border-2 border-purple-200 rounded-3xl p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-100 text-purple-700 rounded-2xl">
              <EmojiEventsRounded fontSize="medium" />
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
                Junior Storm Detective Missions
              </h2>
              <p className="text-xs text-slate-600">
                Fun, kid-safe missions to help Mom, Dad, and family get ready for storm day!
              </p>
            </div>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-300">
            {doneCount === missions.length
              ? "🎖️ All Missions Complete!"
              : `${doneCount} of ${missions.length} Missions Done`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {missions.map((m) => (
            <motion.button
              key={m.id}
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onToggleMission(m.id)}
              className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 ${
                m.done
                  ? "bg-purple-50/70 border-purple-300"
                  : "bg-slate-50 border-slate-200 hover:border-purple-300"
              }`}
            >
              <span className="text-2xl shrink-0">{m.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-black text-xs sm:text-sm ${
                      m.done ? "text-purple-950" : "text-slate-900"
                    }`}
                  >
                    Mission #{m.id}: {m.title}
                  </span>
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                      m.done ? "bg-purple-200 text-purple-900" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {m.done ? "✓ Complete!" : "To Do"}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{m.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {doneCount === missions.length && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-amber-100 via-purple-100 to-sky-100 border-2 border-purple-300 text-center"
          >
            <div className="text-4xl mb-1">🎖️ 🏆 🌟</div>
            <h3 className="font-black text-slate-900 text-sm sm:text-base">
              Hooray! You Earned the &ldquo;Official Junior Storm Detective&rdquo; Badge!
            </h3>
            <p className="text-xs text-slate-700 mt-1 max-w-md mx-auto">
              You helped your family get flashlight power, fresh water bottles, comfort toys, and a safe room ready. You are a true weather hero!
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
