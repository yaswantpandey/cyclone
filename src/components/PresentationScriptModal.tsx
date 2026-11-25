import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import SlideshowRounded from "@mui/icons-material/SlideshowRounded";
import OndemandVideoRounded from "@mui/icons-material/OndemandVideoRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import TranslateRounded from "@mui/icons-material/TranslateRounded";
import TimerRounded from "@mui/icons-material/TimerRounded";
import VideocamRounded from "@mui/icons-material/VideocamRounded";
import MicRounded from "@mui/icons-material/MicRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import AutoStoriesRounded from "@mui/icons-material/AutoStoriesRounded";
import SmartToyRounded from "@mui/icons-material/SmartToyRounded";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";

interface PresentationScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tabId: string) => void;
}

interface ScriptScene {
  id: number;
  timeRange: string;
  title: string;
  tabKey?: string;
  visualCue: string;
  lowerThird: string;
  audioEnglish: string;
  audioHinglish: string;
}

const SCRIPT_SCENES: ScriptScene[] = [
  {
    id: 1,
    timeRange: "0:00 - 0:35",
    title: "The Hook & The Unseen Flood Disaster",
    tabKey: "geospatial",
    visualCue: "Open Geospatial Map tab. Zoom into the Bay of Bengal coastline with pulsing red river flood beacons visible.",
    lowerThird: "CycloneWatch | Anticipatory Impact & Compound Flood Action Engine",
    audioEnglish:
      "Every year, coastal cyclones cause billions of dollars in damage. But here is the startling truth that traditional weather apps miss: coastal wind is only half the battle. Days after landfall, swollen inland river basins breach their embankments, trapping hundreds of thousands of people in silent, marooned pockets. When disaster strikes, communities don't need terrifying data tables. They need clear, anticipatory intelligence. Welcome to CycloneWatch—the world’s first open-source, interactive storm safety and compound flood forecasting platform designed to save lives before disaster strikes.",
    audioHinglish:
      "Har saal cyclone aate hain aur tabaahi machate hain. Lekin ek aisi sacchai hai jo normal weather apps hume nahi batate: cyclone ka tufaan sirf samundar ke kinare tak seemit nahi hota! Landfall ke baad asali tabaahi tab aati hai jab nadiyan apne kinare todkar gaon ke gaon duba deti hain. Us waqt logo ko complicated numbers nahi, balki yeh jaanna hota hai ki: Kaha pe flood aaya hai, kaha pe kya dikkat hai, aur kaunse raste safe hain? Isi problem ko solve karne ke liye humne banaya hai CycloneWatch—ek aisa smart, interactive storm and real river flood action system jo disaster aane se pehle logo ki jaan bachata hai.",
  },
  {
    id: 2,
    timeRange: "0:35 - 1:15",
    title: "3D Storm Lab: WebGL Vortex Physics",
    tabKey: "3d-vortex",
    visualCue: "Click 3D Lab tab. Orbit around the 14,000-particle vortex. Click 'Satellite Top-Down' and 'Shoreline' camera presets. Click on the 'Violent Eyewall' pin. Slide wind speed.",
    lowerThird: "3D WebGL Storm Lab | 14,000-Particle Rankine Vortex & Dynamic Wave Physics",
    audioEnglish:
      "We begin in our 3D Storm Lab, powered by Three.js and WebGL. Instead of flat 2D maps, users can explore a real-time, 14,000-particle Rankine vortex simulating cyclonic thermodynamics right in the browser. Notice the distinct physical zones: the calm central eye, the ferocious orange eyewall where maximum sustained winds peak, and the turbulent outer rainbands. With dynamic orbit controls, users can inspect the storm from a high-altitude satellite vantage point, switch to an isometric view, or stand on the sandy shoreline watching storm waves roll in. By clicking on interactive anatomical pins, families and students learn the science of severe weather without fear.",
    audioHinglish:
      "Sabse pehle aate hain hamare 3D Storm Lab par, jo Three.js WebGL par chalta hai. Yaha 14,000 se zyada interactive particles ek real Rankine vortex cyclone create karte hain. Aap dekh sakte hain storm ka calm center yaani 'Eye', ferocious orange 'Eyewall', aur bahar ki rainbands. Ham is 3D model ko kisi bhi angle se rotate kar sakte hain—satellite perspective se seedha eye ke andar dekh sakte hain, ya shoreline view me jaakar dekh sakte hain ki samundar ki lehrein tateey ilaqon ko kaise hit karti hain. Yeh scientific physics ko har umar ke insaan ke liye aasan bana deta hai.",
  },
  {
    id: 3,
    timeRange: "1:15 - 2:05",
    title: "OpenStreetMap & Live River Floods / Red Zones",
    tabKey: "geospatial",
    visualCue: "Return to Track Map. Switch basemap between OSM Standard, HOT Humanitarian, and Topo. Click pulsing red beacon at Baitarani River (Akhuapada). Click Bhadrak Red Zone polygon to reveal 'Kya Dikkat Hai' popup.",
    lowerThird: "Real CWC Telemetry & OpenStreetMap | Live River Gauge Breaches & Red Zone High Alerts",
    audioEnglish:
      "Now let's examine our core operational map. We’ve integrated OpenStreetMap, giving emergency responders zero-vendor-lock-in community cartography. With one click, we can toggle between Standard OSM, Humanitarian HOT relief layers, and Topographical contour lines. But here is where CycloneWatch delivers real breakthrough value: Real River Flood & High-Alert Red Zones. Look at these pulsing red beacons. We ingest live Central Water Commission gauging stations. Here at the Baitarani River at Akhuapada, water levels have surged past the 17.83-meter danger mark to 18.98 meters—triggering an immediate Red Zone classification. When we click on the red zone polygon, CycloneWatch answers the most crucial question on the ground: 'Kaha pe kya dikkat hai?' It reveals exactly where embankments have collapsed, which 48 villages are cut off, and where NDRF rescue boats are currently staging.",
    audioHinglish:
      "Ab dekhte hain hamara sabse bada feature: OpenStreetMap and Real River Flood Red Zones. Humne Leaflet ke upar OpenStreetMap ko integrate kiya hai, jisme Standard OSM, Humanitarian HOT, aur Topo maps available hain. Sabse important baat—hamaare paas real-time CWC (Central Water Commission) ka river flood data hai. Dekhiye yeh pulsing red markers! Jaise hi Baitarani river Akhuapada me apne danger level 17.83 meters ko cross karke 18.98 meters par pahunchti hai, system turant us pure area ko HIGH ALERT RED ZONE ghoshit kar deta hai. Jaise hi aap red zone par click karte hain, ye clear batata hai ki 'Kaha pe kya dikkat hai'—Akhuapada me right embankment toot chuki hai, 48 gaon paani se ghir chuke hain, aur rescue ke liye NDRF teams active hain.",
  },
  {
    id: 4,
    timeRange: "2:05 - 2:40",
    title: "Storm Surge & Watershed Runoff Modeling",
    tabKey: "surge",
    visualCue: "Click Surge Wave tab. Move the Astronomical Tide slider to Spring Tide (+1.8m). Toggle the Sand Dune barrier. Show watershed runoff at 94% soil saturation.",
    lowerThird: "Hydrodynamic Surge Engine | Bathymetric Water Column & Soil Saturation Mechanics",
    audioEnglish:
      "Next, our Hydrodynamic Surge Engine demystifies how ocean water piles up onto the coast. Through an animated cross-section, users see how astronomical tides, shallow coastal shelves, and atmospheric pressure interact. Watch what happens when we switch from a normal tide to a Spring Tide—the water column surges 5.5 meters over the seawall. When we simulate restoring natural barrier dunes, the inland penetration drops significantly. Paired with our Antecedent Soil Moisture gauge at 94% saturation, responders know that rain will not absorb into the ground—it will immediately turn into roaring flash runoff.",
    audioHinglish:
      "Agla tab hai Surge Model. Yaha par hum animated cross-section me dekh sakte hain ki samundari lehrein coast ko kaise flood karti hain. Agar hum astronomical tide ko Spring Tide par le jayein, to water level 5.5 meters tak badh jata hai. Lekin agar natural sand dunes maujood hon, to flood ka asar kaafi kam ho jata hai. Iske saath soil moisture meter 94% saturation dikhata hai—iska matlab zameen bilkul saturated hai aur aane wali baarish seedha flash flood banegi.",
  },
  {
    id: 5,
    timeRange: "2:40 - 3:15",
    title: "Infrastructure Hardening & Parametric Relief",
    tabKey: "infrastructure",
    visualCue: "Click Lifelines tab. Click 'Deploy Protection' on District Hospital and Substation. Notice the risk score drop. Then switch to 'Help Fund' tab showing the pre-landfall payout trigger.",
    lowerThird: "Anticipatory Action | Proactive Asset Hardening & Pre-Landfall Parametric Liquidity",
    audioEnglish:
      "Instead of just waiting for devastation, CycloneWatch enables Anticipatory Hardening. In our Lifelines panel, we monitor community hospitals, power grids, and water treatment plants. With one click, response coordinators can simulate deploying flood barriers and moving emergency generators to upper stories—instantly dropping our vulnerability index. And in our Help Fund panel, we introduce modern Parametric Disaster Financing. Instead of waiting months for post-disaster insurance claims, parametric contracts trigger guaranteed liquidity 24 hours before landfall the moment wind or surge thresholds are breached—instantly releasing funds for clean water, baby rations, and rescue boats.",
    audioHinglish:
      "Aamtaur par insurance aur relief tab aate hain jab sab kuch barbaad ho chuka hota hai. Lekin CycloneWatch kaam karta hai Anticipatory Action par. Hamare Lifelines panel me hospitals aur power substations listed hain. Ek click me coordinators sandbags aur backup generators deploy karke vulnerability score ko kam kar sakte hain. Aur hamare Help Fund panel me Parametric Emergency Relief mechanism hai—landfall se 24 ghante pehle hi instant funds release ho jaate hain taaki peene ka paani, baby food aur rescue boats pehle se khareedi ja sakein!",
  },
  {
    id: 6,
    timeRange: "3:15 - 3:50",
    title: "100% Offline Resilience & VHF Walkie-Talkie",
    tabKey: "offline-coordination",
    visualCue: "Click Emergency Kit tab. Click the top 'Offline Mode' toggle switch. Check off items in the Go-Bag. Switch to VHF Walkie-Talkie outbox, select Channel 16, type a message, and click 'Queue Radio Dispatch'.",
    lowerThird: "100% Offline Resilience | Local-First Go-Bag & Simulated VHF Walkie-Talkie Outbox",
    audioEnglish:
      "What happens when 150 km/h winds knock down cellular towers and cut the internet? Most web apps become completely useless. CycloneWatch is built Local-First. By toggling into Offline Mode, the entire platform operates purely inside local browser storage without a single internet byte. Families can use interactive Go-Bag packing checklists with progress trackers. Volunteers can draft priority emergency radio messages and queue them in our simulated VHF/HF Walkie-Talkie outbox, complete with frequency management and audio transmission feedback. True disaster resilience means working when everything else fails.",
    audioHinglish:
      "Sochiye jab 150 km/h ki tez hawayein mobile towers aur internet fiber ko tod deti hain, tab online apps band ho jaate hain. Lekin CycloneWatch ko banaya gaya hai 100% Local-First architecture par. Jaise hi internet chala jata hai ya hum Offline Mode toggle karte hain, ye platform bina kisi rukawat ke chalta hai. Yaha interactive Go-Bag checklists hain jisme dawaaiyan, torch aur dry rations pack karne ki jaankari hai. Iske sath ek VHF Walkie-Talkie Radio Simulator hai, jisme coordinators Channel 16 par priority emergency message queue kar sakte hain. Jab connectivity zero ho, tab bhi ye system chalta hai.",
  },
  {
    id: 7,
    timeRange: "3:50 - 4:15",
    title: "Gemini AI Safety Advisories & Visionary Close",
    tabKey: "advisories",
    visualCue: "Click Safety Guides tab to show role-based Gemini AI advisories. Open the floating chat modal. Show closing screen with project logo and tagline.",
    lowerThird: "CycloneWatch | Powered by Three.js · Leaflet · OpenStreetMap · Google Gemini 3.8 Flash",
    audioEnglish:
      "Finally, powering our advisory intelligence is Google Gemini 3.8 Flash. It generates role-specific action guides for civil defense teams, power crews, and families, alongside an empathetic, panic-free conversational companion ready to comfort and guide citizens 24/7. CycloneWatch bridges science, real hydrological telemetry, and human compassion. Because in a severe storm, the right information at the right time isn't just data—it is survival. Thank you! Explore the live platform today and build a safer tomorrow.",
    audioHinglish:
      "Aur aakhir me, hamare paas hai Google Gemini 3.8 Flash AI engine, jo alag-alag roles ke liye specialized safety guides aur short radio broadcasts banata hai. Saath hi ek friendly chat assistant jo emergency me har sawal ka shaant aur sahi jawab deta hai. CycloneWatch science, real river flood telemetry aur insaniyat ko ek jagah lata hai. Kyunki tufaan me sahi samay par mili sahi jaankari sirf data nahi hoti—woh zindagi hoti hai! Thank you! Abhi live platform explore karein aur disaster-resilient banein.",
  },
];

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
    navigator.clipboard.writeText(text);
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
    navigator.clipboard.writeText(fullText);
    setCopiedSceneId(999);
    setTimeout(() => setCopiedSceneId(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-sky-600 via-indigo-600 to-sky-700 text-white flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shadow-inner">
              <OndemandVideoRounded fontSize="medium" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black tracking-tight">
                  Presentation Video Script & Pitch Prompter
                </h2>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30">
                  3:45 - 4:15 min
                </span>
              </div>
              <p className="text-xs text-sky-100">
                Turn-by-turn video presentation script with real screen actions, dual voiceover & lower-thirds
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
            title="Close modal"
          >
            <CloseRounded fontSize="small" />
          </button>
        </div>

        {/* Toolbar & Filter Bar */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          {/* Language Toggle */}
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
            <span className="text-slate-500 font-semibold px-2 flex items-center gap-1">
              <TranslateRounded fontSize="small" className="text-indigo-600" />
              Language:
            </span>
            <button
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                language === "en"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🇺🇸 English Voiceover
            </button>
            <button
              onClick={() => setLanguage("hi")}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                language === "hi"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🇮🇳 Hindi / Hinglish Voiceover
            </button>
          </div>

          {/* View Mode & Actions */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
              <button
                onClick={() => setViewMode("full")}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  viewMode === "full" ? "bg-slate-800 text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <AutoStoriesRounded fontSize="inherit" />
                <span>Full Script</span>
              </button>
              <button
                onClick={() => setViewMode("teleprompter")}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  viewMode === "teleprompter" ? "bg-slate-800 text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <MicRounded fontSize="inherit" />
                <span>Teleprompter</span>
              </button>
            </div>

            <button
              onClick={handleCopyFullScript}
              className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold border border-sky-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Copy entire presentation script to clipboard"
            >
              {copiedSceneId === 999 ? (
                <>
                  <CheckRounded fontSize="small" className="text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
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

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-50/50">
          {viewMode === "teleprompter" ? (
            /* Teleprompter Focus Mode */
            <div className="space-y-4">
              {/* Scene Navigator Bar */}
              <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200 shadow-xs gap-2 overflow-x-auto">
                {SCRIPT_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    onClick={() => setActiveSceneIndex(idx)}
                    className={`px-3 py-2 rounded-xl text-left shrink-0 transition-all cursor-pointer text-xs ${
                      activeSceneIndex === idx
                        ? "bg-indigo-600 text-white font-black shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200"
                    }`}
                  >
                    <div className="text-[10px] opacity-80">{scene.timeRange}</div>
                    <div className="font-bold truncate max-w-[130px]">Scene {scene.id}</div>
                  </button>
                ))}
              </div>

              {/* Active Scene Teleprompter Card */}
              <div className="bg-white p-6 rounded-3xl border-2 border-indigo-200 shadow-md space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-black text-xs">
                        Scene {currentScene.id} of 7
                      </span>
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <TimerRounded fontSize="inherit" />
                        {currentScene.timeRange}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 mt-1">
                      {currentScene.title}
                    </h3>
                  </div>

                  {currentScene.tabKey && onNavigateTab && (
                    <button
                      onClick={() => {
                        onNavigateTab(currentScene.tabKey!);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                      title="Jump directly to this tab in the app"
                    >
                      <span>Jump to Tab</span>
                      <OpenInNewRounded fontSize="inherit" />
                    </button>
                  )}
                </div>

                {/* Visual Cue Banner */}
                <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-3 text-xs text-amber-900 flex items-start gap-2.5">
                  <VideocamRounded fontSize="small" className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-black text-amber-950">Visual Action / Screen Recording:</strong>{" "}
                    {currentScene.visualCue}
                  </div>
                </div>

                {/* Spoken Teleprompter Text */}
                <div className="p-5 rounded-2xl bg-indigo-50/40 border border-indigo-100 space-y-2">
                  <div className="flex items-center justify-between text-xs text-indigo-700 font-bold">
                    <span className="flex items-center gap-1">
                      <MicRounded fontSize="small" />
                      Voiceover Narration ({language === "en" ? "English" : "Hindi / Hinglish"}):
                    </span>
                    <button
                      onClick={() =>
                        handleCopyText(
                          language === "en" ? currentScene.audioEnglish : currentScene.audioHinglish,
                          currentScene.id
                        )
                      }
                      className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      {copiedSceneId === currentScene.id ? (
                        <CheckRounded fontSize="small" className="text-emerald-600" />
                      ) : (
                        <ContentCopyRounded fontSize="small" />
                      )}
                      <span>{copiedSceneId === currentScene.id ? "Copied" : "Copy Scene Text"}</span>
                    </button>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-slate-800 font-medium tracking-wide">
                    {language === "en" ? currentScene.audioEnglish : currentScene.audioHinglish}
                  </p>
                </div>

                {/* Lower Third */}
                <div className="text-[11px] text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 flex items-center gap-2">
                  <span className="font-bold text-slate-700">On-Screen Lower Third:</span>
                  <span className="font-mono text-indigo-700">{currentScene.lowerThird}</span>
                </div>

                {/* Prev / Next Buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <button
                    disabled={activeSceneIndex === 0}
                    onClick={() => setActiveSceneIndex((prev) => Math.max(0, prev - 1))}
                    className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-xs disabled:opacity-40 cursor-pointer hover:bg-slate-100 transition-colors"
                  >
                    ← Previous Scene
                  </button>
                  <span className="text-xs text-slate-500 font-bold">
                    {activeSceneIndex + 1} / {SCRIPT_SCENES.length}
                  </span>
                  <button
                    disabled={activeSceneIndex === SCRIPT_SCENES.length - 1}
                    onClick={() => setActiveSceneIndex((prev) => Math.min(SCRIPT_SCENES.length - 1, prev + 1))}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs disabled:opacity-40 cursor-pointer transition-colors shadow-xs"
                  >
                    Next Scene →
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Full Scene-by-Scene Script List */
            <div className="space-y-4">
              {/* Executive Project Summary Banner */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-sky-800 uppercase tracking-wide">
                    📑 Executive Project Pitch Summary
                  </span>
                  <span className="text-xs text-slate-500">Duration: ~4 minutes</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>CycloneWatch</strong> is an anticipatory storm safety and compound flood forecasting
                  platform. It combines live Central Water Commission (CWC) river gauging stations (Baitarani,
                  Budhabalanga, Subarnarekha), OpenStreetMap community cartography, 14,000-particle Three.js WebGL
                  Rankine vortex physics, one-click lifeline asset hardening, pre-landfall parametric relief liquidity,
                  and 100% offline VHF walkie-talkie capability for grid-down survival.
                </p>
              </div>

              {/* Scenes Cards */}
              {SCRIPT_SCENES.map((scene) => {
                const narrationText = language === "en" ? scene.audioEnglish : scene.audioHinglish;
                return (
                  <div
                    key={scene.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs hover:border-indigo-300 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-800 font-black text-xs flex items-center justify-center shrink-0">
                          {scene.id}
                        </span>
                        <div>
                          <h4 className="text-sm font-black text-slate-900">{scene.title}</h4>
                          <span className="text-[11px] font-bold text-indigo-600 flex items-center gap-1">
                            <TimerRounded fontSize="inherit" />
                            {scene.timeRange}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        {scene.tabKey && onNavigateTab && (
                          <button
                            onClick={() => {
                              onNavigateTab(scene.tabKey!);
                              onClose();
                            }}
                            className="px-2.5 py-1 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <span>Open Tab</span>
                            <OpenInNewRounded fontSize="inherit" />
                          </button>
                        )}
                        <button
                          onClick={() => handleCopyText(narrationText, scene.id)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          title="Copy scene narration"
                        >
                          {copiedSceneId === scene.id ? (
                            <CheckRounded fontSize="inherit" className="text-emerald-600" />
                          ) : (
                            <ContentCopyRounded fontSize="inherit" />
                          )}
                          <span>{copiedSceneId === scene.id ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Visual Direction */}
                    <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-2.5 text-xs text-amber-900 flex items-start gap-2">
                      <VideocamRounded fontSize="small" className="text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Visual Action / Screen Recording:</strong> {scene.visualCue}
                      </div>
                    </div>

                    {/* Voiceover Text */}
                    <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 text-xs leading-relaxed text-slate-700">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                        <MicRounded fontSize="inherit" className="text-indigo-500" />
                        Spoken Narration ({language === "en" ? "English" : "Hindi / Hinglish"}):
                      </div>
                      <p className="text-slate-800 font-medium">{narrationText}</p>
                    </div>

                    {/* Lower Third */}
                    <div className="text-[10px] text-slate-500 flex items-center gap-1.5 pl-1">
                      <span className="font-bold text-slate-700">Lower Third:</span>
                      <span className="font-mono text-indigo-700">{scene.lowerThird}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Video Recording Tip: Speak slowly, keep mouse smooth, and pause 1s on key buttons.</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/PROJECT_DESCRIPTION_AND_VIDEO_SCRIPT.md";
                link.target = "_blank";
                link.click();
              }}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors cursor-pointer"
            >
              View Full Markdown File
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              Done
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
