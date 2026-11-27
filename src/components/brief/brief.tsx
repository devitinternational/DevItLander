"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECT_TYPES, isProjectType, useBriefStore, type ProjectType } from "@/hooks/use-brief";
import { track } from "@/lib/track";
import { SITE } from "@/lib/site";
import { Stamp } from "@/components/sheet/primitives";
import { ArrowRight, Check } from "@/components/sheet/icons";
import { WhatsAppIcon, whatsappHref } from "@/components/navbar";
import { cn } from "@/lib/utils";

type Market = "MY" | "IN" | "OTHER";

const BUDGETS: Record<Market, string[]> = {
  MY: ["Under RM5,000", "RM5,000–15,000", "RM15,000–50,000", "RM50,000+", "Not sure yet"],
  IN: ["Under ₹50,000", "₹50,000–1.5 lakh", "₹1.5–5 lakh", "₹5 lakh+", "Not sure yet"],
  OTHER: ["Under US$1,500", "US$1,500–5,000", "US$5,000–15,000", "US$15,000+", "Not sure yet"],
};
const MARKETS: { id: Market; label: string }[] = [
  { id: "MY", label: "Malaysia" },
  { id: "IN", label: "India" },
  { id: "OTHER", label: "Elsewhere" },
];
const TIMELINES = ["As soon as possible", "Within 1–3 months", "3 months or later", "Flexible, still exploring"];
const STEP_TITLES = ["What are you building?", "Tell us about it", "Where, and what budget?", "When do you need it?", "Where do we send the plan?"];
const REV = ["–", "A", "B", "C", "D", "E"];

function guessMarket(): Market {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Kuala_Lumpur" || tz === "Asia/Kuching") return "MY";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "IN";
  } catch {
    /* ignore */
  }
  return "MY";
}

function nextWeekdays(n: number) {
  const out: { value: string; label: string }[] = [];
  const d = new Date();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day === 0 || day === 6) continue;
    out.push({
      value: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }),
    });
  }
  return out;
}

type Data = {
  type: ProjectType | "";
  details: string;
  currentSite: string;
  market: Market;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  whatsapp: string;
  org: string;
};

const EMPTY: Data = {
  type: "",
  details: "",
  currentSite: "",
  market: "MY",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  whatsapp: "",
  org: "",
};

export default function Brief({
  heading = "Start your brief",
  headingLevel = "h2",
}: {
  heading?: string;
  /** h1 when the brief is the page itself (/contact). */
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [ref, setRef] = useState("");
  const [from, setFrom] = useState("brief");
  const [call, setCall] = useState<{ day: string; window: string; state: "idle" | "sending" | "sent" | "error" }>({
    day: "",
    window: "",
    state: "idle",
  });
  const legendRef = useRef<HTMLHeadingElement>(null);
  const opened = useRef(false);
  const preset = {
    type: useBriefStore((s) => s.type),
    nonce: useBriefStore((s) => s.nonce),
    from: useBriefStore((s) => s.from),
  };

  // Market from timezone; type from ?type= (on /contact).
  useEffect(() => {
    const market = guessMarket();
    const q = new URLSearchParams(window.location.search).get("type");
    setData((d) => ({ ...d, market, ...(isProjectType(q) ? { type: q } : {}) }));
    if (isProjectType(q)) {
      setStep(2);
      setFrom("url_type");
    }
  }, []);

  // A chip anywhere on the page presets the type and jumps to step 2.
  useEffect(() => {
    if (!preset.nonce) return;
    if (preset.type) {
      setData((d) => ({ ...d, type: preset.type! }));
      setStep((s) => (s === 1 ? 2 : s));
    }
    if (preset.from) setFrom(preset.from);
    track("brief_open", { from: preset.from ?? "unknown", prefill: !!preset.type });
    opened.current = true;
  }, [preset.nonce]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
    if (!opened.current) {
      opened.current = true;
      track("brief_open", { from: "direct" });
    }
  };

  function validate(s: number): Partial<Record<keyof Data, string>> {
    const e: Partial<Record<keyof Data, string>> = {};
    if (s === 1 && !data.type) e.type = "Pick what you're building. You can mention extras in the next step.";
    if (s === 2 && data.details.trim().length < 10)
      e.details = "A sentence or two is enough: what it should do, and who it's for.";
    if (s === 3 && !data.budget) e.budget = "Pick a range, or 'Not sure yet'. It helps us suggest the right scope.";
    if (s === 4 && !data.timeline) e.timeline = "Pick the closest option.";
    if (s === 5) {
      if (!data.name.trim()) e.name = "Your name, so we know who to reply to.";
      if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) e.email = "Enter an email we can send the plan to, like name@company.com.";
    }
    return e;
  }

  function focusFirstError(e: Partial<Record<keyof Data, string>>) {
    const k = Object.keys(e)[0];
    if (!k) return;
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-field="${k}"]`)?.focus());
  }

  function goTo(n: number) {
    setStep(n);
    requestAnimationFrame(() => legendRef.current?.focus({ preventScroll: true }));
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate(step);
    if (Object.keys(e).length) {
      setErrors(e);
      focusFirstError(e);
      return;
    }
    if (step < 5) {
      track("brief_step", { step, ...(step === 1 ? { value: data.type } : {}) });
      goTo(step + 1);
      return;
    }
    setStatus("sending");
    setServerError("");
    const honeypot = (ev.currentTarget.elements.namedItem("website_url") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "brief", ...data, from, website_url: honeypot }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || `Error ${res.status}`);
      setRef(json.ref);
      setStatus("sent");
      track("brief_submit", { type: data.type, budget: data.budget, timeline: data.timeline, market: data.market });
      requestAnimationFrame(() => legendRef.current?.focus({ preventScroll: true }));
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      track("brief_error", { step: 5 });
    }
  }

  async function sendCall() {
    if (!call.day || !call.window) return;
    setCall((c) => ({ ...c, state: "sending" }));
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "slot", ref, name: data.name, email: data.email, day: call.day, window: call.window }),
      });
      if (!res.ok) throw new Error();
      setCall((c) => ({ ...c, state: "sent" }));
      track("call_booked", { mode: "request" });
    } catch {
      setCall((c) => ({ ...c, state: "error" }));
    }
  }

  const typeLabel = PROJECT_TYPES.find((t) => t.id === data.type)?.label;
  const tz = data.market === "IN" ? "IST" : data.market === "MY" ? "MYT" : "your time";
  const days = useMemo(() => nextWeekdays(6), []);
  const done = status === "sent" ? 5 : step - 1;

  const errorText = (k: keyof Data) =>
    errors[k] ? (
      <p id={`${k}-error`} role="alert" className="mt-2 text-sm font-medium text-redline">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* The form */}
      <div className="lg:col-span-7">
        <Heading id="brief-title" className="drawing-title text-[clamp(2.25rem,5vw,4.5rem)]">
          {heading}
        </Heading>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">
          Five short questions, about two minutes. We reply within 24 hours with a plan and a quote for your project, and you
          can pick a time for a call at the end.
        </p>

        {/* Step rule, with the counter at its end (never above a heading) */}
        <div className="mt-8 flex items-center gap-4">
        <ol aria-label="Brief progress" className="grid flex-1 grid-cols-5 gap-1.5">
          {STEP_TITLES.map((t, i) => (
            <li key={t} className="text-[0]">
              <span className={cn("block h-1.5 border border-brand-ink", i < done ? "bg-brand-ink" : i === step - 1 && status !== "sent" ? "bg-brand-ink/40" : "")} />
              <span className="sr-only">
                Step {i + 1}: {t} {i < done ? "(done)" : i === step - 1 ? "(current)" : ""}
              </span>
            </li>
          ))}
        </ol>
          <span className="annot shrink-0 text-[10px]">{status === "sent" ? "Issued" : `Step ${step} of 5`}</span>
        </div>

        {status !== "sent" ? (
          <form noValidate onSubmit={onSubmit} className="mt-8" aria-labelledby="brief-title">
            {/* honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Leave this empty
                <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <fieldset className="min-w-0">
              <legend className="contents">
                <h3 ref={legendRef} tabIndex={-1} className="font-display text-2xl font-bold outline-none md:text-3xl">
                  {STEP_TITLES[step - 1]}
                </h3>
              </legend>

              <div className="mt-6">
                {step === 1 && (
                  <div role="radiogroup" aria-label="Project type" aria-describedby={errors.type ? "type-error" : undefined} className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((t, i) => (
                      <label key={t.id} className="chip has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-dim" data-state={data.type === t.id ? "on" : "off"}>
                        <input
                          type="radio"
                          name="type"
                          value={t.id}
                          checked={data.type === t.id}
                          onChange={() => set("type", t.id)}
                          className="sr-only"
                          {...(i === 0 ? { "data-field": "type" } : {})}
                        />
                        {data.type === t.id && <Check />}
                        {t.label}
                      </label>
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className="grid gap-5">
                    <div>
                      <label htmlFor="b-details" className="font-semibold">
                        What should it do, and who is it for? <span className="text-redline">*</span>
                      </label>
                      <textarea
                        id="b-details"
                        data-field="details"
                        rows={5}
                        value={data.details}
                        onChange={(e) => set("details", e.target.value)}
                        aria-invalid={!!errors.details}
                        aria-describedby={errors.details ? "details-error" : "details-help"}
                        className="field mt-2 resize-y"
                        placeholder="e.g. A booking site for our two clinics, with WhatsApp reminders. Patients mostly use phones."
                      />
                      <p id="details-help" className="mt-2 text-sm opacity-80">
                        Mention extras here too, like a logo refresh or an app later.
                      </p>
                      {errorText("details")}
                    </div>
                    <div>
                      <label htmlFor="b-site" className="font-semibold">
                        Current website <span className="font-normal opacity-75">(optional)</span>
                      </label>
                      <input id="b-site" type="url" inputMode="url" autoComplete="url" value={data.currentSite} onChange={(e) => set("currentSite", e.target.value)} className="field mt-2" placeholder="yourbusiness.com" />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid gap-6">
                    <div role="radiogroup" aria-label="Where is the business?" className="flex flex-wrap gap-2">
                      {MARKETS.map((m) => (
                        <label key={m.id} className="chip has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-dim" data-state={data.market === m.id ? "on" : "off"}>
                          <input
                            type="radio"
                            name="market"
                            checked={data.market === m.id}
                            onChange={() => {
                              set("market", m.id);
                              set("budget", "");
                            }}
                            className="sr-only"
                          />
                          {m.label}
                        </label>
                      ))}
                    </div>
                    <div>
                      <p id="budget-label" className="font-semibold">
                        Budget for this project <span className="text-redline">*</span>
                      </p>
                      <div role="radiogroup" aria-labelledby="budget-label" aria-describedby={errors.budget ? "budget-error" : undefined} className="mt-3 grid gap-2 sm:grid-cols-2">
                        {BUDGETS[data.market].map((b, i) => (
                          <label key={b} className="chip justify-between has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-dim" data-state={data.budget === b ? "on" : "off"}>
                            <input type="radio" name="budget" checked={data.budget === b} onChange={() => set("budget", b)} className="sr-only" {...(i === 0 ? { "data-field": "budget" } : {})} />
                            {b}
                            {data.budget === b && <Check />}
                          </label>
                        ))}
                      </div>
                      {errorText("budget")}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div role="radiogroup" aria-label="Timeline" aria-describedby={errors.timeline ? "timeline-error" : undefined} className="grid gap-2 sm:grid-cols-2">
                    {TIMELINES.map((t, i) => (
                      <label key={t} className="chip justify-between has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-dim" data-state={data.timeline === t ? "on" : "off"}>
                        <input type="radio" name="timeline" checked={data.timeline === t} onChange={() => set("timeline", t)} className="sr-only" {...(i === 0 ? { "data-field": "timeline" } : {})} />
                        {t}
                        {data.timeline === t && <Check />}
                      </label>
                    ))}
                    {errorText("timeline")}
                  </div>
                )}

                {step === 5 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="b-name" className="font-semibold">
                        Your name <span className="text-redline">*</span>
                      </label>
                      <input id="b-name" data-field="name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="field mt-2" />
                      {errorText("name")}
                    </div>
                    <div>
                      <label htmlFor="b-email" className="font-semibold">
                        Email <span className="text-redline">*</span>
                      </label>
                      <input id="b-email" data-field="email" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="field mt-2" />
                      {errorText("email")}
                    </div>
                    <div>
                      <label htmlFor="b-wa" className="font-semibold">
                        WhatsApp <span className="font-normal opacity-75">(optional)</span>
                      </label>
                      <input id="b-wa" type="tel" inputMode="tel" autoComplete="tel" value={data.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} className="field mt-2" placeholder={data.market === "IN" ? "+91" : "+60"} />
                    </div>
                    <div>
                      <label htmlFor="b-org" className="font-semibold">
                        Business name <span className="font-normal opacity-75">(optional)</span>
                      </label>
                      <input id="b-org" autoComplete="organization" value={data.org} onChange={(e) => set("org", e.target.value)} className="field mt-2" />
                    </div>
                    <p className="text-sm opacity-80 sm:col-span-2">
                      We use these details only to reply about this project. No newsletters.
                    </p>
                  </div>
                )}
              </div>
            </fieldset>

            {status === "error" && (
              <div role="alert" className="mt-6 border-[1.5px] border-redline bg-card p-4 text-sm text-card-foreground">
                <p className="font-semibold text-redline">{serverError}</p>
                <p className="mt-1">
                  Your answers are still here. Try again, or send them on{" "}
                  <a className="font-semibold underline" href={whatsappHref(`Hi DevIt, I tried to send a brief for a ${typeLabel ?? "project"}.`)} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>{" "}
                  or <a className="font-semibold underline" href={`mailto:${SITE.email}`}>email</a>.
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {step > 1 && (
                <button type="button" onClick={() => goTo(step - 1)} className="btn btn-line border-brand-ink text-brand-ink hover:bg-brand-ink/10">
                  Back
                </button>
              )}
              <button type="submit" disabled={status === "sending"} className="btn btn-ink">
                {step < 5 ? "Next" : status === "sending" ? "Sending…" : "Send my brief"}
                {status !== "sending" && <ArrowRight />}
              </button>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { from: "brief" })}
                className="ml-auto inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
              >
                <WhatsAppIcon className="size-4" /> Rather chat on WhatsApp?
              </a>
            </div>
          </form>
        ) : (
          <div className="mt-8">
            <h3 ref={legendRef} tabIndex={-1} className="font-display text-2xl font-bold outline-none md:text-3xl">
              Brief received. Reference {ref}.
            </h3>
            <p className="mt-3 max-w-xl text-lg leading-relaxed">
              A confirmation is on its way to {data.email}. We reply within 24 hours. Want to talk it through? Pick a time for
              a 20-minute call.
            </p>

            {SITE.calLink ? (
              <iframe
                title="Book a discovery call"
                src={`https://cal.com/${SITE.calLink}?embed=true&theme=light&name=${encodeURIComponent(data.name)}&email=${encodeURIComponent(data.email)}&notes=${encodeURIComponent(`Brief ${ref}`)}`}
                loading="lazy"
                className="mt-6 h-[640px] w-full border-[1.5px] rule-ink bg-card"
              />
            ) : call.state === "sent" ? (
              <p className="mt-6 border-[1.5px] border-brand-ink bg-card p-4 font-semibold text-card-foreground" role="status">
                Call requested for {days.find((d) => d.value === call.day)?.label}, {call.window} ({tz}). We'll confirm the exact time by email.
              </p>
            ) : (
              <div className="mt-6 grid gap-5 border-[1.5px] border-brand-ink bg-card p-5 text-card-foreground">
                <div>
                  <p id="call-day" className="font-semibold">Day</p>
                  <div role="radiogroup" aria-labelledby="call-day" className="mt-2 flex flex-wrap gap-2">
                    {days.map((d) => (
                      <label key={d.value} className="chip has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-dim" data-state={call.day === d.value ? "on" : "off"}>
                        <input type="radio" name="call-day" className="sr-only" checked={call.day === d.value} onChange={() => setCall((c) => ({ ...c, day: d.value }))} />
                        {d.label}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <p id="call-window" className="font-semibold">Time ({tz})</p>
                  <div role="radiogroup" aria-labelledby="call-window" className="mt-2 flex flex-wrap gap-2">
                    {["Morning, 10am–12pm", "Afternoon, 2pm–5pm", "Evening, 6pm–8pm"].map((w) => (
                      <label key={w} className="chip has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-dim" data-state={call.window === w ? "on" : "off"}>
                        <input type="radio" name="call-window" className="sr-only" checked={call.window === w} onChange={() => setCall((c) => ({ ...c, window: w }))} />
                        {w}
                      </label>
                    ))}
                  </div>
                </div>
                {call.state === "error" && (
                  <p role="alert" className="text-sm font-medium text-redline">
                    That didn't go through. Try again, or reply to the confirmation email with a time.
                  </p>
                )}
                <div>
                  <button type="button" onClick={sendCall} disabled={!call.day || !call.window || call.state === "sending"} className="btn btn-ink">
                    {call.state === "sending" ? "Sending…" : "Request this time"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live title block: fills in as the visitor answers */}
      <aside aria-label="Your brief so far" className="lg:col-span-5 lg:pt-28">
        <div className="relative border-[1.5px] border-brand-ink bg-card text-card-foreground lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between border-b border-brand-ink/30 px-4 py-3">
            <span className="annot text-[10px]">Drawing title block</span>
            <span className="annot text-[10px] text-muted-foreground">Rev {REV[done]}</span>
          </div>
          <dl className="grid grid-cols-[6.5rem_1fr]">
            {[
              ["Project", typeLabel ?? "—"],
              ["Scope", data.details ? data.details.slice(0, 90) + (data.details.length > 90 ? "…" : "") : "—"],
              ["Market", MARKETS.find((m) => m.id === data.market)?.label ?? "—"],
              ["Budget", data.budget || "—"],
              ["Timeline", data.timeline || "—"],
              ["Client", [data.name, data.org].filter(Boolean).join(", ") || "—"],
              ["Status", status === "sent" ? `Issued · ${ref}` : "Draft"],
            ].map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="annot border-b border-r rule-hair px-4 py-3 text-[10px] text-muted-foreground">{k}</dt>
                <dd className={cn("border-b rule-hair px-4 py-3 text-sm font-medium leading-snug", v === "—" && "text-muted-foreground")}>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="px-4 py-3 text-xs text-muted-foreground">Drawn by you, checked by DevIt within 24 hours.</p>
          {status === "sent" && (
            <div className="absolute -right-3 -top-6">
              <Stamp sub={ref}>Issued for quote</Stamp>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
