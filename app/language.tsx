"use client";

import { useEffect, useSyncExternalStore } from "react";
import sinhala from "./sinhala.json";

type Language = "en" | "si";
let language: Language = "en";
const listeners = new Set<() => void>();
const translations: Record<string, string> = sinhala;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useLanguage() {
  return useSyncExternalStore(subscribe, () => language, () => "en");
}

export function t<T>(value: T): T | string {
  if (language !== "si" || typeof value !== "string") return value;
  const text = value.trim();
  const translation = translations[text];
  if (translation) return value.replace(text, translation);
  const coach = text.match(/^Search from (.+) to Dongdaegu Bus Terminal for your travel date\.$/);
  if (coach) return coach[1] + " සිට Dongdaegu Bus Terminal වෙත ඔබේ ගමන් දිනයට බස් සේවා සොයන්න.";
  const speaker = text.match(/^Meet (.+)$/);
  if (speaker) return speaker[1] + " ගැන දැනගන්න";
  const distance = text.match(/^(.+) to the venue, approximately (.+) kilometres straight line$/);
  if (distance) return distance[1] + " සිට ස්ථානයට සෘජු දුර ආසන්න වශයෙන් කිලෝමීටර් " + distance[2];
  const flight = text.match(/^Colombo to Daegu, approximately (.+) kilometres great-circle distance$/);
  if (flight) return "Colombo සිට Daegu දක්වා සෘජු දුර ආසන්න වශයෙන් කිලෝමීටර් " + flight[1];
  const route = text.match(/^Illustrative (.+) route from (.+) to Yeungjin University in Daegu$/);
  if (route) return route[2] + " සිට Daegu හි Yeungjin University වෙත " + String(t(route[1][0].toUpperCase() + route[1].slice(1))) + " මාර්ගයේ ආදර්ශ දසුන";
  return value;
}

function setLanguage(next: Language) {
  language = next;
  document.documentElement.lang = next;
  try { localStorage.setItem("ba-language", next); } catch {}
  listeners.forEach((listener) => listener());
  window.dispatchEvent(new Event("resize"));
}

export default function LanguageToggle() {
  const selected = useLanguage();
  useEffect(() => {
    try {
      setLanguage(localStorage.getItem("ba-language") === "si" ? "si" : "en");
    } catch { setLanguage("en"); }
  }, []);
  return (
    <div className="language-toggle" role="group" aria-label="Language / භාෂාව">
      <button type="button" lang="si" aria-pressed={selected === "si"} onClick={() => setLanguage("si")}>සිංහල</button>
      <button type="button" lang="en" aria-pressed={selected === "en"} onClick={() => setLanguage("en")}>English</button>
    </div>
  );
}
