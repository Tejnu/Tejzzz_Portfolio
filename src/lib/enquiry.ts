export const enquiryTypes = ["Booking", "Collaboration", "Editing", "Something else"] as const;

export interface Enquiry {
  name: string;
  email: string;
  type: string;
  date: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Shared by the form and the API route, so both apply the same rules. */
export function validateEnquiry(raw: unknown): { data: Enquiry; errors: EnquiryErrors } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const oneLine = (v: unknown, max: number) => text(v, max).replace(/[\r\n]+/g, " ");
  const data: Enquiry = {
    name: oneLine(r.name, 120),
    email: oneLine(r.email, 200),
    type: oneLine(r.type, 40),
    date: oneLine(r.date, 40),
    message: text(r.message, 5000),
  };
  const errors: EnquiryErrors = {};
  if (!data.name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email address.";
  if (!(enquiryTypes as readonly string[]).includes(data.type)) errors.type = "Choose an enquiry type.";
  if (data.message.length < 10) errors.message = "Add a few details about the project.";
  return { data, errors };
}

export function enquiryBody(e: Enquiry) {
  const head = [`Name: ${e.name}`, `Email: ${e.email}`, `Enquiry: ${e.type}`];
  if (e.date) head.push(`Date: ${e.date}`);
  return `${head.join("\n")}\n\n${e.message}`;
}
