import React, { useState } from "react";
import OndemandVideoRounded from "@mui/icons-material/OndemandVideoRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import TranslateRounded from "@mui/icons-material/TranslateRounded";
import TimerRounded from "@mui/icons-material/TimerRounded";
import VideocamRounded from "@mui/icons-material/VideocamRounded";
import MicRounded from "@mui/icons-material/MicRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import AutoStoriesRounded from "@mui/icons-material/AutoStoriesRounded";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import { SCRIPT_SCENES } from "../data/presentationScripts";
import { AccessibleModal } from "./common/AccessibleModal";

interface PresentationScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tabId: string) => void;
}

export const PresentationScriptModal: React.FC<PresentationScriptModalProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [copiedSceneId, setCopiedSceneId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"teleprompter" | "full">("full");

  if (!isOpen) return null;

  const currentScene = SCRIPT_SCENES[activeSceneIndex];

  const handleCopyText = (text: string, sceneId: number) => {
    navigator.clipboard?.writeText(text);
    setCopiedSceneId(sceneId);
    setTimeout(() => setCopiedSceneId(null), 2000);
  };

  const handleCopyFullScript = () => {
    const fullText = SCRIPT_SCENES.map(
      (s) =>
        `[SCENE ${s.id}: ${s.title} (${s.timeRange})]\nVISUAL: ${s.visualCue}\nNARRATION (${language.toUpperCase()}):\n${
          language === "en" ? s.audioEnglish : s.audioHinglish
        }\n\n`
    ).join("");
    navigator.clipboard?.writeText(fullText);
    setCopiedSceneId(999);
    setTimeout(() => setCopiedSceneId(null), 2500);
  };

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="presentation-script-title"
      backdropClassName="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
      containerClassName="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800"
    >
      <div className="px-5 py-4 bg-gradient-to-r from-sky-700 via-indigo-700 to-sky-800 text-white flex items-center justify-between shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shadow-inner">
            <OndemandVideoRounded fontSize="medium" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 id="presentation-script-title" className="text-base sm:text-lg font-black tracking-tight">
                Presentation Video Script &amp; Pitch Prompter
              </h2>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30">
                  3:45 - 4:15 min
                </span>
              </div>
              <p className="text-xs text-sky-100">
                Scene-by-scene demo script with screen actions, dual voiceover &amp; lower-thirds
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close presentation script modal"
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <CloseRounded fontSize="small" />
          </button>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
            <span className="text-slate-700 font-semibold px-2 flex items-center gap-1">
              <TranslateRounded fontSize="small" className="text-indigo-700" />
              Language:
            </span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                language === "en" ? "bg-indigo-700 text-white shadow-xs" : "text-slate-700 hover:text-slate-900"
              }`}
            >
              English Voiceover
            </button>
            <button
              type="button"
              onClick={() => setLanguage("hi")}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                language === "hi" ? "bg-indigo-700 text-white shadow-xs" : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Hindi / Hinglish Voiceover
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
              <button
                type="button"
                onClick={() => setViewMode("full")}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  viewMode === "full" ? "bg-slate-900 text-white" : "text-slate-700 hover:text-slate-900"
                }`}
              >
                <AutoStoriesRounded fontSize="inherit" />
                <span>Full Script</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("teleprompter")}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  viewMode === "teleprompter" ? "bg-slate-900 text-white" : "text-slate-700 hover:text-slate-900"
                }`}
              >
                <MicRounded fontSize="inherit" />
                <span>Teleprompter</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyFullScript}
              className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 font-bold border border-sky-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {copiedSceneId === 999 ? (
                <>
                  <CheckRounded fontSize="small" className="text-emerald-700" />
                  <span className="text-emerald-800">Copied!</span>
                </>
              ) : (
                <>
                  <ContentCopyRounded fontSize="small" />
                  <span>Copy All</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-50/50">
          {viewMode === "teleprompter" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200 shadow-xs gap-2 overflow-x-auto">
                {SCRIPT_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setActiveSceneIndex(idx)}
                    className={`px-3 py-2 rounded-xl text-left shrink-0 transition-all cursor-pointer text-xs ${
                      activeSceneIndex === idx
                        ? "bg-indigo-700 text-white font-black shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200"
                    }`}
                  >
                    <div className="text-[10px] opacity-90">{scene.timeRange}</div>
                    <div className="font-bold truncate max-w-[130px]">Scene {scene.id}</div>
                  </button>
                ))}
              </div>

              <div className="bg-white p-6 rounded-3xl border-2 border-indigo-200 shadow-md space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900 font-black text-xs">
                        Scene {currentScene.id} of {SCRIPT_SCENES.length}
                      </span>
                      <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                        <TimerRounded fontSize="inherit" />
                        {currentScene.timeRange}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 mt-1">{currentScene.title}</h3>
                  </div>

                  {currentScene.tabKey && onNavigateTab && (
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateTab(currentScene.tabKey!);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <span>Jump to Tab</span>
                      <OpenInNewRounded fontSize="inherit" />
                    </button>
                  )}
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-950 flex items-start gap-2.5">
                  <VideocamRounded fontSize="small" className="text-amber-800 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-black">Visual Action:</strong> {currentScene.visualCue}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-indigo-50/40 border border-indigo-100 space-y-2">
                  <div className="flex items-center justify-between text-xs text-indigo-900 font-bold">
                    <span className="flex items-center gap-1">
                      <MicRounded fontSize="small" />
                      Voiceover ({language === "en" ? "English" : "Hindi / Hinglish"}):
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(
                          language === "en" ? currentScene.audioEnglish : currentScene.audioHinglish,
                          currentScene.id
                        )
                      }
                      className="text-indigo-800 hover:text-indigo-950 flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      {copiedSceneId === currentScene.id ? (
                        <CheckRounded fontSize="small" className="text-emerald-700" />
                      ) : (
                        <ContentCopyRounded fontSize="small" />
                      )}
                      <span>{copiedSceneId === currentScene.id ? "Copied" : "Copy Scene Text"}</span>
                    </button>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-slate-900 font-medium">
                    {language === "en" ? currentScene.audioEnglish : currentScene.audioHinglish}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={activeSceneIndex === 0}
                    onClick={() => setActiveSceneIndex((prev) => Math.max(0, prev - 1))}
                    className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-xs disabled:opacity-40 cursor-pointer hover:bg-slate-100"
                  >
                    ← Previous Scene
                  </button>
                  <span className="text-xs text-slate-600 font-bold">
                    {activeSceneIndex + 1} / {SCRIPT_SCENES.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeSceneIndex === SCRIPT_SCENES.length - 1}
                    onClick={() =>
                      setActiveSceneIndex((prev) => Math.min(SCRIPT_SCENES.length - 1, prev + 1))
                    }
                    className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs disabled:opacity-40 cursor-pointer"
                  >
                    Next Scene →
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {SCRIPT_SCENES.map((scene) => {
                const narrationText = language === "en" ? scene.audioEnglish : scene.audioHinglish;
                return (
                  <div
                    key={scene.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-900 font-black text-xs flex items-center justify-center shrink-0">
                          {scene.id}
                        </span>
                        <div>
                          <h3 className="text-sm font-black text-slate-900">{scene.title}</h3>
                          <span className="text-[11px] font-bold text-indigo-800 flex items-center gap-1">
                            <TimerRounded fontSize="inherit" />
                            {scene.timeRange}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        {scene.tabKey && onNavigateTab && (
                          <button
                            type="button"
                            onClick={() => {
                              onNavigateTab(scene.tabKey!);
                              onClose();
                            }}
                            className="px-2.5 py-1 bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <span>Open Tab</span>
                            <OpenInNewRounded fontSize="inherit" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopyText(narrationText, scene.id)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          {copiedSceneId === scene.id ? (
                            <CheckRounded fontSize="inherit" className="text-emerald-700" />
                          ) : (
                            <ContentCopyRounded fontSize="inherit" />
                          )}
                          <span>{copiedSceneId === scene.id ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-950 flex items-start gap-2">
                      <VideocamRounded fontSize="small" className="text-amber-800 shrink-0 mt-0.5" />
                      <div>
                        <strong>Visual Action:</strong> {scene.visualCue}
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs leading-relaxed text-slate-800">
                      <p className="font-medium">{narrationText}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-3 text-xs shrink-0">
          <span className="text-slate-600">
            Recording Tip: Speak slowly, keep mouse smooth, and pause 1s on key buttons.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white font-bold rounded-xl cursor-pointer shadow-xs"
          >
            Done
          </button>
        </div>
    </AccessibleModal>
  );
};
