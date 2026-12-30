import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Open Road | Hani Car Deals",
  description: "A little inspiration for your next Kenyan road trip, practical car-care ideas and smarter vehicle-buying tips from Hani Car Deals.",
};

const journeys = [
  { number: "01", title: "The lakeside escape", place: "Nairobi · Naivasha", copy: "Trade the city rush for open skies, lakeside views and a slower weekend. Make room for a relaxed drive and a good playlist.", mood: "WEEKEND RESET" },
  { number: "02", title: "The highland route", place: "Nairobi · Nanyuki", copy: "A change of scenery, crisp air and beautiful mountain views. Plan a daylight journey and check the weather before setting off.", mood: "SCENIC DRIVE" },
  { number: "03", title: "The coastal calling", place: "Nairobi · Coast", copy: "When the calendar allows, let the road lead you towards warm breezes, ocean air and a few days away from routine.", mood: "LONG GETAWAY" },
];

const care = [
  ["Before you set off", "Check tyre pressure, lights, wipers, oil and coolant levels. Make sure your spare wheel and basic tools are ready."],
  ["Keep it smooth", "Avoid harsh acceleration and braking where possible. Listen for unusual sounds and never ignore a warning light."],
  ["Stay prepared", "Carry drinking water, a charged phone, a first-aid kit and emergency contacts. Take breaks when you feel tired."],
];

export default function OpenRoadPage() {
  return (
    <main className="open-road-page">
      <header className="road-topbar">
        <a href="/" className="road-brand"><img src="/images/hani-logo.jpg" alt="Hani Car Deals" /><span>HANI <b>CAR DEALS</b><small>THE OPEN ROAD</small></span></a>
        <a href="/" className="road-back">Back to Hani website</a>
      </header>

      <section className="road-hero">
        <div className="road-hero-glow" />
        <div className="road-hero-copy">
          <p className="road-kicker">A LITTLE MORE THAN THE DRIVE</p>
          <h1>Find your<br /><em>next horizon.</em></h1>
          <p className="road-lead">Stories, simple car-care wisdom and inspiration for the journeys waiting beyond your doorstep.</p>
          <a className="road-glass-button" href="#discover">Explore the journal <span>↓</span></a>
        </div>
        <div className="road-hero-stamp"><span>GO BEYOND</span><strong>THE<br />ORDINARY</strong><i>HANI · EST. FOR THE JOURNEY</i></div>
        <div className="road-hero-foot"><span>HANI CAR DEALS · NAIROBI</span><span>DRIVE WELL. LIVE FULLY.</span></div>
      </section>

      <section className="road-intro" id="discover">
        <div><p className="road-kicker">THE HANI JOURNAL</p><h2>Good journeys<br /><em>start with good choices.</em></h2></div>
        <p>Whether you are planning a weekend escape, looking after the car you already own or preparing to buy your next one, a little preparation makes every journey better.</p>
      </section>

      <section className="road-section">
        <div className="road-section-heading"><div><p className="road-kicker">01 / GET INSPIRED</p><h2>Somewhere worth <em>going.</em></h2></div><span>KENYA, YOUR WAY</span></div>
        <div className="journey-grid">{journeys.map((item) => <article className="journey-card" key={item.number}><div className="journey-art"><span>{item.number}</span><div className="journey-sun" /><div className="journey-horizon" /><b>{item.mood}</b></div><div className="journey-copy"><p>{item.place}</p><h3>{item.title}</h3><span>{item.copy}</span></div></article>)}</div>
        <p className="road-disclaimer">Travel inspiration only. Check current road conditions, weather, opening times and access requirements before travelling.</p>
      </section>

      <section className="road-care">
        <div className="road-care-heading"><p className="road-kicker">02 / LOOK AFTER YOUR DRIVE</p><h2>A little care goes<br /><em>a long way.</em></h2><p>Simple habits can help make everyday driving more confident and less stressful.</p></div>
        <div className="care-list">{care.map((item, index) => <article className="care-item" key={item[0]}><span>0{index + 1}</span><div><h3>{item[0]}</h3><p>{item[1]}</p></div><b>＋</b></article>)}</div>
      </section>

      <section className="road-buying">
        <div><p className="road-kicker">03 / BUY WITH CONFIDENCE</p><h2>Your next car.<br /><em>Your informed choice.</em></h2><p>Take your time, ask questions and verify the details before making a decision.</p></div>
        <div className="buying-points"><p><b>01</b> Confirm the vehicle's ownership and documentation.</p><p><b>02</b> Arrange an independent mechanical inspection.</p><p><b>03</b> Review the service history and vehicle condition.</p><p><b>04</b> Confirm the final price and all terms in writing.</p></div>
      </section>

      <section className="road-end"><img src="/images/hani-logo.jpg" alt="Hani Car Deals logo" /><p className="road-kicker">WHEN YOU ARE READY FOR YOUR NEXT CHAPTER</p><h2>Let's make it<br /><em>a good journey.</em></h2><p>Talk to the Hani Car Deals team about your next vehicle.</p><div><a className="road-glass-button" href="https://wa.me/254717886884?text=Hello%20Hani%20Car%20Deals%2C%20I%27d%20like%20to%20talk%20about%20my%20next%20vehicle.">Talk to Hani on WhatsApp</a><a className="road-text-link" href="/">Return to vehicle collection</a></div></section>
      <footer className="road-footer"><span>© {new Date().getFullYear()} HANI CAR DEALS</span><span>NGONG ROAD · NAIROBI, KENYA</span></footer>
    </main>
  );
}
