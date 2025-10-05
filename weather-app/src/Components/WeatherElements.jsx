import React from "react";
import { motion } from "framer-motion";

export default function WeatherElements({ weather }) {
  const isSunny = weather?.includes("Sunny") || weather?.includes("Clear");
  const isCloudy = weather?.includes("Cloud");
  const isRainy = weather?.includes("Rain");
  const isSnowy = weather?.includes("Snow");

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {isSunny && (
        <motion.div className="absolute top-12 right-12 w-36 h-36 rounded-full bg-yellow-400/80 shadow-2xl" animate={{ rotate:360 }} transition={{ duration:60, repeat: Infinity, ease: "linear" }} />
      )}

      {(isCloudy || isRainy || isSnowy) && [0,1,2].map(i=>(
        <motion.div key={i} className="absolute w-64 h-20 bg-white/60 rounded-full blur-lg" style={{top:`${15+i*9}%`, left:`${-30 + i*45}%`}} animate={{ x: ["-30%","120%"] }} transition={{ duration:60 + i*20, repeat: Infinity, ease: "linear" }} />
      ))}

      {isRainy && Array.from({length:14}).map((_,i)=>(
        <motion.div key={i} className="absolute w-[2px] h-10 bg-blue-300 rounded-full opacity-60" style={{left:`${(i*7)%100}%`, top:`${-10 - (i%5)*5}%`}} animate={{ y: ["-10%","120%"] }} transition={{ duration:1.1 + (i%5)*0.12, repeat: Infinity, delay:(i%5)*0.08 }} />
      ))}

      {isSnowy && Array.from({length:8}).map((_,i)=>(
        <motion.div key={i} className="absolute w-2 h-2 bg-white rounded-full opacity-90" style={{left:`${(i*12)%100}%`, top:`${-10 - (i%4)*8}%`}} animate={{ y: ["-5%","110%"], x: ["0%","5%","0%"] }} transition={{ duration:4 + (i%3), repeat: Infinity, delay:(i%3)*0.2 }} />
      ))}
    </div>
  );
}
