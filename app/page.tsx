"use client";
import LanguageToggle, { t, useLanguage } from "./language";


import { sitePath } from "./site-path";
import RoutePlanner from "./travel/route-planner";
import Sponsors from "./sponsors";
import "./travel/travel.css";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  MapPin,
  Menu,
  X,
  CheckCircle2,
  Clock,
  ChevronDown,
  MessageCircle,
  ArrowUp,
  Handshake,
  Building2,
  Sprout,
  PiggyBank,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import InteractiveGlobe from "./interactive-globe";

const BUSINESS_ADVISOR_FACEBOOK = "https://www.facebook.com/BusinessadvisorLK";
const BOOKING_URL = "https://www.bookingministry.com/";
const TICKET_URL = "https://www.bookingministry.com/events/business-advisor-business-summit-deagu-south-korea";
const BOOKING_SUPPORT_URL = `${BOOKING_URL}contact`;
const EVENT_VENUE = "Yeungjin University, Daegu";

const enterpriseSteps = [
  { title: "Earn in South Korea", detail: "Set a goal for what you earn abroad.", image: "enterprise-korea.webp", Icon: Building2 },
  { title: "Build your savings", detail: "Set aside money and plan your startup costs.", image: "enterprise-savings.webp", Icon: PiggyBank },
  { title: "Start and grow in Sri Lanka", detail: "Return with a plan to launch and build your business.", image: "enterprise-sri-lanka.webp", Icon: Sprout },
];

function EnterpriseJourney() {
  useLanguage();
  const journey = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const panel = journey.current;
    if (!panel || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        panel.classList.add("enterprise-in-view");
        panel.closest(".enterprise-outcomes")?.classList.add("enterprise-started");

      }
    }, { threshold: 0.3 });
    panel.querySelectorAll("li").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={journey} className="enterprise-journey" aria-label={t("From working in Korea to building a business in Sri Lanka")}>
      {enterpriseSteps.map(({ title, detail, image, Icon }) => (
        <li key={title}>
          <img className="enterprise-photo" src={sitePath("/images/" + image)} alt={t("")} loading="lazy" />
          <div className="enterprise-caption">
            <span className="enterprise-icon"><Icon size={21} aria-hidden="true" /></span>
            <strong>{t(title)}</strong>
            <small>{t(detail)}</small>
          </div>
        </li>
      ))}
    </ol>
  );
}

interface Speaker {
  name: string;
  role: string;
  topic: string;
  mark: string;
  bio: string;
  points: string[];
  image: string;
}

const speakers: Speaker[] = [
  {
    name: "Viraj Henegedera",
    role: "Chartered Accountant & Entrepreneur",
    topic: "From overseas earnings to long-term financial success",
    mark: "VH",
    image: "/images/speakers/viraj.jpg",
    bio: "A Sri Lankan Chartered Accountant, entrepreneur, business consultant and financial educator with more than two decades of experience in auditing, corporate finance, taxation and business advisory. He is the founder of IBT Consultants, Online Tax Advisor and Online Business Advisor.",
    points: [
      "Disciplined financial management for overseas earners",
      "Personal wealth planning and informed investment evaluation",
      "Preparing for sustainable entrepreneurial opportunities in Sri Lanka",
    ],
  },
  {
    name: "Wikasitha Weerasinghe",
    role: "Brand Strategist & Dynamic Marketer",
    topic: "Building brands that connect and create measurable impact",
    mark: "VV",
    image: "/images/speakers/vikasita.jpg",
    bio: "A brand strategist and dynamic marketer with nearly 15 years of corporate experience across FMCG, broadcasting, fashion, advertising, education, insurance, and food and beverage. His work combines strategic marketing knowledge with creative brand thinking.",
    points: [
      "Brand positioning, strategy and integrated marketing",
      "Corporate communications and campaign development",
      "Market research, strategic planning and event management",
    ],
  },
  {
    name: "Damindu Welikala",
    role: "Director of IDEAZONE",
    topic: "Turning ideas into digital innovation",
    mark: "DV",
    image: "/images/speakers/damindu.jpg",
    bio: "A digital innovator, technology enthusiast and creative problem solver who brings technology, creativity and strategy together to build sustainable digital growth. His work at IDEAZONE transforms ideas into future-ready platforms for businesses.",
    points: [
      "AI, web development and strategy for digital productivity",
      "Modern websites, digital platforms and smart solutions",
      "Branding and digital marketing that connect businesses with audiences",
    ],
  },
  {
    name: "Rasika Hemantha",
    role: "Registered Investment Advisor",
    topic: "Research-driven decisions in Sri Lanka's capital market",
    mark: "RH",
    image: "/images/speakers/rasika.jpg",
    bio: "An investment advisory professional and Manager at Nestor Stock Brokers, registered with the Securities and Exchange Commission of Sri Lanka. His experience covers equity research, market analysis, investor education and client advisory services.",
    points: [
      "Understanding listed companies through equity research",
      "Interpreting market information and investment opportunities",
      "Capital-market awareness and informed portfolio decisions",
    ],
  },
];

const programmeData = [
  {
    day: "Main Summit",
    date: "Sunday, 13 December 2026",
    title: "Business Advisor Business Summit",
    badge: "Intensive Practical Workshop",
    time: "09:30 – 15:30 KST",
    venue: EVENT_VENUE,
    description:
      "A hands-on, masterclass-style workshop designed to transform your overseas hard work into structured investments, sustainable business ventures, and freedom.",
    schedule: [
      { time: "09:30", title: "Morning Tea & Networking Check-in" },
      { time: "10:15", title: "Keynote 01: Structuring Overseas Remittances & Wealth Discipline" },
      { time: "11:30", title: "Keynote 02: Launching a Resilient Brand & Business with Lean Capital" },
      { time: "12:30", title: "Buffet Lunch & Open Peer Interaction" },
      { time: "13:30", title: "Keynote 03: Technology, Automation & High-Yield Asset Selection" },
      { time: "14:30", title: "Live Panel Q&A: Ask the 4 Speakers Anything (Direct Advice)" },
    ],
  },
];

const workshopTopics = [
  {
    "title": "Technology & digital safety",
    "speaker": "Damindu Welikala",
    "summary": "Use AI and digital tools productively, explore content creation and digital income opportunities, and recognise online scams that put your accounts and savings at risk."
  },
  {
    "title": "Personal branding & marketing",
    "speaker": "Wikasitha Weerasinghe",
    "summary": "Identify your strengths and customer needs, build a credible personal brand, and develop a marketing approach using Product, Price, Place, Promotion and Period."
  },
  {
    "title": "Investment & wealth creation",
    "speaker": "Rasika Hemantha",
    "summary": "Understand shares, deposits, Unit Trusts, gold, foreign currency and government securities. Compare risks and income sources, and learn why diversification matters."
  },
  {
    "title": "Financial planning for your return",
    "speaker": "Viraj Henegedera",
    "summary": "Plan your budget and remittances, build an emergency fund, and define the savings and income you need before returning to Sri Lanka."
  }
];

const outcomes = [
  "Manage overseas income with clear structure and long-term discipline",
  "Understand investment choices and evaluate real risks accurately",
  "Turn South Korean work and life experience into profitable business ventures",
  "Build an authentic brand with distinctive market identity",
  "Use modern tech & AI tools to operate businesses efficiently from anywhere",
  "Create lifelong professional connections across Daegu, Seoul, and Busan",
];

const faqs = [
  {
    q: "Who should attend this event in Daegu?",
    a: "Sri Lankans currently working or studying in South Korea (E-9, E-7, D-2, D-10 visa holders, business owners, and professionals) who wish to build a secure financial future, invest wisely, or start an enterprise.",
  },
  {
    q: "What language will the sessions be delivered in?",
    a: "The sessions will be conducted in Sinhala, accompanied by bilingual (Sinhala & English) visual presentations, case studies, and actionable handbooks.",
  },
  {
    q: "Can I attend from other cities like Seoul, Incheon, or Busan?",
    a: "Yes. The event takes place at Yeungjin University, Bokhyeon Campus in Daegu. Travel to Dongdaegu by train or intercity bus, then continue to the campus by taxi or local bus. See our City Travel Guide for the campus address and check current services before travelling.",
  },
  {
    q: "When does the summit take place?",
    a: "The Business Summit takes place on 13 December 2026 at Yeungjin University in Daegu. Check Booking Ministry for ticket availability.",
  },
  {
    q: "Where can I book tickets or get help?",
    a: "Use the Booking Ministry links on this page to check ticket availability. For booking or ticket questions, choose Booking Support to contact their team.",
  },
];

export default function Home() {
  useLanguage();
  const mainRef = useRef<HTMLElement>(null);
  const programmeDetailsRef = useRef<HTMLDetailsElement>(null);
  const speakerDialogRef = useRef<HTMLDivElement>(null);
  const speakerRailRef = useRef<HTMLDivElement>(null);
  const [speakerSlide, setSpeakerSlide] = useState(0);

  // General UI states
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [showFloatingBar, setShowFloatingBar] = useState(false);

  // Travel Guide state

  useEffect(() => {
    if (!selectedSpeaker) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = speakerDialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.querySelector<HTMLButtonElement>("button")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedSpeaker(null);
      if (event.key !== "Tab" || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]'));
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [selectedSpeaker]);

  // Native scrolling on touch screens; desktop-only parallax and smooth wheel.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const handleScroll = () => setShowFloatingBar(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const media = gsap.matchMedia(mainRef);
    media.add({
      desktop: "(min-width: 901px) and (hover: hover) and (pointer: fine)",
      reduce: "(prefers-reduced-motion: reduce)",
      all: "all",
    }, (context) => {
      const { desktop, reduce } = context.conditions!;
      if (reduce) {
        mainRef.current?.querySelectorAll<HTMLElement>(".stat-num").forEach((el) => {
          el.textContent = el.dataset.target ?? "0";
        });
        return;
      }

      const lenis = desktop ? new Lenis({ duration: 0.9, smoothWheel: true }) : null;
      const tick = (time: number) => lenis?.raf(time * 1000);
      const handleMouseMove = (event: MouseEvent) => {
        document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
      };
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        window.addEventListener("mousemove", handleMouseMove, { passive: true });
      }

      gsap.from(".hero-kicker, .hero-title span, .hero-meta p, .hero-actions", {
        y: desktop ? 30 : 16, opacity: 0,
        duration: desktop ? 0.9 : 0.65, stagger: 0.06,
        ease: "power2.out", clearProps: "transform,opacity",
      });

      if (desktop) {
        gsap.to(".hero-image", {
          yPercent: 10, scale: 1.05, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.4 },
        });
        gsap.to(".hero-copy", {
          yPercent: 12, opacity: 0.3, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "20% top", end: "bottom top", scrub: 0.4 },
        });
        gsap.to(".progress-fill", {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: mainRef.current, start: "top top", end: "bottom bottom", scrub: 0.2 },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: desktop ? 35 : 18, opacity: 0,
          duration: desktop ? 0.8 : 0.55, ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });
      gsap.from(".speaker-card", {
        y: desktop ? 30 : 16, opacity: 0, duration: 0.65,
        stagger: desktop ? 0.08 : 0.03, ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".speakers-grid", start: "top 94%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: Number(el.dataset.target || 0), duration: 1.5, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.val)); },
        });
      });
      return () => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
        window.removeEventListener("mousemove", handleMouseMove);
      };
    });

    return () => {
      media.revert();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <main ref={mainRef} className="experience">
      {/* Ambient Cursor Spotlight */}
      <div className="mouse-spotlight" aria-hidden="true" />

      {/* Reading Progress Bar */}
      <div className="progress-rail" aria-hidden="true">
        <span className="progress-fill" />
      </div>

      {/* Navigation */}
      <nav className="nav-shell" aria-label={t("Primary navigation")}>
        <div className="header-branding">
          <button className="brand summit-nav-brand" onClick={() => scrollTo("top")} aria-label={t("Business Summit – South Korea, back to top")}>
            <img src={sitePath("/images/business-advisor-logo.jpeg")} alt={t("Business Advisor")} width={432} height={442} />
            <span className="header-event-name">{t("Business Summit")}<span className="header-country">{t("South Korea")}</span></span>
          </button>
          <a className="header-presenter" href={BOOKING_URL} aria-label={t("By Booking Ministry")}>
            <span>{t("by")}</span>
            <img src={sitePath("/images/booking-ministry-logo.webp")} alt={t("Booking Ministry")} width={700} height={340} />
          </a>
        </div>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a className="nav-travel" href="#top" onClick={() => setMenuOpen(false)}>{t("Home")}</a>
          <button onClick={() => scrollTo("story")}>{t("The Event")}</button>
          <a className="nav-travel" href="#travel" onClick={() => setMenuOpen(false)}>{t("Travel")}</a>
          <button onClick={() => scrollTo("programme")}>{t("Programme")}</button>
          <button onClick={() => scrollTo("speakers")}>{t("Speakers")}</button>
          <button onClick={() => scrollTo("partners")}>{t("Organizer")}</button>
          <a className="nav-travel" href="#sponsors" onClick={() => setMenuOpen(false)}>{t("Sponsors")}</a>
          <a className="nav-cta" href={TICKET_URL}>
            {t("Tickets ")}<ArrowRight size={16} />
          </a>
        </div>

        <div className="nav-utilities">
        <LanguageToggle />
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t("Toggle navigation menu")}
          aria-expanded={menuOpen}
        >
          {t(menuOpen ? <X size={24} /> : <Menu size={24} />)}
        </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />

        <div className="hero-copy">
          <p className="hero-kicker">{t("Daegu, South Korea")}</p>
          <div className="summit-wordmark">
            <img src={sitePath("/summit-favicon.png")} alt={t("Business Summit – South Korea")} width={3508} height={2481} fetchPriority="high" />
          </div>

          <h1 id="summit-title" className="hero-country-title">
            <span className="sr-only">{t("Business Summit ")}</span>
            <img src={sitePath("/images/flag-kr.png")} alt={t("")} width={160} height={107} />
            <span>{t("South Korea")}</span>
          </h1>
          <a className="hero-organizer-stack" href="#partners">
            <span>{t("Organised by")}</span>
            <img src={sitePath("/images/booking-ministry-logo.webp")} alt={t("Booking Ministry")} width={700} height={340} />
          </a>

          <div className="hero-meta">
            <p>
              <CalendarDays size={18} className="text-red-500" /> {t("13 December 2026 ")}</p>
            <a className="hero-venue" href="#travel">
              <MapPin size={19} aria-hidden="true" />
              <span>{t(EVENT_VENUE)}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-actions">
            <button className="primary-btn" onClick={() => scrollTo("programme")}>
              {t("Explore the programme ")}<ArrowRight size={18} />
            </button>
            <a className="text-btn hero-facebook" href={BUSINESS_ADVISOR_FACEBOOK} target="_blank" rel="noreferrer">{t("Business Advisor on Facebook ")}<ArrowRight size={17} /></a>
          </div>
        </div>

        <div className="hero-manifesto" aria-label={t("Connect. Build. Grow.")}>
          <span>{t("Connect")}</span><i /><span>{t("Build")}</span><i /><span>{t("Grow")}</span>
        </div>
      </section>

      {/* Feature 4: The Connection Section with Interactive 3D Dark Globe */}
      <section className="connection section" id="story">
        <div className="connection-head" data-reveal>
          <div className="section-label">{t("The Connection")}</div>
          <h2>
            {t("Local roots.")}<br />{t("Global ")}<em>{t("ambition.")}</em>
          </h2>
          <p>
            {t("From Sri Lanka to Daegu. A shared ambition to turn experience into enterprise, and connections into new possibilities. ")}</p>
          <ul className="connection-values">
            <li><Handshake aria-hidden="true" /><span>{t("Build connections")}</span></li>
            <li><Building2 aria-hidden="true" /><span>{t("Explore opportunities")}</span></li>
            <li><Sprout aria-hidden="true" /><span>{t("Grow your business")}</span></li>
          </ul>
          <button className="text-btn" onClick={() => scrollTo("programme")}>{t("Explore the programme ")}<ArrowRight size={20} /></button>
        </div>

        <InteractiveGlobe />
      </section>

      <RoutePlanner />

      {/* Programme Section with Tabs */}
      <section className="programme section" id="programme">
        <div className="programme-intro" data-reveal>
          <div className="section-label">{t("The Programme")}</div>
          <h2>
            {t("Your next chapter")}<br /><span className="programme-title-accent">{t("starts here.")}</span>
          </h2>
        </div>

        <section className="workshop-summary" aria-labelledby="workshop-summary-heading">
          <div className="workshop-summary-intro" data-reveal>
            <h3 id="workshop-summary-heading">{t("What the workshop covers")}</h3>
            <p>{t("Build a practical plan for life after working in South Korea. The workshop connects digital skills, business development, investment awareness and everyday money management with your future in Sri Lanka.")}</p>
          </div>
          <div className="workshop-topic-grid">
            {workshopTopics.map((topic) => (
              <article className="workshop-topic" key={topic.title} data-reveal>
                <h4>{t(topic.title)}</h4>
                <p className="workshop-topic-speaker">{topic.speaker}</p>
                <p>{t(topic.summary)}</p>
              </article>
            ))}
          </div>
          <p className="workshop-summary-outcome" data-reveal>{t("Bring the learning together in a personal action plan covering your skills, business idea, investment goals and financial target for returning home.")}</p>
        </section>

        <div className="programme-showcase">
          {programmeData.map((prog) => (
            <div className="programme-card-shell" data-reveal key={prog.day}>
              <div className="programme-photo-card" onMouseMove={handleCardMouseMove} onMouseLeave={handleCardMouseLeave}>
                <img src={sitePath("/images/summit-speakers-programme.webp")} alt={t("Business Summit speakers Wikasitha Weerasinghe, Viraj Henegedera, Rasika Hemantha and Damindu Welikala")} width={800} height={437} loading="lazy" />
                <div className="programme-card-copy">
                  <span className="programme-date">{t("13 December ")}<i /></span>
                  <h3>{t("Business Advisor")}<br />{t("Business Summit")}</h3>
                  <p>{t("Learn. Plan. Build.")}</p>
                  <button className="programme-card-link" aria-label={t(`Explore ${prog.day}`)} onClick={() => {
                    setActiveDay(0);
                    if (programmeDetailsRef.current) programmeDetailsRef.current.open = true;
                    requestAnimationFrame(() => { ScrollTrigger.refresh(); scrollTo("programme-details"); });
                  }}><ArrowRight size={26} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="programme-bottom" data-reveal><span>{t("Business Summit – South Korea")}</span><i /><a className="primary-btn" href={TICKET_URL}>{t("Check Tickets ")}<ArrowRight size={18} /></a></div>

        {/* Day Selector Tabs */}
        <details className="programme-details" id="programme-details" ref={programmeDetailsRef} onToggle={() => ScrollTrigger.refresh()}>
        <summary>{t("Explore the 13 December programme ")}<ChevronDown size={18} /></summary>
        <div className="programme-tabs-nav" role="tablist" aria-label={t("Programme day")}>
          {programmeData.map((prog, idx) => (
            <button
              key={prog.day}
              className={`programme-tab-btn ${activeDay === idx ? "active" : ""}`}
              onClick={() => setActiveDay(idx)}
              role="tab"
              id={`programme-day-${idx}`}
              aria-selected={activeDay === idx}
              aria-controls="programme-panel"
              tabIndex={activeDay === idx ? 0 : -1}
              onKeyDown={(event) => {
                if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                event.preventDefault();
                const next = event.key === "Home" ? 0 : event.key === "End" ? programmeData.length - 1 : (idx + (event.key === "ArrowRight" ? 1 : -1) + programmeData.length) % programmeData.length;
                setActiveDay(next);
                document.getElementById(`programme-day-${next}`)?.focus();
              }}
            >
              <span className="tab-day-badge">{t(prog.day)}</span>
              <span>{t(prog.title)}</span>
            </button>
          ))}
        </div>

        {/* Active Tab Schedule Card */}
        <div
          className={`programme-tab-content ${activeDay === 0 ? "dark-card" : ""}`}
          id="programme-panel"
          role="tabpanel"
          aria-labelledby={`programme-day-${activeDay}`}
        >
          <div className="programme-header-row">
            <div className="programme-header-left">
              <span className="eyebrow">
                {t(programmeData[activeDay].day)} · {t(programmeData[activeDay].date)}
              </span>
              <h3>{t(programmeData[activeDay].title)}</h3>
              <p className={activeDay === 0 ? "text-neutral-300" : "text-neutral-600"}>
                {t(programmeData[activeDay].description)}
              </p>
            </div>
            <div className="programme-meta-badges">
              <span>
                <Clock size={16} /> {t(programmeData[activeDay].time)}
              </span>
              <span>
                <MapPin size={16} /> {t(programmeData[activeDay].venue)}
              </span>
              <a
                className="primary-btn !min-h-[44px] !py-2 !px-5 text-sm"
                href={TICKET_URL}
              >
                {t("Check Ticket Availability ")}<ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="programme-schedule-list">
            {programmeData[activeDay].schedule.map((item, idx) => (
              <div className="schedule-row" key={idx}>
                <div className="schedule-time">
                  <Clock size={15} /> {t(item.time)}
                </div>
                <div className="schedule-title">{t(item.title)}</div>
              </div>
            ))}
          </div>
        </div>
        </details>
      </section>

      {/* Speakers Section with 3D Tilt Cards */}
      <section className="speakers section" id="speakers">
        <div className="speakers-head" data-reveal>
          <div>
            <div className="section-label">{t("The Expert Panel")}</div>
            <h2>
              {t("Four voices. ")}<br />
              <em>{t("One practical toolkit.")}</em>
            </h2>
          </div>
          <p>
            {t("Meet the leaders and specialists joining us in Daegu to guide your journey from salary earner to empowered investor and business owner. ")}</p>
        </div>

        <div className="speakers-grid" ref={speakerRailRef} onScroll={(event) => {
          const rail = event.currentTarget;
          const firstCard = rail.firstElementChild as HTMLElement | null;
          if (firstCard) setSpeakerSlide(Math.max(0, Math.min(speakers.length - 1, Math.round(rail.scrollLeft / (firstCard.offsetWidth + 16)))));
        }}>
          {speakers.map((speaker) => (
            <article
              className="speaker-card"
              key={speaker.name}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onClick={() => setSelectedSpeaker(speaker)}
              role="button"
              tabIndex={0}
              aria-label={t(`Meet ${speaker.name}`)}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedSpeaker(speaker); } }}
            >
              <div className="speaker-mark">
                <img className="speaker-avatar-img" src={sitePath(speaker.image)} alt={speaker.name} loading="lazy" />
              </div>
              <div className="speaker-info">
                <p>{t(speaker.role)}</p>
                <h3>{t(speaker.name)}</h3>
                <span>{t(speaker.topic)}</span>
                <div className="speaker-explore-btn">
                  <span>{t("View Insights")}</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="speaker-rail-controls">
          <span>{t("Meet the advisors ")}<b aria-live="polite">{String(speakerSlide + 1).padStart(2, "0")} / 04</b></span>
          <button aria-label={t("Previous speaker")} disabled={speakerSlide === 0} onClick={() => {
            const rail = speakerRailRef.current;
            rail?.scrollBy({ left: -((rail.firstElementChild as HTMLElement)?.offsetWidth + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          }}><ArrowLeft size={18} /></button>
          <button aria-label={t("Next speaker")} disabled={speakerSlide === speakers.length - 1} onClick={() => {
            const rail = speakerRailRef.current;
            rail?.scrollBy({ left: (rail.firstElementChild as HTMLElement)?.offsetWidth + 16, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          }}><ArrowRight size={18} /></button>
        </div>
      </section>

      {/* Outcomes Section */}
      <section className="partnership section" id="partners">
        <div className="partnership-copy" data-reveal>
          <div className="section-label">{t("Summit Organizer")}</div>
          <h2>{t("Booking Ministry")}</h2>
          <p>{t("Booking Ministry organizes the Business Advisor Business Summit in Daegu, featuring the Business Advisor team from Sri Lanka.")}</p>
          <div className="partnership-actions">
            <a className="primary-btn" href={TICKET_URL}>{t("Check Tickets ")}<ArrowRight size={17} /></a>
            <a className="text-btn" href={BOOKING_SUPPORT_URL}>{t("Booking Support")}</a>
            <a className="text-btn" href={BUSINESS_ADVISOR_FACEBOOK} target="_blank" rel="noreferrer">{t("Business Advisor on Facebook ")}<ArrowRight size={16} /></a>
          </div>
        </div>
        <figure className="partnership-frame" data-reveal>
          <div className="partnership-photo organizer-logo">
            <img src={sitePath("/images/booking-ministry-logo.webp")} alt={t("Booking Ministry logo")} width={700} height={340} loading="lazy" />
          </div>
        </figure>
      </section>

      {/* Why It Matters Section */}

      <section className="why section">
        <div className="why-image" data-reveal />
        <div className="why-copy" data-reveal>
          <div className="section-label">{t("Why It Matters")}</div>
          <h2>
            {t("Turn today’s income into ")}<em>{t("tomorrow’s freedom.")}</em>
          </h2>
          <p>
            {t("Sri Lankans across South Korea make immense personal sacrifices in factories, sites, and offices. The summit provides the exact strategic roadmap needed to safeguard and multiply your earnings into self-sustaining ventures. ")}</p>
          <ul>
            <li>
              <span>01</span> {t("Structure overseas remittances with disciplined asset allocation ")}</li>
            <li>
              <span>02</span> {t("Evaluate high-yield investments while protecting capital against scams ")}</li>
            <li>
              <span>03</span> {t("Turn international working insights into viable businesses in Sri Lanka ")}</li>
            <li>
              <span>04</span> {t("Forge genuine business networks with fellow Sri Lankans across Korea ")}</li>
          </ul>
        </div>
      </section>


      <section className="outcomes section enterprise-outcomes">
        <div className="outcomes-copy enterprise-intro">
          <div className="section-label">{t("What You Take Home")}</div>
          <h2>
            <span className="enterprise-title-line">{t("From earning in Korea to")}</span>{t(" ")}<em className="enterprise-title-line">{t("building a business in Sri Lanka.")}</em>
          </h2>
          <p>{t("At the summit, learn how to set a savings target, evaluate a business idea, and plan your first steps before you return.")}</p>
        </div>
        <EnterpriseJourney />
        <div className="outcomes-copy enterprise-takeaways">
          <ol>
            {outcomes.map((item, i) => (
              <li key={item}>
                <span>0{i + 1}</span>
                {t(item)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Live Animated Stats Counter Section */}
      <section className="proof section">
        <div className="section-label" data-reveal>
          {t("Built on proven reach & community trust ")}</div>
        <div className="stats" data-reveal>
          <div>
            <b>
              <span className="stat-year">
                2018
              </span>
            </b>
            <span>{t("Established Year")}</span>
          </div>
          <div>
            <b>
              <span className="stat-num" data-target="500">
                500
              </span>{t("K+ ")}</b>
            <span>{t("YouTube Community")}</span>
          </div>
          <div>
            <b>
              <span className="stat-num" data-target="500">
                500
              </span>{t("K+ ")}</b>
            <span>{t("Facebook Community")}</span>
          </div>
          <div>
            <b>
              <span className="stat-num" data-target="12">
                12
              </span>{t("M+ ")}</b>
            <span>{t("Monthly Social Reach")}</span>
          </div>
        </div>
        <p data-reveal>
          {t("From Kandy, Galle, Kurunegala, and Colombo — now the journey continues in ")}<strong>{t("Daegu.")}</strong>
        </p>
      </section>

      {/* Interactive FAQ Section */}
      <section className="faq section" id="faq">
        <div className="faq-intro" data-reveal>
          <div className="section-label">{t("Common Inquiries")}</div>
          <h2>
            {t("Frequently Asked ")}<em>{t("Questions.")}</em>
          </h2>
          <p>
            {t("Everything you need to know about attendance, language, transport, and participation for the Daegu 2026 conference. ")}</p>
        </div>

        <div className="faq-list" data-reveal>
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div className={`faq-item ${isOpen ? "open" : ""}`} key={index}>
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span>{t(faq.q)}</span>
                  <div className="faq-icon">
                    <ChevronDown size={18} />
                  </div>
                </button>
                {isOpen && <div className="faq-answer">{t(faq.a)}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Booking and support */}
      <section className="closing" id="contact">
        <div className="closing-bg" />
        <div className="closing-inner" data-reveal>
          <p className="section-label">{t("Yeungjin University · Daegu · December 2026")}</p>
          <h2>
            {t("Build what comes ")}<br />
            <em>{t("after the income.")}</em>
          </h2>
          <p>
            {t("Secure your presence, gain actionable strategies from proven advisors, and connect with Sri Lankans taking bold steps toward independent futures. ")}</p>

          <div className="closing-cta-row">
            <a className="primary-btn large" href={TICKET_URL}>
              {t("Check Tickets ")}<ArrowRight size={18} />
            </a>
            <a className="secondary-btn" href={BOOKING_SUPPORT_URL}>
              <MessageCircle size={20} />
              {t("Booking Support ")}</a>
          </div>

          <div className="contact-line">
            <a href={BOOKING_SUPPORT_URL}>{t("Booking and inquiries via Booking Ministry ")}<ArrowRight size={14} /></a>
          </div>
        </div>
      </section>


      <section className="section acknowledgement" aria-labelledby="acknowledgement-heading">
        <div className="acknowledgement-card">
          <img src={sitePath("/images/hong-jinwoong.jpeg")} alt="" width={640} height={640} loading="lazy" />
          <div>
            <h2 id="acknowledgement-heading">{t("Special Acknowledgement")}</h2>
            <p className="acknowledgement-name">Hong Jinwoong <span lang="ko">홍진웅</span></p>
            <p className="acknowledgement-role" lang="en">Event Support Advisor <span lang="ko">행사 지원 자문위원</span></p>
          </div>
        </div>
      </section>

      <Sponsors />

      {/* Footer */}
      <footer id="site-footer" className="summit-footer">
        <div className="summit-footer-grid">
          <div className="summit-footer-brand">
            <a href="#top" className="summit-footer-logo" aria-label={t("Business Summit home")}>
              <img src={sitePath("/images/summit-footer-logo.png")} alt={t("")} loading="lazy" />
            </a>
            <p>{t("13 December 2026")}<br />{t("Yeungjin University · Daegu, South Korea")}</p>
          </div>
          <nav className="summit-footer-group" aria-label={t("Explore the summit")}>
            <h2>{t("Explore the summit")}</h2>
            <a href="#programme">{t("Programme")}</a>
            <a href="#speakers">{t("Speakers")}</a>
            <a href="#sponsors">{t("Sponsors")}</a>
            <a href="#travel">{t("Travel Guide")}</a>
          </nav>
          <div className="summit-footer-group">
            <a className="summit-footer-organizer" href={BOOKING_URL}>
              <img src={sitePath("/images/booking-ministry-logo.webp")} alt={t("")} width={700} height={340} loading="lazy" />
              <span><small>{t("Organised by")}</small><strong>{t("Booking Ministry")}</strong></span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={BOOKING_SUPPORT_URL}>{t("Booking support")}</a>
            <a href={BUSINESS_ADVISOR_FACEBOOK}>{t("Business Advisor on Facebook")}</a>
          </div>
        </div>
        <div className="summit-footer-bottom">
          <small>{t("© 2026 Booking Ministry. All rights reserved.")}</small>
          <div className="developer-credit">
            <span>{t("Powered by")}</span>
            <a href="https://vector-labs-ai.vercel.app/" target="_blank" rel="noopener noreferrer"><strong>{t("Vector Labs AI")}</strong></a>
            <span>{t("&")}</span>
            <a href="https://messiora.com/" target="_blank" rel="noopener noreferrer"><strong>{t("Messiora")}</strong></a>
          </div>
          <a href="#top">{t("Back to top ")}<ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </footer>

      {/* Floating Bottom Quick Action Pill Bar */}
      <aside
        className={`floating-bar ${showFloatingBar ? "visible" : ""}`}
        aria-label={t("Quick actions")}
      >
        <button className="floating-pill-btn quick-programme" onClick={() => scrollTo("programme")}>
          {t("Programme ")}</button>
        <a className="floating-pill-btn quick-travel" href="#travel" onClick={() => setMenuOpen(false)}>
          {t("Travel ")}</a>
        <a
          className="floating-pill-btn quick-support"
          href={BOOKING_SUPPORT_URL}
          title={t("Contact Booking Ministry")}
        >
          <MessageCircle size={15} /> {t("Support ")}</a>
        <a className="floating-pill-btn floating-pill-cta" href={TICKET_URL}>
          {t("Tickets ")}<ArrowRight size={14} />
        </a>
        <button
          className="floating-pill-btn quick-top !px-3"
          onClick={() => scrollTo("top")}
          title={t("Scroll to top")}
        >
          <ArrowUp size={16} />
        </button>
      </aside>

      {/* Speaker Details Modal Dialog */}
      {selectedSpeaker && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSpeaker(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="speaker-dialog-title"
          ref={speakerDialogRef}
          data-lenis-prevent
        >
          <div className="modal-card">
            <button
              className="modal-close-btn"
              onClick={() => setSelectedSpeaker(null)}
              aria-label={t("Close dialog")}
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-5 mb-6">
              <div className="speaker-mark !w-20 !h-24 !text-3xl shrink-0">
                <img
                  className="speaker-avatar-img"
                  src={sitePath(selectedSpeaker.image)}
                  alt={selectedSpeaker.name}
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-red-500 font-bold">
                  {t(selectedSpeaker.role)}
                </p>
                <h3 id="speaker-dialog-title" className="font-serif text-2xl md:text-3xl font-bold text-white mt-1">
                  {t(selectedSpeaker.name)}
                </h3>
              </div>
            </div>

            <div className="border-t border-neutral-700/60 pt-4 mb-5">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                {t("Session Focus ")}</h4>
              <p className="text-lg font-serif italic text-red-400">
                {t("“")}{t(selectedSpeaker.topic)}{t("” ")}</p>
            </div>

            <div className="mb-5">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                {t("About the Speaker ")}</h4>
              <p className="text-neutral-300 text-sm leading-relaxed">
                {t(selectedSpeaker.bio)}
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                {t("Key Insights You Will Learn ")}</h4>
              <ul className="space-y-2">
                {selectedSpeaker.points.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-neutral-300 bg-neutral-900/60 p-3 rounded border border-neutral-800"
                  >
                    <CheckCircle2 size={16} className="text-red-500 shrink-0 mt-0.5" />
                    <span>{t(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 justify-end pt-3 border-t border-neutral-800">
              <a
                className="primary-btn !min-h-[46px] !text-sm"
                href={TICKET_URL}
              >
                {t("Check Tickets ")}<ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
