import React from "react";
import dayjs from "dayjs";
import { WiStrongWind, WiRaindrop, WiThermometer } from "react-icons/wi";

export default function WeatherCard({ data }) {
  const cur = data.currentConditions;
  return (
    <div className="flex items-center gap-6">
      <div className="w-40 h-40 flex-shrink-0 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center">
        <div className="text-6xl">☀️</div>
      </div>

      <div className="flex-1 text-white">
        <h3 className="text-2xl font-semibold">{data.resolvedAddress}</h3>
        <div className="text-sm text-muted">{dayjs(cur.datetime).format("dddd, MMM D • HH:mm")}</div>

        <div className="mt-4 flex items-center gap-8">
          <div>
            <div className="text-6xl font-extrabold">{Math.round(cur.temp)}°C</div>
            <div className="text-sm text-muted mt-1">{cur.conditions}</div>
          </div>

          <div className="text-sm space-y-1 text-muted">
            <div>💨 {cur.windspeed ?? "--"} km/h</div>
            <div>💧 {cur.humidity ?? "--"}% humidity</div>
            <div>🌡️ Feels {Math.round(cur.feelslike ?? cur.temp)}°C</div>
          </div>
        </div>
      </div>
    </div>
  );
}
