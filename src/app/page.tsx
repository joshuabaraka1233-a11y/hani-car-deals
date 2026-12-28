"use client";

import { useMemo, useState } from "react";

const phoneNumber = "254717886884";
const whatsapp = (message: string) => `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
const categories = [
  { name: "Luxury Sedans", tag: "Refined comfort", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85", message: "Hello Hani Car Deals, I'm interested in luxury sedans. Please share your available cars, prices and details." },
  { name: "Premium SUVs", tag: "Space & presence", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85", message: "Hello Hani Car Deals, I'm interested in premium SUVs. Please share your available cars, prices and details." },
  { name: "Executive Cars", tag: "Everyday distinction", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85", message: "Hello Hani Car Deals, I'm interested in executive cars. Please share your available cars, prices and details." },
  { name: "Performance", tag: "Made to move", image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85", message: "Hello Hani Car Deals, I'm interested in performance cars. Please share your available cars, prices and details." },
];

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.04 3C8.87 3 3.04 8.82 3.04 15.99c0 2.29.6 4.52 1.75 6.49L3 29l6.69-1.75a13 13 0 0 0 6.35 1.62h.01c7.17 0 13-5.83 13-13S23.22 3 16.04 3Zm0 23.67h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.24-3.97 1.04 1.06-3.87-.26-.4a10.78 10.78 0 1 1 9.08 4.98Zm5.92-8.08c-.32-.16-1.87-.92-2.16-1.03-.29-.1-.5-.16-.71.16-.21.31-.81 1.03-.99 1.24-.18.21-.36.24-.68.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.57-1.88-1.75-2.2-.18-.31-.02-.48.14-.64.14-.14.32-.37.47-.55.16-.18.21-.31.32-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.37 4.75.75.32 1.33.51 1.79.65.75.24 1.44.2 1.98.12.6-.09 1.87-.76 2.13-1.5.26-.73.26-1.36.18-1.5-.08-.13-.29-.21-.6-.37Z"/></svg>;
}

export default function Home() {
  const [search, setSearch] = useState("");
  const visibleCategories = useMemo(() => categories.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())), [search]);
  const generalMessage = "Hello Hani Car Deals, I'm interested in purchasing a vehicle. Please share your available cars, prices and details.";

  return (
    <main>
      <div className="topbar"><span>YOUR NEXT DRIVE STARTS HERE</span><span>NGONG ROAD · NAIROBI, KENYA</span></div>
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Hani Car Deals home"><span className="brand-mark">H</span><span>HANI <b>CAR DEALS</b><small>DRIVE WITH CONFIDENCE</small></span></a>
        <nav className="nav-links"><a href="#home">Home</a><a href="#about">About</a><a href="#collection">Collections</a><a href="#contact">Contact</a><a className="glass-button nav-cta" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer">Talk to us <span>↗</span></a></nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content"><p className="eyebrow">THE ART OF THE DRIVE</p><h1>DRIVE BEYOND<br/><em>ORDINARY.</em></h1><p className="hero-copy">Find a vehicle that matches your ambition. Discover your next drive with Hani Car Deals.</p><div className="hero-actions"><a className="glass-button gold-button" href="#collection">Explore collection <span>↗</span></a><a className="glass-button outline-button" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer"><WhatsAppIcon/> Enquire on WhatsApp</a></div></div>
        <div className="hero-index"><span>01</span><i /> <span>04</span></div>
        <div className="hero-caption">A BETTER DRIVE. A BETTER WAY.</div>
      </section>

      <section className="intro section-wrap" id="about"><div className="section-kicker">01 / THE HANI EXPERIENCE</div><div className="intro-grid"><h2>More than a car.<br/><em>A feeling.</em></h2><div><p className="lead">The right vehicle changes how every journey feels.</p><p className="muted">At Hani Car Deals, we make it easier to take the next step towards a vehicle that suits your lifestyle. Speak with our team for current availability, pricing and details.</p><a className="text-link" href={whatsapp("Hello Hani Car Deals, I'd like to know more about your services.")} target="_blank" rel="noreferrer">GET IN TOUCH <span>↗</span></a></div></div></section>

      <section className="collection section-wrap" id="collection"><div className="collection-head"><div><div className="section-kicker">02 / EXPLORE THE RANGE</div><h2>Find your <em>drive.</em></h2></div><p className="muted collection-note">Explore the categories and ask us about vehicles currently available.</p></div><div className="search-row"><label htmlFor="vehicle-search">EXPLORE CATEGORIES</label><input id="vehicle-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search vehicle categories..." /></div><div className="vehicle-grid">{visibleCategories.map((item, index) => <article className="vehicle-card" key={item.name}><div className="vehicle-photo" style={{ backgroundImage: `url('${item.image}')` }}><span className="card-number">0{index + 1}</span><a className="card-arrow" href={whatsapp(item.message)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${item.name}`}>↗</a></div><div className="vehicle-info"><div><h3>{item.name}</h3><p>{item.tag}</p></div><a href={whatsapp(item.message)} target="_blank" rel="noreferrer" className="small-link">ENQUIRE ↗</a></div></article>)}</div>{visibleCategories.length === 0 && <p className="empty-state">No matching categories. Try another search.</p>}<p className="disclaimer">Images are illustrative and do not represent confirmed vehicle stock. Contact Hani Car Deals for current inventory and pricing.</p></section>

      <section className="statement"><div className="statement-bg"/><div className="statement-inner"><p className="eyebrow">YOUR JOURNEY, YOUR CHOICE</p><h2>Ready for the<br/><em>next chapter?</em></h2><a className="glass-button gold-button" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer">Start a conversation <span>↗</span></a></div></section>

      <section className="contact section-wrap" id="contact"><div className="section-kicker">03 / FIND US</div><div className="contact-grid"><div><h2>Let's talk<br/><em>cars.</em></h2><p className="muted">Have a question or looking for something specific? Our team is one message away.</p><a className="glass-button gold-button" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer"><WhatsAppIcon/> Chat on WhatsApp</a></div><div className="contact-details"><div><span>CALL US</span><a href="tel:+254717886884">+254 717 886 884</a></div><div><span>VISIT US</span><p>Ngong Road, next to Five Africa Mall,<br/>Nairobi, Kenya</p></div><div><span>WHATSAPP</span><a href={whatsapp(generalMessage)} target="_blank" rel="noreferrer">Send us an enquiry ↗</a></div><a className="directions" href="https://www.google.com/maps/search/?api=1&query=Hani+Car+Deals+Ngong+Road+Nairobi" target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></div></div></section>
      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">H</span><span>HANI <b>CAR DEALS</b><small>DRIVE WITH CONFIDENCE</small></span></a><p>© {new Date().getFullYear()} Hani Car Deals. All rights reserved.</p><a href="#home">BACK TO TOP ↑</a></footer>
      <a className="floating-whatsapp" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer" aria-label="Chat with Hani Car Deals on WhatsApp"><WhatsAppIcon size={27}/></a>
    </main>
  );
}
