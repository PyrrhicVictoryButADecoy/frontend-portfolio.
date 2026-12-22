
const education = [
  {
    title: 'BCom Economics',
    institution: 'University Studies',
    period: 'Expected completion: 2027',
    description: 'Economics, business and analytical studies.',
  },
]

const certifications = [
  {
    title: 'Responsive Web Design',
    institution: 'freeCodeCamp',
  },
  {
    title: 'Scientific Computing with Python',
    institution: 'freeCodeCamp',
  },
]

function Education() {
  return (
    <section id="education" className="px-6 py-32 border-t border-white/10">

      <div className="max-w-7xl mx-auto">

        <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.25em] mb-6">
          05 / Education & certifications
        </p>

        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-16">
          Learning and
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            development.
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="border border-white/10 rounded-2xl p-8 bg-white/[0.02]">

            <h3 className="text-xl font-bold text-white mb-8">
              Education
            </h3>

            {education.map((item) => (
              <div key={item.title}>
                <h4 className="text-lg text-white font-semibold">
                  {item.title}
                </h4>

                <p className="text-purple-400 text-sm mt-2">
                  {item.institution}
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  {item.period}
                </p>

                <p className="text-gray-400 text-sm mt-5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}

          </div>

          <div className="border border-white/10 rounded-2xl p-8 bg-white/[0.02]">

            <h3 className="text-xl font-bold text-white mb-8">
              Certifications
            </h3>

            <div className="space-y-8">
              {certifications.map((item) => (
                <div key={item.title}>
                  <h4 className="text-lg text-white font-semibold">
                    {item.title}
                  </h4>

                  <p className="text-purple-400 text-sm mt-2">
                    {item.institution}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Education
