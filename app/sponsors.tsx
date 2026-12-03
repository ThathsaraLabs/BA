"use client";
import { t, useLanguage } from "./language";
import { sitePath } from "./site-path";

const groups = [
  { title: "Primary sponsors", items: [
    { name: "Hanguk Lanka machan", role: "Official Asia Food & Restaurant Partner", image: "hanguk", url: "https://www.facebook.com/share/1Lkn6H9c7S/" },
    { name: "Annyeong K Education & Global Tours", role: "Educational & Global Tours Partner", image: "annyeong", url: "https://www.facebook.com/share/1F366vxQsz/" },
  ] },
  { title: "Secondary sponsors", items: [
    { name: "Seoul Surprises", role: "Official Visa Document Partner", image: "seoul", url: "https://www.facebook.com/share/19jbRodRCi/?mibextid=wwXIfr" },
    { name: "E9 pay Remittance Srilanka", role: "Official Remittance Partner", image: "e9", url: "https://www.facebook.com/share/1DuSpR7xaS/" },
    { name: "People's Bank", role: "Official Banking Partner", image: "peoples-bank", url: "https://www.facebook.com/share/1SAzkGBzyN/?mibextid=wwXIfr" },
    { name: "Shane Way Solutions", role: "Official Insurance Partner", image: "shane", url: "https://www.facebook.com/share/1BhsHw2jzS/" },
  ] },
  { title: "Supporting sponsor", items: [
    { name: "Helabojun Restaurant", role: "Venue Partner", image: "hela", url: "" },
  ] },
];

export default function Sponsors() {
  useLanguage();
  return (
    <section id="sponsors" className="section sponsors-section" aria-labelledby="sponsors-heading">
      <h2 id="sponsors-heading">{t("Sponsors")}</h2>
      {groups.map((group, index) => (
        <div className={index < 2 ? "sponsor-group sponsor-group-two-column" + (index === 0 ? " sponsor-group-primary" : "") : "sponsor-group"} key={group.title}>
          <div className="sponsor-grid">
            {group.items.map((sponsor) => (
              <article className="sponsor-card" key={sponsor.name}>
                <div className="sponsor-mark mx-auto flex w-fit max-w-full items-center justify-center rounded-lg bg-white p-3"><img src={sitePath("/images/sponsors/" + sponsor.image + ".webp")} alt={t("")} loading="lazy" /></div>
                <h4>{t(sponsor.name)}</h4>
                <p>{t(sponsor.role)}</p>
                {sponsor.url && <a href={sponsor.url} target="_blank" rel="noopener noreferrer" aria-label={sponsor.name + " on Facebook"}>{t("Facebook ↗")}</a>}
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
