// The 10 Fountline website templates (repo: Fountline-Digital/website-templates).
// Used by /templates, the purchase thank-you page and /api/templates/download.

export type TemplateKind = "single" | "multi";

export type SiteTemplate = {
  /** Folder name in the templates repo; also the dropdown value on the Stripe Payment Link. */
  key: string;
  name: string;
  kind: TemplateKind;
  bestFor: string;
  pages: string[];
};

export const SITE_TEMPLATES: SiteTemplate[] = [
  {
    key: "single-01-service-pro",
    name: "Service Pro",
    kind: "single",
    bestFor: "Plumbers, HVAC, electricians, cleaners and other home services",
    pages: ["Services", "About", "Reviews", "Service area and hours", "Contact form"],
  },
  {
    key: "single-02-restaurant-cafe",
    name: "Restaurant / Cafe",
    kind: "single",
    bestFor: "Cafes, coffee shops, bakeries and small restaurants",
    pages: ["Full menu", "Our story", "Photo gallery", "Hours and directions", "Catering form"],
  },
  {
    key: "single-03-salon-barber",
    name: "Salon / Barber",
    kind: "single",
    bestFor: "Salons, barbershops, nail and lash studios, small spas",
    pages: ["Services and prices", "Team", "Recent work", "Policies", "Book button"],
  },
  {
    key: "single-04-contractor-portfolio",
    name: "Contractor Portfolio",
    kind: "single",
    bestFor: "Remodelers, builders, roofers and landscapers",
    pages: ["Project portfolio", "Process", "Services", "Reviews", "Estimate form"],
  },
  {
    key: "single-05-nonprofit-church",
    name: "Nonprofit / Church",
    kind: "single",
    bestFor: "Churches, ministries and small nonprofits",
    pages: ["Service times", "What to expect", "Ministries", "Events", "Give button"],
  },
  {
    key: "multi-06-small-business",
    name: "Small Business",
    kind: "multi",
    bestFor: "Most local businesses that need more than one page",
    pages: ["Home", "Services", "About", "Contact"],
  },
  {
    key: "multi-07-professional-services",
    name: "Professional Services",
    kind: "multi",
    bestFor: "Accountants, attorneys, advisors and consultants",
    pages: ["Home", "Services", "Team bios", "Consultation request"],
  },
  {
    key: "multi-08-restaurant",
    name: "Restaurant",
    kind: "multi",
    bestFor: "Sit-down restaurants, bars and breweries",
    pages: ["Home", "Menus", "Our story", "Private events", "Visit and reservations"],
  },
  {
    key: "multi-09-fitness-studio",
    name: "Fitness Studio",
    kind: "multi",
    bestFor: "Gyms, yoga, pilates, martial arts and training studios",
    pages: ["Home", "Class schedule", "Pricing", "Coaches", "Free class form"],
  },
  {
    key: "multi-10-retail",
    name: "Retail",
    kind: "multi",
    bestFor: "Boutiques, gift and home shops, independent stores",
    pages: ["Home", "Shop by category", "Our story", "Visit and contact"],
  },
];

export const TEMPLATE_PRICES = { single: "$39", multi: "$69", all: "$149" } as const;

/** Base URL of the live demos (one Netlify site serving every template folder). */
export const DEMO_BASE_URL =
  process.env.NEXT_PUBLIC_TEMPLATE_DEMO_URL ?? "https://demos.fountlinedigital.com";

export const demoUrl = (key: string) => `${DEMO_BASE_URL.replace(/\/$/, "")}/${key}/`;

/** Stripe Payment Links. Empty until they are created in Stripe; buy buttons hide when empty. */
export const PAYMENT_LINKS = {
  single: process.env.NEXT_PUBLIC_STRIPE_LINK_TEMPLATE_SINGLE ?? "",
  multi: process.env.NEXT_PUBLIC_STRIPE_LINK_TEMPLATE_MULTI ?? "",
  all: process.env.NEXT_PUBLIC_STRIPE_LINK_TEMPLATE_ALL ?? "",
};

export const templateByKey = (key: string) => SITE_TEMPLATES.find((t) => t.key === key);
