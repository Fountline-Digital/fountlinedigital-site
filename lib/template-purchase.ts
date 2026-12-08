// Server-only (imported only by the download route and thank-you page): checks a Stripe Checkout Session from a template Payment Link and
// fetches the matching zip from the private templates repo's GitHub release.
//
// Env (set in Netlify, never in the repo):
//   STRIPE_SECRET_KEY              restricted key with read access to Checkout Sessions
//   STRIPE_PLINK_TEMPLATE_SINGLE   plink_... id of the $39 single-page Payment Link
//   STRIPE_PLINK_TEMPLATE_MULTI    plink_... id of the $69 multi-page Payment Link
//   STRIPE_PLINK_TEMPLATE_ALL      plink_... id of the $149 all-10 Payment Link
//   GITHUB_TEMPLATES_TOKEN         fine-grained token: Contents read-only on Fountline-Digital/website-templates
//   TEMPLATES_RELEASE_TAG          release holding the zips (default v1.0.0)

import { SITE_TEMPLATES, type SiteTemplate } from "@/lib/templates";

const REPO = "Fountline-Digital/website-templates";
export const ALL_ZIP_KEY = "all";

export type Entitlement =
  | { ok: true; email: string | null; templates: SiteTemplate[]; all: boolean }
  | { ok: false; reason: string };

type StripeSession = {
  id: string;
  payment_status: string;
  payment_link: string | null;
  customer_details?: { email?: string | null } | null;
  custom_fields?: Array<{ key: string; dropdown?: { value?: string | null } | null }>;
};

const SESSION_RE = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;

export async function getEntitlement(sessionId: string | undefined | null): Promise<Entitlement> {
  if (!sessionId || !SESSION_RE.test(sessionId)) return { ok: false, reason: "missing" };
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return { ok: false, reason: "not-configured" };

  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, {
    headers: { Authorization: `Bearer ${key}` },
    cache: "no-store",
  });
  if (!res.ok) return { ok: false, reason: "not-found" };
  const session = (await res.json()) as StripeSession;
  if (session.payment_status !== "paid") return { ok: false, reason: "unpaid" };

  const email = session.customer_details?.email ?? null;
  const link = session.payment_link;
  if (link && link === process.env.STRIPE_PLINK_TEMPLATE_ALL) {
    return { ok: true, email, templates: SITE_TEMPLATES, all: true };
  }
  const kind =
    link && link === process.env.STRIPE_PLINK_TEMPLATE_SINGLE
      ? "single"
      : link && link === process.env.STRIPE_PLINK_TEMPLATE_MULTI
        ? "multi"
        : null;
  if (!kind) return { ok: false, reason: "not-a-template-purchase" };

  // The Payment Link has a dropdown custom field (key "template") whose option values are template folder names.
  const chosen = session.custom_fields?.find((f) => f.key === "template")?.dropdown?.value ?? "";
  const template = SITE_TEMPLATES.find((t) => t.key === chosen && t.kind === kind);
  if (!template) return { ok: false, reason: "no-template-chosen" };
  return { ok: true, email, templates: [template], all: false };
}

/** Short-lived download URL for one release asset (GitHub redirects to a signed storage URL). */
export async function releaseAssetUrl(zipKey: string): Promise<string | null> {
  const token = process.env.GITHUB_TEMPLATES_TOKEN;
  if (!token) return null;
  const tag = process.env.TEMPLATES_RELEASE_TAG || "v1.0.0";
  const gh = { Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28" };

  const rel = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/${encodeURIComponent(tag)}`, {
    headers: { ...gh, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!rel.ok) return null;
  const release = (await rel.json()) as { assets?: Array<{ name: string; url: string }> };
  const name = zipKey === ALL_ZIP_KEY ? "all-templates.zip" : `${zipKey}.zip`;
  const asset = release.assets?.find((a) => a.name === name);
  if (!asset) return null;

  const file = await fetch(asset.url, {
    headers: { ...gh, Accept: "application/octet-stream" },
    redirect: "manual",
    cache: "no-store",
  });
  return file.headers.get("location");
}
