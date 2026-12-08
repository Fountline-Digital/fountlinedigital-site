const offers = [
  {
    title: "Veterans and first responders",
    amount: "10% off",
    detail: "Any fixed-price project. Thank you for your service.",
  },
  {
    title: "Nonprofits and churches",
    amount: "10% off",
    detail: "Any fixed-price project for a registered 501(c)(3).",
  },
  {
    title: "Pay in full up front",
    amount: "5% off",
    detail: "Pay the whole project at signing instead of a 50% deposit.",
  },
  {
    title: "Prepay maintenance",
    amount: "Up to 2 months free",
    detail: "5% off 3 months, 10% off 6 months, or pay for 10 months and get 12.",
  },
  {
    title: "More than one site or app",
    amount: "10% off",
    detail: "Each additional website or app on a maintenance plan.",
  },
  {
    title: "Refer a business",
    amount: "$100 credit",
    detail: "Toward your next invoice when someone you refer becomes a client.",
  },
];

export function WaysToSave() {
  return (
    <section
      id="save"
      className="bg-black px-5 py-20 text-white sm:px-8 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.23em]">
            Ways to save
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
            Good work at a fair price.
          </h2>
          <p className="mt-3 text-sm leading-6 sm:text-base">
            One who-you-are discount and one how-you-pay discount can be combined.
            Bundles include their savings already and can add the pay-in-full discount.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <li
              key={offer.title}
              className="border border-white/20 bg-white/[0.04] p-5"
            >
              <p className="text-2xl font-semibold tracking-[-0.04em]">
                {offer.amount}
              </p>
              <p className="mt-1 text-sm font-semibold">{offer.title}</p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                {offer.detail}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-white/60">
          Discounts apply to fixed-price packages and are not available on
          Enterprise or Custom work. Proof of eligibility may be requested.
        </p>
      </div>
    </section>
  );
}
