import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "").trim();
    const country = String(body.country ?? "").trim();

    if (!fullName || !email || !email.includes("@") || !country) {
      return NextResponse.json(
        { ok: false, error: "Missing required contact fields." },
        { status: 400 }
      );
    }

    const referenceId = `BNP-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
