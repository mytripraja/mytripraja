"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const scenes = [
  {
    kicker: "01 · Imagine",
    title: "Every journey, starting with one idea.",
    copy: "Tell Raja AI where you want to go, how you like to travel, and what matters most.",
    metric: "Your idea",
  },
  {
    kicker: "02 · Plan",
    title: "Raja AI turns the idea into a route.",
    copy: "Get a personal day-by-day itinerary shaped around your pace, interests, and budget.",
    metric: "AI itinerary",
  },
  {
    kicker: "03 · Fly",
    title: "Compare flights without losing your plan.",
    copy: "Bring schedules and partner options into one clear journey view.",
    metric: "Flight search",
  },
  {
    kicker: "04 · Connect",
    title: "Trains and buses complete the route.",
    copy: "Connect India’s cities and smaller destinations with practical onward travel.",
    metric: "Rail + road",
  },
  {
    kicker: "05 · Stay",
    title: "Find the right stay for every traveller.",
    copy: "Keep hotels, villas, and family stays beside the itinerary they belong to.",
    metric: "Hotels + stays",
  },
  {
    kicker: "06 · Devotion",
    title: "Plan sacred journeys with greater care.",
    copy: "Bring temple routes, timings, stays, and family needs into one respectful plan.",
    metric: "Devotional trips",
  },
  {
    kicker: "07 · Organise",
    title: "Every confirmation in one trip wallet.",
    copy: "Keep transport, stays, dates, and important details easy to find.",
    metric: "Trip wallet",
  },
  {
    kicker: "08 · Navigate",
    title: "Your journey stays alive as you move.",
    copy: "See the next stop, live route, and useful trip updates at the right moment.",
    metric: "Live journey",
  },
  {
    kicker: "09 · Protect",
    title: "Share progress with the people who care.",
    copy: "Optional location sharing helps family follow the journey with your permission.",
    metric: "Safety sharing",
  },
  {
    kicker: "10 · Move",
    title: "Handle the last mile without app-hopping.",
    copy: "Bring local cabs and onward connections into the same travel flow.",
    metric: "Cabs + transfers",
  },
  {
    kicker: "11 · Share",
    title: "Turn useful moments into real travel stories.",
    copy: "Post photos, reels, and honest local tips for the next traveller.",
    metric: "Travel community",
  },
  {
    kicker: "12 · Remember",
    title: "Your entire trip. One living story.",
    copy: "From the first idea to the memory you bring home—MyTripRaja™ keeps it together.",
    metric: "Made for India",
  },
];

export default function ProductFilm() {
  const [ticks, setTicks] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setTicks((current) => {
        if (current >= 499) {
          setPlaying(false);
          return 500;
        }
        return current + 1;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  const sceneIndex = Math.min(scenes.length - 1, Math.floor(ticks / (500 / scenes.length)));
  const scene = scenes[sceneIndex];
  const seconds = Math.floor(ticks / 10);

  function togglePlayback() {
    if (ticks >= 500) setTicks(0);
    setPlaying((current) => !current);
  }

  return (
    <div className={`product-film film-scene-${sceneIndex % 5} ${playing ? "is-playing" : ""}`}>
      <div className="film-grid" />
      <div className="film-route"><i/><i/><i/><i/></div>
      <div className="film-brand">
        <span>R</span>
        <div><b>MyTripRaja™</b><small>12 chapters · 50 seconds</small></div>
      </div>
      <div className="film-content" key={sceneIndex}>
        <span>{scene.kicker}</span>
        <h3>{scene.title}</h3>
        <p>{scene.copy}</p>
        <strong>{scene.metric}</strong>
      </div>
      <div className="film-screen" aria-hidden="true">
        <div className="film-phone">
          <span className="film-notch"/>
          <div className="film-phone-head"><i><Image src="/mytripraja-logo.png" alt="MyTripRaja app logo" width={512} height={512}/></i><span>MyTripRaja</span></div>
          <div className="film-phone-card"><small>{scene.kicker.split(" · ")[1]}</small><b>{scene.metric}</b><em/></div>
          <div className="film-phone-row"><i/><i/><i/></div>
        </div>
        <div className="film-float film-float-a">AI plan ready <b>✓</b></div>
        <div className="film-float film-float-b">Live route <b>●</b></div>
      </div>
      <div className="film-controls">
        <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause 50-second product film" : "Play 50-second product film"}>
          <i className={playing ? "pause-icon" : "play-icon"} />
          <span>{playing ? "Pause" : ticks >= 500 ? "Replay film" : "Play film"}</span>
        </button>
        <div className="film-timeline">
          <div className="film-progress" style={{ width: `${ticks / 5}%` }} />
          {scenes.map((item, index) => <i className={index <= sceneIndex ? "active" : ""} key={item.kicker}/>)}
        </div>
        <time>{String(seconds).padStart(2, "0")} / 50 sec</time>
      </div>
    </div>
  );
}
