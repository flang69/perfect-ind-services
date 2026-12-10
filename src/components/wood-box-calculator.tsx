"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Box } from "lucide-react";
import { PRICING, formatINR } from "@/lib/pricing";
import WoodBoxSceneLoader from "@/components/wood-box-scene-loader";
import { businessWhatsAppNumber } from "@/lib/business";
import { saveQuoteAndOpenWhatsApp } from "@/lib/whatsapp-quote";

const schema = z.object({
  length: z.number({ error: "Enter a length" }).positive("Must be greater than zero"),
  width: z.number({ error: "Enter a width" }).positive("Must be greater than zero"),
  height: z.number({ error: "Enter a height" }).positive("Must be greater than zero"),
  quantity: z.number({ error: "Enter a quantity" }).int("Use a whole number").positive("Must be at least 1"),
});
type Values = z.infer<typeof schema>;
type Unit = "inches" | "cm" | "feet";
const unitNames: Record<Unit, string> = { inches: "in", cm: "cm", feet: "ft" };
const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
const waNumber = businessWhatsAppNumber();

export default function WoodBoxCalculator() {
  const [unit, setUnit] = useState<Unit>("inches");
  const [savingQuote, setSavingQuote] = useState(false);
  const [quoteStatus, setQuoteStatus] = useState("");
  const { register, watch, formState: { errors, isValid } } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { length: 24, width: 12, height: 12, quantity: 10 },
  });
  const values = watch();
  const length = Number.isFinite(values.length) ? values.length : 0;
  const width = Number.isFinite(values.width) ? values.width : 0;
  const height = Number.isFinite(values.height) ? values.height : 0;
  const quantity = Number.isFinite(values.quantity) ? values.quantity : 0;
  const conversion = unit === "inches" ? 1728 : unit === "cm" ? 28316.85 : 1;
  const cft = useMemo(() => (length * width * height) / conversion, [length, width, height, conversion]);
  const totalCft = cft * quantity;
  const total = totalCft * PRICING.woodenBox.perCFT;
  const dimensionsInFeet = useMemo(() => {
    const factor = unit === "inches" ? 1 / 12 : unit === "cm" ? 1 / 30.48 : 1;
    const dims = [length * factor, height * factor, width * factor];
    const max = Math.max(...dims, 0.01);
    const overall = Math.min(Math.max(max / 2, 0.45), 1.8);
    return dims.map(d => Math.max(d / max, 0.12) * overall) as [number, number, number];
  }, [length, height, width, unit]);
  const quote = `Hello Perfect Industrial Services, please quote a wooden box: ${length} × ${width} × ${height} ${unitNames[unit]}, quantity ${quantity}. Estimated volume ${number.format(totalCft)} CFT; estimated total ${formatINR(total)}.`;
  const quoteUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(quote)}`;

  const sendQuote = async () => {
    setSavingQuote(true);
    setQuoteStatus("");
    const saved = await saveQuoteAndOpenWhatsApp(quoteUrl, {
      service: "Wooden Boxes",
      source: "wood_box_calculator",
      channel: "whatsapp",
      message: quote,
      quoteDetails: { length, width, height, unit, quantity, cftPerBox: cft, totalCft, ratePerCFT: PRICING.woodenBox.perCFT, estimatedINR: total },
    });
    setQuoteStatus(saved ? "Quote saved for review. WhatsApp is open; tap Send to deliver it." : "WhatsApp is open. Connect Supabase to save this quote for review.");
    setSavingQuote(false);
  };

  const fields: Array<{ name: keyof Values; label: string; step: string }> = [
    { name: "length", label: "Length", step: "any" },
    { name: "width", label: "Width", step: "any" },
    { name: "height", label: "Height", step: "any" },
    { name: "quantity", label: "Quantity", step: "1" },
  ];

  return <section className="rounded-[28px] bg-[#f5eee7] p-6 md:p-10" aria-labelledby="box-calculator-title">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><span className="eyebrow !text-[#98643e]">Custom & bulk orders</span><h2 id="box-calculator-title" className="section-title mt-4">Estimate your box price.</h2></div>
      <p className="rounded-full bg-white px-5 py-3 text-sm font-bold text-[#81512f]">Starting at {formatINR(PRICING.woodenBox.perCFT)} per CFT</p>
    </div>
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_.9fr]">
      <div className="rounded-2xl bg-white p-5 md:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-bold">Box dimensions</h3><div className="flex rounded-full bg-[#f2eee9] p-1" role="group" aria-label="Dimension unit">{(["inches", "cm", "feet"] as Unit[]).map(option => <button key={option} type="button" onClick={() => setUnit(option)} aria-pressed={unit === option} className={`rounded-full px-3 py-2 text-xs font-bold transition ${unit === option ? "bg-[#81512f] text-white" : "text-[#786b60]"}`}>{option}</button>)}</div></div>
        <div className="grid gap-4 sm:grid-cols-2">{fields.map(({ name, label, step }) => <div key={name}><label htmlFor={`box-${name}`}>{label}{name !== "quantity" ? ` (${unitNames[unit]})` : ""}</label><input id={`box-${name}`} type="number" min="0.01" step={step} inputMode="decimal" {...register(name, { valueAsNumber: true })} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `box-${name}-error` : undefined}/>{errors[name] && <p className="mt-1 text-xs text-red-700" id={`box-${name}-error`} role="alert">{errors[name]?.message}</p>}</div>)}</div>
        <div className="mt-6 space-y-3 border-t border-[#ede5dc] pt-5 text-sm"><div className="flex justify-between gap-3"><span>Volume per box</span><b>{number.format(cft)} CFT</b></div><div className="flex justify-between gap-3"><span>Total volume</span><b>{number.format(totalCft)} CFT</b></div><div className="flex justify-between gap-3"><span>Rate</span><b>{formatINR(PRICING.woodenBox.perCFT)} / CFT</b></div></div>
        <div className="mt-5 rounded-2xl bg-[#3c2b20] p-5 text-white"><span className="text-xs uppercase tracking-widest text-white/65">Estimated total</span><AnimatePresence mode="wait" initial={false}><motion.p key={Math.round(total)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }} aria-live="polite" className="mt-1 text-3xl font-extrabold">{formatINR(total)}</motion.p></AnimatePresence></div>
        <p className="mt-4 text-xs leading-5 text-[#776b60]">Estimated price. Final quote may vary with wood type, finish, and design.</p>
        <button type="button" disabled={!isValid || savingQuote} onClick={sendQuote} className="btn mt-5 !bg-[#128C4A] !text-white disabled:cursor-not-allowed disabled:opacity-55">{savingQuote ? "Preparing quote…" : "Send this quote on WhatsApp"} <ArrowUpRight size={15}/></button>
        {quoteStatus && <p className="mt-3 text-xs text-[#68736d]" role="status" aria-live="polite">{quoteStatus}</p>}
      </div>
      <div><div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#765238]"><Box size={18}/> Live size preview</div><WoodBoxSceneLoader dimensionScale={dimensionsInFeet}/><p className="mt-3 text-xs text-[#776b60]">Drag to rotate. The preview proportions update with your dimensions.</p></div>
    </div>
  </section>;
}
