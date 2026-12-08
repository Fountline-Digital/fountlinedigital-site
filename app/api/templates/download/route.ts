import { NextResponse } from "next/server";

import { ALL_ZIP_KEY, getEntitlement, releaseAssetUrl } from "@/lib/template-purchase";

// GET /api/templates/download?session_id=cs_...&template=<folder or "all">
// Verifies the Stripe purchase, then redirects to a short-lived download URL.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id");
  const wanted = url.searchParams.get("template") ?? "";

  const entitlement = await getEntitlement(sessionId);
  if (!entitlement.ok) {
    return NextResponse.json({ error: "We couldn't verify this purchase." }, { status: 403 });
  }

  const allowed =
    (wanted === ALL_ZIP_KEY && entitlement.all) ||
    entitlement.templates.some((t) => t.key === wanted);
  if (!allowed) {
    return NextResponse.json({ error: "That template isn't part of this purchase." }, { status: 403 });
  }

  const location = await releaseAssetUrl(wanted);
  if (!location) {
    return NextResponse.json(
      { error: "The download isn't available right now. Email hello@fountlinedigital.com and we'll send it." },
      { status: 503 },
    );
  }
  return NextResponse.redirect(location, 302);
}
