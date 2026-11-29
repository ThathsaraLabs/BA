import { sitePath } from "./site-path";

const groups = [
  { title: "Primary sponsors", items: [
    { name: "Hanguk Lanka machan", role: "Official Asia Food & Restaurant Partner", image: "hanguk", url: "https://www.facebook.com/share/1Lkn6H9c7S/" },
    { name: "Annyeong K Education & Global Tours", role: "Educational & Global Tours Partner", image: "annyeong", url: "https://www.facebook.com/share/1F366vxQsz/" },
  ] },
  { title: "Official partners", items: [
    { name: "Seoul Surprises", role: "Official Visa Document Partner", image: "seoul", url: "https://www.facebook.com/share/19jbRodRCi/?mibextid=wwXIfr" },
    { name: "E9 pay Remittance Srilanka", role: "Official Remittance Partner", image: "e9", url: "https://www.facebook.com/share/1DuSpR7xaS/" },
    { name: "Shane Way Solutions", role: "Official Insurance Partner", image: "shane", url: "https://www.facebook.com/share/1BhsHw2jzS/" },
  ] },
  { title: "Supporting sponsor", items: [
    { name: "Helabojun Restaurant", role: "Business Networking Meeting Venue Partner", image: "hela", url: "" },
  ] },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="section sponsors-section" aria-labelledby="sponsors-heading">
      <h2 id="sponsors-heading">Sponsors</h2>
      {groups.map((group, index) => (
        <div className={index === 0 ? "sponsor-group sponsor-group-primary" : "sponsor-group"} key={group.title}>
          <h3>{group.title}</h3>
          <div className="sponsor-grid">
            {group.items.map((sponsor) => (
              <article className="sponsor-card" key={sponsor.name}>
                <div className="sponsor-logo"><img src={sitePath("/images/sponsors/" + sponsor.image + ".webp")} alt="" loading="lazy" /></div>
                <h4>{sponsor.name}</h4>
                <p>{sponsor.role}</p>
                {sponsor.url && <a href={sponsor.url} target="_blank" rel="noopener noreferrer" aria-label={sponsor.name + " on Facebook"}>Facebook ↗</a>}
              </article>
            ))}
          </div>
        </div>
      ))}
      <div className="sponsor-pending">
        <h3>Partnerships pending confirmation</h3>
        <p>JB (Jeonbuk) Bank · Official Korean Bank</p>
        <p>NSB Bank · Official Sri Lankan Bank · <a href="https://www.facebook.com/nsbkorea" target="_blank" rel="noopener noreferrer">Facebook ↗</a></p>
      </div>
    </section>
  );
}
