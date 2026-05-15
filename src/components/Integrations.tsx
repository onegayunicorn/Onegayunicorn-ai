export default function Integrations() {
  const integrations = ["Salesforce", "Notion", "Slack", "Google Calendar", "Google Drive", "HubSpot", "Google Sheets", "LinkedIn", "Gmail", "Discord"];
  
  return (
    <section className="py-20 bg-transparent px-4 md:px-8 text-center">
      <h2 className="text-3xl font-bold text-white mb-12">Works With Everything You Already Use</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
        {integrations.map((item, index) => (
          <div key={index} className="bg-white/5 p-4 rounded-xl text-cyan-400 font-mono text-xs border border-white/10">
            {item}
          </div>
        ))}
      </div>
      <p className="text-[#8A8A8E] mt-8 text-sm">...and 1000+ more</p>
    </section>
  );
}
