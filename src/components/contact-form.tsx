"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
const schema=z.object({name:z.string().min(2,"Please enter your name"),email:z.string().email("Enter a valid email"),phone:z.string().min(8,"Enter a valid phone number"),service:z.string().min(1,"Choose a service"),message:z.string().min(10,"Please add a little more detail")});
type Values=z.infer<typeof schema>;
export default function ContactForm({defaultService=""}:{defaultService?:string}){
 const {register,handleSubmit,formState:{errors}}=useForm<Values>({resolver:zodResolver(schema),defaultValues:{service:defaultService}});
 const submit=(data:Values)=>{const number=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"919876543210";const msg=`New enquiry for Perfect Industrial Services%0AName: ${data.name}%0AEmail: ${data.email}%0APhone: ${data.phone}%0AService: ${data.service}%0ADetails: ${data.message}`;window.open(`https://wa.me/${number}?text=${msg}`,"_blank","noopener,noreferrer");};
 return <form onSubmit={handleSubmit(submit)} className="surface grid gap-5 p-6 md:p-8">
  <div className="grid gap-5 sm:grid-cols-2"><div><label>Your name</label><input placeholder="Name" {...register("name")}/>{errors.name&&<small className="text-red-600">{errors.name.message}</small>}</div><div><label>Email address</label><input placeholder="you@example.com" {...register("email")}/>{errors.email&&<small className="text-red-600">{errors.email.message}</small>}</div><div><label>Phone number</label><input placeholder="+91" {...register("phone")}/>{errors.phone&&<small className="text-red-600">{errors.phone.message}</small>}</div><div><label>I'm interested in</label><select {...register("service")}><option value="">Select a service</option><option>Tours & Travels</option><option>Wooden Boxes</option><option>No-Chemical Farming</option><option>General enquiry</option></select>{errors.service&&<small className="text-red-600">{errors.service.message}</small>}</div></div>
  <div><label>Tell us a little about your requirement</label><textarea rows={4} placeholder="Share your plans, quantity, destination or questions..." {...register("message")}/>{errors.message&&<small className="text-red-600">{errors.message.message}</small>}</div>
  <button className="btn btn-dark w-fit" type="submit">Send enquiry <Send size={15}/></button><p className="text-xs text-[#7a857d]">Submitting opens WhatsApp with your enquiry details. No data is stored on this website.</p>
 </form>;
}
