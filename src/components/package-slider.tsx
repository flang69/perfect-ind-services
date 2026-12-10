"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css"; import "swiper/css/navigation";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { packages } from "@/lib/data";
export default function PackageSlider(){return <Swiper modules={[Navigation]} navigation spaceBetween={20} slidesPerView={1.1} breakpoints={{640:{slidesPerView:2},1024:{slidesPerView:3}}}>{packages.map(p=><SwiperSlide key={p.name}><article className="group overflow-hidden rounded-[24px] bg-white"><div className="relative h-64 overflow-hidden"><img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-2 text-[10px] font-bold uppercase tracking-wider">{p.tag}</span></div><div className="p-6"><p className="text-xs font-semibold text-[#3875a5]">{p.place} · {p.days}</p><h3 className="mt-2 text-2xl font-bold">{p.name}</h3><p className="mt-2 text-sm leading-6 text-[#758078]">{p.desc}</p><div className="mt-5 flex items-center justify-between"><b className="text-sm">{p.price}</b><Link href="/contact" className="grid h-10 w-10 place-items-center rounded-full bg-[#eaf2f8] text-[#3478aa]"><ArrowUpRight size={18}/></Link></div></div></article></SwiperSlide>)}</Swiper>}
