import { getSiteUrl, isEmailConfigured } from "@/lib/env";

export interface EmailSendResult {
  sent: boolean;
  provider: "resend" | "console";
  error?: string;
}

async function sendEmail(params: {
  to: string;
  subject: string;
  text: string;
}): Promise<EmailSendResult> {
  const provider = process.env.EMAIL_PROVIDER?.trim().toLowerCase();

  if (provider === "resend" && isEmailConfigured()) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM,
          to: [params.to],
          subject: params.subject,
          text: params.text,
        }),
      });

      if (!response.ok) {
        const body = await response.text();
        return {
          sent: false,
          provider: "resend",
          error: `Resend HTTP ${response.status}: ${body.slice(0, 200)}`,
        };
      }

      return { sent: true, provider: "resend" };
    } catch (err) {
      return {
        sent: false,
        provider: "resend",
        error: err instanceof Error ? err.message : "Unknown email error",
      };
    }
  }

  // Console fallback for local development / unconfigured email
  console.info(`[email:console] To=${params.to} Subject="${params.subject}"`);
  return { sent: true, provider: "console" };
}

/**
 * Sends internal staff alert without sensitive lead details in subject line.
 */
export async function sendInternalLeadAlert(params: {
  leadId: string;
  bookingRef: string;
  enquiryType: "consultation" | "contact";
  serviceInterest: string;
}): Promise<EmailSendResult> {
  const recipient = process.env.LEAD_NOTIFICATION_RECIPIENT?.trim();
  if (!recipient) {
    return {
      sent: false,
      provider: "console",
      error: "LEAD_NOTIFICATION_RECIPIENT is not configured",
    };
  }

  const adminUrl = `${getSiteUrl()}/admin/leads/${params.leadId}`;
  const subject = `New DC Growth ${params.enquiryType} enquiry [${params.bookingRef}]`;
  const text = [
    `A new ${params.enquiryType} enquiry has been recorded.`,
    `Reference: ${params.bookingRef}`,
    `Service interest: ${params.serviceInterest}`,
    `Review in staff portal: ${adminUrl}`,
  ].join("\n");

  return sendEmail({ to: recipient, subject, text });
}

export async function sendProspectAcknowledgement(params: {
  to: string;
  name: string;
  bookingRef: string;
  enquiryType: "consultation" | "contact";
}): Promise<EmailSendResult> {
  const subject =
    params.enquiryType === "consultation"
      ? `DC Growth: Consultation request received [${params.bookingRef}]`
      : `DC Growth: Enquiry received [${params.bookingRef}]`;

  const text = [
    `Hi ${params.name},`,
    "",
    "Thank you for reaching out to DC Growth. We have received your submission.",
    `Reference: ${params.bookingRef}`,
    "",
    "Our team reviews every enquiry carefully and will follow up with next steps.",
    "",
    "— DC Growth",
  ].join("\n");

  return sendEmail({ to: params.to, subject, text });
}
