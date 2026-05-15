import { motion } from 'motion/react';

export default function Hero() {
  return (
    <motion.section 
      className="py-20 px-4 md:px-8 bg-transparent text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-6">
        Build AI-Powered Apps<br/>
        <span className="text-[#00F0FF]">With Just Words</span>
      </h1>
      <p className="text-lg text-[#8A8A8E] max-w-2xl mx-auto mb-10">
        Turn your ideas into production-ready software in minutes. Automate workflows, connect every tool you use, and let autonomous Superagents handle the work—no code required.
      </p>
      <div className="flex gap-4 justify-center">
        <button className="bg-[#00F0FF] text-[#0A0A0C] px-8 py-4 rounded-lg font-medium hover:bg-[#00B4D8]">Start Building Free</button>
        <button className="border border-[#00F0FF] text-[#00F0FF] px-8 py-4 rounded-lg font-medium hover:bg-[#00F0FF]/10">Watch Demo</button>
      </div>
    </motion.section>
  );
}
