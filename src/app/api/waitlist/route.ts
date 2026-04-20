import { NextResponse } from "next/server";

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

interface WaitlistBody {
  email?: string;
  token?: string;
}

interface TurnstileResponse {
  success: boolean;
  "error-codes"?: string[];
}

async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    // Allow in dev when secret not configured
    return process.env.NODE_ENV !== "production";
  }
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }).toString(),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as TurnstileResponse;
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  let body: WaitlistBody;
  try {
    body = (await request.json()) as WaitlistBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  const token = body.token?.trim();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (!token) {
    return NextResponse.json({ error: "Missing captcha token" }, { status: 400 });
  }

  const human = await verifyTurnstile(token);
  if (!human) {
    return NextResponse.json({ error: "Captcha failed" }, { status: 400 });
  }

  // TODO: persist email — wire to Resend, Supabase, Mailchimp, Notion, etc.
  // Example: await fetch("https://api.resend.com/audiences/.../contacts", { ... })
  console.log("[waitlist] new signup:", email);

  return NextResponse.json({ ok: true });
}
