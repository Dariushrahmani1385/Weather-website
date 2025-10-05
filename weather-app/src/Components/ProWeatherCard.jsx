import React from "react";
import dayjs from "dayjs";
import Lottie from "react-lottie-player";
import sunnyJson from "/lottie/sunny.json";
import rainJson from "/lottie/rain.json";
import cloudJson from "/lottie/cloud.json";
import snowJson from "/lottie/snow.json";

export default function ProWeatherCard({ data }) {
  const cur = data.currentConditions;
  const cond = cur.conditions || "";

  const pick = () => {
    if (cond.includes("Rain")) return rainJson;
    if (cond.includes("Snow")) return snowJson;
    if (cond.includes("Cloud")) return cloudJson;
    return sunnyJson;
  };

  return (
    <div className="flex items-center gap-6 w-full">
      <div className="w-36 h-36 flex-shrink-0 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center">
        {/* try Lottie, fallback emoji if file missing */}
        {pick() ? (
          <Lottie loop animationData={pick()} play style={{ width: "100%", height: "100%" }} />
        ) : (
          <div className="text-6xl">☀️</div>
        )}
      </div>

      <div className="flex-1 text-white">
        <h3 className="text-xl font-semibold">{data.resolvedAddress}</h3>
        <div className="text-sm text-white/80">{dayjs(cur.datetime).format("dddd, MMM D • HH:mm")}</div>

        <div className="mt-4 flex items-center gap-8">
          <div>
            <div className="text-5xl font-bold">{Math.round(cur.temp)}°C</div>
            <div className="text-sm text-white/80 mt-1">{cur.conditions}</div>
          </div>

          <div className="text-sm space-y-1 text-white/80">
            <div>💨 {cur.windspeed ?? "--"} km/h</div>
            <div>💧 {cur.precipprob ?? "--"}% precip</div>
            <div>🌡️ Feels {Math.round(cur.feelslike ?? cur.temp)}°C</div>
          </div>
        </div>
      </div>
    </div>
  );
}
