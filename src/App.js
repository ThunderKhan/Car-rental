import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { IconArrowRight, IconArrowLeft, IconArrowUpRight, IconCar, IconCheck, IconChevronDown, IconGasStation, IconMapPin, IconMenu2, IconRoute, IconShieldCheck, IconSteeringWheel, IconX } from "@tabler/icons-react";
import { cars, locations, defaultTrip, dateString, rentalDays, money, prettyDate } from "./demoData";
import hero from "./images/demo/road-hero.webp";
import "./demo.css";

const faq = [
  ["How does the reservation demo work?", "Choose your dates and locations, browse the sample fleet, then review a rental estimate. The last step creates a local demonstration confirmation. No real booking, payment, or email is sent."],
  ["Can I pick up and return at different locations?", "Yes. Select a different return location in the search form. The current demo has five sample cities; one-way fees and live availability are not connected."],
  ["How is the price calculated?", "Your displayed estimate is the sample daily rate multiplied by the number of rental days, rounded up for partial days. Real taxes, deposits, insurance, and optional extras would be confirmed by the rental provider."],
  ["Can I change the vehicle or dates?", "Absolutely. Return to the fleet or edit the trip from the reservation review. Your selected dates stay with you during your current session."]
];
const navItems = [["/", "Home"], ["/models", "Our fleet"], ["/about", "How it works"], ["/contact", "Help"]];
function Mark() {
  return <span className="brand"><svg viewBox="0 0 42 42" aria-hidden="true"><rect width="42" height="42" rx="12" fill="currentColor"/><path d="M9 29 18 13h7l-9 16ZM23 29l9-16h-6l-9 16Z" fill="#d5ed88"/><path d="M21 20h5" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg><span>urban<span className="brand-dot">.</span> wheels</span></span>;
}
function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <header className="site-header"><div className="wrap header-inner">
    <Link className="brand-link" to="/" aria-label="Urban Wheels rental home"><Mark /></Link>
    <nav aria-label="Main navigation" className={open ? "navlinks open" : "navlinks"}>{navItems.map(([to,label])=><NavLink key={to} end={to==="/"} to={to}>{label}</NavLink>)}</nav>
    <Link className="button header-cta" to="/models">Find a car <IconArrowUpRight size={17}/></Link>
    <button className="menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<IconX/>:<IconMenu2/>}</button>
  </div></header>;
}
function TripSearch({trip, setTrip, submit, compact=false}) {
  const [different,setDifferent] = useState(trip.pickup !== trip.dropoff);
  const [error,setError] = useState("");
  function update(key,value) { setError(""); setTrip(old=> ({...old,[key]:value,...(key==="pickup" && !different ? {dropoff:value}: {})})); }
  function search(e) {e.preventDefault(); if(!rentalDays(trip) || trip.start < dateString(new Date())) {setError("Choose a pickup date from today onward and a return after pickup."); return;} submit();}
  return <form className={`search-panel ${compact?"compact":""}`} onSubmit={search} aria-label="Search rental cars">
    <div className="search-title"><span><IconRoute size={19}/> Your next journey</span><label className="return-toggle"><input type="checkbox" checked={different} onChange={e=>{setDifferent(e.target.checked);if(!e.target.checked)setTrip(old=>({...old,dropoff:old.pickup}));}}/> Different return location</label></div>
    <div className={`search-grid ${different?"different":""}`}>
      <label className="field"><span>Pickup location</span><div className="input-shell"><IconMapPin size={20}/><select value={trip.pickup} onChange={e=>update("pickup",e.target.value)}>{locations.map(l=><option key={l}>{l}</option>)}</select><IconChevronDown className="chevron" size={15}/></div></label>
      {different&&<label className="field"><span>Return location</span><div className="input-shell"><IconMapPin size={20}/><select value={trip.dropoff} onChange={e=>update("dropoff",e.target.value)}>{locations.map(l=><option key={l}>{l}</option>)}</select><IconChevronDown className="chevron" size={15}/></div></label>}
      <label className="field"><span>Pickup date</span><div className="input-shell date"><input aria-label="Pickup date" type="date" required min={dateString(new Date())} value={trip.start} onChange={e=>update("start",e.target.value)}/><input aria-label="Pickup time" type="time" required value={trip.time} onChange={e=>update("time",e.target.value)}/></div></label>
      <label className="field"><span>Return date</span><div className="input-shell date"><input aria-label="Return date" type="date" required min={trip.start} value={trip.end} onChange={e=>update("end",e.target.value)}/><input aria-label="Return time" type="time" required value={trip.returnTime} onChange={e=>update("returnTime",e.target.value)}/></div></label>
      <button className="button search-button" type="submit">Find available cars <IconArrowRight size={19}/></button>
    </div>
    {error&&<p role="alert" className="error">{error}</p>}
  </form>;
}
function FleetCard({car, choose, days}) {
  return <article className="car-card"><div className="car-image"><span className="car-category">{car.category}</span><img src={car.picture} alt={car.name} loading="lazy"/></div>
    <div className="car-info"><p className="car-topline">MODEL YEAR {car.year}</p><h3>{car.name}</h3><div className="specs"><span><IconSteeringWheel size={17}/>{car.transmission}</span><span><IconGasStation size={17}/>{car.fuel}</span><span><IconCar size={17}/>{car.doors} doors</span></div>
    <div className="card-bottom"><div><strong>{money(car.price)}</strong><small> / day</small>{days>0&&<p>{money(car.price*days)} estimated for {days} day{days!==1?"s":""}</p>}</div><button className="button outline" onClick={()=>choose(car)}>Select <IconArrowUpRight size={16}/></button></div></div></article>;
}
function Process() {
  return <section className="wrap process" id="how"><div className="section-head"><div><p className="eyebrow">THE EASY WAY TO GO</p><h2>Three steps.<br/>More open road.</h2></div><p>From city breaks to longer journeys, the rental experience should be simple.</p></div>
    <div className="steps-grid">{[[IconMapPin,"01","Choose your trip","Pick your locations, travel dates and times."],[IconCar,"02","Find your perfect car","Compare vehicle classes, specifications and daily estimates."],[IconShieldCheck,"03","Review and reserve","Check your trip summary and complete the demo reservation."]].map(([Icon,n,title,desc])=><article className="step" key={n}><div className="step-icon"><Icon size={37} stroke={1.5}/></div><span className="step-number">{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
  </section>;
}
function FAQ() {return <section className="wrap faq"><div><p className="eyebrow">A LITTLE HELP</p><h2>Good to know.</h2><p>Everything you need before you hit the road.</p></div><div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}<IconChevronDown size={20}/></summary><p>{a}</p></details>)}</div></section>;}
function Home({trip,setTrip,choose}) {
  const navigate = useNavigate();
  return <main id="main">
    <section className="hero"><img src={hero} className="hero-image" alt=""/><div className="hero-wash"/><div className="wrap hero-content"><p className="hero-kicker"><span/> THE ROAD IS YOURS</p><h1>Go further.<br/>Go your way<span>.</span></h1><p>A smarter way to rent a car. Find your ride, choose your dates, and make the next journey your own.</p><Link to="/models" className="hero-link">Explore the fleet <IconArrowUpRight size={19}/></Link></div><span className="hero-index">01 / THE OPEN ROAD</span></section>
    <div className="wrap search-wrap"><TripSearch trip={trip} setTrip={setTrip} submit={()=>navigate("/models")}/></div>
    <section className="wrap fleet-preview"><div className="section-head"><div><p className="eyebrow">MEET THE FLEET</p><h2>Whatever moves you.</h2></div><Link className="text-link" to="/models">View all six cars <IconArrowRight size={19}/></Link></div><div className="car-grid">{[cars[2],cars[1],cars[4]].map(car=><FleetCard key={car.id} car={car} choose={choose}/>)}</div></section>
    <Process/><FAQ/>
  </main>;
}
function Fleet({trip,setTrip,choose}) {
  const [category,setCategory]=useState("All cars"),[sort,setSort]=useState("recommended");
  let filtered=cars.filter(c=>category==="All cars"||c.category===category);
  if(sort==="low")filtered.sort((a,b)=>a.price-b.price);
  if(sort==="high")filtered.sort((a,b)=>b.price-a.price);
  const days=rentalDays(trip), valid=days>0 && trip.start>=dateString(new Date());
  return <main id="main" className="inner-page"><div className="wrap">
    <p className="eyebrow">THE FLEET / 06 VEHICLES</p><h1>Find your next ride<span>.</span></h1><p className="lede">Compare our sample fleet by vehicle type and daily rate. Live availability is not connected in this demo.</p>
    <TripSearch compact trip={trip} setTrip={setTrip} submit={()=>document.getElementById("fleet-results")?.focus()}/>
    <div className="filters"><div className="filter-tabs" aria-label="Vehicle category">{["All cars","Compact","Sedan","SUV"].map(c=><button key={c} className={c===category?"active":""} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="sort">Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
    <p id="fleet-results" tabIndex={-1} className="result-count" aria-live="polite">{filtered.length} {filtered.length===1?"vehicle":"vehicles"} · {valid?`${days} rental day${days===1?"":"s"}`:"Choose valid rental dates"}</p>
    <div className="car-grid">{filtered.map(car=><FleetCard key={car.id} car={car} choose={choose} days={valid?days:0}/>)}</div>
  </div></main>;
}
function Booking({car,trip,setTrip,clear}) {
  const navigate=useNavigate(),[step,setStep]=useState(1),[name,setName]=useState(""),[confirmed,setConfirmed]=useState(null);
  const heading=useRef(null), days=rentalDays(trip), valid=days>0 && trip.start>=dateString(new Date());
  useEffect(()=>{heading.current?.focus()},[step]);
  if(!car)return <main className="inner-page wrap"><h1>Choose your car first.</h1><Link className="button" to="/models">Explore the fleet <IconArrowRight/></Link></main>;
  function finish(e){e.preventDefault(); if(!valid)return; setConfirmed({car:car.name,trip:{...trip},total:car.price*days});setStep(3);}
  return <main id="main" className="inner-page booking-page"><div className="wrap"><Link className="text-link back" to="/models"><IconArrowLeft size={18}/> Back to the fleet</Link>
  <div className="booking-progress" aria-label="Reservation progress">{["Review trip","Driver details","Confirmation"].map((s,i)=><span key={s} className={i+1===step?"current":i+1<step?"done":""} aria-current={i+1===step?"step":undefined}><b>{i+1<step?<IconCheck size={16}/>:i+1}</b>{s}</span>)}</div>
  {step===3&&confirmed?<div className="confirmation"><div className="success-icon"><IconCheck size={38}/></div><p className="eyebrow">DEMO CONFIRMATION</p><h1 ref={heading} tabIndex={-1}>You're ready to roll<span>.</span></h1><p>{confirmed.car} · {prettyDate(confirmed.trip.start)} to {prettyDate(confirmed.trip.end)} · {money(confirmed.total)} estimate</p><p className="notice">This is a sample reservation. No booking, payment, or email was sent.</p><button className="button" onClick={()=>{clear();navigate("/")}}>Back to home <IconArrowRight/></button></div>:<><p className="eyebrow">YOUR RESERVATION</p><h1 tabIndex={-1} ref={heading}>{step===1?"Make it yours.":"Who's driving?"}</h1><div className="booking-columns"><section className="booking-form">
  {step===1?<><h2>Review your journey</h2><TripSearch compact trip={trip} setTrip={setTrip} submit={()=>{}}/><p className="notice">Sample rates only. No live availability or payment is connected.</p><button className="button" disabled={!valid} onClick={()=>setStep(2)}>Continue <IconArrowRight/></button></>:<form onSubmit={finish}><h2>Driver details</h2><p>Use a fictional name for the demonstration. We do not send or store a driver's details.</p><label className="field"><span>Driver name</span><input className="plain-input" value={name} onChange={e=>setName(e.target.value)} placeholder="Demo Driver" autoComplete="off" required maxLength={80}/></label><button type="button" className="text-link back" onClick={()=>setStep(1)}><IconArrowLeft size={17}/> Edit trip</button><button type="submit" className="button" disabled={!name.trim()||!valid}>Confirm demo reservation <IconArrowRight/></button></form>}
  </section><aside className="booking-summary"><img src={car.picture} alt={car.name}/><div className="summary-content"><p className="eyebrow">{car.category} · {car.transmission}</p><h2>{car.name}</h2><dl><div><dt>Pickup</dt><dd>{trip.pickup}<br/>{prettyDate(trip.start)} · {trip.time}</dd></div><div><dt>Return</dt><dd>{trip.dropoff}<br/>{prettyDate(trip.end)} · {trip.returnTime}</dd></div><div><dt>Daily rate</dt><dd>{money(car.price)}</dd></div><div><dt>Rental period</dt><dd>{valid?days+" days":"Invalid dates"}</dd></div><div className="summary-total"><dt>Estimated total</dt><dd>{valid?money(car.price*days):"—"}</dd></div></dl><small>Taxes, insurance and fees are not included in the demo estimate.</small></div></aside></div></>}
  </div></main>;
}
function About() {return <main className="inner-page" id="main"><div className="wrap"><p className="eyebrow">ABOUT URBAN WHEELS</p><h1>Less friction.<br/>More freedom<span>.</span></h1><p className="lede">A concept for a modern car-rental experience, designed around choosing and booking a vehicle at your own pace.</p></div><Process/><FAQ/></main>;}
function Help(){return <main id="main" className="inner-page"><div className="wrap"><p className="eyebrow">HERE TO HELP</p><h1>Let's get you moving<span>.</span></h1><p className="lede">Explore our sample pickup locations and common reservation questions. Real contact details can be configured for the rental business before launch.</p><div className="location-grid">{locations.map(l=><article key={l}><IconMapPin size={24}/><strong>{l}</strong><span>Sample rental location</span></article>)}</div></div><FAQ/></main>;}
function Footer(){return <footer><div className="wrap footer-main"><div><Link to="/" aria-label="Urban Wheels home"><Mark/></Link><p>Make the journey yours.</p></div><div><p className="footer-label">EXPLORE</p>{navItems.slice(1).map(([to,label])=><Link key={to} to={to}>{label}</Link>)}</div><div><p className="footer-label">RENTAL DEMO</p><p>Sample vehicles and rates.<br/>No live reservations or payments.</p></div></div><div className="wrap footer-bottom"><span>Urban Wheels · Client demonstration</span><span>Designed for the journey.</span></div></footer>;}
function App() {
  const [trip,setTrip]=useState(defaultTrip),[car,setCar]=useState(null);
  const navigate=useNavigate(),location=useLocation();
  useEffect(()=>{window.scrollTo(0,0)},[location.pathname]);
  const choose=(next)=>{setCar(next);navigate("/reserve");};
  return <><a href="#main" className="skip-link">Skip to content</a><Header/><Routes>
    <Route path="/" element={<Home trip={trip} setTrip={setTrip} choose={choose}/>}/>
    <Route path="/models" element={<Fleet trip={trip} setTrip={setTrip} choose={choose}/>}/>
    <Route path="/reserve" element={<Booking car={car} trip={trip} setTrip={setTrip} clear={()=>setCar(null)}/>}/>
    <Route path="/about" element={<About/>}/><Route path="/team" element={<About/>}/><Route path="/testimonials" element={<Help/>}/><Route path="/contact" element={<Help/>}/><Route path="*" element={<main id="main" className="wrap inner-page"><h1>Road not found.</h1><Link className="button" to="/">Go home</Link></main>}/>
  </Routes><Footer/></>;
}
export default App;
