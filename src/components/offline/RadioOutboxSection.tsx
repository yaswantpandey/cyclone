import React, { useState } from "react";
import { motion } from "motion/react";
import RadioRounded from "@mui/icons-material/RadioRounded";
import SendRounded from "@mui/icons-material/SendRounded";
import AddRounded from "@mui/icons-material/AddRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import { OutboxRadioMessage } from "../../types/cyclone";

type RadioPriority = "FLASH" | "IMMEDIATE" | "PRIORITY";

interface RadioOutboxSectionProps {
  outboxMessages: OutboxRadioMessage[];
  radioChannel: string;
  onChangeRadioChannel: (channel: string) => void;
  onAddOutboxMessage: (msg: {
    recipient: string;
    frequencyOrChannel: string;
    content: string;
    priority: RadioPriority;
  }) => void;
  onTransmitAllQueued: () => void;
}

const RADIO_PRESETS = [
  "Family of 4 safely inside high school shelter, dry and accounted for.",
  "Main coastal road flooded with 35cm water depth, small vehicles avoid.",
  "Downed power line on Elm St sparking in standing water, stay clear!",
  "Requesting clean drinking water tank refill at Community Center.",
];

export const RadioOutboxSection: React.FC<RadioOutboxSectionProps> = ({
  outboxMessages,
  radioChannel,
  onChangeRadioChannel,
  onAddOutboxMessage,
  onTransmitAllQueued,
}) => {
  const [newRadioRecipient, setNewRadioRecipient] = useState("");
  const [newRadioContent, setNewRadioContent] = useState("");
  const [newRadioPriority, setNewRadioPriority] = useState<RadioPriority>("IMMEDIATE");
  const [isTransmittingBeep, setIsTransmittingBeep] = useState(false);

  const queuedRadioCount = outboxMessages.filter((m) => m.status === "QUEUED_OFFLINE").length;

  const handleSendRadio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRadioContent.trim() || !newRadioRecipient.trim()) return;
    onAddOutboxMessage({
      recipient: newRadioRecipient.trim(),
      frequencyOrChannel: radioChannel,
      content: newRadioContent.trim(),
      priority: newRadioPriority,
    });
    setNewRadioContent("");
  };

  const handleSimulateBroadcastAll = () => {
    setIsTransmittingBeep(true);
    setTimeout(() => {
      onTransmitAllQueued();
      setIsTransmittingBeep(false);
    }, 1200);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="bg-white border-2 border-indigo-200 rounded-3xl p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-2xl">
              <RadioRounded fontSize="medium" />
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
                VHF Walkie-Talkie Emergency Dispatcher (Training Simulator)
              </h2>
              <p className="text-xs text-slate-600">
                Simulates short radio broadcasts over local frequencies when cellular base stations lose power.
              </p>
            </div>
          </div>

          {queuedRadioCount > 0 && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSimulateBroadcastAll}
              disabled={isTransmittingBeep}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
            >
              <SendRounded fontSize="small" />
              <span>
                {isTransmittingBeep
                  ? "Transmitting Ch 16..."
                  : `Broadcast All (${queuedRadioCount})`}
              </span>
            </motion.button>
          )}
        </div>

        <div className="mb-4">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1.5">
            ⚡ Quick Emergency Radio Templates:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {RADIO_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setNewRadioContent(preset)}
                className="p-2 bg-indigo-50/60 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-xl text-xs text-left font-medium transition-colors cursor-pointer"
              >
                💬 &ldquo;{preset}&rdquo;
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSendRadio}
          className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 mb-4 space-y-2.5"
        >
          <span className="font-bold text-slate-800 text-xs block">
            Draft an Outbox Radio Transmission
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              aria-label="Radio recipient"
              placeholder="Recipient (e.g. Coastguard / Shelter Caretaker)"
              value={newRadioRecipient}
              onChange={(e) => setNewRadioRecipient(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 font-medium"
              required
            />
            <select
              aria-label="Radio channel"
              value={radioChannel}
              onChange={(e) => onChangeRadioChannel(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              <option value="VHF 145.225 MHz / Marine Ch 16">
                Marine Ch 16 (Emergency Call & Distress)
              </option>
              <option value="VHF 144.500 MHz (Local Volunteers)">
                VHF 144.500 MHz (Volunteer Helpers)
              </option>
              <option value="FRS Ch 1 (Family Walkie-Talkies)">
                FRS Ch 1 (Family Walkie-Talkies)
              </option>
              <option value="HF 7.080 MHz (Disaster Regional Net)">
                HF 7.080 MHz (Amateur Disaster Net)
              </option>
            </select>
            <select
              aria-label="Message priority"
              value={newRadioPriority}
              onChange={(e) => setNewRadioPriority(e.target.value as RadioPriority)}
              className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              <option value="FLASH">🔴 Urgent Flash</option>
              <option value="IMMEDIATE">🟡 Important</option>
              <option value="PRIORITY">🟢 Standard</option>
            </select>
          </div>

          <textarea
            aria-label="Radio message content"
            placeholder="Type your message: e.g. Highway 16 water depth 30cm, trucks please slow down..."
            value={newRadioContent}
            onChange={(e) => setNewRadioContent(e.target.value)}
            rows={2}
            className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-sky-500 font-medium"
            required
          />

          <div className="flex justify-end items-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1 shadow-xs"
            >
              <AddRounded fontSize="small" />
              <span>Queue in Outbox</span>
            </motion.button>
          </div>
        </form>

        <div>
          <span className="font-bold text-slate-800 text-xs block mb-2">
            Radio Transmission Queue ({outboxMessages.length} Messages)
          </span>
          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {outboxMessages.length === 0 ? (
              <div className="text-center py-6 text-slate-500 text-xs">
                No radio messages queued right now.
              </div>
            ) : (
              outboxMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  whileHover={{ scale: 1.005 }}
                  className={`p-3 rounded-2xl border text-xs ${
                    msg.status === "TRANSMITTED"
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-amber-50 border-amber-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-800 text-xs">
                      To: {msg.recipient}{" "}
                      <span className="text-[11px] text-slate-600 font-normal">
                        ({msg.frequencyOrChannel})
                      </span>
                    </span>
                    <span className="text-[10px] font-bold text-slate-600 flex items-center gap-0.5">
                      {msg.status === "TRANSMITTED" ? (
                        <>
                          <CheckCircleRounded fontSize="inherit" className="text-emerald-600" />
                          <span>Transmitted</span>
                        </>
                      ) : (
                        <span>⏳ Queued in Device</span>
                      )}
                    </span>
                  </div>
                  <p className="text-slate-700 text-xs leading-relaxed">&ldquo;{msg.content}&rdquo;</p>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
