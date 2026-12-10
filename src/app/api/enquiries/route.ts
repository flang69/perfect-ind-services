import { NextResponse } from "next/server";
import { z } from "zod";
import { enquirySchema } from "@/lib/enquiry-schema";
import { analyzeEnquiry } from "@/lib/analyze-enquiry";
import { createSupabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
const formSchema = enquirySchema.extend({
  channel: z.enum(["whatsapp", "online"]).default("online"),
  source: z.literal("contact_form").default("contact_form"),
});
const quoteSchema = z.object({
  service: z.enum(["Tours & Travels", "Wooden Boxes"]),
  message: z.string().trim().min(10).max(3000),
  channel: z.literal("whatsapp"),
  source: z.enum(["travel_calculator", "wood_box_calculator"]),
  quoteDetails: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])),
});
const apiSchema = z.union([formSchema, quoteSchema]);

export async function POST(request: Request) {
  const supabase = createSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Enquiry storage is not configured yet." }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = apiSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the enquiry details and try again." }, { status: 400 });
  }

  const analysis = analyzeEnquiry(parsed.data);
  const { error } = await supabase.from("enquiries").insert({
    name: parsed.data.source === "contact_form" ? parsed.data.name : null,
    email: parsed.data.source === "contact_form" ? parsed.data.email : null,
    phone: parsed.data.source === "contact_form" ? parsed.data.phone : null,
    service: parsed.data.service,
    message: parsed.data.message,
    source: parsed.data.source,
    channel: parsed.data.channel,
    requirement_tags: analysis.tags,
    requirement_analysis: analysis,
    quote_details: parsed.data.source === "contact_form" ? {} : parsed.data.quoteDetails,
  });

  if (error) {
    console.error("Supabase enquiry insert failed:", error.message);
    return NextResponse.json({ error: "We could not save your enquiry. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
