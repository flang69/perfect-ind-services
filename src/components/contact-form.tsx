"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Database, MessageCircle, Send } from "lucide-react";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { businessWhatsAppNumber } from "@/lib/business";

const serviceOptions: EnquiryInput["service"][] = ["Tours & Travels", "Wooden Boxes", "No-Chemical Farming", "General enquiry"];

function buildWhatsAppUrl(data: EnquiryInput) {
  const message = `New enquiry for ${data.service}\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nDetails: ${data.message}`;
  return `https://wa.me/${businessWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

async function saveEnquiry(data: EnquiryInput, channel: "whatsapp" | "online") {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, channel, source: "contact_form" }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "We could not save your enquiry.");
}

export default function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [delivery, setDelivery] = useState<"whatsapp" | "online">("whatsapp");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [savedEnquiry, setSavedEnquiry] = useState<EnquiryInput | null>(null);
  const initialService = serviceOptions.find(option => option === defaultService) ?? "";
  const { register, handleSubmit, formState: { errors } } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema) as Resolver<EnquiryInput>,
    defaultValues: { service: initialService || undefined },
  });

  const submit = async (data: EnquiryInput) => {
    setSavedEnquiry(data);
    setStatusMessage("");
    if (delivery === "whatsapp") {
      setStatus("sending");
      const whatsappTab = window.open("about:blank", "_blank");
      if (whatsappTab) whatsappTab.opener = null;
      try {
        await saveEnquiry(data, "whatsapp");
        setStatus("success");
        setStatusMessage("Enquiry saved. WhatsApp is open in a new tab; tap Send there to deliver it.");
      } catch {
        setStatus("error");
        setStatusMessage("WhatsApp will open, but we could not save a copy to the website. Connect Supabase to enable enquiry storage.");
      }
      const url = buildWhatsAppUrl(data);
      if (whatsappTab) whatsappTab.location.replace(url);
      else window.location.assign(url);
      return;
    }

    setStatus("sending");
    try {
      await saveEnquiry(data, "online");
      setStatus("success");
      setStatusMessage("Your enquiry has been received. You can also send it to us on WhatsApp.");
    } catch {
      setStatus("error");
      setStatusMessage("We couldn’t save your enquiry right now. You can send these details directly on WhatsApp.");
    }
  };

  const selectDelivery = (choice: "whatsapp" | "online") => {
    setDelivery(choice);
    setStatus("idle");
    setStatusMessage("");
  };

  const whatsappUrl = savedEnquiry ? buildWhatsAppUrl(savedEnquiry) : undefined;

  return <form onSubmit={handleSubmit(submit)} className="surface grid gap-5 p-6 md:p-8">
    <div className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="enquiry-name">Your name</label><input id="enquiry-name" autoComplete="name" placeholder="Name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "enquiry-name-error" : undefined} {...register("name")}/>{errors.name && <small id="enquiry-name-error" role="alert" className="text-red-600">{errors.name.message}</small>}</div>
      <div><label htmlFor="enquiry-email">Email address</label><input id="enquiry-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "enquiry-email-error" : undefined} {...register("email")}/>{errors.email && <small id="enquiry-email-error" role="alert" className="text-red-600">{errors.email.message}</small>}</div>
      <div><label htmlFor="enquiry-phone">Phone number</label><input id="enquiry-phone" type="tel" autoComplete="tel" placeholder="+91" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "enquiry-phone-error" : undefined} {...register("phone")}/>{errors.phone && <small id="enquiry-phone-error" role="alert" className="text-red-600">{errors.phone.message}</small>}</div>
      <div><label htmlFor="enquiry-service">I’m interested in</label><select id="enquiry-service" aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "enquiry-service-error" : undefined} {...register("service")}><option value="">Select a service</option>{serviceOptions.map(option => <option key={option}>{option}</option>)}</select>{errors.service && <small id="enquiry-service-error" role="alert" className="text-red-600">{errors.service.message}</small>}</div>
    </div>
    <div><label htmlFor="enquiry-message">Tell us a little about your requirement</label><textarea id="enquiry-message" rows={4} placeholder="Share your plans, quantity, destination or questions..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "enquiry-message-error" : undefined} {...register("message")}/>{errors.message && <small id="enquiry-message-error" role="alert" className="text-red-600">{errors.message.message}</small>}</div>
    <fieldset className="grid gap-3 border-0 p-0">
      <legend className="mb-2 text-sm font-bold text-[#46534a]">How would you like to send this enquiry?</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${delivery === "whatsapp" ? "border-[#25D366] bg-[#effbf3]" : "border-[#dfe5df] bg-white"}`}>
          <input type="radio" name="delivery" value="whatsapp" checked={delivery === "whatsapp"} onChange={() => selectDelivery("whatsapp")} className="!mt-1 !h-4 !w-4 !rounded-full !p-0 accent-[#25D366]"/>
          <span><span className="flex items-center gap-2 text-sm font-bold"><MessageCircle size={16} className="text-[#128C4A]"/>Send on WhatsApp</span><span className="mt-1 block text-xs leading-5 text-[#68736d]">Opens WhatsApp with your details ready. Tap Send there to deliver it.</span></span>
        </label>
        <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${delivery === "online" ? "border-[#17211d] bg-[#f3f5f3]" : "border-[#dfe5df] bg-white"}`}>
          <input type="radio" name="delivery" value="online" checked={delivery === "online"} onChange={() => selectDelivery("online")} className="!mt-1 !h-4 !w-4 !rounded-full !p-0 accent-[#17211d]"/>
          <span><span className="flex items-center gap-2 text-sm font-bold"><Database size={16}/>Save online</span><span className="mt-1 block text-xs leading-5 text-[#68736d]">Stores the enquiry online when Supabase is connected.</span></span>
        </label>
      </div>
    </fieldset>
    <button className={`btn w-fit disabled:cursor-wait disabled:opacity-60 ${delivery === "whatsapp" ? "!bg-[#128C4A] !text-white hover:!bg-[#0d753d]" : "btn-dark"}`} type="submit" disabled={status === "sending"}>{status === "sending" ? "Saving enquiry…" : delivery === "whatsapp" ? "Continue to WhatsApp" : "Save enquiry online"} {delivery === "whatsapp" ? <MessageCircle size={16}/> : <Send size={15}/>}</button>
    {statusMessage && <div role={status === "error" ? "alert" : "status"} className={`rounded-xl p-4 text-sm ${status === "error" ? "bg-red-50 text-red-800" : "bg-green-50 text-green-900"}`}>
      <p>{statusMessage}</p>
      {(status === "success" || status === "error") && whatsappUrl && <a className="mt-3 inline-flex font-bold underline underline-offset-4" href={whatsappUrl} target="_blank" rel="noreferrer">Continue on WhatsApp</a>}
    </div>}
    <p className="text-xs text-[#7a857d]">Your details are used to respond to your enquiry. Please don’t include payment or other sensitive information.</p>
  </form>;
}
