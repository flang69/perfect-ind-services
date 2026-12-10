import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import WoodBoxCalculator from "@/components/wood-box-calculator";
import TravelFareEstimator from "@/components/travel-fare-estimator";
import { PRICING, formatINR } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Rates & Price Calculators",
  description: `Explore Perfect Industrial Services rates: local travel from ${formatINR(PRICING.localTravel.basePrice)}, outstation ${formatINR(PRICING.outstation.price)} ${PRICING.outstation.unit}, and wooden boxes from ${formatINR(PRICING.woodenBox.perCFT)} per CFT.`,
};

const offerSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Offer", name: "Wooden box packaging", price: PRICING.woodenBox.perCFT, priceCurrency: "INR", description: `Starting rate per CFT. Estimate only; final price may vary with wood type, finish, and design.`, priceSpecification: { "@type": "UnitPriceSpecification", price: PRICING.woodenBox.perCFT, priceCurrency: "INR", unitText: "CFT" } },
    { "@type": "Offer", name: "Local travel package", price: PRICING.localTravel.basePrice, priceCurrency: "INR", description: `${PRICING.localTravel.baseHours} hours and ${PRICING.localTravel.baseKm} km; extra km and hours charged separately.` },
    { "@type": "Offer", name: "Outstation travel", price: PRICING.outstation.price, priceCurrency: "INR", description: `Outstation travel ${PRICING.outstation.unit}.` },
  ],
};

export default function PricingPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />
    <section className="bg-[#17211d] py-20 text-white md:py-28"><div className="container"><span className="eyebrow !text-[#b9d8c1]">Perfect Industrial Services</span><h1 className="display mt-6 max-w-4xl">Our rates.<br/><span className="text-[#b9d8c1]">Made clear.</span></h1><p className="mt-6 max-w-xl leading-8 text-white/65">Review starting rates and get a quick estimate for a wooden box or a local and outstation trip.</p><Link href="#calculators" className="btn btn-light mt-8">Go to calculators <ArrowDown size={15}/></Link></div></section>
    <section className="section-pad"><div className="container"><SectionHeading eyebrow="At a glance" title="Rates from one simple price list."/><div className="mt-8 grid gap-4 md:grid-cols-3"><article className="surface p-6"><p className="text-xs font-bold uppercase tracking-widest text-[#3479aa]">Local travel</p><p className="mt-3 text-2xl font-extrabold">{formatINR(PRICING.localTravel.basePrice)}</p><p className="mt-2 text-sm text-[#718087]">{PRICING.localTravel.baseHours} hrs / {PRICING.localTravel.baseKm} km</p><p className="mt-3 text-xs text-[#718087]">Extra {formatINR(PRICING.localTravel.extraKmRate)}/km · {formatINR(PRICING.localTravel.extraHourRate)}/hr</p></article><article className="surface p-6"><p className="text-xs font-bold uppercase tracking-widest text-[#98643e]">Wooden boxes</p><p className="mt-3 text-2xl font-extrabold">{formatINR(PRICING.woodenBox.perCFT)} / CFT</p><p className="mt-2 text-sm text-[#718087]">Starting rate for custom and bulk orders</p></article><article className="surface p-6"><p className="text-xs font-bold uppercase tracking-widest text-[#3479aa]">Outstation</p><p className="mt-3 text-2xl font-extrabold">{formatINR(PRICING.outstation.price)} / {PRICING.outstation.unit.replace("per ", "")}</p><p className="mt-2 text-sm text-[#718087]">Toll, parking, and driver allowances extra</p></article></div><p className="mt-5 text-sm text-[#718087]">Farming produce is priced seasonally. Contact us for current availability and rates.</p></div></section>
    <section id="calculators" className="section-pad pt-0"><div className="container space-y-10"><TravelFareEstimator/><WoodBoxCalculator/></div></section>
    <section className="pb-20"><div className="container flex flex-wrap items-center justify-center gap-3"><Link href="/travel#fare-estimator" className="btn btn-outline">Tours & Travels <ArrowUpRight size={15}/></Link><Link href="/wooden-boxes#box-calculator" className="btn btn-outline">Wooden Boxes <ArrowUpRight size={15}/></Link></div></section>
  </>;
}
