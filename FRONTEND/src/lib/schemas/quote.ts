import { z } from "zod";

export const quoteItemSchema = z.object({
  productId: z.string().nullable(),
  productName: z.string().min(1, "Product name is required"),
  sizeSelected: z.string().min(1, "Size is required"),
  materialSelected: z.string().min(1, "Material is required"),
  gsmSelected: z.string().min(1, "GSM is required"),
  printOption: z.enum(["PLAIN", "1_COLOR", "2_COLOR", "FULL_CMYK"]),
  finishOption: z.enum(["NONE", "MATTE", "GLOSS", "FOIL", "GREASE_RESIST"]),
  hasWindow: z.boolean(),
  quantity: z.number().int().positive("Quantity must be greater than 0"),
  needsDesignHelp: z.boolean(),
  artworkFilePath: z.string().optional(),
});

export const quoteRequestSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  phone: z.string().min(8, "Valid phone/WhatsApp number is required"),
  email: z.string().email("Valid email address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().min(4, "Pincode is required"),
  gstin: z.string().optional(),
  targetDeliveryDate: z.string().optional(),
  clientNotes: z.string().optional(),
  turnstileToken: z.string().optional(),
  items: z.array(quoteItemSchema).min(1, "Add at least one box item"),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type QuoteItemInput = z.infer<typeof quoteItemSchema>;
