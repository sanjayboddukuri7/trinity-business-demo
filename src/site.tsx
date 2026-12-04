import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { creditUrl, MODELS, photoUrl, type Photo } from "./models";
import { PrototypeBar, PrototypeEnding, Reveal, ScrollProgress, scrollToId, useTheme } from "./trinity/kit";
import { QuoteWall } from "./trinity/deep";

/* Shared building blocks for the four business sites. */

export function Img({ p, w = 900, className = "", alt = "", eager = false }: { p: Photo; w?: number; className?: string; alt?: string; eager?: boolean }) {
  return <img src={photoUrl(p.id, w)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={"object-cover " + className} />;
}

export function useStored<T>(key: string, initial: T) {
  const K = "trinity-business-demo:" + key;
  const [v, setV] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(K);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  const set = (n: T) => {
    setV(n);
    try { localStorage.setItem(K, JSON.stringify(n)); } catch { /* blocked */ }
  };
  return [v, set] as const;
}

export const PHONE = /^[6-9]\d{9}$/;
export const okPhone = (p: string) => PHONE.test(p.replace(/\D/g, "").slice(-10));
export const ref = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

/** The page frame: theme, prototype bar, progress line, nav, and the Trinity ending. */
export function Shell({ slug, children, nav, brand, cta, credits }: { slug: string; children: ReactNode; nav: [string, string][]; brand: ReactNode; cta: [string, string]; credits: Photo[] }) {
  const m = MODELS.find((x) => x.slug === slug)!;
  useTheme(m.theme);
  const i = MODELS.findIndex((x) => x.slug === slug);
  const prev = MODELS[i - 1];
  const next = MODELS[i + 1];
  const [open, setOpen] = useState(false);
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  const uniq = [...new Map(credits.map((c) => [c.by, c])).values()];
  return (
    <div className="min-h-screen bg-bg text-fg">
      <ScrollProgress />
      <PrototypeBar proto="business" modelLabel={m.kind} index={i} total={MODELS.length} prevHref={prev && `#/${prev.slug}`} nextHref={next && `#/${next.slug}`} />
      <header className="sticky top-0 z-40 border-b border-line backdrop-blur-md" style={{ background: `color-mix(in srgb, ${m.theme.bg} 88%, transparent)` }}>
        <div className="wrap h-16 flex items-center justify-between gap-4">
          <a href={`#/${slug}`} className="min-w-0">{brand}</a>
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="px-3 h-9 rounded-full hover:bg-soft transition-colors">{l}</button>)}
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => go(cta[1])} className="btn-accent h-10 px-4 hidden sm:inline-flex">{cta[0]}</button>
            <button onClick={() => setOpen(!open)} className="lg:hidden w-10 h-10 rounded-full border border-line grid place-items-center" aria-label="Menu" aria-expanded={open}>{open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}</button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden border-t border-line">
              <div className="wrap py-3 grid grid-cols-2 gap-2">
                {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="h-11 rounded-xl border border-line text-sm font-medium">{l}</button>)}
                <button onClick={() => go(cta[1])} className="col-span-2 h-11 rounded-xl bg-accent text-on-accent text-sm font-semibold">{cta[0]}</button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <main>{children}</main>
      <div className="bg-bg border-t border-line">
        <p className="wrap py-5 text-xs text-muted">
          Sample {m.kind.toLowerCase()} website. Photos from Unsplash:{" "}
          {uniq.map((c, k) => <span key={c.by}>{k > 0 && ", "}<a href={creditUrl(c.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2">@{c.by}</a></span>)}.
        </p>
      </div>
      <PrototypeEnding proto="business" current={slug} models={MODELS.map((x) => ({ slug: x.slug, name: x.name, kind: x.kind, image: photoUrl(x.hero.id, 600), color: x.color }))} />
      <a href={`https://wa.me/?text=${encodeURIComponent(`Hi ${m.name}, I'd like to know more.`)}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp (sample)"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-xl hover:scale-105 transition-transform">
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{children}</span>;
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <motion.div key={f.q} layout initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
            className={"rounded-2xl border overflow-hidden transition-colors duration-300 " + (on ? "bg-accent text-on-accent border-transparent shadow-[0_24px_50px_-28px_var(--accent)]" : "bg-card border-line hover:border-accent")}>
            <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="w-full flex items-center gap-4 p-5 text-left">
              <span className={"font-display text-2xl tabular-nums w-9 shrink-0 " + (on ? "opacity-70" : "text-accent")}>{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-semibold text-lg">{f.q}</span>
              <motion.span animate={{ rotate: on ? 180 : 0 }}><ChevronDown className="w-5 h-5" /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-5 pl-[4.25rem] opacity-90">
                  {f.a}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

/** A simple enquiry / appointment form saved in the browser. */
export function RequestForm({ id, title, fields, submitLabel, storeKey, done }: {
  id: string; title: string; storeKey: string; submitLabel: string;
  fields: { name: string; label: string; type?: "text" | "tel" | "email" | "date" | "select" | "textarea"; options?: string[]; required?: boolean; min?: string }[];
  done: (v: Record<string, string>, code: string) => ReactNode;
}) {
  const init = Object.fromEntries(fields.map((f) => [f.name, f.type === "select" ? f.options?.[0] || "" : ""]));
  const [v, setV] = useState<Record<string, string>>(init);
  const [err, setErr] = useState("");
  const [sent, setSent] = useStored<{ v: Record<string, string>; code: string } | null>(storeKey, null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    for (const f of fields) {
      const val = (v[f.name] || "").trim();
      if (f.required && !val) return setErr(`Please fill in ${f.label.toLowerCase()}.`);
      if (f.type === "tel" && val && !okPhone(val)) return setErr("Please enter a 10-digit mobile number.");
      if (f.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) return setErr("Please enter a valid email address.");
    }
    setErr("");
    setSent({ v, code: ref(id.slice(0, 3).toUpperCase()) });
  };
  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl bg-card border border-line p-7" role="status">
        <span className="w-12 h-12 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-6 h-6" /></span>
        <div className="mt-4 text-2xl font-bold font-display">Request sent</div>
        <div className="mt-2 text-muted">{done(sent.v, sent.code)}</div>
        <p className="mt-3 text-xs text-muted">Prototype: saved only in this browser, nothing is sent.</p>
        <button onClick={() => { setSent(null); setV(init); }} className="btn-line mt-5">Send another</button>
      </motion.div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="relative rounded-3xl bg-card border border-line p-6 sm:p-8 space-y-4 shadow-[0_40px_90px_-40px_var(--accent)] ring-1 ring-accent/15">
      <div className="text-xl font-bold font-display">{title}</div>
      <div className="grid sm:grid-cols-2 gap-3">
        {fields.map((f) => (
          <label key={f.name} className={"block text-sm font-medium " + (f.type === "textarea" ? "sm:col-span-2" : "")}>
            {f.label}
            {f.type === "select" ? (
              <select value={v[f.name]} onChange={(e) => setV({ ...v, [f.name]: e.target.value })} className="field mt-1.5">{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
            ) : f.type === "textarea" ? (
              <textarea rows={3} value={v[f.name]} onChange={(e) => setV({ ...v, [f.name]: e.target.value })} className="field mt-1.5 h-auto py-3" />
            ) : (
              <input type={f.type === "tel" ? "text" : f.type || "text"} inputMode={f.type === "tel" ? "tel" : undefined} min={f.min} value={v[f.name]} onChange={(e) => setV({ ...v, [f.name]: e.target.value })} className="field mt-1.5" />
            )}
          </label>
        ))}
      </div>
      {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
      <button className="btn-accent w-full h-12">{submitLabel}</button>
    </form>
  );
}

export const tomorrowIso = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export { Reveal };

/** Client quotes: a heading plus the rotating quote wall. */
export function Voices({ eyebrow = "Kind words", title, items }: { eyebrow?: string; title: string; items: { text: string; name: string; role?: string }[] }) {
  return (
    <section className="py-24">
      <div className="wrap">
        <Reveal className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
        </Reveal>
        <QuoteWall items={items} />
      </div>
    </section>
  );
}
