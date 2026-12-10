export default function SectionHeading({eyebrow,title,copy,dark=false}:{eyebrow:string,title:string,copy?:string,dark?:boolean}){
 return <div className="max-w-2xl"><span className={`eyebrow ${dark?"!text-white/50":""}`}>{eyebrow}</span><h2 className={`section-title mt-5 ${dark?"text-white":""}`}>{title}</h2>{copy&&<p className={`mt-5 max-w-xl text-base leading-7 ${dark?"text-white/60":"muted"}`}>{copy}</p>}</div>;
}
