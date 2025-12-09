export default function PricingPage() {
    const tiers = [
        {
            name: "Free",
            price: "$0",
            period: "forever",
            features: [
                "20 downloads per day",
                "720p quality max",
                "Basic platform support",
                "Standard speed",
                "Community support",
            ],
            cta: "Get Started",
            featured: false,
        },
        {
            name: "Pro",
            price: "$9.99",
            period: "per month",
            features: [
                "Unlimited downloads",
                "1080p quality",
                "All platforms",
                "Priority processing",
                "Email support",
                "No ads",
            ],
            cta: "Start Free Trial",
            featured: true,
        },
        {
            name: "Agency",
            price: "$49.99",
            period: "per month",
            features: [
                "Everything in Pro",
                "4K quality",
                "Batch downloads",
                "API access",
                "Dedicated support",
                "Custom integrations",
            ],
            cta: "Contact Sales",
            featured: false,
        },
    ];

    return (
        <div className="py-16">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-16 text-center">
                    <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Choose the plan that's right for you
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={`relative rounded-lg border p-8 shadow-lg transition-all hover:shadow-xl ${tier.featured
                                    ? "border-primary bg-gradient-to-b from-primary/5 to-transparent scale-105"
                                    : "border-border bg-card"
                                }`}
                        >
                            {tier.featured && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1 text-sm font-semibold text-white">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="mb-2 text-2xl font-bold text-foreground">
                                    {tier.name}
                                </h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-foreground">
                                        {tier.price}
                                    </span>
                                    <span className="text-muted-foreground">/{tier.period}</span>
                                </div>
                            </div>

                            <ul className="mb-8 space-y-3">
                                {tier.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <span className="text-primary">✓</span>
                                        <span className="text-sm text-foreground">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full rounded-lg px-6 py-3 font-semibold transition-all ${tier.featured
                                        ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg hover:shadow-xl hover:scale-105"
                                        : "border border-primary bg-transparent text-primary hover:bg-primary hover:text-white"
                                    }`}
                            >
                                {tier.cta}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Note */}
                <div className="mt-12 text-center text-sm text-muted-foreground">
                    <p>All plans include legal compliance features and secure downloads.</p>
                </div>
            </div>
        </div>
    );
}
