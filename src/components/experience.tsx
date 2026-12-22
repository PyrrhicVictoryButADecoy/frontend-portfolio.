
function Experience() {
  return (
    <section id="experience" className="px-6 py-32 border-t border-white/10">

      <div className="max-w-7xl mx-auto">

        <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.25em] mb-6">
          04 / Professional experience
        </p>

        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-16">
          Where I've
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            made an impact.
          </span>
        </h2>

        <div className="border border-white/10 rounded-2xl p-8 md:p-12 bg-white/[0.02]">

          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-10">

            <div>
              <h3 className="text-2xl font-bold text-white">
                PETCO
              </h3>

              <p className="text-purple-400 mt-2">
                Data Capturer / Project & Data Support
              </p>
            </div>

            <span className="text-sm text-gray-500">
              Professional experience
            </span>

          </div>

          <p className="text-gray-400 leading-relaxed max-w-3xl mb-10">
            Supporting data management and project operations within
            the producer responsibility and recycling sector, with
            a focus on data accuracy, reporting and operational support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div>
              <h4 className="text-white font-semibold mb-4">
                Data Management & Quality Assurance
              </h4>

              <ul className="space-y-3 text-gray-400 text-sm leading-relaxed">
                <li>• Collecting and capturing operational data.</li>
                <li>• Verifying and reconciling submitted information.</li>
                <li>• Maintaining accurate databases and records.</li>
                <li>• Supporting data quality and reporting processes.</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">
                Project & Operational Support
              </h4>

              <ul className="space-y-3 text-gray-400 text-sm leading-relaxed">
                <li>• Supporting project implementation and coordination.</li>
                <li>• Conducting site visits and collecting project information.</li>
                <li>• Supporting waste picker and buy-back centre administration.</li>
                <li>• Assisting with operational queries and reporting.</li>
              </ul>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Experience
