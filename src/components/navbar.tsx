
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#09090f]/90 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <a href="#" className="text-2xl font-extrabold tracking-tighter text-white">
          MN<span className="text-purple-400">.</span>
        </a>

        <div className="hidden lg:flex items-center gap-7 text-sm text-gray-400">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-purple-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">

          <a
            href="#contact"
            className="hidden sm:inline-block px-5 py-2.5 rounded-full border border-purple-400/40 text-sm text-white hover:bg-purple-500 hover:border-purple-500 transition-all"
          >
            Let's talk ↗
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white border border-white/10 rounded-lg px-4 py-2"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 px-6 py-6 bg-[#09090f]">
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}

    </nav>
  )
}

export default Navbar
