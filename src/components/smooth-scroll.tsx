"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function SmoothScroll(){
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger); const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches; const lenis=new Lenis({duration:reduced?0.01:1.15,smoothWheel:!reduced});
 const tick=(t:number)=>lenis.raf(t*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
 lenis.on("scroll",ScrollTrigger.update);
 return()=>{gsap.ticker.remove(tick);lenis.destroy();};},[]);
 return null;
}
