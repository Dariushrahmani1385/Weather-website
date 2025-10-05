import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchWeatherTimeline } from "./api/fetchWeather";
import AnimatedBackground from "./components/AnimatedBackground";
import ParticlesBG from "./components/ParticlesBG";
import WeatherElements from "./components/WeatherElements";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import HourlyForecast from "./components/HourlyForecast";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import { motion, AnimatePresence } from "framer-motion";

export default function App(){
  const [location, setLocation] = useState("Tehran");
  const [queryLocation, setQueryLocation] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(()=>{
    navigator.geolocation.getCurrentPosition(
      p => setQueryLocation(`${p.coords.latitude},${p.coords.longitude}`),
      () => setQueryLocation(location)
    );
    // eslint-disable-next-line
  },[]);

  const { data, isLoading, isError, refetch } = useQuery(
    ["weather", queryLocation ?? location],
    () => fetchWeatherTimeline(queryLocation ?? location),
    { staleTime: 1000*60*5, enabled: !!(queryLocation ?? location) }
  );

  const onSearch = (loc) => {
    setQueryLocation(loc);
  };

  return (
    <div className={`min-h-screen relative ${darkMode ? "bg-[#041021]" : "bg-gradient-to-b from-white/5 to-white/10"}`}>
      <AnimatedBackground weather={data?.currentConditions?.conditions} />
      <ParticlesBG weather={data?.currentConditions?.conditions} />
      <WeatherElements weather={data?.currentConditions?.conditions} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-start gap-6">
          {/* LEFT PANEL */}
          <aside className="w-80 glass panel-left p-5 rounded-2xl card-hero">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Weather Pro</h3>
              <div className="flex gap-2">
                <button onClick={()=> refetch()} className="px-3 py-2 rounded-lg bg-white/6">🔄</button>
                <button onClick={()=> setDarkMode(!darkMode)} className="px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500">☀️</button>
              </div>
            </div>

            <div className="mt-4"><SearchBar onSearch={onSearch} /></div>

            <div className="mt-6">
              {isLoading ? <Loader /> : data ? (
                <>
                  <div className="flex flex-col items-center">
                    <div className="w-36 h-24 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                      <div className="text-5xl">☁️</div>
                    </div>
                    <div className="text-sm text-muted">Location</div>
                    <h3 className="text-xl font-bold">{data.resolvedAddress}</h3>
                    <div className="mt-2 text-4xl font-bold">{Math.round(data.currentConditions.temp)}°C</div>
                    <div className="text-sm text-muted mt-2">{data.currentConditions.conditions}</div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-sm text-muted mb-2">Next Days</h4>
                    {data.days.slice(1,4).map((d,i)=>(
                      <div key={i} className="flex items-center gap-3 py-2 border-t border-white/6">
                        <div className="text-xl">🌦️</div>
                        <div className="flex-1">
                          <div className="text-sm">{new Date(d.datetime).toLocaleDateString()}</div>
                          <div className="text-xs text-muted">{d.conditions}</div>
                        </div>
                        <div className="text-sm">{Math.round(d.temp)}°C</div>
                      </div>
                    ))}
                  </div>
                </>
              ) : <p className="text-muted">No data</p>}
            </div>
          </aside>

          {/* MAIN */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <div className="glass rounded-2xl p-6"><Loader /></div>
              ) : isError ? (
                <div className="glass rounded-2xl p-6 text-red-300">Error loading weather.</div>
              ) : data ? (
                <motion.div key={data.resolvedAddress} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <h1 className="text-4xl font-bold text-white h1-fancy mb-4">{data.currentConditions.conditions}</h1>

                  <div className="flex gap-4 mb-6 overflow-x-auto">
                    {data.days[0].hours.slice(8, 16).map((h,idx)=>(
                      <div key={idx} className="hour-box">
                        <div className="text-xs text-muted">{h.datetime}</div>
                        <div className="text-2xl mt-2">🌧️</div>
                        <div className="text-lg mt-2 font-semibold">{Math.round(h.temp)}°C</div>
                      </div>
                    ))}
                  </div>

                  <div className="card-hero glass p-6 rounded-3xl">
                    <WeatherCard data={data} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <HourlyForecast data={data} />
                    <ForecastCard data={data} />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
