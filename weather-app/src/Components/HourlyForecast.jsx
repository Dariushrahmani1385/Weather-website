import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import dayjs from "dayjs";

export default function HourlyForecast({ data }) {
  const hourly = data.days[0].hours.map(h=>({ time: dayjs(h.datetime).format("HH:mm"), temp: Math.round(h.temp), cond: h.conditions }));
  const CustomTooltip = ({ active, payload, label })=> {
    if(!active || !payload || !payload.length) return null;
    const p = payload[0].payload;
    return (
      <div className="p-2 rounded-lg glass border border-white/20">
        <div className="text-sm">{label}</div>
        <div className="flex items-center gap-2 mt-1"><div className="text-lg">🌧️</div><div className="text-sm font-semibold">{p.temp}°C</div></div>
      </div>
    );
  };

  return (
    <div className="glass rounded-2xl p-4">
      <h4 className="font-semibold mb-3">Next 24 hours</h4>
      <div style={{width:"100%",height:220}}>
        <ResponsiveContainer>
          <LineChart data={hourly}>
            <XAxis dataKey="time" tick={{ fill:"#fff" }} />
            <YAxis tick={{ fill:"#fff" }} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="temp" stroke="#FFD166" strokeWidth={3} dot={{ r:3 }} isAnimationActive />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex gap-4 overflow-x-auto py-2">
        {hourly.map((h,i)=>(
          <div key={i} className="flex flex-col items-center min-w-[64px]">
            <div className="text-xl">🌦️</div>
            <div className="text-xs mt-1">{h.time}</div>
            <div className="text-sm font-semibold">{h.temp}°</div>
          </div>
        ))}
      </div>
    </div>
  );
}
