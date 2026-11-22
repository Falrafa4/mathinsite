export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#f9f9f9] border-b border-gray-200">
      <div className="mx-auto px-48">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0">
            <h4>MathianSite</h4>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#" className="text-gray-700 hover:text-black text-sm font-medium">Tentang</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
