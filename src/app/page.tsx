"use client";

import { useMemo, useState } from "react";

const phoneNumber = "254717886884";
const whatsapp = (message: string) => `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

const vehicles = [
  {
    name: "Toyota Vitz 2018 – White",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-01.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Toyota Vitz 2018 – White. Please share its price, specifications and availability.",
  },
  {
    name: "Toyota Prado",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-02.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Toyota Prado. Please share its price, specifications and availability.",
  },
  {
    name: "Toyota Crown Hybrid – Black",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-03.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Toyota Crown Hybrid – Black. Please share its price, specifications and availability.",
  },
  {
    name: "Mazda Demio – Brown (1500cc)",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-04.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Mazda Demio – Brown (1500cc). Please share its price, specifications and availability.",
  },
  {
    name: "Fuso Tanker – KDH 630P",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-05.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Fuso Tanker – KDH 630P. Please share its price, specifications and availability.",
  },
  {
    name: "Mitsubishi Canter – KBJ 153J",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-06.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Mitsubishi Canter – KBJ 153J. Please share its price, specifications and availability.",
  },
  {
    name: "Mazda Demio – White (1300cc)",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-07.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Mazda Demio – White (1300cc). Please share its price, specifications and availability.",
  },
  {
    name: "Toyota Probox",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-08.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Toyota Probox. Please share its price, specifications and availability.",
  },
  {
    name: "Toyota LiteAce",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-09.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Toyota LiteAce. Please share its price, specifications and availability.",
  },
  {
    name: "Lexus – 2018",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-10.jpg",
    message: "Hello Hani Car Deals, I'm interested in the Lexus – 2018. Please share its price, specifications and availability.",
  },
  {
    name: "BMW X5",
    tag: "Featured vehicle · Details on enquiry",
    image: "/images/car-11.png",
    message: "Hello Hani Car Deals, I'm interested in the BMW X5. Please share its price, specifications and availability.",
  }
];

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.04 3C8.87 3 3.04 8.82 3.04 15.99c0 2.29.6 4.52 1.75 6.49L3 29l6.69-1.75a13 13 0 0 0 6.35 1.62h.01c7.17 0 13-5.83 13-13S23.22 3 16.04 3Zm0 23.67h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.24-3.97 1.04 1.06-3.87-.26-.4a10.78 10.78 0 1 1 9.08 4.98Zm5.92-8.08c-.32-.16-1.87-.92-2.16-1.03-.29-.1-.5-.16-.71.16-.21.31-.81 1.03-.99 1.24-.18.21-.36.24-.68.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.57-1.88-1.75-2.2-.18-.31-.02-.48.14-.64.14-.14.32-.37.47-.55.16-.18.21-.31.32-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.37 4.75.75.32 1.33.51 1.79.65.75.24 1.44.2 1.98.12.6-.09 1.87-.76 2.13-1.5.26-.73.26-1.36.18-1.5-.08-.13-.29-.21-.6-.37Z"/></svg>;
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState<(typeof vehicles)[number] | null>(null);
  const visibleVehicles = useMemo(
    () => vehicles.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );
  const generalMessage = "Hello Hani Car Deals, I'm interested in purchasing a vehicle. Please share your available cars, prices and details.";

  return (
    <main>
      <div className="topbar"><span>YOUR NEXT DRIVE STARTS HERE</span><span>NGONG ROAD · NAIROBI, KENYA</span></div>
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Hani Car Deals home"><img className="brand-logo" src="/images/hani-logo.jpg" alt="Hani Car Deals" /><span>HANI <b>CAR DEALS</b><small>YOUR TRUSTED CAR PARTNER</small></span></a>
        <nav className="nav-links"><a href="#home">Home</a><a href="#about">About</a><a href="#collection">Vehicles</a><a href="/the-open-road" className="journal-nav-link">The Open Road</a><a href="#contact">Contact</a><a className="glass-button nav-cta" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer">Talk to us <span></span></a></nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content"><p className="eyebrow">WELCOME TO HANI CAR DEALS</p><h1>FIND YOUR<br/><em>PERFECT DRIVE.</em></h1><p className="hero-copy">Explore quality vehicles and speak directly with our team about availability, pricing and the right car for your journey.</p><div className="hero-actions"><a className="glass-button gold-button" href="#collection">Explore vehicles <span></span></a><a className="glass-button outline-button" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer"><WhatsAppIcon/> Enquire on WhatsApp</a></div></div>
        <div className="hero-brand-emblem"><img src="/images/hani-logo.jpg" alt="Hani Car Deals logo" /></div>
        <div className="hero-caption">HANI CAR DEALS · NAIROBI</div>
      </section>

      <section className="intro section-wrap" id="about"><div className="section-kicker">01 / THE HANI EXPERIENCE</div><div className="intro-grid"><h2>Your next car.<br/><em>Your next journey.</em></h2><div><p className="lead">A confident choice starts with the right information.</p><p className="muted">Browse the vehicles featured below and contact Hani Car Deals for current availability, specifications, viewing arrangements and pricing.</p><a className="text-link" href={whatsapp("Hello Hani Car Deals, I'd like to know more about your vehicles.")} target="_blank" rel="noreferrer">GET IN TOUCH <span></span></a></div></div></section>

      <section className="collection section-wrap" id="collection"><div className="collection-head"><div><div className="section-kicker">02 / FEATURED VEHICLES</div><h2>Explore the <em>collection.</em></h2></div><p className="muted collection-note">Interested in a vehicle? Send an enquiry and our team can share more information.</p></div><div className="search-row"><label htmlFor="vehicle-search">FIND A VEHICLE</label><div className="search-control"><input id="vehicle-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search vehicle name..." /><span className="search-glass" aria-hidden="true">⌕</span></div></div><div className="vehicle-grid">{visibleVehicles.map((item, index) => <article className="vehicle-card" key={item.name + item.tag}><div className="vehicle-photo" style={{ backgroundImage: `url('${item.image}')` }}><span className="card-number">0{index + 1}</span></div><div className="vehicle-info"><div><h3>{item.name}</h3><p>{item.tag}</p></div><button type="button" className="small-link" onClick={() => setSelectedVehicle(item)}>VIEW DETAILS <span></span></button></div></article>)}</div>{visibleVehicles.length === 0 && <p className="empty-state">No matching vehicles. Try another search.</p>}<p className="disclaimer">Vehicle names, specifications, prices and availability should be confirmed directly with Hani Car Deals.</p></section>

      <section className="statement"><div className="statement-bg"/><div className="statement-inner"><p className="eyebrow">YOUR JOURNEY STARTS HERE</p><h2>Let's find the<br/><em>right vehicle.</em></h2><a className="glass-button gold-button" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer">Start a conversation <span></span></a></div><div className="statement-keys" aria-hidden="true"><svg viewBox="0 0 440 360"><defs><linearGradient id="keySilver" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff8dc"/><stop offset=".45" stopColor="#738a91"/><stop offset=".75" stopColor="#e6d6ac"/><stop offset="1" stopColor="#52656d"/></linearGradient><linearGradient id="keyBody" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#315767"/><stop offset=".5" stopColor="#071923"/><stop offset="1" stopColor="#244d5b"/></linearGradient><linearGradient id="keyGold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0bd"/><stop offset=".5" stopColor="#c89a4e"/><stop offset="1" stopColor="#76542a"/></linearGradient></defs><ellipse cx="220" cy="325" rx="135" ry="15" fill="#000" opacity=".28"/><g transform="translate(65 10) rotate(-12 130 150)"><path d="M130 220v88q0 22 22 22t22-22v-88" fill="none" stroke="url(#keySilver)" strokeWidth="15" strokeLinecap="round"/><path d="M152 306v15m0-7h22" stroke="url(#keyGold)" strokeWidth="6" strokeLinecap="round"/><rect x="65" y="15" width="145" height="250" rx="70" fill="url(#keySilver)" stroke="#fff4d5" strokeWidth="3"/><rect x="75" y="25" width="125" height="230" rx="61" fill="url(#keyBody)" stroke="#dce8e8" strokeOpacity=".6" strokeWidth="2"/><path d="M90 65q50-42 95-5" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="8" strokeLinecap="round"/><circle cx="137" cy="86" r="27" fill="#0c202b" stroke="url(#keyGold)" strokeWidth="2"/><path d="M137 68l5 12 12 6-12 5-5 12-5-12-12-5 12-6z" fill="#f4d58e"/><g fill="#eaf0ed"><circle cx="109" cy="150" r="7"/><circle cx="165" cy="150" r="7"/></g><path d="M105 184h64m-51 17h38" stroke="#d5e0df" strokeWidth="4" strokeLinecap="round"/><circle cx="137" cy="232" r="12" fill="#152f3a" stroke="url(#keyGold)" strokeWidth="3"/></g><g transform="translate(292 95) rotate(24)"><circle cx="25" cy="25" r="23" fill="none" stroke="url(#keyGold)" strokeWidth="8"/><path d="M42 42l72 72m-25-24l14-14m-1 37l14-14" stroke="url(#keySilver)" strokeWidth="13" strokeLinecap="round"/></g></svg><span>YOUR NEXT CHAPTER</span></div></section>

      <section className="contact section-wrap" id="contact"><div className="section-kicker">03 / FIND US</div><div className="contact-grid"><div><h2>Let's talk<br/><em>cars.</em></h2><p className="muted">Have a question or looking for something specific? Our team is one message away.</p><a className="glass-button gold-button" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer"><WhatsAppIcon/> Chat on WhatsApp</a></div><div className="contact-details"><div><span>CALL US</span><a href="tel:+254717886884">+254 717 886 884</a></div><div><span>VISIT US</span><p>Ngong Road, next to Five Africa Mall,<br/>Nairobi, Kenya</p></div><div><span>WHATSAPP</span><a href={whatsapp(generalMessage)} target="_blank" rel="noreferrer">Send us an enquiry </a></div><a className="directions" href="https://www.google.com/maps/search/?api=1&query=Hani+Car+Deals+Ngong+Road+Nairobi" target="_blank" rel="noreferrer">GET DIRECTIONS </a></div></div></section>
      <footer className="footer"><a className="brand footer-brand" href="#home"><img className="brand-logo" src="/images/hani-logo.jpg" alt="Hani Car Deals" /><span>HANI <b>CAR DEALS</b><small>YOUR TRUSTED CAR PARTNER</small></span></a><p>© {new Date().getFullYear()} Hani Car Deals. All rights reserved.</p><div className="footer-extra-links"><a href="/the-open-road">THE OPEN ROAD JOURNAL</a><a href="#home">BACK TO TOP</a></div></footer>
      {selectedVehicle && (
        <div className="vehicle-modal-backdrop" role="presentation" onClick={() => setSelectedVehicle(null)}>
          <section className="vehicle-modal" role="dialog" aria-modal="true" aria-labelledby="vehicle-modal-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedVehicle(null)} aria-label="Close vehicle details">×</button>
            <div className="modal-image" style={{ backgroundImage: `url('${selectedVehicle.image}')` }} />
            <div className="modal-content">
              <p className="eyebrow">HANI CAR DEALS · VEHICLE DETAILS</p>
              <h2 id="vehicle-modal-title">{selectedVehicle.name}</h2>
              <div className="detail-list">
                <div><span>PRICE</span><strong>Contact us for a verified price</strong></div>
                <div><span>AVAILABILITY</span><strong>Confirm current availability with our team</strong></div>
                <div><span>SPECIFICATIONS</span><strong>Ask us for confirmed vehicle specifications</strong></div>
              </div>
              <p className="modal-note">We only publish prices and specifications after they have been confirmed by Hani Car Deals. Contact our team for the latest accurate information.</p>
              <div className="modal-actions">
                <a className="glass-button gold-button" href={whatsapp(selectedVehicle.message)} target="_blank" rel="noreferrer"><WhatsAppIcon/> Ask for verified details</a>
                <a className="glass-button outline-button" href="tel:+254717886884">Call Hani Car Deals</a>
              </div>
            </div>
          </section>
        </div>
      )}
      <a className="floating-whatsapp" href={whatsapp(generalMessage)} target="_blank" rel="noreferrer" aria-label="Chat with Hani Car Deals on WhatsApp"><WhatsAppIcon size={27}/></a>
    </main>
  );
}
