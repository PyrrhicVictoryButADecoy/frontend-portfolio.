
function Contact() {
  return (
    <section id="contact" className="px-6 py-32 border-t border-white/10">

      <div className="max-w-7xl mx-auto">

        <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.25em] mb-8">
          04 / Contact
        </p>

        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-purple-900/30 via-[#11111c] to-pink-900/20 p-10 md:p-20">

          <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-500/20 blur-[100px] rounded-full" />

          <div className="relative max-w-3xl">

            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-8">
              Have a project
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                in mind?
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              I'm interested in junior front-end engineering opportunities,
              interesting projects and collaborations.
            </p>

            <a
              href="mailto:your.email@example.com"
              className="inline-block bg-white text-black rounded-full px-8 py-4 font-semibold hover:bg-purple-300 transition"
            >
              Let's talk ↗
            </a>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact
