"use client";
import CountUp from "react-countup"; import { useInView } from "react-intersection-observer";
import { stats } from "@/lib/data";
export default function Stats(){return <div className="grid grid-cols-2 gap-8 md:grid-cols-4">{stats.map(s=><Stat key={s.label} {...s}/>)}</div>}
function Stat({value,suffix,label}:{value:number,suffix:string,label:string}){const {ref,inView}=useInView({triggerOnce:true,threshold:.5});return <div ref={ref}><p className="text-4xl font-extrabold tracking-tight md:text-5xl">{inView?<CountUp end={value} duration={2.2}/>:0}{suffix}</p><p className="mt-2 text-xs font-semibold text-[#77847a]">{label}</p></div>}
