"use client";

import { useState } from "react";
import { ArrowUpRight, Bus, CarFront, LocateFixed, MapPin, TrainFront } from "lucide-react";
import { venue, type Mode, type Point } from "./route-data";

const options = [
  { value: "train", label: "Train", Icon: TrainFront },
  { value: "bus", label: "Bus", Icon: Bus },
  { value: "car", label: "Private vehicle", Icon: CarFront },
] as const;

function webLocation([lon, lat]: Point, name: string) {
  const x = 6378137 * lon * Math.PI / 180;
  const y = 6378137 * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
  return `${x.toFixed(3)},${y.toFixed(3)},${encodeURIComponent(name)},1,PLACE_POI`;
}

export default function NaverPlanner() {
  const [address, setAddress] = useState("");
  const [mode, setMode] = useState<Mode>("train");
  const [location, setLocation] = useState<Point>();
  const [status, setStatus] = useState("");
  const typed = address.trim();
  const destination = webLocation(venue.point, venue.address);
  const origin = location && !typed ? webLocation(location, "현재 위치") : "-";
  const directions = `https://map.naver.com/p/directions/${origin}/${destination}/-/${mode === "car" ? "car" : "transit"}`;

  function locate() {
    if (!navigator.geolocation) {
      setStatus("Location is unavailable. Enter your Korean address instead.");
      return;
    }
    setStatus("Finding your location…");
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setAddress("");
      setLocation([coords.longitude, coords.latitude]);
      setStatus("Current location selected.");
    }, () => setStatus("Location is unavailable. Enter your Korean address instead."), { timeout: 8000 });
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(typed);
      setStatus("Copied. Paste it in the From field (출발) in NAVER Map.");
    } catch {
      setStatus("Select and copy the address from the field above.");
    }
  }

  return (
    <section className="journey-panel naver-planner" aria-labelledby="naver-planner-title">
      <div>
        <h2 id="naver-planner-title">Directions from your address</h2>
        <p>Find your route, distance and travel time in NAVER Map.</p>
        <label htmlFor="naver-start">Departure address (출발지)</label>
        <input id="naver-start" value={address} onChange={(event) => {
          setAddress(event.target.value);
          setLocation(undefined);
          setStatus("");
        }} placeholder="예: 서울특별시 중구 세종대로 110" maxLength={160} />
        <div className="naver-tools">
          <button type="button" onClick={locate}><LocateFixed size={16} /> Use my location</button>
          {typed && <button type="button" onClick={copyAddress}>Copy departure address</button>}
        </div>
        <div className="journey-modes naver-modes" role="group" aria-label="Travel mode">
          {options.map(({ value, label, Icon }) => (
            <button type="button" key={value} aria-pressed={mode === value} onClick={() => setMode(value)}>
              <Icon size={18} aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <div className="naver-tools">
          <a className="naver-open" href={directions} target="_blank" rel="noopener noreferrer">
            Open NAVER directions <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {typed && <a href={`https://map.naver.com/p/search/${encodeURIComponent(typed)}`} target="_blank" rel="noopener noreferrer">Find address in NAVER</a>}
        </div>
        <p>{location ? "Your start and destination are set in the link." : "The venue is prefilled. Enter or paste your departure address in the NAVER Map From field (출발)."} {mode !== "car" && "Choose a train or bus itinerary from the public transport results."}</p>
        {status && <p role="status">{status}</p>}
      </div>
      <div className="naver-route-preview" aria-hidden="true">
        <LocateFixed size={27} />
        <span key={mode} className="naver-route-track"><i /></span>
        <MapPin size={27} />
      </div>
    </section>
  );
}
