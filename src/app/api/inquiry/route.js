import { NextResponse } from "next/server";

/**
 * Inquiry emails are sent from the browser via FormSubmit (Cloudflare Workers
 * cannot call formsubmit.co due to bot protection). This route exists only as
 * a clear 410 if something still posts here.
 */
export async function POST() {
  return NextResponse.json(
    {
      error:
        "Siuntimas vyksta tiesiogiai iš formos. Perkraukite puslapį ir bandykite dar kartą.",
    },
    { status: 410 }
  );
}
