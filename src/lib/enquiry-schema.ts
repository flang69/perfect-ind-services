import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(254),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(32),
  service: z.enum(["Tours & Travels", "Wooden Boxes", "No-Chemical Farming", "General enquiry"], {
    error: "Choose a service",
  }),
  message: z.string().trim().min(10, "Please add a little more detail").max(3000),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
