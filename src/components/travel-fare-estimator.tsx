"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock3, MapPinned } from "lucide-react";
import { PRICING, formatINR } from "@/lib/pricing";
import { businessWhatsAppNumber } from "@/lib/business";
import { saveQuoteAndOpenWhatsApp } from "@/lib/whatsapp-quote";

const schema = z.object({ hours: z.number({ error: "Enter expected hours" }).positive("Must be greater than zero"), km: z.number({ error: "Enter expected kilometres" }).positive("Must be greater than zero"), days: z.number({ error: "Enter number of days" }).int("Use whole days").positive("Must be at least 1") });
type Values = z.infer<typeof schema>;
type Mode = "local" | "outstation";
const waNumber = businessWhatsAppNumber();

export default function TravelFareEstimator() {
  const [mode, setMode] = useState<Mode>("local");
  const [savingQuote, setSavingQuote] = useState(false);
  const [quoteStatus, setQuoteStatus] = useState("");
  const { register, watch, formState: { errors, isValid } } = useForm<Values>({ resolver: zodResolver(schema), mode: "onChange", defaultValues: { hours: 8, km: 80, days: 1 } });
  const value = watch();
  const hours = Number.isFinite(value.hours) ? value.hours : 0;
  const km = Number.isFinite(value.km) ? value.km : 0;
  const days = Number.isFinite(value.days) ? value.days : 0;
  const extraKm = mode === "local" ? Math.max(0, km - PRICING.localTravel.baseKm) * PRICING.localTravel.extraKmRate : 0;
  const extraHours = mode === "local" ? Math.max(0, hours - PRICING.localTravel.baseHours) * PRICING.localTravel.extraHourRate : 0;
  const outstationTotal = days * PRICING.outstation.price;
  const total = mode === "local" ? PRICING.localTravel.basePrice + extraKm + extraHours : outstationTotal;
  const description = mode === "local" ? `local ride, ${hours} hours and ${km} km` : `outstation ride, ${days} days at ${formatINR(PRICING.outstation.price)} ${PRICING.outstation.unit}`;
  const quote = `Hello Perfect Industrial Services, I would like to book an estimated ${description}. Estimated fare: ${formatINR(total)}. Please confirm availability and final charges.`;
  const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(quote)}`;

  const sendQuote = async () => {
    setSavingQuote(true);
    setQuoteStatus("");
    const saved = await saveQuoteAndOpenWhatsApp(url, {
      service: "Tours & Travels",
      source: "travel_calculator",
      channel: "whatsapp",
      message: quote,
      quoteDetails: mode === "local"
        ? { mode, expectedHours: hours, expectedKm: km, baseFareINR: PRICING.localTravel.basePrice, extraKmINR: extraKm, extraHoursINR: extraHours, estimatedINR: total }
        : { mode, days, pricePerDayINR: PRICING.outstation.price, estimatedINR: total },
    });
    setQuoteStatus(saved ? "Fare request saved for review. WhatsApp is open; tap Send to deliver it." : "WhatsApp is open. Connect Supabase to save this fare request for review.");
    setSavingQuote(false);
  };

  return <section id="fare-estimator" className="rounded-[28px] bg-[#eaf1f6] p-6 md:p-10" aria-labelledby="fare-title">
    <div className="mb-8"><span className="eyebrow !text-[#3479aa]">Plan your ride</span><h2 id="fare-title" className="section-title mt-4">Travel fare estimator.</h2></div>
    <div className="grid gap-8 lg:grid-cols-[1fr_.8fr]">
      <div className="rounded-2xl bg-white p-5 md:p-7">
        <div className="mb-6 flex rounded-full bg-[#edf3f7] p-1" role="group" aria-label="Choose travel package">{(["local", "outstation"] as Mode[]).map(item => <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)} className={`flex-1 rounded-full px-4 py-3 text-sm font-bold capitalize ${mode === item ? "bg-[#17324a] text-white" : "text-[#526d80]"}`}>{item}</button>)}</div>
        {mode === "local" ? <div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="travel-hours">Expected hours</label><input id="travel-hours" type="number" min="0.01" step="any" inputMode="decimal" {...register("hours", { valueAsNumber: true })} aria-invalid={Boolean(errors.hours)} aria-describedby={errors.hours ? "travel-hours-error" : undefined}/>{errors.hours && <p id="travel-hours-error" role="alert" className="mt-1 text-xs text-red-700">{errors.hours.message}</p>}</div><div><label htmlFor="travel-km">Expected kilometres</label><input id="travel-km" type="number" min="0.01" step="any" inputMode="decimal" {...register("km", { valueAsNumber: true })} aria-invalid={Boolean(errors.km)} aria-describedby={errors.km ? "travel-km-error" : undefined}/>{errors.km && <p id="travel-km-error" role="alert" className="mt-1 text-xs text-red-700">{errors.km.message}</p>}</div></div> : <div className="max-w-sm"><label htmlFor="travel-days">Number of days</label><input id="travel-days" type="number" min="1" step="1" {...register("days", { valueAsNumber: true })} aria-invalid={Boolean(errors.days)} aria-describedby={errors.days ? "travel-days-error" : undefined}/>{errors.days && <p id="travel-days-error" role="alert" className="mt-1 text-xs text-red-700">{errors.days.message}</p>}<p className="mt-2 text-xs text-[#6c7d89]">Outstation rate: {formatINR(PRICING.outstation.price)} {PRICING.outstation.unit}</p></div>}
        <div className="mt-6 space-y-3 border-t border-[#e5edf2] pt-5 text-sm"><div className="flex justify-between"><span>Base fare</span><b>{formatINR(mode === "local" ? PRICING.localTravel.basePrice : outstationTotal)}</b></div>{mode === "local" && <><div className="flex justify-between"><span>Extra km charge</span><b>{formatINR(extraKm)}</b></div><div className="flex justify-between"><span>Extra hour charge</span><b>{formatINR(extraHours)}</b></div></>}</div>
        <div className="mt-5 rounded-2xl bg-[#17324a] p-5 text-white"><span className="text-xs uppercase tracking-widest text-white/65">Estimated fare</span><AnimatePresence mode="wait" initial={false}><motion.p key={Math.round(total)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }} aria-live="polite" className="mt-1 text-3xl font-extrabold">{formatINR(total)}</motion.p></AnimatePresence></div>
        <p className="mt-4 text-xs leading-5 text-[#526d80]">Toll, parking, and driver allowances (if any) extra.</p>
        <button type="button" onClick={sendQuote} disabled={!isValid || savingQuote} className="btn mt-5 !bg-[#128C4A] !text-white disabled:cursor-not-allowed disabled:opacity-55">{savingQuote ? "Preparing booking…" : "Book on WhatsApp"} <ArrowUpRight size={15}/></button>
        {quoteStatus && <p className="mt-3 text-xs text-[#68736d]" role="status" aria-live="polite">{quoteStatus}</p>}
      </div>
      <aside className="space-y-4" aria-label="Travel rate cards"><article className="rounded-2xl border border-[#cbdce8] bg-white/80 p-6"><div className="flex items-center gap-3 text-[#3479aa]"><Clock3 size={20}/><h3 className="font-bold">Local package</h3></div><p className="mt-4 text-2xl font-extrabold text-[#17324a]">{formatINR(PRICING.localTravel.basePrice)} <span className="text-sm font-semibold">for {PRICING.localTravel.baseHours} hrs / {PRICING.localTravel.baseKm} km</span></p><p className="mt-3 text-sm leading-6 text-[#617584]">Extra km: {formatINR(PRICING.localTravel.extraKmRate)}/km. Extra hour: {formatINR(PRICING.localTravel.extraHourRate)}/hr.</p></article><article className="rounded-2xl border border-[#cbdce8] bg-white/80 p-6"><div className="flex items-center gap-3 text-[#3479aa]"><MapPinned size={20}/><h3 className="font-bold">Outstation</h3></div><p className="mt-4 text-2xl font-extrabold text-[#17324a]">{formatINR(PRICING.outstation.price)} <span className="text-sm font-semibold">{PRICING.outstation.unit}</span></p></article></aside>
    </div>
  </section>;
}
