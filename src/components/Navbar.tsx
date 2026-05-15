export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-4 md:px-8 bg-black/40 backdrop-blur-md border-b border-white/10 text-white">
      <div className="text-2xl font-bold tracking-tighter">Onegayunicorn</div>
      <div className="flex gap-6 text-sm">
        <a href="#" className="hover:text-[#00F0FF]">Features</a>
        <a href="#" className="hover:text-[#00F0FF]">Integrations</a>
        <a href="#" className="hover:text-[#00F0FF]">Pricing</a>
      </div>
      <div className="flex gap-4">
        <button className="text-sm">Log in</button>
        <button className="bg-[#00F0FF] text-[#0A0A0C] px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#00B4D8]">Get Started</button>
      </div>
    </nav>
  );
}
