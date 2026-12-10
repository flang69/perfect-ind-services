export const PRICING = {
  woodenBox: { perCFT: 372 },
  localTravel: {
    baseHours: 8,
    baseKm: 80,
    basePrice: 1800,
    extraKmRate: 16,
    extraHourRate: 200,
  },
  outstation: { price: 5000, unit: "per day" },
} as const;

export const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
