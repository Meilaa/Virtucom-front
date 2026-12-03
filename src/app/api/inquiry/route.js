import { NextResponse } from "next/server";

function isValidPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Neteisinga užklausa." }, { status: 400 });
  }

  const name = String(body?.name || "").trim();
  const phone = String(body?.phone || "").trim();
  const device = String(body?.device || "").trim();
  const problem = String(body?.problem || "").trim();
  const hasPhoto = Boolean(body?.hasPhoto);
  const photoName = String(body?.photoName || "").trim();

  if (!isValidPhone(phone)) {
    return NextResponse.json(
      { error: "Įveskite teisingą telefono numerį." },
      { status: 400 }
    );
  }
  if (!device) {
    return NextResponse.json(
      { error: "Pasirinkite įrenginį." },
      { status: 400 }
    );
  }
  if (problem.length < 10) {
    return NextResponse.json(
      { error: "Aprašykite gedimą bent keliu sakiniais." },
      { status: 400 }
    );
  }

  // Ready for email provider later (Resend / CF Email). Locally we accept and log.
  console.info("[inquiry]", {
    name: name || null,
    phone,
    device,
    problem,
    hasPhoto,
    photoName: photoName || null,
    at: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    message: "Užklausa priimta",
  });
}
