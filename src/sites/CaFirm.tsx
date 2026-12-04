import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, BadgeIndianRupee, Briefcase, Building, CalendarClock, FileCheck2, Globe2, Landmark, Plane, Scale, UserRound } from "lucide-react";
import { PH } from "../models";
import { CountUp, Parallax, Reveal, reducedMotion, scrollToId } from "../trinity/kit";
import { Eyebrow, Faq, Img, RequestForm, Shell, tomorrowIso, Voices } from "../site";

const SERVICES = [
  { t: "Income tax returns", d: "ITR filing for salaried people, professionals and businesses, with every deduction you are entitled to.", icon: FileCheck2 },
  { t: "GST registration & returns", d: "Registration, monthly and quarterly returns, reconciliation and notices handled end to end.", icon: BadgeIndianRupee },
  { t: "Company & LLP setup", d: "Name approval, incorporation, PAN/TAN and your first board resolutions.", icon: Building },
  { t: "Audit & assurance", d: "Statutory, tax and internal audits with clear, practical findings.", icon: Scale },
  { t: "Accounting & payroll", d: "Monthly books, salary processing and management reports you can read.", icon: Landmark },
  { t: "NRI taxation", d: "Property sale, repatriation, DTAA benefits and Form 15CA/CB.", icon: Plane },
];

const WHO = [
  { id: "salaried", label: "Salaried", icon: UserRound, recs: ["Income tax returns", "Tax-saving plan for next year", "Capital gains on shares & mutual funds"] },
  { id: "business", label: "Business owner", icon: Briefcase, recs: ["GST registration & returns", "Accounting & payroll", "Audit & assurance"] },
  { id: "startup", label: "Startup", icon: Building, recs: ["Company & LLP setup", "Startup India & DPIIT recognition", "Accounting & payroll"] },
  { id: "nri", label: "NRI", icon: Globe2, recs: ["NRI taxation", "Income tax returns", "Property sale & TDS refunds"] },
];

/** Upcoming compliance dates from today (indicative; the government can extend them). */
function deadlines(today = new Date()) {
  const out: { d: Date; t: string; who: string }[] = [];
  const y0 = today.getFullYear();
  for (let k = 0; k < 14; k++) {
    const y = y0 + Math.floor((today.getMonth() + k) / 12);
    const m = (today.getMonth() + k) % 12;
    out.push({ d: new Date(y, m, m === 3 ? 30 : 7), t: m === 3 ? "TDS payment for March" : "TDS / TCS payment", who: "Deductors" });
    out.push({ d: new Date(y, m, 11), t: "GSTR-1 (monthly)", who: "GST-registered businesses" });
    out.push({ d: new Date(y, m, 20), t: "GSTR-3B (monthly)", who: "GST-registered businesses" });
    if ([5, 8, 11, 2].includes(m)) out.push({ d: new Date(y, m, 15), t: "Advance tax instalment", who: "Taxpayers with tax above ₹10,000" });
    if (m === 6) out.push({ d: new Date(y, 6, 31), t: "Income tax return", who: "Individuals (no audit)" });
    if (m === 8) out.push({ d: new Date(y, 8, 30), t: "Tax audit report", who: "Businesses needing audit" });
    if (m === 9) out.push({ d: new Date(y, 9, 31), t: "Income tax return (audit cases)", who: "Businesses needing audit" });
  }
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return out.filter((x) => x.d >= start).sort((a, b) => +a.d - +b.d).slice(0, 6);
}

export default function CaFirm() {
  return (
    <Shell
      slug="ca-firm"
      brand={<span className="leading-none"><span className="block font-display text-xl sm:text-2xl font-bold">Rao &amp; Iyer</span><span className="block text-[10px] tracking-[0.3em] uppercase text-muted mt-1">Chartered Accountants</span></span>}
      nav={[["Services", "services"], ["Deadlines", "deadlines"], ["Process", "process"], ["Contact", "contact"]]}
      cta={["Book a consultation", "contact"]}
      credits={[PH.meeting, PH.papers, PH.review, PH.table, PH.calc, PH.team]}
    >
      <Hero />
      <Deadlines />
      <Services />
      <Finder />
      <Process />

      <section className="py-24 bg-[#141B2D] text-white">
        <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
          <Reveal kind="left">
            <div className="text-[#C9B27C] text-xs font-semibold uppercase tracking-[0.22em]">Clients say</div>
            <p className="mt-6 font-display text-3xl sm:text-4xl leading-snug">“They found deductions our old accountant missed for three years, and explained every one of them.”</p>
            <p className="mt-6 text-white/60">— Pradeep S., owner of a textile business, Vijayawada</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-6">
            {[[22, "", "years in practice"], [3400, "+", "returns filed last year"], [480, "+", "businesses on retainer"], [0, "", "missed deadlines"]].map(([n, s, l], i) => (
              <Reveal key={l as string} delay={i * 0.08} kind="up">
                <div className="border-t border-white/20 pt-4"><div className="font-display text-4xl font-bold text-[#C9B27C]"><CountUp to={n as number} suffix={s as string} /></div><div className="text-sm text-white/60 mt-1">{l}</div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Voices eyebrow="Clients say" title="Filings on time, without the chasing." items={[{"text": "They remind us before every GST date, so we have not paid a late fee in two years.", "name": "Venkat R.", "role": "Distributor, Guntur · sample review"}, {"text": "Our company registration was done in nine days, with every document explained.", "name": "Ananya M.", "role": "Startup founder · sample review"}, {"text": "I send my bills on WhatsApp and my ITR is filed. That is all I have to do now.", "name": "Suresh B.", "role": "Salaried, Hyderabad · sample review"}]} />
      <section className="py-24">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <Reveal><Eyebrow>Questions</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold">Good to know</h2></Reveal>
          <Faq items={[
            { q: "What documents do I need for my tax return?", a: "Form 16, bank interest certificates, investment proofs and your capital-gains statements. We send you a simple checklist after the first call." },
            { q: "Do you handle GST notices?", a: "Yes. We review the notice, prepare the reply and represent you before the department if needed." },
            { q: "Can we work entirely online?", a: "Yes. Most clients share documents on WhatsApp or email and meet us on a video call." },
          ]} />
        </div>
      </section>

      <section id="contact" className="py-24 bg-soft scroll-mt-20">
        <div className="wrap grid lg:grid-cols-2 gap-12 items-start">
          <Reveal kind="left">
            <Eyebrow>Consultation</Eyebrow>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Talk to a CA this week</h2>
            <p className="mt-4 text-lg text-muted">A 30-minute call to understand your situation and give you a clear plan and fee.</p>
            <div className="mt-8 rounded-3xl overflow-hidden h-64"><Parallax speed={0.1} className="h-full"><Img p={PH.table} w={900} className="w-full h-full" alt="Team meeting" /></Parallax></div>
          </Reveal>
          <Reveal kind="right">
            <RequestForm
              id="ca" storeKey="ca-consult" title="Book a consultation" submitLabel="Request a call back"
              fields={[
                { name: "name", label: "Your name", required: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true },
                { name: "email", label: "Email", type: "email" },
                { name: "service", label: "I need help with", type: "select", options: SERVICES.map((s) => s.t).concat("Something else") },
                { name: "date", label: "Preferred date", type: "date", min: tomorrowIso(), required: true },
                { name: "mode", label: "Meeting", type: "select", options: ["Video call", "Phone call", "Visit the office"] },
              ]}
              done={(v, code) => <>Thank you, <b className="text-fg">{v.name}</b>. Request <b className="text-fg">{code}</b> for <b className="text-fg">{v.service}</b>, {v.mode.toLowerCase()} on {v.date}.</>}
            />
          </Reveal>
        </div>
      </section>
    </Shell>
  );
}

function Hero() {
  const lines = ["Taxes, audits", "and compliance,", "handled calmly."];
  return (
    <section className="relative overflow-hidden">
      <div className="wrap grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-end pt-14 sm:pt-24 pb-16">
        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-muted tracking-[0.18em] uppercase">Est. 2004 · Vijayawada &amp; Hyderabad</motion.div>
          <h1 className="mt-6 font-display text-[44px] sm:text-[78px] leading-[0.98] font-bold">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden">
                <motion.span className={"block " + (i === 2 ? "italic text-accent" : "")} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-8 text-lg text-muted max-w-xl">
            A chartered accountancy firm for individuals, families and growing businesses. Plain answers, fixed fees and no missed deadlines.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollToId("contact")} className="btn-accent h-12 px-6">Book a consultation <ArrowRight className="w-4 h-4" /></button>
            <button onClick={() => scrollToId("deadlines")} className="btn-line h-12 px-6"><CalendarClock className="w-4 h-4" /> Upcoming deadlines</button>
          </motion.div>
        </div>
        <motion.div initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="h-[360px] sm:h-[480px] rounded-t-[200px] overflow-hidden">
          <Parallax speed={0.1} className="h-full"><Img p={PH.review} w={1000} eager className="w-full h-full" alt="Reviewing accounts" /></Parallax>
        </motion.div>
      </div>
      <div className="border-y border-line overflow-hidden py-4 bg-card">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-10 text-sm font-semibold uppercase tracking-[0.18em] text-muted">
          {[...SERVICES, ...SERVICES].map((s, i) => <span key={i} className="flex items-center gap-10">{s.t}<span className="text-accent">✦</span></span>)}
        </div>
      </div>
    </section>
  );
}

function Deadlines() {
  const list = useMemo(() => deadlines(), []);
  const today = new Date();
  const days = (d: Date) => Math.round((+d - +new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
  return (
    <section id="deadlines" className="py-24 scroll-mt-20">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
        <Reveal kind="left" className="lg:sticky lg:top-28">
          <Eyebrow>Compliance calendar</Eyebrow>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">What's due next</h2>
          <p className="mt-4 text-muted">Updated every day from today's date. We remind our clients a week before each one.</p>
          <p className="mt-2 text-xs text-muted">Indicative due dates. The government sometimes extends them.</p>
        </Reveal>
        <ol className="space-y-3">
          {list.map((x, i) => {
            const n = days(x.d);
            return (
              <Reveal key={x.t + +x.d} as="li" kind="right" delay={i * 0.06}>
                <div className="flex items-center gap-5 rounded-2xl bg-card border border-line p-5 hover:border-accent transition-colors">
                  <div className="w-16 text-center shrink-0">
                    <div className="font-display text-3xl font-bold leading-none">{x.d.getDate()}</div>
                    <div className="text-xs uppercase tracking-wider text-muted mt-1">{x.d.toLocaleDateString("en-IN", { month: "short" })}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold">{x.t}</div>
                    <div className="text-sm text-muted">{x.who}</div>
                  </div>
                  <span className={"shrink-0 rounded-full px-3 py-1 text-xs font-semibold " + (n <= 7 ? "bg-red-50 text-red-700" : "bg-soft text-accent")}>{n === 0 ? "Today" : `${n} days`}</span>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="py-24 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Services</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">What we take off your plate</h2></Reveal>
        <div className="mt-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
          <ul className="divide-y divide-line border-y border-line">
            {SERVICES.map((s, i) => (
              <li key={s.t}>
                <button onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} className="w-full text-left py-6 flex items-start gap-6 group" aria-expanded={open === i}>
                  <span className="font-display text-sm text-muted pt-2 w-8">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">
                    <span className={"block font-display text-2xl sm:text-3xl font-bold transition-colors " + (open === i ? "text-accent" : "group-hover:text-accent")}>{s.t}</span>
                    <motion.span initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} className="block overflow-hidden text-muted">
                      <span className="block pt-2">{s.d}</span>
                    </motion.span>
                  </span>
                  <s.icon className={"w-6 h-6 mt-2 transition-transform " + (open === i ? "text-accent rotate-0" : "text-muted -rotate-12")} />
                </button>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block sticky top-28 h-[440px] rounded-[32px] overflow-hidden">
            <motion.div key={open} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="h-full">
              <Img p={[PH.papers, PH.calc, PH.team, PH.review, PH.meeting, PH.table][open]} w={900} className="w-full h-full" alt="" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Finder() {
  const [who, setWho] = useState(WHO[0].id);
  const cur = WHO.find((w) => w.id === who)!;
  return (
    <section className="py-24">
      <div className="wrap">
        <Reveal className="max-w-2xl"><Eyebrow>Find your service</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">I am a…</h2></Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {WHO.map((w) => (
            <button key={w.id} onClick={() => setWho(w.id)} aria-pressed={who === w.id}
              className={"h-12 px-5 rounded-full border inline-flex items-center gap-2 font-semibold transition-colors " + (who === w.id ? "bg-accent text-on-accent border-transparent" : "border-line hover:bg-soft")}>
              <w.icon className="w-4 h-4" /> {w.label}
            </button>
          ))}
        </div>
        <motion.div key={who} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 grid md:grid-cols-3 gap-4">
          {cur.recs.map((r, i) => (
            <div key={r} className="rounded-3xl bg-card border border-line p-6">
              <div className="font-display text-5xl font-bold text-soft" style={{ WebkitTextStroke: "1px var(--accent)" }}>{i + 1}</div>
              <div className="mt-3 font-semibold text-lg">{r}</div>
              <button onClick={() => scrollToId("contact")} className="mt-4 text-sm font-semibold text-accent inline-flex items-center gap-1">Ask about this <ArrowRight className="w-4 h-4" /></button>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** A line draws itself across the steps as you scroll. */
function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const steps = [["Call", "Free 30-minute call to understand your needs."], ["Checklist", "A simple list of the documents we need."], ["We prepare", "Returns, books or filings, reviewed by a partner."], ["You approve", "We explain everything before anything is filed."]];
  return (
    <section id="process" className="py-24 bg-soft scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>How we work</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Four calm steps</h2></Reveal>
        <div ref={ref} className="relative mt-14">
          <div className="hidden md:block absolute left-0 right-0 top-6 h-[2px] bg-line"><motion.div className="h-full bg-accent" style={{ width: reducedMotion() ? "100%" : w }} /></div>
          <ol className="grid md:grid-cols-4 gap-8">
            {steps.map(([t, d], i) => (
              <Reveal key={t} as="li" delay={i * 0.12}>
                <div className="relative w-12 h-12 rounded-full bg-accent text-on-accent grid place-items-center font-display font-bold text-lg">{i + 1}</div>
                <div className="mt-5 font-display text-2xl font-bold">{t}</div>
                <p className="mt-2 text-muted">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
