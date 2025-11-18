const plans = [
  {
    id: "starter",
    name: "Creator",
    price: "$0",
    period: "forever",
    description: "Perfect for testing SocialWave with up to 3 projects.",
    features: [
      "Unlimited posts & reels",
      "Basic analytics",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "Pro Studio",
    price: "$29",
    period: "per month",
    description: "Advanced insights, scheduling, and VIP chat access.",
    features: [
      "Advanced analytics dashboard",
      "Schedule up to 30 posts",
      "VIP chat & investor circle",
      "Priority support",
    ],
    isPopular: true,
  },
];

const Upgrade = () => {
  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-4xl w-full flex flex-col gap-6">
          <div className="text-center">
            <p className="h3-bold">Upgrade to SocialWave Pro</p>
            <p className="text-light-4 text-sm max-w-2xl mx-auto">
              Unlock deeper analytics, automated campaigns, and premium support
              crafted for serious creators.
            </p>
          </div>

          <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
            {plans.map((plan) => (
              <article
                key={plan.id}
                className={`rounded-3xl border border-dark-4 bg-dark-2 p-6 flex flex-col gap-4 ${
                  plan.isPopular ? "relative ring-2 ring-primary-500" : ""
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3 right-6 bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}
                <p className="body-bold text-light-1">{plan.name}</p>
                <p className="text-3xl font-bold text-white">
                  {plan.price}
                  <span className="text-light-4 text-base font-medium">
                    / {plan.period}
                  </span>
                </p>
                <p className="text-light-3 text-sm">{plan.description}</p>
                <ul className="flex flex-col gap-2 text-sm text-light-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span>•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="mt-auto shad-button_primary px-4 py-3 rounded-2xl">
                  {plan.isPopular ? "Upgrade now" : "Start for free"}
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upgrade;

