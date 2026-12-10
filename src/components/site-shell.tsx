"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, ArrowUpRight, Phone, Sun, Moon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import SmoothScroll from "./smooth-scroll";
import SiteEffects from "./site-effects";
import { BUSINESS, businessPhoneHref, businessWhatsAppNumber } from "@/lib/business";

const links=[["Home","/"],["Tours & Travels","/travel"],["Wooden Boxes","/wooden-boxes"],["No-Chemical Farming","/farming"],["Pricing","/pricing"],["Contact","/contact"]];
export default function SiteShell({children}:{children:React.ReactNode}){
 const [open,setOpen]=useState(false); const [dark,setDark]=useState(false); const [language,setLanguage]=useState("EN"); const path=usePathname();
 const wa=businessWhatsAppNumber();
 useEffect(()=>setOpen(false),[path]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light";},[dark]);
 useEffect(()=>{document.documentElement.lang=language==="हि"?"hi":language==="मर"?"mr":"en";},[language]);
 return <><SmoothScroll/><SiteEffects/><header className="fixed top-0 z-50 w-full border-b border-black/5 bg-[var(--paper)]/90 backdrop-blur-xl">
  <div className="container flex h-[76px] items-center justify-between">
   <Link href="/" aria-label="Perfect Industrial Services home" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#17211d] text-sm font-extrabold text-white">PI</span><span className="leading-tight"><b className="block text-sm tracking-tight">PERFECT INDUSTRIAL</b><small className="text-[10px] tracking-[.2em] text-[#738077]">SERVICES</small></span></Link>
   <nav className="hidden items-center gap-6 lg:flex">{links.map(([n,h])=><Link key={h} href={h} className={`text-[12px] font-semibold transition-colors ${path===h?"text-[#2d7650]":"text-[#657168] hover:text-[#17211d]"}`}>{n}</Link>)}</nav>
   <div className="flex items-center gap-2"><label className="sr-only" htmlFor="language">Language</label><select id="language" aria-label="Choose language" value={language} onChange={e=>setLanguage(e.target.value)} className="!w-auto !rounded-full !border-0 !bg-transparent !p-2 text-xs font-bold"><option>EN</option><option>हि</option><option>मर</option></select><button className="rounded-full p-2" aria-label={dark?"Switch to light mode":"Switch to dark mode"} onClick={()=>setDark(!dark)}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button><Link href="/contact" className="btn btn-dark hidden !px-5 !py-3 md:inline-flex">Get a quote <ArrowUpRight size={15}/></Link><button aria-label="Toggle navigation" onClick={()=>setOpen(!open)} className="rounded-full border border-black/10 p-2 lg:hidden">{open?<X/>:<Menu/>}</button></div>
  </div>
 <AnimatePresence>{open&&<motion.nav initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-black/5 bg-[var(--paper)] lg:hidden"><div className="container flex flex-col py-4">{links.map(([n,h])=><Link key={h} href={h} className="border-b border-black/5 py-4 text-sm font-semibold">{n}</Link>)}</div></motion.nav>}</AnimatePresence>
 </header><main className="pt-[76px]"><AnimatePresence mode="wait"><motion.div key={path} initial={false} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.28}}>{children}</motion.div></AnimatePresence></main>
 <div className="overflow-hidden bg-[#17211d] py-3 text-white"><div className="marquee-track" aria-label="Tours, Wooden Boxes, Organic Farming"><span>Tours <i>•</i> Wooden Boxes <i>•</i> Organic Farming <i>•</i> Tours <i>•</i> Wooden Boxes <i>•</i> Organic Farming <i>•</i></span><span aria-hidden="true">Tours <i>•</i> Wooden Boxes <i>•</i> Organic Farming <i>•</i> Tours <i>•</i> Wooden Boxes <i>•</i> Organic Farming <i>•</i></span></div></div>
 <footer className="bg-[#17211d] py-14 text-white"><div className="container grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]"><div><p className="text-xs font-bold tracking-[.2em] text-[#a8c5af]">{BUSINESS.legalName}</p><h3 className="mt-4 max-w-sm text-3xl font-semibold">Three services. One promise: doing things thoughtfully.</h3><p className="mt-4 max-w-sm text-sm leading-7 text-white/55">Travel better. Package smarter. Grow naturally.</p></div><div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/40">Explore</p>{links.slice(1).map(([n,h])=><Link key={h} href={h} className="block py-2 text-sm text-white/75 hover:text-white">{n}</Link>)}</div><div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/40">Get in touch</p><p className="text-sm leading-7 text-white/70">Tell us what you have in mind. We’ll help you find the right solution.</p><a href={businessPhoneHref()} className="mt-3 block text-sm text-white/85">{BUSINESS.phone}</a><a href={`mailto:${BUSINESS.email}`} className="mt-2 block text-sm text-white/85">{BUSINESS.email}</a><p className="mt-3 text-xs text-white/55">GSTIN: {BUSINESS.gstin}</p><Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#b9d8c1]">Start an enquiry <ArrowUpRight size={15}/></Link></div></div><div className="container mt-12 border-t border-white/10 pt-6 text-xs text-white/35">© {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.</div></footer>
 <a href={`https://wa.me/${wa}?text=${encodeURIComponent("Hello Perfect Industrial Services, I would like to enquire.")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"><MessageCircle size={25}/></a>
 <Link href="/contact" className="fixed bottom-6 left-5 z-50 hidden items-center gap-2 rounded-full bg-[#17211d] px-5 py-4 text-sm font-bold text-white shadow-xl sm:flex">Get a quote <ArrowUpRight size={16}/></Link>
 <a href={businessPhoneHref()} aria-label={`Call ${BUSINESS.legalName}`} className="fixed bottom-6 left-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#17211d] text-white shadow-xl sm:hidden"><Phone size={21}/></a>
 </>;
}
