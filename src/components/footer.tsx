
function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        <a href="#" className="text-2xl font-extrabold tracking-tight text-white">
          MN<span className="text-purple-400">.</span>
        </a>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} MN. All rights reserved.
        </p>

        <a
          href="#"
          className="text-sm text-gray-400 hover:text-purple-400 transition"
        >
          Back to top ↑
        </a>

      </div>

    </footer>
  )
}

export default Footer
