export default function Pricing() {
  const tiers = [
    { name: "Free", price: "$0", features: ["1 App", "Basic Integrations", "Community Support"], limit: "1,000 requests/mo" },
    { name: "Pro", price: "$49", features: ["10 Apps", "All Integrations", "Superagents Access", "Priority Support"], limit: "50,000 requests/mo" },
    { name: "Enterprise", price: "Custom", features: ["Unlimited Apps", "Dedicated Support", "SLA", "Custom Governance"], limit: "Unlimited" }
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
              <p className="text-4xl font-bold text-white mb-6">{tier.price}</p>
              <ul className="mb-8 space-y-4 text-[#8A8A8E] text-sm">
                {tier.features.map((feature, i) => <li key={i}>✓ {feature}</li>)}
              </ul>
              <p className="text-xs text-[#8A8A8E] mb-6">{tier.limit}</p>
              <button className="w-full py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition">Select Tier</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
