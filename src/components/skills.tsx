
const skillGroups = [
  {
    number: '01',
    title: 'Languages',
    description: 'The foundations of my development work.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Python'],
  },
  {
    number: '02',
    title: 'Frameworks & Libraries',
    description: 'Building modern interactive applications.',
    skills: ['React', 'Tailwind CSS', 'Vite'],
  },
  {
    number: '03',
    title: 'Development Tools',
    description: 'Tools for building and maintaining software.',
    skills: ['Git', 'GitHub', 'VS Code', 'npm'],
  },
]

function Skills() {
  return (
    <section id="skills" className="px-6 py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto">

        <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.25em] mb-6">
          02 / Technical expertise
        </p>

        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-16">
          My technical
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            toolkit.
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="group p-8 border border-white/10 rounded-2xl bg-white/[0.02] hover:bg-purple-500/[0.05] hover:border-purple-400/40 transition-all duration-300"
            >
              <span className="text-purple-400 text-sm">{group.number}</span>

              <h3 className="text-xl font-semibold text-white mt-8 mb-3">
                {group.title}
              </h3>

              <p className="text-gray-500 text-sm mb-8">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-full border border-white/10 text-gray-300 text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills
