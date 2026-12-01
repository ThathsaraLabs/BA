"use client";
import { t, useLanguage } from "../language";


import { useState, type FormEvent } from "react";
import { ArrowUpRight, Bus, CarFront, TrainFront } from "lucide-react";
import { kakaoRoute, straightLineKm, venue } from "./route-data";
import type { Point } from "./route-data";

type Place = { name: string; korean: string; point: Point };
type Match = {
  geometry: { coordinates: Point };
  properties: { name?: string; street?: string; housenumber?: string; district?: string; city?: string };
};

const options = [
  { mode: "bus", title: "Bus", Icon: Bus, tip: "Look for a coach to Daegu, then check the local connection to campus." },
  { mode: "train", title: "Train", Icon: TrainFront, tip: "Look for a train to Dongdaegu, then check the local connection to campus." },
  { mode: "car", title: "Private vehicle", Icon: CarFront, tip: "Follow driving directions to Yeungjin University, Bokhyeon Campus." },
] as const;

export default function AddressPlanner() {
  useLanguage();
  const [address, setAddress] = useState("");
  const [matches, setMatches] = useState<Place[]>([]);
  const [origin, setOrigin] = useState<Place>();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = address.trim();
    if (!query || loading) return;
    setLoading(true);
    setMatches([]);
    setOrigin(undefined);
    setMessage("Searching for your address…");
    try {
      const params = new URLSearchParams({ q: query, limit: "5", bbox: "124,33,132,39" });
      const response = await fetch("https://photon.komoot.io/api/?" + params, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error("Address search unavailable");
      const { features } = await response.json() as { features: Match[] };
      const places = features.map(({ geometry, properties }) => {
        const road = [properties.street, properties.housenumber].filter(Boolean).join(" ");
        const label = [...new Set([properties.name, road, properties.district, properties.city].filter(Boolean))].join(", ");
        return { name: label || query, korean: label || query, point: geometry.coordinates };
      });
      setMatches(places);
      setMessage(places.length ? "Choose your starting point." : "No match found. Try a nearby station or use the city planner below.");
    } catch {
      setMessage("Address search is unavailable. Try again or use the city planner below.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="journey-panel address-planner" aria-labelledby="address-planner-heading">
      <h3 id="address-planner-heading">{t("Start from your address")}</h3>
      <form onSubmit={search}>
        <label htmlFor="travel-address">{t("Korean address or nearby station")}</label>
        <div className="address-search-row">
          <input id="travel-address" placeholder={t("예: 부산역")} value={address} readOnly={loading}
            onChange={(event) => {
              setAddress(event.target.value);
              setMatches([]);
              setOrigin(undefined);
              setMessage("");
            }} required maxLength={180} />
          <button disabled={loading || !address.trim()}>{t(loading ? "Searching…" : "Find routes")}</button>
        </div>
      </form>
      <p role="status">{t(message)}</p>
      {matches.length > 0 && !origin && (
        <ul className="address-matches">
          {matches.map((place, index) => (
            <li key={index}><button type="button" onClick={() => { setOrigin(place); setMessage(""); }}>{t(place.name)}</button></li>
          ))}
        </ul>
      )}
      {origin && (
        <div className="address-results" aria-live="polite">
          <div className="address-summary">
            <div><strong>{t(origin.name)}</strong><p>{t("To Yeungjin University, Bokhyeon Campus")}</p></div>
            <div><strong>{straightLineKm(origin.point, venue.point)} {t("km")}</strong><p>{t("Straight-line distance")}</p></div>
          </div>
          <div className="address-options">
            {options.map(({ mode, title, Icon, tip }) => (
              <article key={mode}>
                <h4><Icon size={19} aria-hidden="true" />{t(title)}</h4>
                <p>{t(tip)}</p>
                <a href={kakaoRoute(origin, mode)} target="_blank" rel="noreferrer">
                  {t(mode === "car" ? "Driving route" : "Transit routes")} <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> {t("for ")}{t(title)} {t("in KakaoMap")}</span>
                </a>
              </article>
            ))}
          </div>
          <button className="address-change" type="button" onClick={() => { setOrigin(undefined); setMessage("Choose your starting point."); }}>
            {t("Change starting point ")}</button>
        </div>
      )}
      <small className="address-credit">{t("Address data © ")}<a href="https://www.openstreetmap.org/copyright">{t("OpenStreetMap contributors")}</a></small>
    </section>
  );
}
