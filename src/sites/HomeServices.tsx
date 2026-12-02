import { useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { AirVent, Bug, Check, Clock, Droplets, Hammer, MapPin, Paintbrush, ShieldCheck, Sparkles, Star, Truck, Zap } from "lucide-react";
import { PH, inr } from "../models";
import { Reveal, SplitWords, reducedMotion, scrollToId } from "../trinity/kit";
import { Eyebrow, Faq, Img, Shell, okPhone, ref as makeRef, useStored } from "../site";

const SERVICES = [
  { id: "clean", t: "Deep home cleaning", short: "Cleaning", from: 2499, time: "4–6 hrs", icon: Sparkles, color: "#2563EB" },
  { id: "ac", t: "AC service & repair", short: "AC repair", from: 549, time: "45 min", icon: AirVent, color: "#0891B2" },
  { id: "plumb", t: "Plumbing", short: "Plumbing", from: 199, time: "30 min", icon: Droplets, color: "#4F46E5" },
  { id: "elec", t: "Electrician", short: "Electrician", from: 199, time: "30 min", icon: Zap, color: "#D97706" },
  { id: "pest", t: "Pest control", short: "Pest control", from: 1099, time: "1–2 hrs", icon: Bug, color: "#16A34A" },
  { id: "paint", t: "Painting", short: "Painting", from: 12, time: "per sq ft", icon: Paintbrush, color: "#DB2777" },
  { id: "carp", t: "Carpentry", short: "Carpentry", from: 249, time: "45 min", icon: Hammer, color: "#92400E" },
  { id: "move", t: "Packers & movers", short: "Movers", from: 3999, time: "Same day", icon: Truck, color: "#7C3AED" },
];
const SLOTS = ["8 – 10 am", "10 am – 12 pm", "12 – 2 pm", "2 – 4 pm", "4 – 6 pm", "6 – 8 pm"];
const AREAS = ["Kondapur", "Gachibowli", "Madhapur", "Kukatpally", "Miyapur", "Manikonda", "Banjara Hills", "Jubilee Hills", "Ameerpet", "Begumpet", "Secunderabad", "Uppal"];
const REVIEWS = [
  ["Priya, Kondapur", "AC technician came on time and explained the problem clearly."],
  ["Rahul, Gachibowli", "Deep cleaning was spotless. The kitchen looks new."],
  ["Fatima, Tolichowki", "Plumber fixed the leak in 20 minutes. Fair price."],
  ["Suresh, Kukatpally", "Booked at 9 am, electrician came by 11. Super fast."],
  ["Ananya, Madhapur", "Pest control team was careful around my kids and pets."],
];

export default function HomeServices() {
  const [pick, setPick] = useState(SERVICES[0].id);
  return (
    <Shell
      slug="home-services"
      brand={<span className="flex items-center gap-2"><span className="w-9 h-9 rounded-full bg-accent text-on-accent grid place-items-center"><Zap className="w-5 h-5" /></span><span className="font-display text-xl font-bold">FixIt<span className="text-accent">.</span></span></span>}
      nav={[["Services", "services"], ["How it works", "how"], ["Areas", "areas"], ["Book", "book"]]}
      cta={["Book now", "book"]}
      credits={[PH.vacuum, PH.floor, PH.plumber, PH.ac, PH.heater, PH.gloves]}
    >
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_20%,rgba(37,99,235,0.14),transparent_70%)]" aria-hidden />
        <div className="wrap relative grid lg:grid-cols-[1fr_1fr] gap-10 items-center pt-12 sm:pt-20 pb-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-card border border-line px-3 py-1.5 text-sm font-semibold shadow-sm"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 4.8 · 52,000+ homes served</span>
            <h1 className="mt-6 font-display text-[44px] sm:text-[68px] leading-[1.02] font-bold tracking-tight"><SplitWords text="Home repairs, done today." accentFrom={2} /></h1>
            <p className="mt-5 text-lg text-muted max-w-lg">Verified professionals for cleaning, AC, plumbing, electrical and more. Fixed prices, on-time arrival, 30-day guarantee.</p>
            <div className="mt-8 rounded-2xl bg-card border border-line p-2 flex flex-wrap gap-2 shadow-lg max-w-xl">
              {SERVICES.slice(0, 5).map((s) => (
                <button key={s.id} onClick={() => { setPick(s.id); scrollToId("book"); }} className="h-10 px-3 rounded-xl bg-soft hover:bg-accent hover:text-on-accent transition-colors text-sm font-semibold inline-flex items-center gap-1.5"><s.icon className="w-4 h-4" /> {s.short}</button>
              ))}
            </div>
          </div>
          <div className="relative h-[380px] sm:h-[480px]">
            <motion.div initial={{ opacity: 0, rotate: -4, y: 30 }} animate={{ opacity: 1, rotate: -4, y: 0 }} transition={{ duration: 0.9 }} className="absolute left-0 top-6 w-[62%] h-[70%] rounded-[28px] overflow-hidden shadow-2xl"><Img p={PH.vacuum} w={800} eager className="w-full h-full" alt="Cleaning a living room" /></motion.div>
            <motion.div initial={{ opacity: 0, rotate: 5, y: 40 }} animate={{ opacity: 1, rotate: 5, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }} className="absolute right-0 bottom-0 w-[55%] h-[62%] rounded-[28px] overflow-hidden shadow-2xl border-4 border-bg"><Img p={PH.plumber} w={700} eager className="w-full h-full" alt="Plumber at work" /></motion.div>
            {SERVICES.slice(1, 5).map((s, i) => (
              <motion.span key={s.id} className="absolute w-12 h-12 rounded-2xl grid place-items-center text-white shadow-xl" style={{ background: s.color, left: ["58%", "8%", "86%", "40%"][i], top: ["2%", "78%", "38%", "88%"][i] }}
                initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, y: reducedMotion() ? 0 : [0, -10, 0] }} transition={{ delay: 0.6 + i * 0.12, y: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" } }}>
                <s.icon className="w-6 h-6" />
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* services */}
      <section id="services" className="py-20 scroll-mt-20">
        <div className="wrap">
          <Reveal><Eyebrow>Services</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">What do you need fixed?</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={(i % 4) * 0.06} kind="scale">
                <button onClick={() => { setPick(s.id); scrollToId("book"); }} className="group w-full text-left rounded-[24px] bg-card border border-line p-5 hover:-translate-y-1 hover:shadow-xl transition-all">
                  <span className="w-12 h-12 rounded-2xl grid place-items-center text-white group-hover:scale-110 group-hover:rotate-6 transition-transform" style={{ background: s.color }}><s.icon className="w-6 h-6" /></span>
                  <div className="mt-4 font-semibold leading-snug">{s.t}</div>
                  <div className="mt-1 text-sm text-muted flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {s.time}</div>
                  <div className="mt-3 font-bold text-accent">from {inr(s.from)}{s.id === "paint" ? "/sq ft" : ""}</div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      {/* reviews marquee */}
      <section className="py-16 overflow-hidden">
        <div className="flex w-max gap-4 animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[...REVIEWS, ...REVIEWS].map(([n, t], i) => (
            <figure key={i} className="w-[320px] shrink-0 rounded-3xl bg-card border border-line p-5">
              <div className="flex gap-0.5 text-amber-400">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="w-4 h-4 fill-current" />)}</div>
              <blockquote className="mt-2">“{t}”</blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-muted">{n}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="areas" className="py-20 bg-card border-y border-line scroll-mt-20">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
          <Reveal kind="left"><Eyebrow>Where we work</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold">Across Hyderabad</h2><p className="mt-3 text-muted">Technicians are near you, so they arrive within 90 minutes for most jobs.</p></Reveal>
          <div className="flex flex-wrap gap-2">
            {AREAS.map((a, i) => (
              <motion.span key={a} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="rounded-full bg-soft px-4 py-2 text-sm font-semibold inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-accent" /> {a}</motion.span>
            ))}
          </div>
        </div>
      </section>

      <Booking pick={pick} setPick={setPick} />

      <section className="py-20">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <Reveal><Eyebrow>Questions</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold">Before you book</h2></Reveal>
          <Faq items={[
            { q: "Are the professionals verified?", a: "Yes. Every technician is ID-verified, background-checked and trained before their first job." },
            { q: "What if the problem comes back?", a: "Every job has a 30-day guarantee. We send someone again at no cost." },
            { q: "How do I pay?", a: "After the job, by UPI, card or cash. You only pay the price shown, plus parts if needed, which we confirm first." },
          ]} />
        </div>
      </section>
    </Shell>
  );
}

/** The phone on the left shows each step as its text scrolls past. */
function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(3, Math.max(0, Math.floor(v * 4)))));
  const steps = [
    { t: "Pick a service", d: "Choose what you need and see the fixed price upfront." },
    { t: "Choose a slot", d: "Today, tomorrow or any day this week, at a time that suits you." },
    { t: "Pro arrives", d: "A verified pro arrives on time. Track them live on WhatsApp." },
    { t: "Pay after the job", d: "Happy with the work? Pay by UPI or cash. 30-day guarantee." },
  ];
  const screens = [
    <div key="0" className="grid grid-cols-2 gap-2">{SERVICES.slice(0, 6).map((s) => <div key={s.id} className="rounded-xl p-2 text-[10px] font-semibold text-white" style={{ background: s.color }}><s.icon className="w-4 h-4 mb-1" />{s.short}</div>)}</div>,
    <div key="1" className="grid grid-cols-2 gap-2">{SLOTS.map((s, i) => <div key={s} className={"rounded-xl p-2 text-[11px] font-semibold text-center border " + (i === 3 ? "bg-accent text-white border-transparent" : "border-line")}>{s}</div>)}</div>,
    <div key="2" className="space-y-2"><div className="rounded-xl bg-soft p-3 text-xs"><b>Ravi K.</b> is on the way<br /><span className="text-muted">Arriving in 12 min</span></div><div className="h-24 rounded-xl bg-[#E5EDFF] relative overflow-hidden"><motion.span className="absolute w-3 h-3 rounded-full bg-accent" animate={{ left: ["10%", "75%"], top: ["70%", "30%"] }} transition={{ duration: 3, repeat: Infinity }} /></div></div>,
    <div key="3" className="text-center pt-4"><span className="mx-auto w-14 h-14 rounded-full bg-green-500 text-white grid place-items-center"><Check className="w-7 h-7" /></span><div className="mt-3 font-bold">Paid ₹549</div><div className="text-xs text-muted">Rate your pro</div><div className="mt-2 flex justify-center gap-1 text-amber-400">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="w-4 h-4 fill-current" />)}</div></div>,
  ];
  return (
    <section id="how" className="py-24 bg-soft scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>How it works</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Fixed in four steps</h2></Reveal>
        <div ref={ref} className="mt-12 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div className="hidden lg:block">
            <div className="sticky top-28 mx-auto w-[260px] h-[520px] rounded-[42px] bg-[#0F1B3D] p-3 shadow-2xl">
              <div className="h-full rounded-[32px] bg-card p-4 overflow-hidden">
                <div className="text-xs text-muted">FixIt</div>
                <div className="font-display font-bold text-lg mb-4">{steps[step].t}</div>
                <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>{screens[step]}</motion.div></AnimatePresence>
              </div>
            </div>
          </div>
          <ol className="space-y-6 lg:space-y-[28vh] lg:py-[10vh]">
            {steps.map((s, i) => (
              <li key={s.t} className={"rounded-[28px] p-7 border transition-all duration-500 " + (step === i ? "bg-card border-accent shadow-xl" : "bg-card border-line lg:opacity-50")}>
                <div className="text-accent font-display text-5xl font-bold">0{i + 1}</div>
                <div className="mt-2 font-display text-2xl font-bold">{s.t}</div>
                <p className="mt-1 text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Booking({ pick, setPick }: { pick: string; setPick: (s: string) => void }) {
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; }), []);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState("");
  const [f, setF] = useState({ name: "", phone: "", address: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useStored<null | { code: string; svc: string; when: string; name: string }>("fixit-booking", null);
  const svc = SERVICES.find((s) => s.id === pick)!;
  const hour = new Date().getHours();
  const past = (s: string) => day === 0 && parseInt(s) + (s.includes("pm") && !s.startsWith("12") ? 12 : 0) <= hour + 1;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!slot) return setErr("Please choose a time slot.");
    if (f.name.trim().length < 2) return setErr("Please enter your name.");
    if (!okPhone(f.phone)) return setErr("Please enter a 10-digit mobile number.");
    if (f.address.trim().length < 8) return setErr("Please enter your full address.");
    setErr("");
    setDone({ code: makeRef("FIX"), svc: svc.t, when: `${days[day].toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}, ${slot}`, name: f.name.trim() });
  };
  return (
    <section id="book" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Book</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Book in under a minute</h2></Reveal>
        {done ? (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mt-10 max-w-xl rounded-[28px] bg-card border border-line p-8" role="status">
            <span className="w-14 h-14 rounded-full bg-green-500 text-white grid place-items-center"><Check className="w-7 h-7" /></span>
            <div className="mt-4 font-display text-3xl font-bold">Booked, {done.name}!</div>
            <p className="mt-2 text-muted"><b className="text-fg">{done.svc}</b> on <b className="text-fg">{done.when}</b>. Booking ID <b className="text-fg">{done.code}</b>. Your pro's details arrive on WhatsApp.</p>
            <p className="mt-3 text-xs text-muted">Prototype: saved only in this browser, nothing is sent.</p>
            <button onClick={() => { setDone(null); setSlot(""); }} className="btn-line mt-5">Book another service</button>
          </motion.div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-6 items-start">
            <div className="min-w-0 rounded-[28px] bg-card border border-line p-6 sm:p-8 space-y-7">
              <div>
                <div className="font-semibold mb-3">1. Service</div>
                <div className="flex flex-wrap gap-2">{SERVICES.map((s) => <button type="button" key={s.id} onClick={() => setPick(s.id)} aria-pressed={pick === s.id} className={"h-10 px-3 rounded-xl border text-sm font-semibold inline-flex items-center gap-1.5 transition-colors " + (pick === s.id ? "bg-accent text-on-accent border-transparent" : "border-line hover:bg-soft")}><s.icon className="w-4 h-4" />{s.t}</button>)}</div>
              </div>
              <div>
                <div className="font-semibold mb-3">2. Day</div>
                <div className="flex gap-2 overflow-x-auto pb-1" data-lenis-prevent>
                  {days.map((d, i) => <button type="button" key={i} onClick={() => { setDay(i); setSlot(""); }} aria-pressed={day === i} className={"shrink-0 w-16 py-2 rounded-2xl border text-center " + (day === i ? "bg-accent text-on-accent border-transparent" : "border-line hover:bg-soft")}><div className="text-[11px] opacity-80">{i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" })}</div><div className="text-lg font-bold">{d.getDate()}</div></button>)}
                </div>
              </div>
              <div>
                <div className="font-semibold mb-3">3. Time</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{SLOTS.map((s) => <button type="button" key={s} disabled={past(s)} onClick={() => setSlot(s)} aria-pressed={slot === s} className={"h-11 rounded-xl border text-sm font-semibold transition-colors " + (slot === s ? "bg-accent text-on-accent border-transparent" : past(s) ? "border-line opacity-35 line-through" : "border-line hover:bg-soft")}>{s}</button>)}</div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <input aria-label="Your name" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className="field" />
                <input aria-label="Mobile number" placeholder="Mobile number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className="field" />
                <input aria-label="Address" placeholder="Flat, street, area" value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} className="field sm:col-span-2" />
              </div>
            </div>
            <div className="lg:sticky lg:top-28 rounded-[28px] bg-[#0F1B3D] text-white p-7">
              <span className="w-12 h-12 rounded-2xl grid place-items-center" style={{ background: svc.color }}><svc.icon className="w-6 h-6" /></span>
              <div className="mt-4 font-display text-2xl font-bold">{svc.t}</div>
              <div className="mt-1 text-white/60 text-sm">{svc.time}</div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-white/60">Starts from</span><b>{inr(svc.from)}{svc.id === "paint" ? "/sq ft" : ""}</b></div>
                <div className="flex justify-between"><span className="text-white/60">When</span><b>{slot ? `${day === 0 ? "Today" : days[day].toLocaleDateString("en-IN", { day: "numeric", month: "short" })}, ${slot}` : "Choose a slot"}</b></div>
                <div className="flex justify-between"><span className="text-white/60">Guarantee</span><b className="inline-flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-green-400" /> 30 days</b></div>
              </div>
              {err && <p className="mt-4 text-sm text-red-300" role="alert">{err}</p>}
              <button className="btn w-full h-12 mt-6 bg-white text-[#0F1B3D] hover:bg-white/90">Confirm booking</button>
              <p className="mt-3 text-xs text-white/50">Pay after the job. Prototype: nothing is sent.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
