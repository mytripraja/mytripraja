"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import NotifyForm from "@/components/NotifyForm";
import ProductFilm from "@/components/ProductFilm";

type IconName =
  | "plane"
  | "hotel"
  | "sparkles"
  | "map"
  | "users"
  | "tag"
  | "grid"
  | "shield"
  | "play"
  | "arrow"
  | "menu"
  | "close";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    plane: <><path d="m2.5 19.5 19-7.5-19-7.5 3.3 6 8.2 1.5-8.2 1.5-3.3 6Z"/><path d="m14 12 4 6"/></>,
    hotel: <><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><path d="M2 21h20M8 7h2m4 0h2M8 11h2m4 0h2M9 21v-5h6v5"/></>,
    sparkles: <><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z"/><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 14l.7 2.3L8 17l-2.3.7L5 20l-.7-2.3L2 17l2.3-.7L5 14Z"/></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    tag: <><path d="M20.6 13.6 11 3H4v7l9.6 9.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8Z"/><circle cx="7.5" cy="6.5" r="1"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    play: <path d="m9 7 8 5-8 5V7Z"/>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo-light" : ""}`} aria-label="MyTripRaja home">
      <span className="logo-mark">
        <Image src="/mytripraja-logo.png" alt="" width={505} height={505} priority unoptimized />
      </span>
      <span>MyTrip<span>Raja</span><sup>™</sup></span>
    </Link>
  );
}

function Button({ children, href = "#", variant = "primary", className = "" }: { children: ReactNode; href?: string; variant?: "primary" | "outline" | "light"; className?: string }) {
  return <a href={href} className={`button button-${variant} ${className}`}>{children}</a>;
}

const navLinks = [
  ["Home", "/#home"], ["Features", "/#features"], ["Destinations", "/destinations"],
  ["Devotional", "/devotional"], ["International", "/international"], ["Community", "/#community"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Logo />
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <div className="mobile-actions"><Button href="/#launch">Notify Me</Button></div>
        </nav>
        <div className="nav-actions"><Button href="/#launch">Notify Me</Button></div>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><Icon name={open ? "close" : "menu"} /></button>
      </div>
    </header>
  );
}

function AppPhone({ community = false }: { community?: boolean }) {
  return (
    <div className={`phone ${community ? "community-phone" : ""}`}>
      <div className="phone-speaker" />
      <div className="phone-screen">
        {community ? (
          <>
            <div className="feed-head"><Image className="phone-app-logo" src="/mytripraja-logo.png" alt="MyTripRaja app logo" width={512} height={512}/><strong>Raja Stories</strong><span>•••</span></div>
            <div className="story-row">{["AJ", "MK", "SR", "NP"].map((x) => <span key={x}>{x}</span>)}</div>
            <div className="feed-card">
              <div className="feed-user"><span>AM</span><div><b>Aarav Mehta</b><small>Goa, India</small></div></div>
              <div className="feed-photo destination-bg pos-goa" />
              <div className="feed-actions">♡　◯　⌁</div>
              <p><b>1,248 likes</b></p><p>Golden mornings and no plans.</p>
            </div>
          </>
        ) : (
          <>
            <div className="app-head"><div><Image className="phone-app-logo" src="/mytripraja-logo.png" alt="MyTripRaja app logo" width={512} height={512}/><span>MyTripRaja</span></div><span>Good morning, Riya</span><b>Where to next?</b></div>
            <div className="search-bar">⌕　Search a destination</div>
            <div className="service-grid">
              <span>✈<small>Flights</small></span><span>⌁<small>Hotels</small></span><span>▰<small>Trains</small></span><span>◉<small>Cabs</small></span>
            </div>
            <div className="trip-title"><b>Your next trip</b><small>View all</small></div>
            <div className="trip-card destination-bg pos-jaipur"><div><small>UPCOMING</small><b>Jaipur getaway</b><span>12–16 Dec · 4 days</span></div></div>
            <div className="ai-card"><span><Icon name="sparkles" size={18} /></span><div><b>Plan with Raja AI</b><small>Your perfect trip in seconds</small></div></div>
          </>
        )}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="route-pattern" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow light"><span>♛</span> India’s travel super-app</div>
          <h1>Your Entire Trip.<br/><em>One App.</em></h1>
          <p>MyTripRaja™ is India’s all-in-one travel companion. Book flights, trains, buses and hotels, plan trips with AI, track your journey live and share it with a travel community.</p>
          <div className="hero-actions"><Button href="#launch">Notify Me <Icon name="arrow" size={18}/></Button><Button href="#film" variant="light"><Icon name="play" size={18}/> Watch 50-sec Film</Button></div>
          <div className="development-note"><span className="development-dot"/><div><b>Currently in development</b><small>Launching 4 February 2028 · 4:15 PM IST</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-glow" />
          <AppPhone />
          <div className="float-card flight-float"><span className="float-icon"><Icon name="plane" size={18}/></span><div><small>FLIGHT CONFIRMED</small><b>Coimbatore → Goa</b><em>6E 214 · 08:40</em></div><strong>✓</strong></div>
          <div className="float-card map-float"><div className="mini-map"><i/><i/><i/></div><div><small>LIVE TRIP</small><b>On the way</b><em>ETA 24 min</em></div></div>
          <div className="float-card hotel-float"><span className="hotel-thumb destination-bg pos-kerala"/><div><small>YOUR STAY</small><b>Backwater Villa</b><em>★ 4.8 · Kerala</em></div></div>
        </div>
      </div>
      <div className="trust-strip"><div className="container">{["Flights","Hotels","Trains","Buses","Cabs","Holidays"].map((x, i) => <span key={x}>{i > 0 && <i>•</i>}{x}</span>)}</div></div>
    </section>
  );
}

const features: [IconName, string, string][] = [
  ["plane", "Flights, Trains & Buses", "Search, compare and book every way to travel in one simple place."],
  ["hotel", "Hotels & Stays", "Discover the best stays and exclusive deals, with easy booking."],
  ["sparkles", "AI Trip Planner", "Get thoughtful, personalised itineraries built for you in seconds."],
  ["map", "Live Trip Tracking", "Share your real-time location safely with the people who matter."],
  ["users", "Travel Community", "Share reels, photos and stories with travellers across India."],
  ["tag", "Best Price Deals", "Unlock partner offers and affiliate-powered savings every day."],
];

function SectionTitle({ tag, title, text, center = false }: { tag: string; title: ReactNode; text?: string; center?: boolean }) {
  return <div className={`section-title ${center ? "center" : ""}`}><div className="eyebrow">{tag}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function FeatureCard({ item }: { item: [IconName, string, string] }) {
  return <article className="feature-card"><div className="icon-box"><Icon name={item[0]} /></div><h3>{item[1]}</h3><p>{item[2]}</p><a href="#">Learn more <Icon name="arrow" size={16}/></a></article>;
}

const destinations = [
  ["Goa", "pos-goa"], ["Kerala", "pos-kerala"], ["Ooty", "pos-ooty"],
  ["Manali", "pos-manali"], ["Jaipur", "pos-jaipur"], ["Andaman", "pos-andaman"],
];

function DestinationCard({ item }: { item: string[] }) {
  return <Link href="/destinations" className={`destination-card destination-bg ${item[1]}`}><div className="destination-overlay"/><div className="destination-copy"><small>COMING TO MYTRIPRAJA</small><h3>{item[0]}</h3><div><span>Discover India</span><span className="card-link">See all places <Icon name="arrow" size={16}/></span></div></div></Link>;
}

const devotionalDestinations = [
  ["Madurai", "Meenakshi Amman Temple", "dev-madurai"],
  ["Varanasi", "Sacred Ganga Ghats", "dev-varanasi"],
  ["Amritsar", "The Golden Temple", "dev-amritsar"],
  ["Rameswaram", "Ramanathaswamy Temple", "dev-rameswaram"],
  ["Tirupati", "Tirumala Temple", "dev-tirupati"],
  ["Kedarnath", "Himalayan Dham", "dev-kedarnath"],
];

function DevotionalCard({ item, index }: { item: string[]; index: number }) {
  return <Link href="/devotional" className={`devotional-card devotional-bg ${item[2]}`}><span className="dev-number">{String(index + 1).padStart(2, "0")}</span><div className="devotional-shade"/><div className="devotional-copy"><small>DEVOTIONAL JOURNEY</small><h3>{item[0]}</h3><p>{item[1]}</p><span className="card-link">See all journeys <Icon name="arrow" size={16}/></span></div></Link>;
}

const launchDate = new Date("2028-02-04T16:15:00+05:30").getTime();

function Countdown() {
  const getRemaining = () => Math.max(0, launchDate - Date.now());
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    setRemaining(getRemaining());
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const totalSeconds = remaining === null ? null : Math.floor(remaining / 1000);
  const units: [string, number | null][] = [
    ["Days", totalSeconds === null ? null : Math.floor(totalSeconds / 86400)],
    ["Hours", totalSeconds === null ? null : Math.floor((totalSeconds % 86400) / 3600)],
    ["Minutes", totalSeconds === null ? null : Math.floor((totalSeconds % 3600) / 60)],
    ["Seconds", totalSeconds === null ? null : totalSeconds % 60],
  ];

  return <div className="countdown" aria-label="Time remaining until launch">{units.map(([label, value]) => <div className="countdown-unit" key={label}><b key={value}>{value === null ? "––" : String(value).padStart(2, "0")}</b><span>{label}</span></div>)}</div>;
}

export function Footer() {
  return <footer id="contact"><div className="container footer-grid"><div className="footer-brand"><Logo light/><p>India’s all-in-one travel companion, built to make every journey simpler and more memorable.</p><div className="socials"><a href="#">in</a><a href="#">f</a><a href="#">◎</a><a href="#">𝕏</a></div></div>
    <div><h4>About</h4><a href="/#home">Our Story</a><a href="/#community">Community</a><a href="mailto:hello@mytripraja.com?subject=Careers">Careers</a></div>
    <div><h4>Features</h4><a href="/#features">Bookings</a><a href="/#features">AI Planner</a><a href="/#devotional">Devotional Trips</a></div>
    <div><h4>Support</h4><Link href="/faq">Help & FAQ</Link><a href="mailto:hello@mytripraja.com">Contact</a></div>
    <div><h4>Legal</h4><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
    <div className="footer-contact"><h4>Say hello</h4><a href="mailto:hello@mytripraja.com">hello@mytripraja.com</a><span>Tamil Nadu, India</span></div>
  </div><div className="container footer-bottom"><span>© 2026 MyTripRaja. A product of Rajadeepusooriya Private Limited. All rights reserved.</span><span>Made for journeys across India.</span></div></footer>
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section className="about-section reveal">
          <div className="container about-grid">
            <div>
              <SectionTitle tag="What is MyTripRaja?" title={<>All of India, in the <em>palm of your hand.</em></>} />
              <p className="about-copy">From that first spark of wanderlust to the stories you share when you’re home, MyTripRaja brings every travel need into one thoughtful app—built for the way India travels.</p>
              <div className="stats"><div><b>India</b><span>Built for India</span></div><div><b>500+</b><span>Destinations planned</span></div><div><b>24/7</b><span>Support at launch</span></div></div>
            </div>
            <div className="about-collage">
              <div className="collage-card planner-card"><span className="tiny-label">RAJA AI ITINERARY</span><h3>Your Goa escape</h3><div className="plan-row"><b>01</b><span><strong>Beach morning</strong><small>Palolem · 9:00 AM</small></span></div><div className="plan-row"><b>02</b><span><strong>Old Goa walk</strong><small>Fontainhas · 2:30 PM</small></span></div></div>
              <div className="collage-photo destination-bg pos-goa"><span>Goa<br/><small>Saved to your trip</small></span></div>
              <div className="safety-pill"><span><Icon name="shield" size={18}/></span><div><b>Family tracking on</b><small>You’re sharing safely</small></div></div>
            </div>
          </div>
        </section>

        <section id="features" className="features-section reveal">
          <div className="container"><SectionTitle center tag="Everything you need" title={<>One app. <em>Endless possibilities.</em></>} text="Plan, book, travel and share without switching between a dozen apps."/><div className="features-grid">{features.map((x) => <FeatureCard key={x[1]} item={x}/>)}</div></div>
        </section>

        <section id="film" className="film-section reveal">
          <div className="container">
            <div className="film-title-row"><SectionTitle tag="See the vision" title={<>Twelve travel moments,<br/><em>in 50 seconds.</em></>} text="A 12-chapter product story showing how MyTripRaja™ brings planning, every travel mode, stays, safety, devotional routes, and community together."/><div className="film-duration"><b>12 / 00:50</b><span>Chapters · Product film</span></div></div>
            <ProductFilm />
          </div>
        </section>

        <section id="how-it-works" className="how-section reveal">
          <div className="container"><SectionTitle center tag="Simple by design" title={<>Your journey in <em>four easy steps.</em></>}/>
            <div className="steps"><div className="step-line"/>{[["01","Sign up","Create your free profile"],["02","Plan with AI","Tell us your travel style"],["03","Book everything","Compare and save with ease"],["04","Travel & share","Make memories together"]].map((x) => <div className="step" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div>
          </div>
        </section>

        <section id="destinations" className="destinations-section reveal">
          <div className="container"><div className="title-row"><SectionTitle tag="Explore India" title={<>Popular <em>destinations.</em></>} text="Curated escapes, handpicked for every kind of traveller."/><Link href="/destinations">View all destinations <Icon name="arrow" size={17}/></Link></div><div className="destinations-grid">{destinations.map((x) => <DestinationCard key={x[0]} item={x}/>)}</div></div>
        </section>

        <section id="devotional" className="devotional-section reveal">
          <div className="dev-mandala dev-mandala-left"/><div className="dev-mandala dev-mandala-right"/>
          <div className="container">
            <div className="devotional-intro"><div><SectionTitle tag="Journeys with meaning" title={<>Travel beyond places.<br/><em>Travel with devotion.</em></>} text="Thoughtfully planned spiritual journeys across India—with routes, stays, temple timings, local guidance, and family sharing in one place."/></div><div className="devotional-note"><span>ॐ</span><p><b>Respectful by design</b>Routes built around tradition, comfort, and the pace of every generation.</p></div></div>
            <div className="devotional-grid">{devotionalDestinations.map((item, index) => <DevotionalCard item={item} index={index} key={item[0]}/>)}</div>
            <div className="devotional-view-all"><Link className="button button-outline" href="/devotional">View all devotional places <Icon name="arrow" size={17}/></Link></div>
            <div className="devotional-route"><span>Madurai</span><i/><span>Rameswaram</span><i/><span>Tirupati</span><i/><span>Varanasi</span><i/><span>Amritsar</span><i/><span>Kedarnath</span></div>
          </div>
        </section>

        <section id="community" className="community-section reveal">
          <div className="container community-grid">
            <div className="community-visual"><div className="community-orbit"/><AppPhone community/><div className="reel-phone"><div className="destination-bg pos-manali"><div className="reel-copy"><span>@wanderwithme</span><b>Finding magic in Manali</b><small>#Himalayas #MyTripRaja</small></div></div></div><div className="social-count"><span>♡</span><div><b>2.4K</b><small>travellers inspired</small></div></div></div>
            <div><SectionTitle tag="Meet your travel tribe" title={<>Share your journeys.<br/><em>Discover real travellers.</em></>} text="A community where every route has a story. Follow creators, swap honest tips, post your favourite moments and inspire someone’s next trip."/><div className="community-points"><span>✓ Authentic travel stories</span><span>✓ Reels, photos & local tips</span><span>✓ Connect with like-minded explorers</span></div><Button href="#launch">Get Launch Updates <Icon name="arrow" size={18}/></Button></div>
          </div>
        </section>

        <section className="why-section reveal"><div className="container"><SectionTitle center tag="Why MyTripRaja" title={<>Travel smarter. <em>Feel at home.</em></>}/><div className="why-grid">
          {[["grid","One app for everything","No more app-hopping. Your whole journey lives right here."],["sparkles","AI-powered planning","Smart itineraries that understand your pace and preferences."],["shield","Live tracking & safety","Stay connected with family and friends throughout your trip."],["tag","Trusted partner deals","Quality travel partners and value you can always count on."]].map((x) => <div className="why-item" key={x[1]}><span><Icon name={x[0] as IconName}/></span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}
        </div></div></section>

        <section className="company-section reveal">
          <div className="container company-card">
            <div className="company-mark"><span>R</span><i/><i/></div>
            <div className="company-copy"><small>THE COMPANY BEHIND THE JOURNEY</small><h2>Built by <em>Rajadeepusooriya</em><br/>Private Limited.</h2><p>MyTripRaja™ is a travel technology product created under Rajadeepusooriya Private Limited in Tamil Nadu, India.</p></div>
            <a href="https://rajadeepusooriya.com" target="_blank" rel="noreferrer">Know more about the company <Icon name="arrow" size={17}/></a>
          </div>
        </section>

        <section id="launch" className="launch-section reveal"><div className="container launch-banner">
          <div className="launch-copy"><div className="eyebrow light">Launching across India</div><h2>Something remarkable<br/>is on the way.</h2><p>MyTripRaja™ officially launches on 4 February 2028 at 4:15 PM IST. Join the private launch list and be among the first to experience a smarter way to travel.</p><NotifyForm /></div>
          <div className="launch-timer">
            <div className="timer-top"><span>COUNTING DOWN TO LAUNCH</span><i><b/> IST LIVE</i></div>
            <div className="timer-emblem"><span><Image src="/mytripraja-logo.png" alt="MyTripRaja logo" width={505} height={505} unoptimized/></span><i/><i/></div>
            <Countdown/>
            <div className="timer-meta"><span>04 FEB 2028 · 04:15 PM</span><span>Chennai time · India</span></div>
          </div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
