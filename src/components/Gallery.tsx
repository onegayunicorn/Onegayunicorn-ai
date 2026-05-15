export default function Gallery() {
  const apps = [
    { title: "Sales Lead Tracker", description: "Automated tracking and follow-up for new business leads.", link: "#" },
    { title: "Customer Support Bot", description: "Intelligent AI bot that handles common support queries.", link: "#" },
    { title: "Internal Knowledge Base", description: "Centralized, AI-searchable repository for company documentation.", link: "#" }
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">Example Apps Built with Onegayunicorn</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {apps.map((app, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-cyan-500/50 transition-all">
              <h3 className="text-xl font-semibold text-white mb-4">{app.title}</h3>
              <p className="text-[#8A8A8E] text-sm mb-6">{app.description}</p>
              <a href={app.link} className="text-cyan-400 text-sm font-medium hover:underline">View Demo →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
