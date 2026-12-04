import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Award, CalendarCheck, Clock, HeartPulse, MapPin, Phone, ShieldCheck, Smile, Sparkles, Star, Stethoscope } from "lucide-react";
import { PH, inr } from "../models";
import { CountUp, Parallax, Reveal, SplitWords, reducedMotion, scrollToId } from "../trinity/kit";
import { Eyebrow, Faq, Img, RequestForm, Shell, tomorrowIso, Voices } from "../site";

const TREATMENTS = [
  { t: "Check-up & cleaning", d: "Full exam, scaling and polishing in one visit.", from: 799, mins: "40 min", icon: Sparkles, photo: PH.dentalChair },
  { t: "Root canal (RCT)", d: "Single-sitting RCT with rotary tools and less pain.", from: 4500, mins: "60–90 min", icon: HeartPulse, photo: PH.xray },
  { t: "Clear aligners", d: "Invisible braces with a 3D preview of your new smile.", from: 55000, mins: "6–12 months", icon: Smile, photo: PH.aligners },
  { t: "Dental implants", d: "Fixed teeth that look and feel natural.", from: 28000, mins: "2–3 visits", icon: ShieldCheck, photo: PH.implant },
  { t: "Teeth whitening", d: "Up to 6 shades brighter in a single session.", from: 6500, mins: "60 min", icon: Star, photo: PH.smile },
  { t: "Kids' dentistry", d: "Gentle care, fluoride and sealants for little smiles.", from: 599, mins: "30 min", icon: Award, photo: PH.dentistTalk },
];

const DOCTORS = [
  { name: "Dr. Kavya Reddy", role: "Orthodontist · BDS, MDS", note: "Aligners & braces", initials: "KR" },
  { name: "Dr. Arjun Mehta", role: "Endodontist · BDS, MDS", note: "Painless root canals", initials: "AM" },
  { name: "Dr. Sana Qureshi", role: "Implantologist · BDS, FICOI", note: "Implants & smile design", initials: "SQ" },
];

/** next free slot today (or tomorrow morning), so the hero always feels live */
function nextSlot() {
  const now = new Date();
  const h = now.getHours() + (now.getMinutes() > 20 ? 1 : 0);
  if (h < 10) return "Today, 10:30 am";
  if (h < 19) return `Today, ${((h + 1) % 12) || 12}:30 ${h + 1 >= 12 ? "pm" : "am"}`;
  return "Tomorrow, 10:30 am";
}

export default function Dental() {
  const slot = useMemo(nextSlot, []);
  return (
    <Shell
      slug="dental"
      brand={<span className="flex items-center gap-2.5"><span className="w-9 h-9 rounded-2xl bg-accent text-on-accent grid place-items-center"><Smile className="w-5 h-5" /></span><span className="font-display text-xl font-bold">SmileCraft <span className="text-accent">Dental</span></span></span>}
      nav={[["Treatments", "treatments"], ["Results", "results"], ["Doctors", "doctors"], ["Visit", "visit"]]}
      cta={["Book appointment", "book"]}
      credits={[PH.dentalChair, PH.dentistTalk, PH.waiting, PH.xray, PH.aligners, PH.smile, PH.implant]}
    >
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-soft blur-3xl opacity-80" aria-hidden />
        <div className="wrap relative grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center pt-12 sm:pt-20 pb-16">
          <div>
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full bg-soft text-accent px-3 py-1.5 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Open today · 10 am – 8 pm
            </motion.span>
            <h1 className="mt-6 font-display text-[46px] sm:text-[72px] leading-[1] font-bold tracking-tight">
              <SplitWords text="Healthy smiles, gentle care." accentFrom={2} />
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 text-lg text-muted max-w-lg">
              Family and cosmetic dentistry in Banjara Hills. Painless treatments, clear pricing and doctors who explain everything first.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId("book")} className="btn-accent h-12 px-6"><CalendarCheck className="w-4 h-4" /> Book appointment</button>
              <button onClick={() => scrollToId("treatments")} className="btn-line h-12 px-6">See treatments</button>
            </motion.div>
          </div>
          <div className="relative h-[420px] sm:h-[520px]">
            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 overflow-hidden" style={{ borderRadius: "46% 54% 42% 58% / 52% 40% 60% 48%" }}>
              <Parallax speed={0.08} className="h-full"><Img p={PH.dentalChair} w={1100} eager className="w-full h-full" alt="Bright treatment room" /></Parallax>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="absolute left-0 sm:-left-6 bottom-10 rounded-2xl bg-card shadow-xl border border-line p-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-soft text-accent grid place-items-center"><Clock className="w-5 h-5" /></span>
              <span><span className="block text-xs text-muted">Next free slot</span><b>{slot}</b></span>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: [0, -8, 0] }} transition={{ delay: 1.2, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }} className="absolute right-2 top-6 rounded-2xl bg-card shadow-xl border border-line px-4 py-3">
              <div className="flex gap-0.5 text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
              <div className="text-sm mt-1"><b>4.9</b> from 1,240 reviews</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* numbers */}
      <section className="border-y border-line bg-card">
        <div className="wrap py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[[12, "", "years of practice"], [18000, "+", "happy patients"], [4.9, "★", "Google rating"], [6, "", "specialist doctors"]].map(([n, s, l], i) => (
            <Reveal key={l as string} delay={i * 0.08}>
              <div className="font-display text-4xl sm:text-5xl font-bold text-accent"><CountUp to={n as number} suffix={s as string} decimals={n === 4.9 ? 1 : 0} /></div>
              <div className="text-sm text-muted mt-1">{l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <Treatments />
      <BeforeAfter />

      {/* doctors */}
      <section id="doctors" className="py-24 scroll-mt-20">
        <div className="wrap">
          <Reveal><Eyebrow>Our doctors</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Specialists you can talk to</h2></Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {DOCTORS.map((d, i) => (
              <Reveal key={d.name} kind={i === 1 ? "up" : i === 0 ? "left" : "right"} delay={i * 0.1}>
                <div className="group rounded-[28px] bg-card border border-line p-7 hover:-translate-y-1 hover:shadow-xl transition-all">
                  <div className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-accent to-teal-300 text-on-accent grid place-items-center font-display text-2xl font-bold group-hover:rotate-6 transition-transform" role="img" aria-label={`${d.name} (illustrated)`}>{d.initials}</div>
                  <div className="mt-5 font-display text-2xl font-bold">{d.name}</div>
                  <div className="text-sm text-accent font-semibold">{d.role}</div>
                  <div className="mt-2 text-muted flex items-center gap-2"><Stethoscope className="w-4 h-4" /> {d.note}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* tour */}
      <section className="py-10">
        <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px] sm:auto-rows-[200px]">
          {[PH.waiting, PH.dentistTalk, PH.xray, PH.aligners].map((p, i) => (
            <Reveal key={p.id} kind="scale" delay={i * 0.08} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <div className="h-full rounded-3xl overflow-hidden"><Parallax speed={0.1} className="h-full"><Img p={p} w={800} className="w-full h-full" alt="Inside the clinic" /></Parallax></div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* booking */}
      <section id="book" className="py-24 scroll-mt-20">
        <div className="wrap grid lg:grid-cols-2 gap-12 items-start">
          <Reveal kind="left">
            <Eyebrow>Appointments</Eyebrow>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Book a visit in a minute</h2>
            <p className="mt-4 text-lg text-muted">Pick a treatment and a time. Our front desk confirms on WhatsApp within 15 minutes during clinic hours.</p>
            <ul className="mt-8 space-y-4">
              {["First consultation ₹300, adjusted in treatment", "Digital X-rays and clear treatment plan", "EMI on treatments above ₹10,000"].map((x) => (
                <li key={x} className="flex gap-3 items-center"><span className="w-8 h-8 rounded-full bg-soft text-accent grid place-items-center"><ShieldCheck className="w-4 h-4" /></span>{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal kind="right">
            <RequestForm
              id="dental" storeKey="dental-appt" title="Request an appointment" submitLabel="Request appointment"
              fields={[
                { name: "name", label: "Your name", required: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true },
                { name: "treatment", label: "Treatment", type: "select", options: TREATMENTS.map((t) => t.t).concat("Not sure, need a check-up") },
                { name: "date", label: "Preferred date", type: "date", min: tomorrowIso(), required: true },
                { name: "time", label: "Preferred time", type: "select", options: ["Morning (10 am – 1 pm)", "Afternoon (2 – 5 pm)", "Evening (5 – 8 pm)"] },
              ]}
              done={(v, code) => <>Thank you, <b className="text-fg">{v.name}</b>. Request <b className="text-fg">{code}</b> for <b className="text-fg">{v.treatment}</b> on {v.date}. We will confirm on WhatsApp.</>}
            />
          </Reveal>
        </div>
      </section>

      <Voices eyebrow="What patients say" title="Calm visits, honest advice." items={[{"text": "I put off my root canal for a year. It was done in one sitting and honestly did not hurt.", "name": "Ravi K.", "role": "Root canal · sample review"}, {"text": "They showed me a 3D preview of my aligners before I paid anything. Six months later, it matches.", "name": "Sneha P.", "role": "Clear aligners · sample review"}, {"text": "My son actually asks when his next check-up is. That says everything.", "name": "Farah S.", "role": "Kids' dentistry · sample review"}]} />
      <section className="py-20 bg-card border-y border-line">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <Reveal><Eyebrow>Questions</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold">Before your visit</h2></Reveal>
          <Faq items={[
            { q: "Is root canal treatment painful?", a: "With modern anaesthesia and rotary tools most patients feel only mild pressure. Many root canals are finished in a single sitting." },
            { q: "How long do clear aligners take?", a: "Usually 6 to 12 months, depending on how much your teeth need to move. You see a 3D preview before starting." },
            { q: "Do you treat children?", a: "Yes. We have a gentle, kid-friendly room and offer fluoride, sealants and early orthodontic checks." },
          ]} />
        </div>
      </section>

      <section id="visit" className="py-24 scroll-mt-20">
        <div className="wrap grid md:grid-cols-2 gap-8 items-center">
          <Reveal kind="left">
            <Eyebrow>Visit us</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-bold">Road No. 12, Banjara Hills, Hyderabad</h2>
            <div className="mt-6 space-y-3 text-muted">
              <div className="flex gap-3"><Clock className="w-5 h-5 text-accent" /> Mon – Sat, 10 am – 8 pm · Sun, 10 am – 1 pm</div>
              <div className="flex gap-3"><Phone className="w-5 h-5 text-accent" /> +91 90000 00041 (sample)</div>
            </div>
            <a href="https://www.google.com/maps/search/Banjara+Hills+Hyderabad" target="_blank" rel="noreferrer" className="btn-accent h-12 px-6 mt-8"><MapPin className="w-4 h-4" /> Get directions</a>
          </Reveal>
          <Reveal kind="right"><div className="rounded-[32px] overflow-hidden h-72"><Img p={PH.waiting} w={900} className="w-full h-full" alt="Clinic reception" /></div></Reveal>
        </div>
      </section>
    </Shell>
  );
}

/** Treatments slide sideways while the section is pinned (desktop); swipe on phones. */
function Treatments() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);
  const still = reducedMotion();
  return (
    <section id="treatments" ref={ref} className="relative lg:h-[260vh] scroll-mt-16">
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
        <div className="wrap">
          <Reveal><Eyebrow>Treatments</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Everything your smile needs</h2></Reveal>
        </div>
        <motion.div style={{ x: still ? 0 : x }} className="mt-10 flex gap-5 px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4" data-lenis-prevent-touch>
          {TREATMENTS.map((t) => (
            <article key={t.t} className="snap-start shrink-0 w-[78vw] sm:w-[380px] rounded-[28px] bg-card border border-line overflow-hidden group">
              <div className="h-48 overflow-hidden"><Img p={t.photo} w={700} className="w-full h-full group-hover:scale-105 transition-transform duration-700" alt={t.t} /></div>
              <div className="p-6">
                <span className="w-11 h-11 rounded-2xl bg-soft text-accent grid place-items-center"><t.icon className="w-5 h-5" /></span>
                <h3 className="mt-4 font-display text-2xl font-bold">{t.t}</h3>
                <p className="mt-1 text-muted">{t.d}</p>
                <div className="mt-4 flex items-center justify-between text-sm"><span className="font-semibold text-accent">From {inr(t.from)}</span><span className="text-muted">{t.mins}</span></div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** Drag to compare: the same smile, before and after whitening (illustration). */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <section id="results" className="py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
        <Reveal kind="left">
          <Eyebrow>Results</Eyebrow>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">See the difference</h2>
          <p className="mt-4 text-lg text-muted">Drag the slider to compare a smile before and after one whitening session.</p>
          <p className="mt-2 text-xs text-muted">Illustration made from one photo; on your site we show your real, consented patient results.</p>
        </Reveal>
        <Reveal kind="scale">
          <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden select-none shadow-2xl">
            <Img p={PH.smile} w={1000} className="absolute inset-0 w-full h-full" alt="After whitening" />
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Img p={PH.smile} w={1000} className="absolute inset-0 w-full h-full" alt="Before whitening" />
              <div className="absolute inset-0" style={{ background: "rgba(150,120,40,0.22)", mixBlendMode: "multiply", filter: "none" }} />
              <div className="absolute inset-0 backdrop-saturate-50 backdrop-brightness-90" />
            </div>
            <div className="absolute top-0 bottom-0 w-1 bg-white shadow" style={{ left: `calc(${pos}% - 2px)` }}>
              <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-11 h-11 rounded-full bg-white text-accent grid place-items-center shadow-lg font-bold">⇆</span>
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-black/50 text-white text-xs px-3 py-1">Before</span>
            <span className="absolute right-4 top-4 rounded-full bg-accent text-on-accent text-xs px-3 py-1">After</span>
            <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare before and after" className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
