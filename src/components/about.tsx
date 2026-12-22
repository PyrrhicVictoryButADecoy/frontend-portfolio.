
function About() {
  return (
    <section id="about" className="px-6 py-32 border-t border-white/10">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

        <div>
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.25em] mb-6">
            01 / About me
          </p>

          <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            More than
            <br />
            just writing
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              code.
            </span>
          </h2>
        </div>

        <div className="flex flex-col justify-center">

          <p className="text-gray-300 text-xl leading-relaxed mb-8">
            I'm an aspiring front-end engineer with a background in
            data management and project support. I enjoy turning
            complex problems into practical digital experiences.
          </p>

          <p className="text-gray-500 leading-relaxed mb-10">
            My interests include modern web development, intuitive
            user interfaces, application architecture and building
            software that solves real-world problems.
          </p>

          <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8">

            <div>
              <p className="text-3xl font-bold text-white">React</p>
              <p className="text-sm text-gray-500 mt-2">Frontend framework</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">Web</p>
              <p className="text-sm text-gray-500 mt-2">Development focus</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default About
