type QuotePayload = {
  service: "Tours & Travels" | "Wooden Boxes";
  message: string;
  source: "travel_calculator" | "wood_box_calculator";
  channel: "whatsapp";
  quoteDetails: Record<string, string | number | boolean | null>;
};

export async function saveQuoteAndOpenWhatsApp(url: string, payload: QuotePayload) {
  const tab = window.open("about:blank", "_blank");
  if (tab) tab.opener = null;
  let saved = false;

  try {
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    saved = response.ok;
  } catch {
    saved = false;
  }

  if (tab) tab.location.replace(url);
  else window.location.assign(url);
  return saved;
}
