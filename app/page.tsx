"use client";

import { useEffect, useRef, useState } from "react";

const PHONE = "(916) 800-0400";
const PHONE_HREF = "tel:+19168000400";
const ADDRESS = "6315 Watt Ave #119, North Highlands, CA 95660";
const MAP_SRC =
  "https://maps.google.com/maps?q=6315+Watt+Ave+%23119,+North+Highlands,+CA+95660&output=embed";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Meet Joe", href: "#joe" },
  { label: "How It Works", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

const SERVICES = [
  {
    title: "Brake Repair",
    body:
      "The name on the door for a reason. Pads, rotors, calipers, lines, fluid — we inspect the whole system, tell you exactly what's worn, and stop the squeal and the shudder for good.",
  },
  {
    title: "Suspension",
    body:
      "Struts, shocks, control arms, bushings, alignment-killing wear. If your ride floats, drifts, or clunks over every bump, we find the cause and bring the handling back.",
  },
  {
    title: "A/C Service",
    body:
      "Sacramento summers are no joke. We diagnose weak or dead air conditioning, recharge the system properly, and fix the leaks instead of just topping it off.",
  },
  {
    title: "Engine Repair",
    body:
      "Check-engine lights, misfires, leaks, overheating, lost power. Real diagnostics, a straight explanation of the fault, and a fair quote before any work starts.",
  },
  {
    title: "Transmission Repair",
    body:
      "Slipping, hard shifts, delayed engagement — transmission trouble is expensive when it's guessed at. We diagnose it correctly and only recommend what the gearbox actually needs.",
  },
  {
    title: "Diagnostics",
    body:
      "The foundation of every honest repair. We pinpoint the real problem first, so you pay to fix the cause — not to chase symptoms around the engine bay.",
  },
];

const STATS = [
  { value: 5.0, suffix: "★", label: "Google rating", decimals: 1 },
  { value: 110, suffix: "+", label: "Google reviews", decimals: 0 },
  { value: 124, suffix: "", label: "Birdeye reviews", decimals: 0 },
  { value: 100, suffix: "%", label: "ASE certified work", decimals: 0 },
];

const PROCESS = [
  {
    n: "01",
    title: "Tell us what it's doing",
    body: `Call ${PHONE} or bring it to the shop on Watt Ave. Describe the noise, the light, the feeling — Joe takes it from there.`,
  },
  {
    n: "02",
    title: "Honest diagnosis",
    body:
      "We find the real cause, not the easy upsell. Then we explain it in plain language so you actually understand what's happening.",
  },
  {
    n: "03",
    title: "Straight quote",
    body:
      "A fair, clear price before we start — and a straight answer on what needs doing now versus what can safely wait.",
  },
  {
    n: "04",
    title: "Fixed right",
    body:
      "ASE-certified repair done correctly the first time. That's how 110 customers in a row left five stars.",
  },
];

const REVIEWS = [
  {
    quote:
      "Joe diagnosed the problem correctly when two other shops couldn't, explained exactly what was wrong, and the price was fair. This is my mechanic now.",
    context: "Diagnosis & repair",
  },
  {
    quote:
      "Honest and truthful — he told me one thing I thought was broken didn't actually need replacing. You don't find that every day. I keep coming back.",
    context: "Returning customer",
  },
  {
    quote:
      "Fair prices, fast turnaround, and he explained the whole repair before doing it. An excellent mechanic and an honest one.",
    context: "Brake service",
  },
  {
    quote:
      "Five stars, every visit. Joe treats your car like it's his own and never sells you work you don't need. Easily the best shop in North Highlands.",
    context: "Long-time customer",
  },
];

const FAQ = [
  {
    q: "Are you ASE certified?",
    a: "Yes — Brake Time is an ASE-certified shop. Every repair is done to that standard, from a brake job to a full engine diagnosis.",
  },
  {
    q: "Do you really have a perfect 5.0 rating?",
    a: "We do — a 5.0 average across 110+ Google reviews, plus 124 reviews on Birdeye. It comes from one habit: correct diagnosis and honest advice, every single time.",
  },
  {
    q: "What areas do you serve?",
    a: "We're on Watt Ave in North Highlands and serve North Highlands, Sacramento, Antelope, Citrus Heights and Rio Linda.",
  },
  {
    q: "Will you tell me if a repair isn't necessary?",
    a: "Always. Customers mention it constantly: Joe tells you when something you thought was broken doesn't actually need replacing. We'd rather keep you for ten years than oversell you once.",
  },
  {
    q: "What are your hours?",
    a: "Monday through Friday 9:00 AM to 4:30 PM, Saturday 10:00 AM to 2:30 PM, and closed Sunday. Call ahead and we'll make sure we can get to your vehicle.",
  },
  {
    q: "Do I need an appointment?",
    a: `It helps, but we'll always try to fit you in. The fastest way to get a straight answer is to call ${PHONE} and describe the problem.`,
  },
];

function ArrowIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Star({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 21.2l1.4-6.8L2.2 9.7l6.9-.7z" />
    </svg>
  );
}

function CountUp({
  value,
  suffix,
  decimals,
}: {
  value: number;
  suffix: string;
  decimals: number;
}) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !done.current) {
          done.current = true;
          const start = performance.now();
          const dur = 1100;
          const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(value * eased);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Page() {
  const [open, setOpen] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Brake Time Auto Repair",
    description:
      "ASE-certified full-service auto repair shop in North Highlands, CA. Owner-run by Joe. Brakes, suspension, A/C, engine, transmission and diagnostics.",
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress: "6315 Watt Ave #119",
      addressLocality: "North Highlands",
      addressRegion: "CA",
      postalCode: "95660",
      addressCountry: "US",
    },
    areaServed: ["North Highlands", "Sacramento", "Antelope", "Citrus Heights", "Rio Linda"],
    openingHours: ["Mo-Fr 09:00-16:30", "Sa 10:00-14:30"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "110",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b-2 border-border-ink bg-[color:var(--background)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-ink">
              BRAKE TIME
            </span>
            <span className="hidden font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.2em] text-signal sm:inline">
              Auto Repair
            </span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold text-ink-soft transition-colors hover:text-signal"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-signal px-4 py-2 text-sm font-bold text-on-signal transition-transform active:scale-[0.97]"
          >
            {PHONE}
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="border-b-2 border-border-ink">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
            <div>
              <p className="rise inline-flex items-center gap-2 border-2 border-border-ink px-3 py-1.5 font-[family-name:var(--font-mono)] text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink">
                <span className="flex text-signal">
                  <Star size={13} />
                  <Star size={13} />
                  <Star size={13} />
                  <Star size={13} />
                  <Star size={13} />
                </span>
                North Highlands · Watt Ave
              </p>
              <h1 className="rise d1 mt-6 font-[family-name:var(--font-display)] text-[3rem] font-extrabold leading-[0.92] tracking-[-0.03em] text-ink sm:text-7xl md:text-[5.4rem]">
                110 reviews.
                <br />
                <span className="text-signal">Zero</span> exceptions.
              </h1>
              <p className="rise d2 mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
                Brake Time is the ASE-certified shop North Highlands trusts — a perfect
                5.0 across more than a hundred reviews. Owner Joe finds the real problem,
                tells you straight what it needs, and fixes it right the first time.
              </p>
              <div className="rise d3 mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={PHONE_HREF}
                  className="group inline-flex items-center gap-2 bg-signal px-7 py-4 font-bold text-on-signal transition-transform active:scale-[0.97]"
                >
                  Call {PHONE}
                  <span className="transition-transform group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center border-2 border-border-ink px-7 py-4 font-bold text-ink transition-colors hover:bg-ink hover:text-background"
                >
                  What we fix
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <div className="border-2 border-border-ink bg-ink p-7 text-background">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-signal">
                  Google rating
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-7xl font-extrabold leading-none">
                  5.0
                </p>
                <div className="mt-3 flex text-signal">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={22} />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border-2 border-border-ink p-5">
                  <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-ink">
                    ASE
                  </p>
                  <p className="mt-1 text-xs text-faint">Certified shop</p>
                </div>
                <div className="border-2 border-border-ink p-5">
                  <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-ink">
                    Joe
                  </p>
                  <p className="mt-1 text-xs text-faint">Owner-operated</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Keyword strip (ink band) */}
        <section className="border-b-2 border-border-ink bg-ink">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4">
            {["Brakes", "Suspension", "A/C", "Engine", "Transmission", "Diagnostics"].map(
              (k, i) => (
                <span key={k} className="flex items-center gap-6">
                  {i > 0 && <span className="text-signal">/</span>}
                  <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-background">
                    {k}
                  </span>
                </span>
              )
            )}
          </div>
        </section>

        {/* Stat block */}
        <section className="border-b-2 border-border-ink">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-background px-6 py-12 text-center">
                <p className="font-[family-name:var(--font-display)] text-5xl font-extrabold text-signal md:text-6xl">
                  <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} />
                </p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-ink-soft">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-b-2 border-border-ink">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-extrabold leading-none tracking-tight text-ink md:text-6xl">
                Everything
                <br />
                under one roof.
              </h2>
              <p className="max-w-sm text-ink-soft">
                One shop, one standard. Whatever brought you in, it gets the same honest
                diagnosis and ASE-certified repair.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden border-2 border-border-ink bg-border sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <article
                  key={s.title}
                  className="group bg-background p-7 transition-colors hover:bg-ink"
                >
                  <span className="font-[family-name:var(--font-mono)] text-sm text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-ink transition-colors group-hover:text-background">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft transition-colors group-hover:text-surface-2">
                    {s.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Meet Joe */}
        <section id="joe" className="border-b-2 border-border-ink bg-surface">
          <div className="mx-auto grid max-w-5xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.4fr] md:py-28">
            <div>
              <div className="flex h-40 w-40 items-center justify-center border-2 border-border-ink bg-ink">
                <span className="font-[family-name:var(--font-display)] text-7xl font-extrabold text-signal">
                  J
                </span>
              </div>
              <p className="mt-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-faint">
                Owner · Lead technician
              </p>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-ink md:text-5xl">
                Ask for Joe.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Brake Time isn&apos;t a chain with a rotating cast of service writers.
                It&apos;s Joe&apos;s shop, and Joe is the one diagnosing your car. That&apos;s
                the whole reason the reviews read the way they do.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Customers say the same thing over and over: he finds the actual problem,
                he explains it in plain English, and he tells you when something
                <em> doesn&apos;t</em> need fixing. One driver came in expecting a major
                repair and left with the truth — and a much smaller bill. That honesty is
                why a hundred-plus people gave him five stars and keep coming back.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                No pressure, no padded tickets, no work you didn&apos;t agree to. Just
                correct, ASE-certified repairs at a fair price — every time.
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-b-2 border-border-ink">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="mb-12 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
              How a visit goes.
            </h2>
            <div className="grid gap-px overflow-hidden border-2 border-border-ink bg-border md:grid-cols-4">
              {PROCESS.map((p) => (
                <div key={p.n} className="bg-background p-7">
                  <span className="font-[family-name:var(--font-display)] text-6xl font-extrabold text-surface-2">
                    {p.n}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="border-b-2 border-border-ink bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
                A perfect record.
              </h2>
              <div className="flex items-center gap-2">
                <span className="flex text-signal">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={22} />
                  ))}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-sm text-ink-soft">
                  5.0 · 110+ reviews
                </span>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {REVIEWS.map((r, i) => (
                <figure
                  key={i}
                  className="flex flex-col border-2 border-border-ink bg-background p-7"
                >
                  <div className="flex gap-1 text-signal">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-faint">
                    {r.context} · Verified review
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b-2 border-border-ink">
          <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
            <h2 className="mb-12 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
              Good questions.
            </h2>
            <div className="border-2 border-border-ink">
              {FAQ.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className={i > 0 ? "border-t-2 border-border-ink" : ""}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface"
                    >
                      <span className="font-[family-name:var(--font-display)] text-lg font-bold text-ink">
                        {item.q}
                      </span>
                      <span
                        className={`shrink-0 text-signal transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 5v14M5 12h14"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 leading-relaxed text-ink-soft">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="border-b-2 border-border-ink bg-ink text-background">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight md:text-6xl">
                Come see Joe.
              </h2>
              <a
                href={PHONE_HREF}
                className="group mt-8 flex items-center justify-between border-2 border-signal bg-signal px-6 py-6 text-on-signal transition-colors"
              >
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em]">
                    Call the shop
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold">
                    {PHONE}
                  </p>
                </div>
                <span className="transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
              <div className="mt-8 space-y-4 text-sm">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-signal">
                    Address
                  </p>
                  <p className="mt-1 text-surface-2">{ADDRESS}</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-signal">
                    Hours
                  </p>
                  <table className="mt-2 w-full max-w-xs font-[family-name:var(--font-mono)] text-sm">
                    <tbody className="text-surface-2">
                      <tr>
                        <td className="py-0.5">Mon – Fri</td>
                        <td className="py-0.5 text-right">9:00a – 4:30p</td>
                      </tr>
                      <tr>
                        <td className="py-0.5">Saturday</td>
                        <td className="py-0.5 text-right">10:00a – 2:30p</td>
                      </tr>
                      <tr>
                        <td className="py-0.5">Sunday</td>
                        <td className="py-0.5 text-right text-faint">Closed</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-signal">
                    Serving
                  </p>
                  <p className="mt-1 text-surface-2">
                    North Highlands · Sacramento · Antelope · Citrus Heights · Rio Linda
                  </p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden border-2 border-signal">
              <iframe
                title="Map to Brake Time Auto Repair, North Highlands"
                src={MAP_SRC}
                className="h-full min-h-[20rem] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-ink">
              BRAKE TIME AUTO REPAIR
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {ADDRESS} · {PHONE}
            </p>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://www.facebook.com/BrakeTimeAutoRepair/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Brake Time on Facebook"
              className="text-ink-soft transition-colors hover:text-signal"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/brake_time_auto_repair/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Brake Time on Instagram"
              className="text-ink-soft transition-colors hover:text-signal"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={PHONE_HREF}
              className="bg-signal px-4 py-2 text-sm font-bold text-on-signal"
            >
              Call the shop
            </a>
          </div>
        </div>
        <div className="border-t-2 border-border-ink">
          <div className="mx-auto max-w-6xl px-5 py-5">
            <p className="text-xs text-faint">
              © {new Date().getFullYear()} Brake Time Auto Repair, North Highlands CA ·
              ASE Certified · 5.0★ across 110+ reviews
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
