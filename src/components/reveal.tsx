"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Reveal({children,className=""}:{children:React.ReactNode,className?:string}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger); if(!ref.current)return; const ctx=gsap.context(()=>{gsap.fromTo(ref.current,{y:35,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",scrollTrigger:{trigger:ref.current,start:"top 88%",once:true}});},ref);return()=>ctx.revert();},[]);
 return <div ref={ref} className={className}>{children}</div>;
}
