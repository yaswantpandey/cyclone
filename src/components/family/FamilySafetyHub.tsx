import React from "react";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import MapRounded from "@mui/icons-material/MapRounded";
import BackpackRounded from "@mui/icons-material/BackpackRounded";
import CampaignRounded from "@mui/icons-material/CampaignRounded";
import ChatBubbleOutlineRounded from "@mui/icons-material/ChatBubbleOutlineRounded";
import LocalPhoneRounded from "@mui/icons-material/LocalPhoneRounded";
import PsychologyRounded from "@mui/icons-material/PsychologyRounded";
import HealthAndSafetyRounded from "@mui/icons-material/HealthAndSafetyRounded";
import InfoRounded from "@mui/icons-material/InfoRounded";
import {
  CycloneSystem,
  DashboardTab,
  InfrastructureAsset,
  OfflineActionTask,
  RainfallMetrics,
  SurgeMetrics,
} from "../../types/cyclone";
import { useLanguage } from "../../context/useLanguage";

interface FamilySafetyHubProps {
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
  rainfallMetrics: RainfallMetrics;
  infrastructure: InfrastructureAsset[];
  offlineTasks: OfflineActionTask[];
  isAnalyzing: boolean;
  onSelectTab: (tab: DashboardTab) => void;
  onRunSafetyCheck: () => void;
  onOpenChat: () => void;
  onEnterForecasterMode: () => void;
}

export const FamilySafetyHub: React.FC<FamilySafetyHubProps> = ({
  cyclone,
  surgeMetrics,
  rainfallMetrics,
  infrastructure,
  offlineTasks,
  isAnalyzing,
  onSelectTab,
  onRunSafetyCheck,
  onOpenChat,
  onEnterForecasterMode,
}) => {
  const { t } = useLanguage();
  const completedTasks = offlineTasks.filter((task) => task.completed).length;
  const hardenedCount = infrastructure.filter((item) => item.isHardened).length;
  const shelters = infrastructure.filter((item) => item.type === "hospital_shelter");

  return (
    <div className="space-y-5 text-slate-800">
      <section
        aria-labelledby="family-hero-heading"
        className="bg-white border-2 border-sky-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-black tracking-wide uppercase">
                {t.demoBannerBadge}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-950 border border-sky-200 text-[11px] font-bold">
                {cyclone.name} · {cyclone.category}
              </span>
            </div>
            <h1
              id="family-hero-heading"
              className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
            >
              {t.familyHeroTitle}
            </h1>
            <p className="text-sm text-slate-700 leading-relaxed">{t.familyHeroSubtitle}</p>
          </div>

          <div
            role="region"
            aria-label={t.helplineTitle}
            className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 space-y-1.5 shrink-0 lg:min-w-[290px]"
          >
            <div className="flex items-center gap-1.5 text-rose-900 font-black text-xs uppercase tracking-wide">
              <LocalPhoneRounded fontSize="small" aria-hidden="true" />
              <span>{t.helplineTitle}</span>
            </div>
            <ul className="text-xs font-bold text-rose-950 space-y-1">
              <li>{t.helplineIndia}</li>
              <li>{t.helplineNdma}</li>
              <li>{t.helplineNdrf}</li>
            </ul>
            <p className="text-[11px] text-rose-900 pt-1 border-t border-rose-200">
              {t.aiDisclaimerShort}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5">
            <div className="text-[11px] font-bold text-sky-900 uppercase">{t.stormArrivingIn}</div>
            <div className="text-xl font-black text-slate-900 mt-0.5">
              {cyclone.landfallEstimateHours} {t.hoursLabel}
            </div>
            <div className="text-xs text-slate-700 truncate">{cyclone.landfallZone}</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5">
            <div className="text-[11px] font-bold text-amber-900 uppercase">{t.windSpeedLabel}</div>
            <div className="text-xl font-black text-slate-900 mt-0.5">
              {cyclone.maxWindSpeedKmph} km/h
            </div>
            <div className="text-xs text-slate-700">Gusts up to {cyclone.gustsKmph} km/h</div>
          </div>
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3.5">
            <div className="text-[11px] font-bold text-indigo-900 uppercase">{t.waveRiseLabel}</div>
            <div className="text-xl font-black text-slate-900 mt-0.5">
              +{surgeMetrics.totalWaterLevelMeters} m
            </div>
            <div className="text-xs text-slate-700">
              {t.rainAlertLabel}: {rainfallMetrics.cumulativeRainfallMm} mm
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5">
            <div className="text-[11px] font-bold text-emerald-900 uppercase">
              {t.shelterReadyLabel}
            </div>
            <div className="text-xl font-black text-slate-900 mt-0.5">
              {infrastructure.length} Sites
            </div>
            <div className="text-xs text-slate-700">
              {hardenedCount} hardened · {completedTasks}/{offlineTasks.length} tasks done
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Three-step family storm safety guide" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article className="bg-white border-2 border-sky-200 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-700 text-white text-[11px] font-black">
                {t.step1Badge}
              </span>
              <MapRounded className="text-sky-700" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-slate-900">{t.step1Title}</h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{t.step1Desc}</p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onSelectTab("geospatial")}
              className="w-full px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
            >
              <MapRounded fontSize="small" aria-hidden="true" />
              <span>{t.step1CtaMap}</span>
            </button>
            <button
              type="button"
              disabled={isAnalyzing}
              onClick={onRunSafetyCheck}
              className="w-full px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5"
            >
              <HealthAndSafetyRounded fontSize="small" aria-hidden="true" />
              <span>{isAnalyzing ? t.navChecking : t.step1CtaCheck}</span>
            </button>
          </div>
        </article>

        <article className="bg-white border-2 border-emerald-200 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-black">
                {t.step2Badge}
              </span>
              <BackpackRounded className="text-emerald-700" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-slate-900">{t.step2Title}</h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{t.step2Desc}</p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onSelectTab("offline-coordination")}
              className="w-full px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
            >
              <BackpackRounded fontSize="small" aria-hidden="true" />
              <span>{t.step2CtaKit}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("advisories")}
              className="w-full px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
            >
              <CampaignRounded fontSize="small" aria-hidden="true" />
              <span>{t.step2CtaGuides}</span>
            </button>
          </div>
        </article>

        <article className="bg-white border-2 border-indigo-200 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[11px] font-black">
                {t.step3Badge}
              </span>
              <ShieldRounded className="text-indigo-700" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-slate-900">{t.step3Title}</h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{t.step3Desc}</p>
            {shelters.length > 0 && (
              <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950">
                <strong>Nearest Tracked Shelter (Demo):</strong> {shelters[0].name} ({shelters[0].capacityOrRating})
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onOpenChat}
              className="w-full px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ChatBubbleOutlineRounded fontSize="small" aria-hidden="true" />
              <span>{t.step3CtaChat}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("infrastructure")}
              className="w-full px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ShieldRounded fontSize="small" aria-hidden="true" />
              <span>{t.step3CtaShelters}</span>
            </button>
          </div>
        </article>
      </section>

      <section
        aria-label="Forecaster Mode promotion"
        className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm"
      >
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 text-sky-300 text-xs font-bold uppercase tracking-wide">
            <PsychologyRounded fontSize="small" aria-hidden="true" />
            <span>{t.modeForecaster} · MoES / NCMRWF &amp; 3D Lab</span>
          </div>
          <h2 className="text-base sm:text-lg font-black text-white">{t.forecasterCalloutTitle}</h2>
          <p className="text-xs text-slate-200 leading-relaxed">{t.forecasterCalloutDesc}</p>
        </div>
        <button
          type="button"
          onClick={onEnterForecasterMode}
          className="px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs cursor-pointer shrink-0 transition-colors"
        >
          {t.forecasterCalloutBtn}
        </button>
      </section>

      <aside
        aria-label="Simulation data notice"
        className="bg-amber-50 border border-amber-300 rounded-2xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5"
      >
        <InfoRounded fontSize="small" className="text-amber-900 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>{t.demoBannerBadge}:</strong> {t.demoBannerText}
        </p>
      </aside>
    </div>
  );
};
