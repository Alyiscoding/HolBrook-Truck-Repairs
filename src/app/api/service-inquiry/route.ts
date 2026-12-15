import { shopEmail, vehicleTypes } from "../../contact/inquiry-details";
import services from "../../services/services.json";

const fieldLimits = {
  name: 100,
  phone: 40,
  email: 254,
  company: 100,
  vehicle: 100,
  service: 100,
  location: 160,
  issue: 900,
} as const;

const serviceTitles = new Set(services.map(({ title }) => title));
const sendError = "We couldn’t send your request. Please try again or call the shop.";

function error(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") {
    return error("Submit the request from the service inquiry form.", 415);
  }
  if (Number(request.headers.get("content-length")) > 8192) {
    return error("Your request is too long.", 413);
  }

  const submissionId = request.headers.get("Idempotency-Key");
  if (!submissionId || !/^[a-f\d-]{36}$/i.test(submissionId)) {
    return error("Please refresh the page and try again.", 400);
  }

  const body = await request.text();
  if (body.length > 8192) return error("Your request is too long.", 413);

  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return error("Please check the form and try again.", 400);
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return error("Please check the form and try again.", 400);
  }

  const values = input as Record<string, unknown>;
  if (values.website) return error("Please check the form and try again.", 400);

  const fields = {} as Record<keyof typeof fieldLimits, string>;
  for (const [key, limit] of Object.entries(fieldLimits)) {
    const value = values[key] ?? "";
    if (typeof value !== "string" || value.length > limit) {
      return error("One or more fields are invalid or too long.", 400);
    }
    fields[key as keyof typeof fieldLimits] = value.trim();
  }

  const { name, phone, email, company, vehicle, service, location, issue } = fields;
  const phoneDigits = phone.replace(/\D/g, "");
  if (!name || phoneDigits.length < 7 || !serviceTitles.has(service) || !issue) {
    return error("Enter your name, a valid phone number, a service, and a description.", 400);
  }
  if (email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return error("Enter a valid email address or leave that field blank.", 400);
  }
  if (vehicle && !vehicleTypes.includes(vehicle)) {
    return error("Select a truck or trailer type from the list.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    return error("Online inquiries are temporarily unavailable. Please call or email the shop.", 503);
  }

  const details = [
    ["Full name", name],
    ["Phone number", phone],
    ["Email address", email],
    ["Company name", company],
    ["Truck or trailer type", vehicle],
    ["Required service", service],
    ["Current location", location],
  ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `service-inquiry/${submissionId}`,
      },
      body: JSON.stringify({
        from,
        to: [shopEmail],
        subject: `Service Inquiry - ${service}`,
        text: [...details, "", "Description of the issue", issue].join("\n"),
        ...(email ? { reply_to: email } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Service inquiry email rejected", response.status);
      return error(sendError, 502);
    }

    const result = await response.json() as { id?: string };
    if (!result.id) return error(sendError, 502);
    return Response.json({ ok: true });
  } catch {
    console.error("Service inquiry email request failed");
    return error(sendError, 502);
  }
}
