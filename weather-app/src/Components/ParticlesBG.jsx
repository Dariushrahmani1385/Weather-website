import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBG({ weather }) {
  const init = async engine => { await loadFull(engine); };

  const options = () => {
    if(!weather) return { fullScreen:{ enable:false }, particles:{ number:{ value:20 } } };
    if(weather.includes("Rain")) return { fullScreen:{enable:false}, particles:{ number:{value:60}, color:{value:"#7dd3fc"}, shape:{type:"line"}, move:{direction:"bottom", speed:8}}};
    if(weather.includes("Snow")) return { fullScreen:{enable:false}, particles:{ number:{value:40}, color:{value:"#fff"}, size:{value:{min:1,max:3}}, move:{direction:"bottom", speed:1.5}}};
    return { fullScreen:{enable:false}, particles:{ number:{value:25}, color:{value:"#fff7c0"}, size:{value:{min:10,max:30}}, move:{direction:"top", speed:0.2}}};
  };

  return (
    <div className="absolute inset-0 -z-20 pointer-events-none">
      <Particles init={init} options={options()} />
    </div>
  );
}
