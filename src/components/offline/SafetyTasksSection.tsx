import React, { useState } from "react";
import { motion } from "motion/react";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import AddRounded from "@mui/icons-material/AddRounded";
import PersonRounded from "@mui/icons-material/PersonRounded";
import { OfflineActionTask } from "../../types/cyclone";

interface SafetyTasksSectionProps {
  tasks: OfflineActionTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: Omit<OfflineActionTask, "id" | "completed">) => void;
}

const TASK_CATEGORIES: Array<"ALL" | OfflineActionTask["category"]> = [
  "ALL",
  "EVACUATION",
  "GRID HARDENING",
  "HEALTH & SHELTER",
  "LOGISTICS",
  "COMMS",
];

export const SafetyTasksSection: React.FC<SafetyTasksSectionProps> = ({
  tasks,
  onToggleTask,
  onAddTask,
}) => {
  const [activeTaskCategory, setActiveTaskCategory] = useState<string>("ALL");
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskCategory, setNewTaskCategory] =
    useState<OfflineActionTask["category"]>("EVACUATION");
  const [newTaskTimeframe, setNewTaskTimeframe] =
    useState<OfflineActionTask["timeframe"]>("T-12h");
  const [newTaskAssignee, setNewTaskAssignee] = useState("");

  const completedTaskCount = tasks.filter((t) => t.completed).length;
  const filteredTasks = tasks.filter(
    (t) => activeTaskCategory === "ALL" || t.category === activeTaskCategory
  );

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask({
      task: newTaskTitle.trim(),
      category: newTaskCategory,
      timeframe: newTaskTimeframe,
      assignedTo: newTaskAssignee.trim() || "Family / Helper",
      isCrucial: true,
    });
    setNewTaskTitle("");
    setNewTaskAssignee("");
    setShowNewTaskForm(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-3">
          <div>
            <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <CheckCircleRounded className="text-emerald-600" fontSize="small" />
              <span>Cyclone Readiness Task Checklist</span>
            </span>
            <p className="text-xs text-slate-600 mt-0.5">
              Completed: <strong className="text-emerald-700 font-bold">{completedTaskCount}</strong> of{" "}
              {tasks.length} tasks ready
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowNewTaskForm((prev) => !prev)}
            className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-300 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 self-start sm:self-auto"
          >
            <AddRounded fontSize="small" />
            <span>Add Task</span>
          </motion.button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mb-3 text-xs">
          {TASK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTaskCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTaskCategory === cat
                  ? "bg-sky-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {showNewTaskForm && (
          <form
            onSubmit={handleCreateTask}
            className="p-4 rounded-2xl border-2 border-sky-200 bg-sky-50/60 mb-3 space-y-3"
          >
            <span className="font-bold text-slate-900 text-xs block">Add New Safety Task</span>
            <input
              type="text"
              aria-label="Safety task description"
              placeholder="e.g. Check backup flashlight batteries in school shelter..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-sky-500 font-medium"
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                aria-label="Task category"
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value as OfflineActionTask["category"])}
                className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="EVACUATION">Evacuation</option>
                <option value="GRID HARDENING">Power & Safety</option>
                <option value="HEALTH & SHELTER">Health & Shelter</option>
                <option value="LOGISTICS">Food & Water</option>
                <option value="COMMS">Radio & Signs</option>
              </select>
              <select
                aria-label="Task timeframe"
                value={newTaskTimeframe}
                onChange={(e) =>
                  setNewTaskTimeframe(e.target.value as OfflineActionTask["timeframe"])
                }
                className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="T-24h">T-24h (1 Day Before)</option>
                <option value="T-12h">T-12h (12 Hours Before)</option>
                <option value="T-6h">T-6h (6 Hours Before)</option>
                <option value="Landfall">Landfall Time</option>
              </select>
              <input
                type="text"
                aria-label="Task assignee"
                placeholder="Helper name or team"
                value={newTaskAssignee}
                onChange={(e) => setNewTaskAssignee(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowNewTaskForm(false)}
                className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Save Task
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
          {filteredTasks.map((t) => (
            <motion.button
              key={t.id}
              type="button"
              whileHover={{ scale: 1.005 }}
              onClick={() => onToggleTask(t.id)}
              className={`w-full text-left p-3 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between text-xs ${
                t.completed
                  ? "bg-emerald-50/60 border-emerald-300 opacity-85"
                  : "bg-slate-50 border-slate-200 hover:border-sky-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.completed}
                  readOnly
                  tabIndex={-1}
                  aria-hidden="true"
                  className="w-4 h-4 rounded text-emerald-600 pointer-events-none"
                />
                <div>
                  <div className={`font-bold ${t.completed ? "line-through text-slate-500" : "text-slate-800"}`}>
                    {t.task}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5 flex items-center gap-2">
                    <span className="flex items-center gap-0.5">
                      <PersonRounded fontSize="inherit" />
                      <span>{t.assignedTo}</span>
                    </span>
                    <span>·</span>
                    <span className="bg-sky-100 text-sky-800 px-1.5 py-0.2 rounded font-semibold text-[10px]">
                      {t.timeframe}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                {t.completed ? (
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <CheckCircleRounded fontSize="inherit" />
                    <span>Done!</span>
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full">
                    To Do
                  </span>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
