import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Calculator, ClipboardCheck, Compass, Hammer, HardHat, Home, KeyRound, Ruler, ShieldCheck } from "lucide-react";
import { PH, inr } from "../models";
import { CountUp, Reveal, reducedMotion, scrollToId } from "../trinity/kit";
import { Eyebrow, Faq, Img, RequestForm, Shell, Voices } from "../site";

const PROJECTS = [
  { name: "Lakeview Residency", where: "Gachibowli", type: "48 apartments · G+8", done: 72, photo: PH.towers },
  { name: "Green Acres Villas", where: "Shamshabad", type: "22 independent villas", done: 45, photo: PH.villa },
  { name: "Sai Krupa Homes", where: "Kompally", type: "Custom G+2 home", done: 90, photo: PH.house },
];
const PACKAGES = [
  { id: "basic", label: "Basic", rate: 1750, note: "Good quality, standard finishes" },
  { id: "standard", label: "Standard", rate: 2150, note: "Branded fittings, vitrified tiles" },
  { id: "premium", label: "Premium", rate: 2650, note: "Premium materials, false ceiling, modular kitchen" },
];
const STEPS = [
  { t: "Site visit & soil test", d: "We check the plot, soil and local rules before anything is drawn.", icon: Compass },
  { t: "Design & approvals", d: "Floor plans, 3D elevation and GHMC / HMDA approvals.", icon: Ruler },
  { t: "Foundation", d: "Footings and plinth to the engineer's design, with photos at every stage.", icon: Hammer },
  { t: "Structure", d: "Columns, beams and slabs with tested concrete.", icon: HardHat },
  { t: "Finishing", d: "Plastering, flooring, electrical, plumbing and painting.", icon: ClipboardCheck },
  { t: "Handover", d: "Final inspection with you, keys and a 10-year structural warranty.", icon: KeyRound },
];

export default function Builder() {
  return (
    <Shell
      slug="builder"
      brand={<span className="flex items-center gap-2.5"><span className="w-9 h-9 bg-accent text-on-accent grid place-items-center font-black" style={{ clipPath: "polygon(0 0,100% 0,100% 70%,70% 100%,0 100%)" }}>B</span><span className="font-display text-xl font-bold uppercase tracking-tight">BuildRight</span></span>}
      nav={[["Projects", "projects"], ["Estimate", "estimate"], ["Process", "process"], ["Contact", "contact"]]}
      cta={["Get a quote", "contact"]}
      credits={[PH.scaffold, PH.towers, PH.workers, PH.architect, PH.house, PH.villa, PH.dusk, PH.sunset]}
    >
      <Hero />

      <section className="border-y border-line">
        <div className="wrap py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[[18, "", "years building"], [260, "+", "homes delivered"], [3.4, "M", "sq ft constructed"], [10, " yr", "structural warranty"]].map(([n, s, l], i) => (
            <Reveal key={l as string} delay={i * 0.08}>
              <div className="font-display text-5xl font-bold text-accent"><CountUp to={n as number} suffix={s as string} decimals={n === 3.4 ? 1 : 0} /></div>
              <div className="text-sm uppercase tracking-[0.16em] text-muted mt-2">{l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ongoing projects with progress */}
      <section id="projects" className="py-24 scroll-mt-20">
        <div className="wrap">
          <Reveal><Eyebrow>Ongoing projects</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight">Built in the open</h2></Reveal>
          <div className="mt-12 grid lg:grid-cols-3 gap-6">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1} kind="up">
                <article className="group bg-card border border-line overflow-hidden">
                  <div className="h-60 overflow-hidden relative">
                    <Img p={p.photo} w={800} className="w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt={p.name} />
                    <span className="absolute top-4 left-4 bg-accent text-on-accent text-xs font-bold uppercase px-3 py-1">{p.where}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                    <div className="text-sm text-muted">{p.type}</div>
                    <div className="mt-5 flex justify-between text-sm"><span className="text-muted">Progress</span><b className="text-accent">{p.done}%</b></div>
                    <div className="mt-2 h-2 bg-soft overflow-hidden">
                      <motion.div className="h-full bg-accent" initial={{ width: 0 }} whileInView={{ width: `${p.done}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Estimator />
      <Timeline />
      <Gallery />

      <Voices eyebrow="Homeowners say" title="Built on time, and we could see it happen." items={[{"text": "We got weekly site photos while we lived abroad. The house was handed over a week early.", "name": "Prakash & Latha", "role": "Villa, Vijayawada · sample review"}, {"text": "The fixed price really was fixed. No surprise bills at the end.", "name": "Imran H.", "role": "G+2 home, Guntur · sample review"}, {"text": "They helped us pick materials that looked premium without blowing the budget.", "name": "Divya S.", "role": "Renovation · sample review"}]} />
      <section className="py-24">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <Reveal><Eyebrow>Questions</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold uppercase">Straight answers</h2></Reveal>
          <Faq items={[
            { q: "How do you take payments?", a: "In stages linked to work completed (foundation, each slab, finishing), never everything upfront." },
            { q: "Can I visit the site any time?", a: "Yes. You also get weekly photo updates and a live progress page for your home." },
            { q: "Do you handle approvals?", a: "Yes. We prepare drawings and handle GHMC / HMDA approvals as part of the project." },
          ]} />
        </div>
      </section>

      <section id="contact" className="py-24 bg-card border-t border-line scroll-mt-20">
        <div className="wrap grid lg:grid-cols-2 gap-12 items-start">
          <Reveal kind="left">
            <Eyebrow>Free site visit</Eyebrow>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight">Let's build<br />your home</h2>
            <p className="mt-4 text-lg text-muted">Tell us about your plot. An engineer visits within 3 days and gives you a detailed quote.</p>
          </Reveal>
          <Reveal kind="right">
            <RequestForm
              id="build" storeKey="builder-quote" title="Request a free site visit" submitLabel="Request site visit"
              fields={[
                { name: "name", label: "Your name", required: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true },
                { name: "location", label: "Plot location", required: true },
                { name: "size", label: "Plot size", type: "select", options: ["Up to 150 sq yd", "150 – 300 sq yd", "300 – 500 sq yd", "Above 500 sq yd"] },
                { name: "type", label: "Project", type: "select", options: ["Independent house", "Villa", "Apartment / commercial", "Renovation"] },
                { name: "notes", label: "Anything else?", type: "textarea" },
              ]}
              done={(v, code) => <>Thank you, <b className="text-fg">{v.name}</b>. Request <b className="text-fg">{code}</b> for a site visit at {v.location}. Our engineer will call to fix a time.</>}
            />
          </Reveal>
        </div>
      </section>
    </Shell>
  );
}

/** Full-bleed photo that zooms and darkens as you scroll past. */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const still = reducedMotion();
  return (
    <section ref={ref} className="relative h-[88vh] min-h-[560px] overflow-hidden">
      <motion.div style={{ scale: still ? 1 : scale }} className="absolute inset-0">
        <Img p={PH.scaffold} w={1800} eager className="w-full h-full" alt="Building under construction" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0C] via-[#0E0E0C]/60 to-[#0E0E0C]/20" />
      <div className="absolute right-0 top-0 h-full w-24 hidden lg:block" style={{ background: "repeating-linear-gradient(45deg,#FACC15 0 18px,#0E0E0C 18px 36px)", opacity: 0.85 }} aria-hidden />
      <motion.div style={{ y: still ? 0 : y, opacity: still ? 1 : fade }} className="relative wrap h-full flex flex-col justify-end pb-16">
        <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="inline-flex w-fit items-center gap-2 bg-accent text-on-accent px-3 py-1.5 text-sm font-bold uppercase"><ShieldCheck className="w-4 h-4" /> RERA registered · Hyderabad</motion.span>
        <h1 className="mt-6 font-display text-[52px] sm:text-[104px] leading-[0.9] font-bold uppercase tracking-tight">
          {["We build", "homes that", "last."].map((l, i) => (
            <span key={l} className="block overflow-hidden"><motion.span className={"block " + (i === 2 ? "text-accent" : "")} initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span></span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollToId("estimate")} className="btn-accent h-12 px-6 !rounded-none"><Calculator className="w-4 h-4" /> Estimate my cost</button>
          <button onClick={() => scrollToId("projects")} className="btn h-12 px-6 !rounded-none border border-white/30 text-white hover:bg-white/10">See projects <ArrowRight className="w-4 h-4" /></button>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Estimator() {
  const [area, setArea] = useState(1800);
  const [floors, setFloors] = useState(2);
  const [pkg, setPkg] = useState("standard");
  const rate = PACKAGES.find((p) => p.id === pkg)!.rate;
  const total = area * rate;
  const months = Math.round(6 + area / 450 + floors * 1.5);
  const parts = [["Structure", 0.45], ["Finishing", 0.3], ["Electrical & plumbing", 0.15], ["Approvals & other", 0.1]] as const;
  return (
    <section id="estimate" className="py-24 bg-card border-y border-line scroll-mt-20">
      <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
        <Reveal kind="left">
          <Eyebrow>Cost estimator</Eyebrow>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight">What will it cost?</h2>
          <p className="mt-4 text-muted">Move the sliders for a quick estimate. Our engineer gives you an exact quote after the site visit.</p>
          <div className="mt-10 space-y-8">
            <label className="block">
              <span className="flex justify-between font-semibold"><span>Built-up area</span><span className="text-accent">{area.toLocaleString("en-IN")} sq ft</span></span>
              <input type="range" min={600} max={6000} step={50} value={area} onChange={(e) => setArea(Number(e.target.value))} className="mt-3 w-full accent-[var(--accent)]" />
            </label>
            <div>
              <div className="font-semibold">Floors</div>
              <div className="mt-3 flex gap-2">{[1, 2, 3, 4].map((f) => <button key={f} onClick={() => setFloors(f)} aria-pressed={floors === f} className={"h-11 px-5 border font-semibold " + (floors === f ? "bg-accent text-on-accent border-transparent" : "border-line hover:bg-soft")}>{f === 1 ? "G" : `G+${f - 1}`}</button>)}</div>
            </div>
            <div>
              <div className="font-semibold">Package</div>
              <div className="mt-3 grid sm:grid-cols-3 gap-2">
                {PACKAGES.map((p) => (
                  <button key={p.id} onClick={() => setPkg(p.id)} aria-pressed={pkg === p.id} className={"text-left p-4 border transition-colors " + (pkg === p.id ? "border-accent bg-soft" : "border-line hover:bg-soft")}>
                    <div className="font-bold">{p.label}</div><div className="text-accent text-sm font-semibold">{inr(p.rate)}/sq ft</div><div className="text-xs text-muted mt-1">{p.note}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal kind="right" className="lg:sticky lg:top-28">
          <div className="border-2 border-accent p-8 bg-bg" aria-live="polite">
            <div className="flex items-center gap-2 text-muted text-sm uppercase tracking-[0.16em]"><Home className="w-4 h-4" /> Estimated cost</div>
            <motion.div key={total} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 font-display text-4xl sm:text-6xl font-bold text-accent tabular-nums">₹{(total * 0.95 / 100000).toFixed(1)}–{(total * 1.08 / 100000).toFixed(1)} L</motion.div>
            <div className="mt-2 text-muted">About {months} months to build · {area.toLocaleString("en-IN")} sq ft at {inr(rate)}/sq ft</div>
            <div className="mt-8 space-y-4">
              {parts.map(([l, f]) => (
                <div key={l}>
                  <div className="flex justify-between text-sm"><span>{l}</span><b>{inr(total * f)}</b></div>
                  <div className="mt-1.5 h-2 bg-soft"><motion.div className="h-full bg-accent" animate={{ width: `${f * 100}%` }} transition={{ duration: 0.6 }} /></div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-muted">Indicative only. Excludes land, compound wall and interiors.</p>
            <button onClick={() => scrollToId("contact")} className="btn-accent w-full h-12 mt-6 !rounded-none">Get an exact quote <ArrowRight className="w-4 h-4" /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** A yellow line grows down the steps as you scroll. */
function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="process" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>From plot to keys</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight">How we build</h2></Reveal>
        <div ref={ref} className="relative mt-14 max-w-3xl">
          <div className="absolute left-6 top-0 bottom-0 w-[3px] bg-line"><motion.div className="w-full bg-accent" style={{ height: reducedMotion() ? "100%" : h }} /></div>
          <ol className="space-y-10">
            {STEPS.map((s, i) => (
              <Reveal key={s.t} as="li" kind="right" delay={0.05}>
                <div className="relative pl-20">
                  <span className="absolute left-0 top-0 w-12 h-12 bg-accent text-on-accent grid place-items-center"><s.icon className="w-5 h-5" /></span>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted">Step {i + 1}</div>
                  <div className="font-display text-2xl sm:text-3xl font-bold">{s.t}</div>
                  <p className="mt-1 text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Finished homes slide sideways while the section is pinned (desktop). */
function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-48%"]);
  const pics = [PH.villa, PH.dusk, PH.house, PH.sunset, PH.towers];
  return (
    <section ref={ref} className="relative lg:h-[240vh] bg-card border-y border-line">
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
        <div className="wrap"><Reveal><Eyebrow>Delivered</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight">Homes we handed over</h2></Reveal></div>
        <motion.div style={{ x: reducedMotion() ? 0 : x }} className="mt-10 flex gap-6 px-5 sm:px-8 overflow-x-auto lg:overflow-visible snap-x pb-4">
          {pics.map((p, i) => (
            <figure key={p.id} className="snap-start shrink-0 w-[80vw] sm:w-[520px] h-[340px] relative overflow-hidden">
              <Img p={p} w={1000} className="w-full h-full" alt="Completed home" />
              <figcaption className="absolute left-0 bottom-0 bg-accent text-on-accent px-4 py-2 font-bold uppercase text-sm">{["Villa, Shamshabad", "Duplex, Kokapet", "G+2 home, Kompally", "Apartments, Miyapur", "Towers, Gachibowli"][i]}</figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
