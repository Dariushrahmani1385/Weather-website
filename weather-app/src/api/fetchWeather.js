export async function fetchWeatherTimeline(location) {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  if (!apiKey) throw new Error("Missing VITE_WEATHER_API_KEY in .env");

  const q = encodeURIComponent(location);
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${q}?unitGroup=metric&key=${apiKey}&contentType=json`;
  const r = await fetch(url);
  if (!r.ok) {
    const t = await r.text();
    throw new Error(`Weather API ${r.status}: ${t}`);
  }
  return await r.json();
}
