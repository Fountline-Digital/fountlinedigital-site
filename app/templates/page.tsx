import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Download, Rocket } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PAYMENT_LINKS,
  SITE_TEMPLATES,
  TEMPLATE_PRICES,
  demoUrl,
  type SiteTemplate,
} from "@/lib/templates";

export const metadata: Metadata = {
  title: "Website Templates | Fountline Digital",
  description:
    "Ten ready-made websites for local businesses. Download one from $39 and launch it yourself, or have Fountline Digital launch it for you from $600.",
};

const primaryBtn =
  "cursor-pointer border border-white bg-white text-black hover:border-zinc-200 hover:bg-zinc-200 hover:text-black";
const outlineBtn =
  "cursor-pointer border border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white";

const included = [
  "Mobile-ready and fast",
  "Edit one settings file to change every word, photo, and color",
  "Working contact form on Netlify",
  "Search-friendly titles and business details for Google",
  "Setup guide and launch checklist",
  "No monthly website-builder fees",
];

function TemplateCard({ template }: { template: SiteTemplate }) {
  const link = PAYMENT_LINKS[template.kind];
  return (
    <li className="flex flex-col border border-white/20 bg-white/[0.04] p-5 sm:p-6">
      <p className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/70">
        {template.kind === "single" ? "Single-page" : `Multi-page · ${template.pages.length} pages`}
      </p>
      <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">
        {template.name}
      </h3>
      <p className="mt-1 text-sm leading-6 text-white/80">{template.bestFor}</p>
      <ul className="mt-4 space-y-1.5">
        {template.pages.map((page) => (
          <li key={page} className="flex items-center gap-2 text-sm text-white">
            <Check className="size-3.5 shrink-0" aria-hidden="true" />
            {page}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-white">
        <span className="text-2xl font-semibold tracking-[-0.04em]">
          {TEMPLATE_PRICES[template.kind]}
        </span>{" "}
        <span className="text-white/70">download</span>
      </p>
      <div className="mt-4 flex flex-wrap gap-2 pt-1 sm:mt-auto">
        <a
          href={demoUrl(template.key)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "sm" }), outlineBtn)}
        >
          Live demo
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
        {link ? (
          <a href={link} className={cn(buttonVariants({ size: "sm" }), primaryBtn)}>
            Buy and download
          </a>
        ) : null}
      </div>
    </li>
  );
}

export default function TemplatesPage() {
  const single = SITE_TEMPLATES.filter((t) => t.kind === "single");
  const multi = SITE_TEMPLATES.filter((t) => t.kind === "multi");

  return (
    <div className="bg-black px-5 pb-20 pt-28 text-white sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.23em]">
            Website templates
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            A professional website, ready this week.
          </h1>
          <p className="mt-4 text-sm leading-6 sm:text-base">
            Ten templates built for local businesses. Download one and launch it
            yourself, or have us add your content and launch it for you.
          </p>
        </header>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="border border-white/20 bg-white/[0.04] p-6">
            <Download className="size-5" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.03em]">
              Download and launch it yourself
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Single-page {TEMPLATE_PRICES.single} · Multi-page {TEMPLATE_PRICES.multi} · All 10
              for {TEMPLATE_PRICES.all}
            </p>
            <ul className="mt-4 space-y-1.5">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <Check className="size-3.5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-white/70">
              Instant download after checkout. Pick your template from the list on the
              checkout page. One license covers one website. Digital downloads are
              non-refundable, so try the live demos first.
            </p>
          </div>

          <div className="border border-white bg-white/[0.08] p-6">
            <Rocket className="size-5" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.03em]">
              Have us launch it for you
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Template Launch: single-page from $600 · multi-page from $950
            </p>
            <ul className="mt-4 space-y-1.5">
              {[
                "Pick any of the 10 templates",
                "We add your content, photos, and colors",
                "One contact form, mobile-ready",
                "Domain connection and launch",
                "1 revision round",
                "Add a new logo with the Starter Kit: $995",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <Check className="size-3.5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              className={cn(buttonVariants({ size: "default" }), primaryBtn, "mt-5")}
            >
              Start a Template Launch
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-[-0.04em]">Single-page templates</h2>
          <p className="mt-1 text-sm text-white/80">
            Everything on one scrolling page. Best for a focused business with one main
            call to action.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {single.map((t) => (
              <TemplateCard key={t.key} template={t} />
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-[-0.04em]">Multi-page templates</h2>
          <p className="mt-1 text-sm text-white/80">
            Separate pages for services, menus, schedules, and more. Best when you have
            more to say.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {multi.map((t) => (
              <TemplateCard key={t.key} template={t} />
            ))}
          </ul>
        </section>

        {PAYMENT_LINKS.all ? (
          <section className="mt-14 flex flex-col items-start justify-between gap-4 border border-white p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.03em]">
                All 10 templates for {TEMPLATE_PRICES.all}
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Every single-page and multi-page template, with setup guides. One website
                per template.
              </p>
            </div>
            <a href={PAYMENT_LINKS.all} className={cn(buttonVariants({ size: "default" }), primaryBtn)}>
              Buy all 10
            </a>
          </section>
        ) : null}

        <p className="mt-10 text-center text-xs text-white/60">
          By purchasing you agree to the template license in our{" "}
          <Link href="/terms" className="underline underline-offset-4">
            Terms of Use
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
