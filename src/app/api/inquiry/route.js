import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { INQUIRY_EMAIL } from "@/lib/phone";

function isValidPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

async function getResendApiKey() {
  try {
    const { env } = await getCloudflareContext({ async: true });
    if (env?.RESEND_API_KEY) return String(env.RESEND_API_KEY);
  } catch {
    /* local / non-worker */
  }
  return process.env.RESEND_API_KEY || "";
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

  const apiKey = await getResendApiKey();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "El. pašto siuntimas dar nesukonfigūruotas. Paskambinkite arba parašykite mums.",
      },
      { status: 503 }
    );
  }

  const text = [
    "Nauja remonto užklausa iš virtucom.lt",
    "",
    `Vardas: ${name || "—"}`,
    `Telefonas: ${phone}`,
    `Įrenginys: ${device}`,
    "",
    "Gedimas:",
    problem,
  ].join("\n");

  const html = `
    <h2>Nauja remonto užklausa</h2>
    <p><strong>Vardas:</strong> ${escapeHtml(name || "—")}</p>
    <p><strong>Telefonas:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Įrenginys:</strong> ${escapeHtml(device)}</p>
    <p><strong>Gedimas:</strong></p>
    <p>${escapeHtml(problem).replace(/\n/g, "<br>")}</p>
    <p style="color:#666;font-size:12px">Šaltinis: virtucom.lt/#uzklausa</p>
  `;

  /** @type {{filename: string, content: string}[]} */
  const attachments = [];
  if (photo && typeof photo === "object" && "size" in photo && photo.size > 0) {
    if (photo.size > 3 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Nuotrauka turi būti iki 3 MB." },
        { status: 400 }
      );
    }
    const buffer = Buffer.from(await photo.arrayBuffer());
    attachments.push({
      filename: photo.name || "nuotrauka.jpg",
      content: buffer.toString("base64"),
    });
  }

  const payload = {
    from: "Virtucom užklausos <onboarding@resend.dev>",
    to: [INQUIRY_EMAIL],
    reply_to: phone ? undefined : undefined,
    subject: `Virtucom remonto užklausa: ${device}`,
    text,
    html,
    ...(attachments.length ? { attachments } : {}),
  };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error("[inquiry] resend failed", res.status, data);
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

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
