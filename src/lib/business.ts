export const BUSINESS = {
  legalName: "PERFECT INDUSTRIAL SERVICES",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "9921161297",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919921161297",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "perfectservices25@yahoo.co.in",
  gstin: process.env.NEXT_PUBLIC_GSTIN || "27ARDPP7670F1ZI",
} as const;

const digitsOnly = (value: string) => value.replace(/\D/g, "");

export const businessPhoneHref = () => {
  const digits = digitsOnly(BUSINESS.phone);
  return `tel:+${digits.length === 10 ? `91${digits}` : digits}`;
};

export const businessWhatsAppNumber = () => {
  const digits = digitsOnly(BUSINESS.whatsapp);
  return digits.length === 10 ? `91${digits}` : digits;
};
