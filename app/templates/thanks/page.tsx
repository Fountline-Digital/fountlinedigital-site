import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ALL_ZIP_KEY, getEntitlement } from "@/lib/template-purchase";

export const metadata: Metadata = {
  title: "Your template download | Fountline Digital",
  robots: { index: false, follow: false },
};

// Always check the purchase fresh.
export const dynamic = "force-dynamic";

const btn =
  "cursor-pointer border border-white bg-white text-black hover:border-zinc-200 hover:bg-zinc-200 hover:text-black";

export default async function TemplateThanksPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionId = Array.isArray(params.session_id) ? params.session_id[0] : params.session_id;
  const entitlement = await getEntitlement(sessionId);
  const dl = (key: string) =>
    `/api/templates/download?session_id=${encodeURIComponent(sessionId ?? "")}&template=${encodeURIComponent(key)}`;

  return (
    <div className="bg-black px-5 pb-20 pt-28 text-white sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-2xl">
        {entitlement.ok ? (
          <>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.23em]">Thank you</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">Your template is ready.</h1>
            <p className="mt-4 text-sm leading-6">
              Bookmark this page: it&apos;s your download link
              {entitlement.email ? ` for ${entitlement.email}` : ""}. Open the README in the
              folder for step-by-step setup.
            </p>

            <ul className="mt-8 space-y-3">
              {entitlement.all ? (
                <li className="flex items-center justify-between gap-4 border border-white p-4">
                  <span className="font-semibold">All 10 templates</span>
                  <a href={dl(ALL_ZIP_KEY)} className={cn(buttonVariants({ size: "default" }), btn)}>
                    <Download className="size-4" aria-hidden="true" />
                    Download all
                  </a>
                </li>
              ) : null}
              {entitlement.templates.map((t) => (
                <li
                  key={t.key}
                  className="flex items-center justify-between gap-4 border border-white/20 bg-white/[0.04] p-4"
                >
                  <span>
                    <span className="font-semibold">{t.name}</span>{" "}
                    <span className="text-white/70">
                      ({t.kind === "single" ? "single-page" : "multi-page"})
                    </span>
                  </span>
                  <a href={dl(t.key)} className={cn(buttonVariants({ size: "sm" }), btn)}>
                    <Download className="size-3.5" aria-hidden="true" />
                    Download
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 border border-white/20 p-5 text-sm leading-6">
              <p className="font-semibold">Rather have us launch it?</p>
              <p className="mt-1 text-white/80">
                Template Launch puts your content, photos and colors into the template and
                gets it live. Single-page from $600, multi-page from $950.
              </p>
              <Link href="/#contact" className="mt-2 inline-block underline underline-offset-4">
                Ask about a Template Launch
              </Link>
            </div>

            <p className="mt-8 text-xs text-white/60">
              Your license covers one website per template. See our{" "}
              <Link href="/terms" className="underline underline-offset-4">
                Terms of Use
              </Link>
              .
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-semibold tracking-[-0.05em]">
              We couldn&apos;t find that purchase.
            </h1>
            <p className="mt-4 text-sm leading-6">
              This page only opens from the checkout confirmation. If you paid and lost the
              link, email{" "}
              <a href="mailto:hello@fountlinedigital.com" className="underline underline-offset-4">
                hello@fountlinedigital.com
              </a>{" "}
              with your receipt and we&apos;ll send your files.
            </p>
            <Link href="/templates" className={cn(buttonVariants({ size: "default" }), btn, "mt-6")}>
              Back to templates
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
