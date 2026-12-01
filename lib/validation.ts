import { z } from "zod";

export const attributionSchema = z.object({
  source_channel: z.string().max(120).optional().default("direct"),
  utm_source: z.string().max(120).nullable().optional(),
  utm_medium: z.string().max(120).optional().nullable(),
  utm_campaign: z.string().max(160).optional().nullable(),
  utm_term: z.string().max(160).optional().nullable(),
  utm_content: z.string().max(160).optional().nullable(),
  referrer: z.string().max(500).optional().nullable(),
  landing_path: z.string().max(300).optional().nullable(),
});

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  company: z.string().trim().min(1, "Please enter your company name.").max(160),
  service_interest: z
    .string()
    .trim()
    .min(1, "Please select a service or choose I'm not sure yet.")
    .max(120),
  business_goal: z
    .string()
    .trim()
    .min(10, "Please share a short description of your business goal (at least 10 characters).")
    .max(2000),
  website_url: z
    .string()
    .trim()
    .max(300)
    .optional()
    .or(z.literal("")),
  role: z.string().trim().max(120).optional().or(z.literal("")),
  budget_range: z.string().trim().max(120).optional().or(z.literal("")),
  start_timeline: z.string().trim().max(120).optional().or(z.literal("")),
  alternative_times_requested: z.boolean().optional().default(false),
  preferred_times: z.string().trim().max(500).optional().or(z.literal("")),
  consent_accepted: z.literal(true, {
    errorMap: () => ({
      message: "Please acknowledge the privacy policy before submitting.",
    }),
  }),
  policy_version: z.string().max(60).optional().default("2026-01-draft"),
  idempotency_key: z.string().min(8).max(128).optional(),
  honeypot: z.string().max(200).optional().default(""),
  attribution: attributionSchema.optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  enquiry_type: z
    .string()
    .trim()
    .min(1, "Please choose an enquiry type.")
    .max(100),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a brief message (at least 10 characters).")
    .max(3000),
  consent_accepted: z.literal(true, {
    errorMap: () => ({
      message: "Please acknowledge the privacy policy before submitting.",
    }),
  }),
  policy_version: z.string().max(60).optional().default("2026-01-draft"),
  idempotency_key: z.string().min(8).max(128).optional(),
  honeypot: z.string().max(200).optional().default(""),
  attribution: attributionSchema.optional(),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
