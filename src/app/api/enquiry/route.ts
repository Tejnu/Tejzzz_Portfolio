import { enquiryBody, validateEnquiry } from "@/lib/enquiry";

/**
 * Sends enquiries by email through Resend. Needs RESEND_API_KEY and ENQUIRY_TO (see .env.example).
 * Without them it answers 503 and the form offers the visitor a pre-filled email instead.
 */
export async function POST(request: Request) {
  const raw = await request.json().catch(() => null);

  // Honeypot: people never see this field, so anything in it is a bot.
  if (raw && typeof raw === "object" && (raw as { company?: string }).company) {
    return Response.json({ ok: true });
  }

  const { data, errors } = validateEnquiry(raw);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO) {
    console.error("Enquiry not sent: RESEND_API_KEY or ENQUIRY_TO is not set.");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM || "Tejzzz Website <onboarding@resend.dev>",
        to: [ENQUIRY_TO],
        reply_to: data.email,
        subject: `${data.type} enquiry from ${data.name}`,
        text: enquiryBody(data),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("Enquiry not sent:", err);
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
