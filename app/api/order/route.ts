import { createClient } from "@/lib/supabase";
import { type NextRequest, NextResponse } from "next/server";

type OrderPayload = {
  first_name: string;
  last_name: string;
  email: string;
  bike_model?: string;
  message?: string;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body: unknown): OrderPayload | { error: string } {
  if (typeof body !== "object" || body === null) {
    return { error: "Ungültige Anfrage." };
  }
  const b = body as Record<string, unknown>;

  const first_name = String(b.first_name ?? "").trim();
  const last_name = String(b.last_name ?? "").trim();
  const email = String(b.email ?? "").trim();
  const bike_model = String(b.bike_model ?? "").trim();
  const message = String(b.message ?? "").trim();

  if (!first_name || !last_name) {
    return { error: "Bitte Vor- und Nachname angeben." };
  }
  if (!emailRe.test(email)) {
    return { error: "Bitte eine gültige E-Mail-Adresse angeben." };
  }

  return {
    first_name,
    last_name,
    email,
    bike_model: bike_model || undefined,
    message: message || undefined,
  };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Anfrage konnte nicht gelesen werden." },
      { status: 400 },
    );
  }

  const result = validate(body);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const supabase = createClient();

  // Graceful fallback (Phase 1): no Supabase configured → log + succeed.
  if (!supabase) {
    console.info("[order] (no Supabase configured) new order:", result);
    return NextResponse.json({ success: true });
  }

  const { error } = await supabase.from("orders").insert([result]);

  if (error) {
    console.error("[order] Supabase insert failed:", error.message);
    return NextResponse.json(
      { error: "Bestellung konnte nicht gespeichert werden." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}
