import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

export default function AnimatedBackground({ weather }) {
  const controls = useAnimation();
  let gradient = "from-sky-600 to-blue-800";
  if(!weather) gradient = "from-sky-600 to-blue-800";
  else if(weather.includes("Rain")) gradient = "from-blue-700 to-indigo-900";
  else if(weather.includes("Snow")) gradient = "from-gray-200 to-gray-400";
  else if(weather.includes("Cloud")) gradient = "from-cloud to-blue-600";
  else gradient = "from-sunny to-accent";

  useEffect(()=> {
    controls.start({ backgroundPosition: ["0% 50%","100% 50%"], transition: { duration: 20, repeat: Infinity, ease: "linear" } });
  },[controls,weather]);

  return (
    <>
      <div className="fixed inset-0 -z-30">
        <img src="/bg.jpg" alt="bg" className="w-full h-full object-cover filter blur-sm opacity-80" />
        <div className={`absolute inset-0 bg-gradient-to-b ${gradient} opacity-60`} />
      </div>
      <motion.div animate={controls} className="fixed inset-0 -z-20 bg-[length:200%_200%]" style={{mixBlendMode:"overlay"}} />
    </>
  );
}
