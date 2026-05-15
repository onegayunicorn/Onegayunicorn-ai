export default function HowItWorks() {
  const steps = [
    { title: "Describe", desc: "Use natural language to explain your app idea." },
    { title: "Configure", desc: "Connect your tools and customize Superagents." },
    { title: "Deploy", desc: "Launch your production-ready app instantly." }
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">From Idea to Deployed App in Minutes</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center text-2xl font-bold mb-6">{index + 1}</div>
              <h3 className="text-xl font-semibold text-white mb-4">{step.title}</h3>
              <p className="text-[#8A8A8E] text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
