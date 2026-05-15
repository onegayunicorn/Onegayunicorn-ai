import { Bot, Zap, Cloud } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: Zap,
    title: "Natural Language App Building",
    description: "Describe what you want—Onegayunicorn turns your words into fully functional apps, dashboards, and tools."
  },
  {
    icon: Bot,
    title: "Always-On Superagents",
    description: "Let AI agents handle repetitive tasks, follow up with leads, generate reports, and sync data—24/7."
  },
  {
    icon: Cloud,
    title: "Universal Integrations",
    description: "Connect to 1000+ tools including Salesforce, Google Workspace, Slack, Notion, and more."
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-transparent px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">Everything You Need to Build & Automate</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-cyan-500/50 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <feature.icon className="w-12 h-12 text-[#00F0FF] mb-6" />
              <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
              <p className="text-[#8A8A8E] text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
