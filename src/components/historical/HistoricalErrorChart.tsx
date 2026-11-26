import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  Cell,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import { RegionHistoricalData } from "../../data/historicalErrorData";

export interface HistoricalChartDatum {
  year: number;
  name: string;
  eventName: string;
  forecastValue: number;
  actualValue: number;
  forecast: number;
  actual: number;
  errorDelta: number;
  absError: number;
  isBust: boolean;
  bustSeverity: string;
  nwpModel: string;
  leadTimeHours: number;
  primaryCause: string;
  dangerThreshold: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: HistoricalChartDatum }>;
  unit: string;
}

const HistoricalChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload, unit }) => {
  const data = payload?.[0]?.payload;
  if (!active || !data) return null;

  return (
    <div className="bg-slate-900/95 backdrop-blur-md border border-indigo-400/40 rounded-2xl p-3.5 shadow-2xl text-white text-xs max-w-[280px] space-y-2">
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="font-black text-indigo-300 text-sm">{data.year}</span>
        <span
          className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
            data.bustSeverity === "Severe Forecast Failure"
              ? "bg-rose-600 text-white"
              : data.bustSeverity === "Major Bust"
                ? "bg-amber-600 text-white"
                : data.bustSeverity === "Minor Divergence"
                  ? "bg-sky-600 text-white"
                  : "bg-emerald-600 text-white"
          }`}
        >
          {data.bustSeverity}
        </span>
      </div>

      <div>
        <div className="font-extrabold text-white text-xs">{data.eventName}</div>
        <div className="text-[10px] text-slate-300">
          Model: <strong className="text-sky-300">{data.nwpModel}</strong> · Lead: +{data.leadTimeHours}h
        </div>
      </div>

      <div className="bg-white/10 p-2 rounded-xl grid grid-cols-2 gap-2 text-[11px]">
        <div>
          <span className="text-slate-400 block text-[10px]">NWP Forecast:</span>
          <span className="font-black text-sky-300">
            {data.forecastValue} {unit}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px]">Actual Outcome:</span>
          <span className="font-black text-emerald-300">
            {data.actualValue} {unit}
          </span>
        </div>
      </div>

      <div className="text-[11px] text-amber-200">
        <strong>Error Residual:</strong>{" "}
        {data.errorDelta > 0 ? `+${data.errorDelta}` : data.errorDelta} {unit}
      </div>

      <p className="text-[10px] text-slate-300 italic border-t border-white/10 pt-1.5 leading-snug">
        &ldquo;{data.primaryCause}&rdquo;
      </p>
    </div>
  );
};

interface OutcomeDotProps {
  cx?: number;
  cy?: number;
  payload?: HistoricalChartDatum;
}

const ActualOutcomeDot: React.FC<OutcomeDotProps> = ({ cx, cy, payload }) => {
  if (typeof cx !== "number" || typeof cy !== "number" || !payload) return null;
  if (payload.isBust) {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={6}
        fill="#ef4444"
        stroke="#ffffff"
        strokeWidth={2}
        className="animate-pulse cursor-pointer"
      />
    );
  }
  return <circle cx={cx} cy={cy} r={4} fill="#10b981" stroke="#ffffff" strokeWidth={1.5} />;
};

interface HistoricalErrorChartProps {
  activeData: RegionHistoricalData;
  chartData: HistoricalChartDatum[];
  viewMode: "dual_comparison" | "error_residual";
}

export const HistoricalErrorChart: React.FC<HistoricalErrorChartProps> = ({
  activeData,
  chartData,
  viewMode,
}) => {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-5 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="font-black text-slate-900 text-xs sm:text-sm">
            {viewMode === "dual_comparison"
              ? `NWP Forecast Predicted vs. Actual Observed (${activeData.metricLabel})`
              : `Forecast Error Residuals (Actual - Forecast Departure in ${activeData.unit})`}
          </span>
          <span className="text-[11px] text-slate-500 block">
            Hover over data points to inspect synoptic drivers and root cause autopsies
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-sky-500" />
            <span className="text-slate-600 font-bold">NWP Forecast</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-600 font-bold">Actual Outcome</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="text-slate-600 font-bold">Bust Event</span>
          </div>
        </div>
      </div>

      <div className="w-full h-80 pt-2">
        <ResponsiveContainer width="100%" height={320}>
          {viewMode === "dual_comparison" ? (
            <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="year"
                stroke="#64748b"
                tick={{ fontSize: 11, fontWeight: 700 }}
                tickLine={false}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                tickLine={false}
                unit={` ${activeData.unit}`}
              />
              <Tooltip content={<HistoricalChartTooltip unit={activeData.unit} />} />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />

              <ReferenceLine
                y={activeData.dangerThreshold}
                stroke="#f43f5e"
                strokeDasharray="4 4"
                label={{
                  value: `Danger: ${activeData.dangerThreshold} ${activeData.unit}`,
                  fill: "#e11d48",
                  fontSize: 10,
                  position: "insideTopRight",
                }}
              />

              <Area
                type="monotone"
                dataKey="actual"
                fill="#10b981"
                fillOpacity={0.12}
                stroke="none"
                name="Observed Inundation"
              />

              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#0284c7"
                strokeWidth={2.5}
                dot={{ r: 4, stroke: "#0284c7", strokeWidth: 2, fill: "#ffffff" }}
                activeDot={{ r: 6, fill: "#0284c7" }}
                name="NWP Model Forecast"
              />

              <Line
                type="monotone"
                dataKey="actual"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={<ActualOutcomeDot />}
                activeDot={{ r: 7, fill: "#10b981" }}
                name="Actual Weather Outcome"
              />
            </ComposedChart>
          ) : (
            <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="year"
                stroke="#64748b"
                tick={{ fontSize: 11, fontWeight: 700 }}
                tickLine={false}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                tickLine={false}
                unit={` ${activeData.unit}`}
              />
              <Tooltip content={<HistoricalChartTooltip unit={activeData.unit} />} />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />

              <ReferenceLine y={0} stroke="#94a3b8" />
              <ReferenceLine
                y={activeData.bustThresholdDelta}
                stroke="#dc2626"
                strokeDasharray="4 4"
                label={{
                  value: `Major Bust (+${activeData.bustThresholdDelta} ${activeData.unit})`,
                  fill: "#dc2626",
                  fontSize: 10,
                  position: "insideTopRight",
                }}
              />

              <Bar
                dataKey="errorDelta"
                name="Forecast Departure (Actual - Forecast)"
                fill="#6366f1"
                radius={[4, 4, 0, 0]}
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.isBust
                        ? "#ef4444"
                        : Math.abs(entry.errorDelta) > 40
                          ? "#f59e0b"
                          : "#10b981"
                    }
                  />
                ))}
              </Bar>
            </ComposedChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
