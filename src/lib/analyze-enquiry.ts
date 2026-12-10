import type { EnquiryInput } from "@/lib/enquiry-schema";

const serviceTags: Record<EnquiryInput["service"], Array<[string, RegExp]>> = {
  "Tours & Travels": [
    ["local travel", /\blocal\b|\bpune\b|\bmumbai\b/i],
    ["outstation", /outstation|intercity|out of station/i],
    ["airport transfer", /airport|flight|pickup|drop/i],
    ["tour package", /tour|holiday|itinerary|sightseeing|package/i],
    ["vehicle request", /car|cab|taxi|bus|tempo|vehicle/i],
  ],
  "Wooden Boxes": [
    ["custom dimensions", /dimension|size|\d+(?:\.\d+)?\s*(?:inches|inch|cm|feet|ft)?\s*[x×]\s*\d/i],
    ["bulk order", /bulk|wholesale|\b\d+\s*(?:boxes|box|crates|crate|pieces|pcs)\b/i],
    ["export packaging", /export|shipping|dispatch|freight/i],
    ["crate or pallet", /crate|pallet|base|skid/i],
    ["protective packaging", /protect|packing|packaging|heavy.?duty/i],
    ["wood treatment", /fumigat|ispm|treatment|heat.?treat/i],
  ],
  "No-Chemical Farming": [
    ["fresh produce", /produce|vegetable|fruit|fresh|farm.?produce/i],
    ["organic interest", /organic|chemical.?free|no.?chemical|natural/i],
    ["recurring supply", /subscription|weekly|monthly|regular|recurring/i],
    ["delivery request", /delivery|deliver|pickup|collection/i],
  ],
  "General enquiry": [["general enquiry", /./]],
};

const locations = [
  "Pune", "Mumbai", "Nashik", "Nagpur", "Aurangabad", "Kolhapur", "Delhi", "New Delhi",
  "Bengaluru", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Jaipur",
  "Surat", "Indore", "Bhopal", "Goa", "Panaji", "Thane", "Navi Mumbai", "Lonavala",
  "Mahabaleshwar", "Ratnagiri", "Konkan", "Manali", "Shimla", "Udaipur", "Pune",
];

const firstNumber = (value: string | undefined) => value ? Number(value.replace(/,/g, "")) : null;

export function analyzeEnquiry(data: Pick<EnquiryInput, "service" | "message">) {
  const text = data.message;
  const tags = serviceTags[data.service].filter(([, pattern]) => pattern.test(text)).map(([tag]) => tag);
  const budget = text.match(/(?:₹|\brs\.?\s*)([\d,]+(?:\.\d{1,2})?)/i)?.[1];
  const quantity = text.match(/\b(?:quantity|qty)\s*[:=-]?\s*(\d{1,6})\b/i)?.[1]
    ?? text.match(/\b(\d{1,6})\s*(?:boxes|box|crates|crate|pieces|pcs|units|people|persons|passengers|travellers|travelers|kg|kgs|bags)\b/i)?.[1];
  const dimensions = text.match(/\b(\d+(?:\.\d+)?)\s*(?:inches|inch|in|cm|feet|ft)?\s*[x×]\s*(\d+(?:\.\d+)?)\s*(?:inches|inch|in|cm|feet|ft)?\s*[x×]\s*(\d+(?:\.\d+)?)(?:\s*(inches|inch|in|cm|feet|ft))?\b/i);
  const tripDays = text.match(/\b(\d{1,3})\s*(?:days?|nights?)\b/i)?.[1];
  const distanceKm = text.match(/\b(\d+(?:\.\d+)?)\s*(?:km|kilomet(?:er|re)s?)\b/i)?.[1];
  const mentionedLocations = [...new Set(locations.filter(location => new RegExp(`\\b${location.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text)))];
  const amount = firstNumber(budget);

  return {
    needCategory: data.service === "Tours & Travels" ? "trip_planning" : data.service === "Wooden Boxes" ? "packaging_quote" : data.service === "No-Chemical Farming" ? "produce_supply" : "general_service",
    tags: tags.length ? tags : ["needs review"],
    urgency: /urgent|asap|immediately|as soon as possible|today|tomorrow/i.test(text) ? "urgent" : "normal",
    budgetINR: Number.isFinite(amount) ? amount : null,
    quantity: quantity ? Number(quantity) : null,
    dimensions: dimensions ? { length: Number(dimensions[1]), width: Number(dimensions[2]), height: Number(dimensions[3]), unit: dimensions[4] ?? null } : null,
    tripDays: tripDays ? Number(tripDays) : null,
    travelDistanceKm: distanceKm ? Number(distanceKm) : null,
    mentionedLocations,
    analysisMethod: "keyword_rules_v1",
  };
}
