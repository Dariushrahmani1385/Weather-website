import React from "react";
import dayjs from "dayjs";

export default function ForecastCard({ data }) {
  const days = data.days.slice(1,6);
  return (
    <div className="glass rounded-2xl p-4">
      <h4 className="font-semibold mb-3">5-Day Forecast</h4>
      <div className="flex gap-3 overflow-x-auto py-2">
        {days.map((d,i)=>(
          <div key={i} className="min-w-[110px] bg-white/5 p-3 rounded-xl flex flex-col items-center">
            <div className="text-sm">{dayjs(d.datetime).format("ddd")}</div>
            <div className="text-2xl my-2">☁️</div>
            <div className="text-sm font-semibold">{Math.round(d.temp)}°C</div>
            <div className="text-xs mt-1">🌧️ {d.precipprob}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
