"use client";
import { t, useLanguage } from "../language";


import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bus, CarFront, Check, Copy,
  MapPin, RotateCcw, TrainFront,
} from "lucide-react";
import AddressPlanner from "./address-planner";
import boundary from "./korea-boundary.json";
import {
  campusDirections, cities, dongdaegu, expressBusTickets, intercityBusTickets,
  kakaoRoute, segmentKm, trainTickets, venue,
  type Mode, type Point,
} from "./route-data";

const modes = {
  train: { label: "Train", Icon: TrainFront, color: "#f5c987" },
  bus: { label: "Bus", Icon: Bus, color: "#7fddc6" },
  car: { label: "Private vehicle", Icon: CarFront, color: "#ff8a97" },
};

function project([lon, lat]: Point) {
  return [54 + (lon - 125.55) * 84, 10 + (38.65 - lat) * 96];
}

const outlines = boundary.map(({ id, coordinates }) => ({
  id,
  path: coordinates.map((polygon) => polygon.map((ring) => ring.map(
    ([lon, lat], index) => (index === 0 ? "M" : "L") + project([lon, lat])
      .map((value) => value.toFixed(1)).join(" "),
  ).join("") + "Z").join("")).join(""),
}));

function routePath(points: Point[]) {
  const projected = points.map(project);
  const last = projected[projected.length - 1];
  return "M" + projected[0].join(" ") + projected.slice(1, -1).map(([x, y], index) => {
    const [nextX, nextY] = projected[index + 2];
    return " Q" + [x, y, (x + nextX) / 2, (y + nextY) / 2].join(" ");
  }).join("") + " L" + last.join(" ");
}

type City = (typeof cities)[number];

function DistanceHighlight({ distance, city, mode }: { distance: number; city: string; mode: Mode }) {
  const isSinhala = useLanguage() === "si";
  const [shown, setShown] = useState(distance);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1400, 1);
      setShown(Math.round(distance * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [distance]);
  return <div className="journey-distance-hero" >
    <div className="journey-distance-orbit" aria-hidden="true" />
    <span className="journey-distance-origin">{isSinhala ? `${city} සිට සමුළුව පැවැත්වෙන ස්ථානයට` : `From ${city} to your next connection`}</span>
    <div className="journey-distance-number"><span>~</span>{t(shown)}<small>{t("km")}</small></div>
    <p>{t(modes[mode].label)} · {t("Route estimate")}</p>
    <small>{t("Estimated from the stops on this illustrative route.")}<br />{t("Check directions for travel distance and time.")}</small>
  </div>;
}

function RouteAnimation({ path, mode }: { path: string; mode: Mode }) {
  const motion = useRef<SVGAnimateMotionElement>(null);
  const visibility = useRef<SVGAnimateElement>(null);
  const { Icon, color } = modes[mode];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    motion.current?.beginElement();
    visibility.current?.beginElement();
  }, []);

  return (
    <g>
      <path className="journey-route-draw" d={path} pathLength="1" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <g className="journey-route-vehicle" opacity="0">
        <animateMotion ref={motion} begin="indefinite" dur="2.8s" path={path} fill="freeze" />
        <animate ref={visibility} begin="indefinite" attributeName="opacity" dur="3s" values="0;1;1;0" keyTimes="0;.04;.88;1" fill="freeze" />
        <circle r="13" fill={color} stroke="#111827" strokeWidth="2" />
        <Icon x={-7.5} y={-7.5} size={15} color="#101722" strokeWidth={2.4} />
      </g>
    </g>
  );
}

function JourneyMap({ city, mode, replay, points }: { city: City; mode: Mode; replay: number; points: Point[] }) {
  useLanguage();
  const { color } = modes[mode];
  const path = routePath(points);
  const [startX, startY] = project(city.point);
  const [venueX, venueY] = project(venue.point);
  const originOnLeft = startX > 325;
  const originLabelX = startX + (originOnLeft ? -13 : 13);

  return (
    <svg className="journey-map-svg" viewBox="0 53 460 485" role="img" aria-label={t(`Illustrative ${modes[mode].label.toLowerCase()} route from ${city.name} to Yeungjin University in Daegu`)}>
      <defs>
        <pattern id="journey-grid" width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="#a6b8d0" strokeOpacity=".10" />
        </pattern>
        <linearGradient id="journey-land" x2="0.9" y2="1">
          <stop stopColor="#28384d" />
          <stop offset="1" stopColor="#1b293b" />
        </linearGradient>
      </defs>
      <rect width="460" height="540" fill="url(#journey-grid)" />
      {/* Coastline from Natural Earth, 1:50m Admin 0 Countries (public domain). */}
      {outlines.map(({ id, path: outline }) => (
        <path key={id} d={outline} fill={id === "KOR" ? "url(#journey-land)" : "#192434"}
          fillRule="evenodd" stroke={id === "KOR" ? "#53647a" : "#37485d"} strokeWidth=".9" />
      ))}
      <g fill="#8f9eb1" fontSize="11" letterSpacing="2">
        <text x="48" y="218">{t("YELLOW")}</text>
        <text x="61" y="234">{t("SEA")}</text>
        <text x="391" y="168">{t("EAST")}</text>
        <text x="397" y="184">{t("SEA")}</text>
        <text x="68" y="512" letterSpacing="1">{t("JEJU")}</text>
      </g>
      <g transform="translate(423 82)" fill="#bdc7d5" textAnchor="middle">
        <text y="-7" fontSize="12">{t("N")}</text>
        <path d="M0 1 5 14 0 11 -5 14Z" />
      </g>
      <path d={path} fill="none" stroke="#080e18" strokeWidth="9" strokeLinecap="round" />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" opacity=".55" />
      {cities.map(({ name, point }) => {
        const [x, y] = project(point);
        return <circle key={name} cx={x} cy={y} r="3.5" fill="#8899ad" stroke="#101927" strokeWidth="1.5" />;
      })}
      <RouteAnimation key={`${city.name}-${mode}-${replay}`} path={path} mode={mode} />
      <circle cx={startX} cy={startY} r="6" fill={color} stroke="#111927" strokeWidth="2" />
      <text className="journey-map-label" x={originLabelX} y={startY + 4} fill={color}
        textAnchor={originOnLeft ? "end" : "start"}>{t(city.name)}</text>
      <circle className="journey-destination-pulse" cx={venueX} cy={venueY} r="12" fill="#f65569" opacity=".23" />
      <circle cx={venueX} cy={venueY} r="6" fill="#ff7c8c" stroke="#121a27" strokeWidth="2" />
      <text className="journey-map-label" x={venueX + 15} y={venueY + 4} fill="#ff9ca7">{t("Daegu")}</text>
    </svg>
  );
}

export default function RoutePlanner() {
  const isSinhala = useLanguage() === "si";
  const [city, setCity] = useState(cities[0]);
  const [mode, setMode] = useState<Mode>("train");
  const [replay, setReplay] = useState(0);
  const [copyMessage, setCopyMessage] = useState("");
  const { label, color } = modes[mode];
  const stops = mode === "train" ? city.railVia : city.roadVia;
  const points = mode === "car" ? [city.point, ...stops, venue.point] : [city.point, ...stops, dongdaegu, venue.point];
  const distance = Math.round(points.slice(1).reduce((km, point, index) => km + segmentKm(points[index], point), 0));

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(venue.address);
      setCopyMessage("Address copied");
    } catch {
      setCopyMessage("Select the address above to copy it.");
    }
  }

  return (
    <section id="travel" className="journey-page journey-embedded" aria-labelledby="travel-heading" style={{ "--journey-accent": color } as React.CSSProperties}>

      <div className="journey-wrap">
        <section className="journey-intro">
          <div>
            <h2 id="travel-heading">{t("Plan your trip")}<br className="journey-heading-break" /> {isSinhala ? <em>{t("Plan the journey")}</em> : <>to <em>Daegu.</em></>}</h2>
            <p>{t("Choose your departure city and how you’re travelling to Yeungjin University.")}</p>
          </div>
          <div className="journey-event"><MapPin size={19} /><span>{t("Bokhyeon Campus, Daegu")}<small>{t("13 December 2026")}</small></span></div>
        </section>

        <AddressPlanner />

        <div className="journey-layout">
          <section className="journey-panel journey-controls" aria-labelledby="journey-controls-heading">
            <h2 id="journey-controls-heading">{t("Plan your journey")}</h2>
            <div className="journey-choice">
              <label htmlFor="journey-city">{t("Departure city")}</label>
              <select id="journey-city" value={city.name}
                onChange={(event) => setCity(cities.find((option) => option.name === event.target.value) ?? cities[0])}>
                {cities.map((option) => (
                  <option key={option.name} value={option.name}>{t(option.name)} · {t(option.korean)}</option>
                ))}
              </select>
            </div>
            <DistanceHighlight key={city.name + mode} mode={mode} city={city.name} distance={distance} />
            <div className="journey-choice" role="group" aria-labelledby="journey-mode-heading">
              <h3 id="journey-mode-heading">{t("Travel by")}</h3>
              <div className="journey-modes">
                {(Object.keys(modes) as Mode[]).map((option) => {
                  const { Icon, label: modeLabel } = modes[option];
                  return <button key={option} type="button" aria-pressed={option === mode} onClick={() => setMode(option)}>
                    <Icon size={19} aria-hidden="true" /> {t(modeLabel)}
                  </button>;
                })}
              </div>
            </div>
          </section>

          <figure className="journey-panel journey-map">
            <figcaption className="journey-map-heading">
              <span>{t(city.name)} <ArrowRight size={16} /> {t("Daegu")}</span>
              <button type="button" className="journey-replay" onClick={() => setReplay((count) => count + 1)}>
                <RotateCcw size={15} /> {t("Replay ")}</button>
            </figcaption>
            <JourneyMap points={points} city={city} mode={mode} replay={replay} />
            <div className="journey-map-footer"><span><i /> {t(label)} {t("route preview")}</span><span>{t("Illustrative map")}</span></div>
          </figure>

          <section className="journey-panel journey-itinerary" aria-labelledby="journey-itinerary-heading">
            <div className="journey-itinerary-title" aria-live="polite">
              <div><p>{t(label)}</p><h2 id="journey-itinerary-heading">{t(city.name)} {t("to Daegu")}</h2></div>
            </div>
            <ol key={`${city.name}-${mode}`} className="journey-steps">
              {mode === "train" && <>
                <li><strong>{isSinhala ? `${city.name} සිට දුම්රියෙන් යාමට` : `Take the train from ${city.name}`}</strong><p>{t(city.rail)}</p></li>
                <li><strong>{t("Transfer at Dongdaegu Station")}</strong><p>{t("Take a taxi or follow the ")}<a href={campusDirections}>{t("university’s local bus directions")}</a> {t("to campus.")}</p></li>
              </>}
              {mode === "bus" && <>
                <li><strong>{t("Find a coach to Daegu")}</strong><p>{t(city.busConnection ?? `Search from ${city.terminal} to Dongdaegu Bus Terminal for your travel date.`)}</p></li>
                <li><strong>{t("Continue to Bokhyeon Campus")}</strong><p>{t("From Dongdaegu Bus Terminal, take a taxi or local bus 937 or 413. Check the current stop and timetable before setting off.")}</p></li>
              </>}
              {mode === "car" && <li><strong>{isSinhala ? `${city.name} සිට Bokhyeon පරිශ්‍රයට වාහනයෙන් යාමට` : `Drive from ${city.name} to Bokhyeon Campus`}</strong><p>{t("Set Yeungjin University as your destination and check current traffic and tolls in KakaoMap.")}</p></li>}
              <li><strong>{t("Arrive at Yeungjin University")}</strong><p>{t("Follow the Business Advisor Korea event signs on campus.")}</p></li>
            </ol>
            <div className="journey-actions">
              <a className="journey-directions" href={kakaoRoute(city, mode)} target="_blank" rel="noreferrer">
                {t(mode === "car" ? "Driving directions" : "Transit directions")} <ArrowUpRight size={16} />
              </a>
              {mode === "train" && <a href={trainTickets} target="_blank" rel="noreferrer">{t("KORAIL ")}<ArrowUpRight size={14} /></a>}
              {mode === "bus" && <>
                <a href={expressBusTickets} target="_blank" rel="noreferrer">{t("KOBUS ")}<ArrowUpRight size={14} /></a>
                <a href={intercityBusTickets} target="_blank" rel="noreferrer">{t("Tmoney ")}<ArrowUpRight size={14} /></a>
              </>}
            </div>
          </section>
        </div>

        <section className="journey-panel journey-venue" aria-labelledby="journey-venue-heading">
          <div className="journey-venue-icon"><MapPin size={23} /></div>
          <div>
            <h2 id="journey-venue-heading">{t("Yeungjin University ")}<span>{t("· Bokhyeon Campus")}</span></h2>
            <p lang="ko">{t(venue.address)}</p>
            <span className="journey-copy-status" role="status">{t(copyMessage)}</span>
          </div>
          <div className="journey-venue-actions">
            <a href={campusDirections} target="_blank" rel="noreferrer">{t("Campus directions ")}<ArrowUpRight size={15} /></a>
            <button type="button" onClick={copyAddress}>{t(copyMessage === "Address copied" ? <Check size={16} /> : <Copy size={16} />)} {t("Copy address")}</button>
          </div>
        </section>
      </div>
    </section>
  );
}
