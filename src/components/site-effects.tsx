"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

export default function SiteEffects(){
 const [loading,setLoading]=useState(false); const [cursor,setCursor]=useState({x:-100,y:-100,label:""}); const path=usePathname();
 useEffect(()=>{setLoading(true);const id=window.setTimeout(()=>setLoading(false),850);return()=>window.clearTimeout(id);},[]);
 useEffect(()=>{
  const fine=window.matchMedia("(pointer:fine)").matches; if(!fine)return;
  const move=(e:PointerEvent)=>setCursor(c=>({...c,x:e.clientX,y:e.clientY}));
  const over=(e:PointerEvent)=>{const el=(e.target as HTMLElement).closest("a,button,[data-cursor]");setCursor(c=>({...c,label:el?.getAttribute("data-cursor")|| (el?"View":"")}));};
  window.addEventListener("pointermove",move);window.addEventListener("pointerover",over);
  return()=>{window.removeEventListener("pointermove",move);window.removeEventListener("pointerover",over)};
 },[]);
 useEffect(()=>{const items=document.querySelectorAll<HTMLElement>(".magnetic");const handlers:Array<()=>void>=[];items.forEach(el=>{const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px, ${(e.clientY-r.top-r.height/2)*.16}px)`};const leave=()=>el.style.transform="";el.addEventListener("pointermove",move);el.addEventListener("pointerleave",leave);handlers.push(()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",leave)})});return()=>handlers.forEach(fn=>fn())},[path]);
 return <><AnimatePresence>{loading&&<motion.div className="preloader" initial={{opacity:1}} exit={{opacity:0}} transition={{duration:.55}}><motion.div initial={{scale:.88,opacity:0}} animate={{scale:1,opacity:1}} className="preloader-mark"><span>PI</span><small>PERFECT INDUSTRIAL SERVICES</small></motion.div></motion.div>}</AnimatePresence><motion.div className="custom-cursor" animate={{x:cursor.x,y:cursor.y,scale:cursor.label?1:0.35}} transition={{type:"spring",damping:24,stiffness:260}}>{cursor.label}</motion.div></>;
}
