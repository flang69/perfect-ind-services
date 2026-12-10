import type { Metadata } from "next";
import { BadgeCheck, Mail, Phone } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import ContactForm from "@/components/contact-form";
import { BUSINESS, businessPhoneHref } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${BUSINESS.legalName} by phone at ${BUSINESS.phone} or email ${BUSINESS.email}. GSTIN ${BUSINESS.gstin}.`,
};

export default function Contact() {
  return <section className="section-pad"><div className="container">
    <SectionHeading eyebrow="Contact us" title="Tell us what you’re looking for." copy="A little detail helps us connect you with the right person and move your enquiry forward."/>
    <div className="mt-12 grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
      <aside className="rounded-[24px] bg-[#17211d] p-8 text-white">
        <h3 className="text-2xl font-bold">Let’s connect.</h3>
        <p className="mt-3 text-sm leading-7 text-white/65">{BUSINESS.legalName} is ready to help with travel, wooden packaging, and farming enquiries.</p>
        <div className="mt-10 space-y-7">
          <div className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10"><Phone size={18}/></span><div><b className="text-sm">Phone</b><a className="mt-1 block text-sm text-white/75 hover:text-white" href={businessPhoneHref()}>{BUSINESS.phone}</a></div></div>
          <div className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10"><Mail size={18}/></span><div><b className="text-sm">Email</b><a className="mt-1 block break-all text-sm text-white/75 hover:text-white" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></div></div>
          <div className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10"><BadgeCheck size={18}/></span><div><b className="text-sm">GST registered business</b><p className="mt-1 text-sm text-white/75">{BUSINESS.legalName}</p><p className="mt-1 text-xs text-white/55">GSTIN: {BUSINESS.gstin}</p></div></div>
        </div>
      </aside>
      <ContactForm/>
    </div>
  </div></section>;
}
