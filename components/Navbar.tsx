export default function Navbar() {
  return (
    <header className="w-full px-10 py-5 flex items-center justify-between">
      <div className="flex items-center gap-2 font-bold text-lg">
        <div className="grid grid-cols-2 gap-1">
          <span className="w-2 h-2 bg-blue-500 rounded-full" />
          <span className="w-2 h-2 bg-black rounded-full" />
          <span className="w-2 h-2 bg-black rounded-full" />
          <span className="w-2 h-2 bg-blue-500 rounded-full" />
        </div>
        ChronoTask
      </div>

      <nav className="hidden md:flex gap-8 text-sm text-gray-600">
        <a>Features</a>
        <a>Solutions</a>
        <a>Resources</a>
        <a>Pricing</a>
      </nav>

      <div className="flex gap-4">
        <button className="text-sm">Sign in</button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
          Get demo
        </button>
      </div>
    </header>
  );
}
