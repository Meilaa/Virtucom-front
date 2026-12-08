import { NextResponse } from "next/server";
import { INQUIRY_EMAIL } from "@/lib/phone";

function isValidPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export async function POST(request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Neteisinga užklausa." }, { status: 400 });
  }

  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const device = String(formData.get("device") || "").trim();
  const problem = String(formData.get("problem") || "").trim();
  const photo = formData.get("photo");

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

  const forward = new FormData();
  forward.append("_subject", `Virtucom remonto užklausa: ${device}`);
  forward.append("_template", "table");
  forward.append("_captcha", "false");
  forward.append("Vardas", name || "—");
  forward.append("Telefonas", phone);
  forward.append("Įrenginys", device);
  forward.append("Gedimas", problem);
  forward.append("Šaltinis", "virtucom.lt/#uzklausa");

  if (photo && typeof photo === "object" && "size" in photo && photo.size > 0) {
    if (photo.size > 3 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Nuotrauka turi būti iki 3 MB." },
        { status: 400 }
      );
    }
    forward.append("Nuotrauka", photo, photo.name || "nuotrauka.jpg");
  }

  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(INQUIRY_EMAIL)}`,
      {
        method: "POST",
        body: forward,
        headers: { Accept: "application/json" },
      }
    );

    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error("[inquiry] formsubmit failed", res.status, payload);
      return NextResponse.json(
        {
          error:
            "Nepavyko išsiųsti el. paštu. Paskambinkite arba parašykite mums.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, message: "Užklausa išsiųsta" });
  } catch (err) {
    console.error("[inquiry] send error", err);
    return NextResponse.json(
      {
        error:
          "Nepavyko išsiųsti el. paštu. Paskambinkite arba parašykite mums.",
      },
      { status: 502 }
    );
  }
}
