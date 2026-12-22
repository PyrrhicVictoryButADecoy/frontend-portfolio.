
function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-40">

      {/* Background glow */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-green-400/20 bg-green-400/5 mb-10">
  <span className="relative flex h-2.5 w-2.5">
    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-50 animate-ping" />
    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
  </span>

  <span className="text-xs font-medium text-green-300 tracking-widest">
    OPEN TO JUNIOR FRONT-END OPPORTUNITIES
  </span>
</div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-[0.95]">
          Digital
          <br />
          experiences
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            engineered.
          </span>
        </h1>

        <div className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-10">

          <p className="max-w-xl text-gray-400 text-lg md:text-xl leading-relaxed">
            I'm a Junior Front-End Developer focused on building
responsive, intuitive and scalable web applications.
I enjoy transforming ideas into practical digital
experiences using modern web technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-7 py-4 rounded-full bg-white text-black font-semibold hover:bg-purple-300 transition"
            >
              Explore my work ↗
            </a>

            <a
              href="#contact"
              className="px-7 py-4 rounded-full border border-white/20 text-white hover:border-purple-400 transition"
            >
              Contact me
            </a>
          </div>

        </div>

        <div className="mt-24 border-t border-white/10 pt-6 flex justify-between text-xs text-gray-500 uppercase tracking-widest">
          <span>Junior Front-End Developer</span>
          <span>React · TypeScript · JavaScript</span>
        </div>

      </div>
    </section>
  )
}

export default Hero
