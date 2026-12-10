"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const items=[
 {quote:"The team understood our travel preferences and made the whole trip feel effortless.",name:"Travel client",photo:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80"},
 {quote:"The packaging quality and attention to dimensions made dispatch much easier.",name:"Industrial customer",photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80"},
 {quote:"A refreshing approach to food and farming. Clear, honest and practical.",name:"Farm produce customer",photo:"https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&h=160&q=80"}
];
export default function TestimonialSlider(){return <Swiper modules={[Pagination,Autoplay]} pagination={{clickable:true}} autoplay={{delay:4500,disableOnInteraction:false}} spaceBetween={20}>{items.map(item=><SwiperSlide key={item.name}><div className="mx-auto max-w-3xl px-8 pb-12 pt-4 text-center"><div aria-hidden="true" className="text-5xl text-[#a9c7b0]">“</div><p className="mt-3 text-2xl font-semibold leading-relaxed md:text-3xl">{item.quote}</p><div className="mt-7 inline-flex items-center gap-3 text-left"><Image src={item.photo} alt={`Placeholder portrait for ${item.name}; replace with customer photo`} width={48} height={48} className="h-12 w-12 rounded-full object-cover"/><div><p className="text-xs font-bold">{item.name}</p><p className="mt-1 text-[10px] uppercase tracking-widest text-[#77847a]">Perfect Industrial Services customer</p></div></div></div></SwiperSlide>)}</Swiper>}
